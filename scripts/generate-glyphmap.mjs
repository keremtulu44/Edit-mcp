#!/usr/bin/env node
/** Feather glyphmap JSON → TypeScript modülü. Kaynak: react-native-vector-icons Feather.json (MIT). */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, '..', 'app', 'src', 'feather-glyphmap.json');
const out = path.join(here, '..', 'app', 'src', 'feather-glyphmap.ts');
const g = JSON.parse(fs.readFileSync(src, 'utf8'));
const body = Object.entries(g).map(([k, v]) => `  '${k}': ${v},`).join('\n');
fs.writeFileSync(out,
  '// Feather icon glyph map (MIT) — react-native-vector-icons 10.2.0 Feather.json üzerinden üretildi.\n' +
  '// Yeniden üretim: node scripts/generate-glyphmap.mjs\n' +
  'export const FEATHER_GLYPHS = {\n' + body + '\n} as const;\n');
console.log('OK:', out, Object.keys(g).length, 'glyph');
