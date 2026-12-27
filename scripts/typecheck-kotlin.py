#!/usr/bin/env python3
"""Android motoru Kotlin derleme kapısı: engine kaynaklarını android.jar + RN stub'ları ile derler.
Çalışma için JDK (javac yerine yalnızca java) + Kotlin derleyici gerekir."""
import os
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOOLS = ROOT / '.tools'
JDK = Path(os.environ.get('JAVA_HOME', str(TOOLS / 'jdk17')))
GRADLE = Path(os.environ.get('GRADLE_HOME', str(TOOLS / 'gradle-8.10.2')))
JSON = Path(os.environ.get('JSON_JAR', str(TOOLS / 'json.jar')))
ANDROID = Path(os.environ.get('ANDROID_JAR', str(TOOLS / 'android' / 'android.jar')))
STUBS = ROOT / 'scripts' / 'android-stubs'

def main():
    if not (JDK / 'bin/java').exists() or not (GRADLE / 'lib').exists() or not JSON.exists():
        raise SystemExit('JAVA_HOME, GRADLE_HOME ve JSON_JAR gerekli.')
    if not ANDROID.exists():
        raise SystemExit('android.jar yok: ANDROID_JAR veya .tools/android/android.jar gerekli.')
    stdlib = GRADLE / 'lib' / 'kotlin-stdlib.jar'
    engine = ROOT / 'app' / 'android' / 'app' / 'src' / 'main' / 'java' / 'com' / 'clipforge' / 'engine'
    sources = [engine / name for name in sorted(os.listdir(engine)) if name.endswith('.kt')]
    stubs = [str(p) for p in STUBS.rglob('*.java')]
    with tempfile.TemporaryDirectory(prefix='clipmcp-typecheck-') as tmp:
        cp = os.pathsep.join(map(str, [stdlib, JSON, ANDROID]))
        compiler = [str(JDK / 'bin/java'), '-cp', str(GRADLE / 'lib') + '/*',
                    'org.jetbrains.kotlin.cli.jvm.K2JVMCompiler', '-no-stdlib', '-no-reflect',
                    '-jvm-target', '1.8', '-Xlambdas=class', '-classpath', cp, '-d', tmp,
                    *map(str, sources), *stubs]
        result = subprocess.run(compiler, cwd=ROOT, capture_output=True, text=True)
        if result.returncode != 0:
            print(result.stdout)
            print(result.stderr)
            raise SystemExit('TYPECHECK_FAIL')
        print('TYPECHECK_OK', len(sources), 'kaynak')

if __name__ == '__main__':
    main()
