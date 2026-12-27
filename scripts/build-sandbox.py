#!/usr/bin/env python3
"""Build ClipMcp in the sandbox from the supplied React Native runtime APK and current source.
The original APK supplies only the unchanged React Native/Android runtime; Kotlin and Hermes
are compiled from this repository, then the APK is rebuilt, aligned and signed with v2.
No signing password is printed or written to Git/artifacts.
"""
import argparse, hashlib, os, re, shutil, subprocess, sys, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOOLS = ROOT / '.tools'

def run(args, env=None, capture=False):
    result = subprocess.run([str(a) for a in args], cwd=ROOT, env=env, text=True,
                            stdout=subprocess.PIPE if capture else None, stderr=subprocess.STDOUT if capture else None)
    if result.returncode:
        if capture and result.stdout: print(result.stdout)
        raise SystemExit(result.returncode)
    return result.stdout or ''

def reset(path):
    if path.exists(): shutil.rmtree(path)
    path.mkdir(parents=True, exist_ok=True)

def main():
    parser=argparse.ArgumentParser(); parser.add_argument('--base',default='google_drive/ClipForge.apk'); parser.add_argument('--skip-web',action='store_true'); args=parser.parse_args()
    base=Path(args.base); base=base if base.is_absolute() else ROOT/base
    if not base.exists(): raise SystemExit('Drive kaynak APK bulunamadı: '+str(base))
    jdk=Path(os.environ.get('JAVA_HOME',TOOLS/'jdk17')); sdk=Path(os.environ.get('ANDROID_HOME',TOOLS/'android-sdk')); gradle=Path(os.environ.get('GRADLE_HOME',TOOLS/'gradle-8.10.2'))
    apktool=Path(os.environ.get('APKTOOL_JAR',ROOT/'node_modules/@postar/apktool-node/lib/apktool.jar'))
    if not (jdk/'bin/java').exists() or not (sdk/'build-tools/34.0.0/apksigner').exists() or not apktool.exists():
        raise SystemExit('JDK 17, Android build-tools 34 ve @postar/apktool-node gerekli; README kurulum adımlarına bakın.')
    env=os.environ.copy(); env['JAVA_HOME']=str(jdk); env['ANDROID_HOME']=str(sdk); env['PATH']=str(jdk/'bin')+os.pathsep+env.get('PATH','')
    version=int(os.environ.get('SURUM','2')); assert version>0
    props={}
    prop=ROOT/'imza/imza.properties'
    if prop.exists():
        for line in prop.read_text().splitlines():
            if '=' in line and not line.lstrip().startswith('#'):
                k,v=line.split('=',1); props[k.strip()]=v.strip()
    key=Path(os.environ.get('CLIPMCP_KEYSTORE',ROOT/'imza/clipforge-release.keystore'))
    password=os.environ.get('CLIPMCP_KEYSTORE_PASSWORD') or props.get('parola')
    alias=os.environ.get('CLIPMCP_KEY_ALIAS') or props.get('alias','clipforge')
    if not key.exists() or not password: raise SystemExit('İmza anahtarı/parolası bulunamadı; imza/ klasörü yalnızca yerel tutulur.')
    env['CLIPMCP_KEYSTORE_PASSWORD']=password
    if not args.skip_web: run(['npm','--prefix','app','run','build'],env)
    stub=TOOLS/'stub-classes'; reset(stub)
    run([jdk/'bin/javac','-classpath',sdk/'platforms/android-34/android.jar','-d',stub,*sorted((ROOT/'scripts/android-stubs').rglob('*.java'))],env)
    stubjar=TOOLS/'react-stubs.jar'; run([jdk/'bin/jar','cf',stubjar,'-C',stub,'.'],env)
    kotlin=TOOLS/'kotlin-classes'; reset(kotlin)
    compiler=os.environ.get('KOTLIN_COMPILER_JAR')
    if compiler: compiler=Path(compiler)
    else:
        glib=(gradle/'lib')
        compiler=next(glib.glob('kotlin-compiler-embeddable-*.jar'),None) or next(glib.glob('kotlin-compiler.jar'),None)
    stdlib=next((gradle/'lib').glob('kotlin-stdlib.jar'),None) or next((gradle/'lib').glob('kotlin-stdlib-*.jar'),None)
    if not compiler or not stdlib: raise SystemExit('Gradle dağıtımında Kotlin derleyicisi bulunamadı; GRADLE_HOME ayarlayın.')
    sources=sorted((ROOT/'app/android/app/src/main/java/com/clipforge/engine').glob('*.kt'))
    # -Xlambdas=class: dex hatti AGP desugaring kullanmadigi icin LambdaMetafactory
    # (invokedynamic) lambda'lari dexlenemez; eski anonim sinif lambdalari zorunlu.
    run([jdk/'bin/java','-cp',str(gradle/'lib')+'/*','org.jetbrains.kotlin.cli.jvm.K2JVMCompiler','-no-stdlib','-no-reflect','-jvm-target','1.8','-Xlambdas=class','-classpath',os.pathsep.join(map(str,[sdk/'platforms/android-34/android.jar',stdlib,stubjar])),'-d',kotlin,*sources],env)
    enginejar=TOOLS/'engine.jar'; run([jdk/'bin/jar','cf',enginejar,'-C',kotlin,'.'],env)
    dexdir=TOOLS/'kotlin-dex'; reset(dexdir)
    d8jar=sdk/'build-tools/34.0.0/lib/d8.jar'
    if d8jar.exists():
        run([jdk/'bin/java','-cp',d8jar,'com.android.tools.r8.D8','--min-api','26','--output',dexdir,enginejar],env)
    else:
        dxjar=sdk/'build-tools/34.0.0/lib/dx.jar'
        if not dxjar.exists(): raise SystemExit('d8.jar veya dx.jar bulunamadi; build-tools kurulmali.')
        run([jdk/'bin/java','-cp',dxjar,'com.android.dx.command.Main','--dex','--no-strict','--output',dexdir/'classes.dex',enginejar],env)
    tiny=TOOLS/'engine.apk'
    with zipfile.ZipFile(base) as src, zipfile.ZipFile(tiny,'w',zipfile.ZIP_DEFLATED) as out:
        for name in ['AndroidManifest.xml','resources.arsc']: out.writestr(name,src.read(name))
        out.write(dexdir/'classes.dex','classes.dex')
    decoded=TOOLS/'apk-base'; reset(decoded); new=TOOLS/'engine-smali'; reset(new)
    run([jdk/'bin/java','-jar',apktool,'d','-f','-o',decoded,base],env,capture=True)
    # Taban APK'nın manifest'i INTERNET iznini içermeyebilir; köprü WebSocket'i için zorunlu.
    # İzin yoksa uygulama ağa hiç çıkamaz ve sunucu tarafında hiçbir iz bırakmaz.
    manifest_path=decoded/'AndroidManifest.xml'; manifest_text=manifest_path.read_text()
    if 'android.permission.INTERNET' not in manifest_text:
        manifest_text=manifest_text.replace('<manifest','<manifest',1)
        manifest_text=re.sub(r'(<manifest[^>]*>)',r'\1\n    <uses-permission android:name="android.permission.INTERNET" />',manifest_text,count=1)
        manifest_path.write_text(manifest_text)
        print('UYARI: taban manifestte INTERNET izni yoktu; eklendi.')
    run([jdk/'bin/java','-jar',apktool,'d','-f','-r','-o',new,tiny],env,capture=True)
    target=decoded/'smali/com/clipforge/engine'; target.mkdir(parents=True,exist_ok=True)
    tops={p.stem for p in sources}
    for p in target.glob('*.smali'):
        if p.stem.split('$')[0] in tops: p.unlink()
    for p in (new/'smali/com/clipforge/engine').glob('*.smali'): shutil.copy2(p,target/p.name)
    activity=decoded/'smali/com/clipforge/MainActivity.smali'; activity.write_text(activity.read_text().replace('"ClipForge"','"ClipMcp"'))
    strings=decoded/'res/values/strings.xml'; strings.write_text(strings.read_text().replace('<string name="app_name">ClipForge</string>','<string name="app_name">ClipMcp</string>'))
    yml=decoded/'apktool.yml'; text=yml.read_text(); text=re.sub(r'versionCode: \S+','versionCode: '+str(version),text); text=re.sub(r'versionName: \S+','versionName: '+str(version)+'.0',text); yml.write_text(text)
    for density in ['mdpi','hdpi','xhdpi','xxhdpi','xxxhdpi']:
        for name in ['ic_launcher.png','ic_launcher_round.png']:
            source=ROOT/f'app/android/app/src/main/res/mipmap-{density}'/name
            if source.exists(): shutil.copy2(source,decoded/f'res/mipmap-{density}'/name)
    shutil.copy2(ROOT/'app/build/index.android.bundle.hbc',decoded/'assets/index.android.bundle')
    for folder in ['catalog','shaders','fonts']:
        dest=decoded/'assets'/folder; dest.mkdir(parents=True,exist_ok=True)
        for source in (ROOT/'app/android/app/src/main/assets'/folder).rglob('*'):
            if source.is_file():
                rel=source.relative_to(ROOT/'app/android/app/src/main/assets'/folder)
                target=dest/rel; target.parent.mkdir(parents=True,exist_ok=True)
                shutil.copy2(source,target)
    unsigned=TOOLS/'ClipMcp-unsigned.apk'; aligned=TOOLS/'ClipMcp-aligned.apk'
    run([jdk/'bin/java','-jar',apktool,'b','-f','-o',unsigned,decoded],env,capture=True)
    run([sdk/'build-tools/34.0.0/zipalign','-f','-p','4',unsigned,aligned],env,capture=True)
    artifacts=ROOT/'artifacts'; artifacts.mkdir(exist_ok=True); output=artifacts/f'ClipMcp-v{version}.apk'
    if output.exists(): output.unlink()
    run([sdk/'build-tools/34.0.0/apksigner','sign','--ks',key,'--ks-key-alias',alias,'--ks-pass','env:CLIPMCP_KEYSTORE_PASSWORD','--key-pass','env:CLIPMCP_KEYSTORE_PASSWORD','--v1-signing-enabled','false','--v2-signing-enabled','true','--v3-signing-enabled','false','--out',output,aligned],env,capture=True)
    verify=run([sdk/'build-tools/34.0.0/apksigner','verify','--verbose',output],env,capture=True)
    if 'Verified using v2 scheme (APK Signature Scheme v2): true' not in verify: raise SystemExit('APK v2 imzası doğrulanamadı')
    badging=run([sdk/'build-tools/34.0.0/aapt2','dump','badging',output],env,capture=True)
    for expected in [f"package: name='com.clipforge' versionCode='{version}' versionName='{version}.0'","application-label:'ClipMcp'","native-code: 'arm64-v8a'","uses-permission: name='android.permission.INTERNET'"]:
        if expected not in badging: raise SystemExit('APK kimliği doğrulanamadı: '+expected)
    digest=hashlib.sha256(output.read_bytes()).hexdigest(); (artifacts/f'ClipMcp-v{version}.apk.sha256').write_text(f'{digest}  {output.name}\n')
    (artifacts/'verification.txt').write_text(verify+'\n'+badging.splitlines()[0]+'\n'+next(x for x in badging.splitlines() if x.startswith('application-label:'))+'\n'+next(x for x in badging.splitlines() if x.startswith('native-code:'))+'\nSHA256: '+digest+'\n')
    print(f'APK: {output}\nSHA256: {digest}\n{verify.strip()}')

if __name__=='__main__': main()
