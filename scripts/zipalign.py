#!/usr/bin/env python3
"""zipalign (Android build-tools) yerine gecen Python uygulamasi.

Kullanilan alt kume:
  zipalign [-f] [-p] [-v] <align> <in.apk> <out.apk>
  zipalign -c [-p] [-v] <align> <in.apk>

Sikistirilmamis (STORED) girdileri 4 bayta; -p ile lib/ altindaki .so
dosyalari 4096 bayta hizalar. Pad, yerel basligin extra alanina eklenir.
Data descriptor (bit3) baytlari korunur; merkezi dizin ve EOCD yalnizca
offset alanlarindan yamalanarak yeniden yazilir (diger alanlar birebir).
"""
import struct
import sys
from pathlib import Path

EOCD_SIG = 0x06054b50
LFH_SIG = 0x04034b50
CDH_SIG = 0x02014b50
DD_SIG = 0x08074b50


def find_eocd(data):
    start = max(0, len(data) - 22 - 65535)
    idx = data.rfind(b'PK\x05\x06', start)
    while idx != -1:
        if idx + 22 <= len(data):
            comment_len = struct.unpack_from('<H', data, idx + 20)[0]
            if idx + 22 + comment_len == len(data):
                return idx
        idx = data.rfind(b'PK\x05\x06', start, idx)
    raise SystemExit('zipalign: EOCD bulunamadi')


def parse(data):
    eocd = find_eocd(data)
    (_, disk_no, cd_disk, n_disk, n_total, cd_size, cd_off, comment_len) = struct.unpack_from('<IHHHHIIH', data, eocd)
    entries = []
    p = cd_off
    for _ in range(n_total):
        if struct.unpack_from('<I', data, p)[0] != CDH_SIG:
            raise SystemExit('zipalign: bozuk central directory')
        (flags, method) = struct.unpack_from('<HH', data, p + 8)
        (crc, csize, usize) = struct.unpack_from('<III', data, p + 16)
        (nlen, elen, clen) = struct.unpack_from('<HHH', data, p + 28)
        loff = struct.unpack_from('<I', data, p + 42)[0]
        name = data[p + 46:p + 46 + nlen].decode('utf-8', 'surrogateescape')
        entries.append({'flags': flags, 'method': method, 'crc': crc,
                        'csize': csize, 'usize': usize, 'name': name, 'loff': loff,
                        'cd_pos': p})
        p += 46 + nlen + elen + clen
    return entries, eocd, cd_off, cd_size


def entry_tail(data, e, data_end):
    """Bit3 data descriptor baytlarini bul ve dogrula (yoksa bos doner)."""
    if not (e['flags'] & 0x8):
        return b''
    if data[data_end:data_end + 4] == struct.pack('<I', DD_SIG):
        cand = data[data_end:data_end + 16]
        crc, cs, us = struct.unpack_from('<III', cand, 4)
        if (crc, cs, us) == (e['crc'], e['csize'], e['usize']):
            return cand
    cand = data[data_end:data_end + 12]
    if len(cand) == 12:
        crc, cs, us = struct.unpack('<III', cand)
        if (crc, cs, us) == (e['crc'], e['csize'], e['usize']):
            return cand
    raise SystemExit('zipalign: data descriptor dogrulanamadi: ' + e['name'])


def align_file(src, dst, align, page_align, verbose):
    data = Path(src).read_bytes()
    entries, eocd, cd_off, cd_size = parse(data)
    out = bytearray()
    for e in entries:
        loff = e['loff']
        if struct.unpack_from('<I', data, loff)[0] != LFH_SIG:
            raise SystemExit('zipalign: bozuk yerel baslik: ' + e['name'])
        # yerel basligin 30 baytini oldugu gibi koru (sig dahil)
        lfh = bytearray(data[loff:loff + 30])
        (sig, ver, lflags, lmethod, mt, md, lcrc, lcsize, lusize, nlen, elen) = struct.unpack('<IHHHHHIIIHH', lfh)
        name_b = data[loff + 30:loff + 30 + nlen]
        extra = bytearray(data[loff + 30 + nlen:loff + 30 + nlen + elen])
        data_off = loff + 30 + nlen + elen
        payload = data[data_off:data_off + e['csize']]
        tail = entry_tail(data, e, data_off + e['csize'])
        pad = 0
        if e['method'] == 0:
            a = 4096 if (page_align and e['name'].endswith('.so') and e['name'].startswith('lib/')) else align
            base = len(out) + 30 + nlen + elen
            pad = (-base) % a
        extra += b'\x00' * pad
        struct.pack_into('<H', lfh, 28, len(extra))  # yeni extra uzunlugu
        new_loff = len(out)
        out += lfh + name_b + bytes(extra) + payload + tail
        e['loff'] = new_loff
        if verbose:
            print('%s%s' % ('PAD%d ' % pad if pad else '      ', e['name']))
    # merkezi dizin: birebir kopyala, yalnizca yerel offsetleri yamala
    cd_raw = bytearray(data[cd_off:cd_off + cd_size])
    for e in entries:
        struct.pack_into('<I', cd_raw, e['cd_pos'] - cd_off + 42, e['loff'])
    out += cd_raw
    # EOCD: birebir kopyala, yalnizca cd offsetini yamala
    eocd_raw = bytearray(data[eocd:eocd + 22])
    struct.pack_into('<I', eocd_raw, 16, len(out) - cd_size)
    out += eocd_raw + data[eocd + 22:]  # yorum varsa koru
    Path(dst).write_bytes(bytes(out))


def check(src, align, page_align, verbose):
    data = Path(src).read_bytes()
    entries, eocd, cd_off, cd_size = parse(data)
    ok = True
    for e in entries:
        if e['method'] != 0:
            continue
        loff = e['loff']
        (ver, lflags, lmethod, mt, md, lcrc, lcsize, lusize, nlen, elen) = struct.unpack_from('<HHHHHIIIHH', data, loff + 4)
        data_off = loff + 30 + nlen + elen
        a = 4096 if (page_align and e['name'].endswith('.so') and e['name'].startswith('lib/')) else align
        if data_off % a:
            print('%s: hizalama hatali (offset %d, %% %d != 0)' % (e['name'], data_off, a))
            ok = False
        elif verbose:
            print('%s: %d bayta hizali' % (e['name'], a))
    if ok:
        print('Basariyla dogrulandi: hizali')
    return 0 if ok else 1


def main(argv):
    force = page_align = verbose = check_mode = False
    args = []
    for a in argv:
        if a == '-f':
            force = True
        elif a == '-p':
            page_align = True
        elif a == '-v':
            verbose = True
        elif a == '-c':
            check_mode = True
        elif a.startswith('-'):
            print('zipalign.py: bilinmeyen secenek ' + a)
        else:
            args.append(a)
    if check_mode:
        if len(args) < 2:
            raise SystemExit('kullanim: zipalign -c [-p] <align> <dosya>')
        return check(args[1], int(args[0]), page_align, verbose)
    if len(args) < 3:
        raise SystemExit('kullanim: zipalign [-f] [-p] [-v] <align> <girdi> <cikti>')
    align, src, dst = int(args[0]), args[1], args[2]
    dstp = Path(dst)
    if dstp.exists() and not force:
        raise SystemExit(dst + ' zaten var; -f kullanin')
    align_file(src, dst, align, page_align, verbose)
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
