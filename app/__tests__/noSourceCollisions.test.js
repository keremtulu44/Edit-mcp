/**
 * Metro kaynak çözümleme çakışma guard'ı (v4 cihaz çökmesi dersi):
 * Metro sourceExts sırasında '.json', '.ts'/' .tsx'den ÖNCE gelir. Aynı klasörde
 * aynı taban adına sahip bir .json varsa, .ts/.tsx modülü GÖRÜNMEZ ve adlandırılmış
 * import'lar undefined döner (Icon.tsx + feather-glyphmap.json → "Cannot convert
 * undefined value to object" cihaz çökmesi). TypeScript/Jest .ts'yi çözdüğü için
 * testler yeşil kalır, çökme yalnızca cihazda görünür. Bu test çakışmayı CI'da yakalar.
 */
const fs = require('fs');
const path = require('path');

describe('source file collision guard', () => {
  it('has no basename shared between .json and .ts/.tsx/.js/.jsx modules in src', () => {
    const src = path.resolve(__dirname, '..', 'src');
    const files = fs.readdirSync(src, {recursive: false});
    const moduleBasenames = new Set(
      files.filter((f) => /\.(tsx?|jsx?)$/.test(f)).map((f) => f.replace(/\.[^.]+$/, '')),
    );
    const jsonShadowing = files.filter(
      (f) => f.endsWith('.json') && moduleBasenames.has(f.replace(/\.json$/, '')),
    );
    expect(jsonShadowing).toEqual([]);
  });
});
