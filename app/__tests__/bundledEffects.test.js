/**
 * Efekt paneli yalnızca APK'ya gerçekten gömülü AGSL dosyalarını "çalışır" diye sunar.
 * Bu test engine.ts'deki BUNDLED_FILTERS kimliklerini assets/shaders/catalog ile karşılaştırır.
 */
const fs = require('fs');
const path = require('path');

describe('bundled filters match embedded AGSL assets', () => {
  it('every BUNDLED_FILTERS id has a matching .agsl asset', () => {
    const engineSrc = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'engine.ts'), 'utf8');
    const block = engineSrc.slice(engineSrc.indexOf('BUNDLED_FILTERS'));
    const ids = [...block.matchAll(/id: '([a-z_]+)'/g)].map((m) => m[1]);
    expect(ids.length).toBeGreaterThan(0);
    const assetDir = path.resolve(__dirname, '..', 'android/app/src/main/assets/shaders/catalog');
    const missing = ids.filter((id) => !fs.existsSync(path.join(assetDir, `${id}.agsl`)));
    expect(missing).toEqual([]);
  });
});
