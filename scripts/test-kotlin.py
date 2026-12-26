#!/usr/bin/env python3
"""Run the pure Kotlin engine tests on the JVM; Android APIs are not required."""
import os
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOOLS = ROOT / '.tools'
JDK = Path(os.environ.get('JAVA_HOME', TOOLS / 'jdk17'))
GRADLE = Path(os.environ.get('GRADLE_HOME', TOOLS / 'gradle-8.10.2'))
JSON = Path(os.environ.get('JSON_JAR', TOOLS / 'json.jar'))
if not (JDK / 'bin/java').exists() or not (GRADLE / 'lib').exists() or not JSON.exists():
    raise SystemExit('JDK, Gradle 8.10.2 ve org.json:json 20240303 JAR gerekli; JAVA_HOME, GRADLE_HOME, JSON_JAR ortam değişkenlerini ayarlayın.')
stdlib = GRADLE / 'lib/kotlin-stdlib.jar'
if not stdlib.exists():
    stdlib = next((p for p in (GRADLE / 'lib').glob('kotlin-stdlib-*.jar') if not p.name.startswith('kotlin-stdlib-jdk')), None)
if not stdlib or not stdlib.exists():
    raise SystemExit('Kotlin stdlib bulunamadı (Gradle veya KOTLIN_HOME/lib).')
engine = ROOT / 'app/android/app/src/main/java/com/clipforge/engine'
with tempfile.TemporaryDirectory(prefix='clipmcp-kotlin-') as tmp:
    out = Path(tmp)
    cp = os.pathsep.join(map(str, [stdlib, JSON]))
    compiler = [str(JDK / 'bin/java'), '-cp', str(GRADLE / 'lib') + '/*', 'org.jetbrains.kotlin.cli.jvm.K2JVMCompiler', '-no-stdlib', '-no-reflect']
    subprocess.run([*compiler, '-classpath', cp, '-d', str(out), *map(str, [engine/'Model.kt', engine/'KeyframeEvaluator.kt', engine/'OpExecutor.kt', engine/'MediaTransfers.kt'])], check=True, cwd=ROOT)
    subprocess.run([*compiler, '-classpath', cp+os.pathsep+str(out), '-d', str(out), str(ROOT/'validation/TestMain.kt')], check=True, cwd=ROOT)
    subprocess.run([str(JDK/'bin/java'), '-cp', str(out)+os.pathsep+cp, 'TestMainKt'], check=True, cwd=ROOT)
