import React from 'react';
import {Btn, Chip, ChipRow, Note, SectionTitle, Sheet, Slider} from '../ui';
import {fmtTime} from '../theme';
import {sendOps, op, EMBEDDED_EFFECTS} from '../engine';
import type {SheetCtx} from '../engine';

export default function TransitionSheet({c}: {c: SheetCtx}) {
  const {sheet, setSheet, selected, transitionWhen, setTransitionWhen, transitionDur, setTransitionDur, run, clip, isAudioClip} = c;
  return (
      <Sheet title="Geçiş" subtitle={clip ? `${clip.id}` : 'Bir klip seç'}
        visible={sheet === 'transition'} onClose={() => setSheet(null)}>
        {clip && !isAudioClip ? (
          <>
            <ChipRow>
              <Chip label="Girişte" active={transitionWhen === 'in'} onPress={() => setTransitionWhen('in')} />
              <Chip label="Çıkışta" active={transitionWhen === 'out'} onPress={() => setTransitionWhen('out')} />
            </ChipRow>
            <Slider label="Süre" value={transitionDur} min={100} max={1500} step={50} format={(v: number) => fmtTime(v)} onRelease={setTransitionDur} />
            <SectionTitle>Geçişler (cihazda gerçek görsel)</SectionTitle>
            <ChipRow>
              {EMBEDDED_EFFECTS.map((e: any) => <Chip key={e} label={e} onPress={() => run(() => sendOps([op('set_transition', {
                track_id: selected!.trackId, clip_id: clip.id, effect_id: e, duration_ms: transitionDur, when: transitionWhen})], `geçiş: ${e}`), 'Geçiş uygulandı')} />)}
            </ChipRow>
            <Btn small icon="x" label="Geçişi kaldır" onPress={() => run(() => sendOps([op('set_transition', {
              track_id: selected!.trackId, clip_id: clip.id, effect_id: 'Fade', duration_ms: 0, when: transitionWhen})], 'geçiş kaldırıldı'), 'Geçiş kaldırıldı')} />
          </>
        ) : <Note>Geçiş için zaman çizelgesinden bir video/görsel klip seç.</Note>}
      </Sheet>
  );
}
