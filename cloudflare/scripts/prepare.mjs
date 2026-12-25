import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const publicDir = path.join(root, 'cloudflare/public');
fs.mkdirSync(path.join(publicDir, 'catalog'), {recursive: true});
fs.copyFileSync(path.join(root, 'catalog/catalog/manifests.json'), path.join(publicDir, 'catalog/manifests.json'));
fs.copyFileSync(path.join(root, 'catalog/catalog/all_manifests.json'), path.join(publicDir, 'catalog/all_manifests.json'));
fs.copyFileSync(path.join(root, 'catalog/manifest.schema.json'), path.join(publicDir, 'catalog/manifest.schema.json'));
fs.copyFileSync(path.join(root, 'app/assets/clipmcp-icon.png'), path.join(publicDir, 'clipmcp-icon.png'));
fs.mkdirSync(path.join(publicDir, 'catalog/sksl'), {recursive: true});
for (const file of fs.readdirSync(path.join(root, 'catalog/sksl')).filter(f => f.endsWith('.sksl'))) {
  fs.copyFileSync(path.join(root, 'catalog/sksl', file), path.join(publicDir, 'catalog/sksl', file));
}
for (const file of fs.readdirSync(path.join(root, 'app/android/app/src/main/assets/shaders')).filter(f => f.endsWith('.agsl') || f.endsWith('.txt'))) {
  fs.copyFileSync(path.join(root, 'app/android/app/src/main/assets/shaders', file), path.join(publicDir, 'catalog', file));
}
console.log('Cloudflare statik katalog ve görsel hazır.');
