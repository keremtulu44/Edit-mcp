import React from 'react';
import {Text, TextInput, View} from 'react-native';
import {Btn, Chip, ChipRow, Note, SectionTitle, Sheet, U} from '../ui';
import {BUNDLED_FILTERS, effectIdOf, op, sendOps} from '../engine';
import type {CatalogItem, SheetCtx} from '../engine';
import {S} from '../styles';

/** Efekt paneli: çalışan (cihaza gömülü) filtreler üstte; katalog yalnızca aramadır. */
export default function EffectsSheet({c}: {c: SheetCtx}) {
  const {sheet, setSheet, selected, catalog, effectQuery, setEffectQuery, effectCat, setEffectCat, run, filteredEffects, categories} = c;
  const applyFilter = (id: string, name: string) => run(() => sendOps([op('set_effect', {
    track_id: selected!.trackId, clip_id: selected!.clipId, effect_id: id})], `efekt: ${name}`), 'Efekt uygulandı');
  return (
    <Sheet title="Efektler" subtitle={`${filteredEffects.length} / ${catalog.length} efekt`}
      visible={sheet === 'effects'} onClose={() => setSheet(null)}>
      <SectionTitle>Hazır filtreler (cihazda çalışır)</SectionTitle>
      {selected ? (
        <ChipRow>
          {BUNDLED_FILTERS.map(f => <Chip key={f.id} label={f.name} onPress={() => applyFilter(f.id, f.name)} />)}
        </ChipRow>
      ) : <Note>Filtre uygulamak için zaman çizelgesinden bir klip seç.</Note>}
      <SectionTitle>Katalog (arama)</SectionTitle>
      <TextInput style={U.sheetInput} value={effectQuery} onChangeText={setEffectQuery}
        placeholder="Ara: isim, anahtar kelime…" autoCorrect={false} />
      <ChipRow>
        <Chip label="tümü" active={effectCat === null} onPress={() => setEffectCat(null)} />
        {categories.map((cat: string) => <Chip key={cat} label={cat} active={effectCat === cat} onPress={() => setEffectCat(cat)} />)}
      </ChipRow>
      {filteredEffects.slice(0, 60).map((e: CatalogItem) => (
        <View key={e.id} style={S.effectRow}>
          <View style={{flex: 1}}>
            <Text style={S.effectName}>{e.name_tr || effectIdOf(e)}</Text>
            <Text style={S.mediaMeta} numberOfLines={2}>{e.description_tr || e.source?.file} · {e.performance} · {e.license?.spdx}</Text>
          </View>
          <Btn small icon="lock" kind="ghost" label="Yakında" disabled onPress={() => undefined} />
        </View>
      ))}
      <Note tone="dim">Katalogdaki efektler henüz cihaz shader'ına dönüştürülmedi; yalnızca aranabilir. Yukarıdaki filtreler çalışır.</Note>
    </Sheet>
  );
}
