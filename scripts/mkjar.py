#!/usr/bin/env python3
"""Minimal 'jar' replacement for sandboxes without the JDK jar tool.

Supports the subset used by scripts/build-sandbox.py:
  jar cf <out.jar> -C <dir> <files...>
  jar cf <out.jar> <files...>
"""
import sys
import zipfile
from pathlib import Path

def main(argv):
    if not argv:
        raise SystemExit('jar: argüman yok')
    # İlk grup seçeneklerdir (ör. 'cf', 'cvf', '-cf')
    opts = ''
    i = 0
    if not argv[0].startswith('-C') and (argv[0].startswith('-') or (argv[0].isalpha() and 'c' in argv[0])):
        opts = argv[0].lstrip('-'); i = 1
    if 'c' not in opts or i >= len(argv):
        raise SystemExit('jar: yalnızca "cf <out> ..." kullanımı desteklenir')
    out = Path(argv[i]); i += 1
    rest = argv[i:]
    entries = []
    j = 0
    while j < len(rest):
        if rest[j] == '-C':
            j += 1
            base = Path(rest[j]).resolve(); j += 1
            names = rest[j:] if j < len(rest) else ['.']
            j = len(rest)
            for n in names:
                p = (base / n).resolve()
                if p.is_dir():
                    for f in sorted(p.rglob('*')):
                        if f.is_file():
                            entries.append((f, f.relative_to(p).as_posix()))
                else:
                    entries.append((p, p.resolve().relative_to(base).as_posix()))
        else:
            p = Path(rest[j]).resolve()
            if p.is_dir():
                for f in sorted(p.rglob('*')):
                    if f.is_file():
                        entries.append((f, f.relative_to(p).as_posix()))
            else:
                entries.append((p, p.name))
            j += 1
    out.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        manifest = 'Manifest-Version: 1.0\r\nCreated-By: mkjar\r\n\r\n'
        z.writestr('META-INF/MANIFEST.MF', manifest)
        for f, arc in entries:
            z.write(f, arc)
    return 0

if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
