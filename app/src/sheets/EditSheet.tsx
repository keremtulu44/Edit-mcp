import React from 'react';
import {TextInput} from 'react-native';
import {Btn, Chip, ChipRow, Note, SectionTitle, Sheet, Slider, U} from '../ui';
import {sendOps, op} from '../engine';
import type {SheetCtx} from '../engine';

export default function EditSheet({c}: {c: SheetCtx}) {
  const {playhead, sheet, setSheet, selected, setSelected, textDraft, setTextDraft, run, clip, isAudioClip, isTextClip} = c;
  return (
      <Sheet title="Klibi Düzenle" subtitle={clip ? `${clip.id} · ${isAudioClip ? 'ses' : isTextClip ? 'yazı' : 'video/görsel'}` : 'Bir klip seç'}
        visible={sheet === 'edit'} onClose={() => setSheet(null)}>
        {clip ? (
          <>
            {!isAudioClip && !isTextClip && (
              <>
                <SectionTitle>Görünüm</SectionTitle>
                <Slider key={'op' + clip.id} label="Opaklık" value={typeof clip.opacity === 'number' ? clip.opacity : 1}
                  min={0} max={1} step={0.05} format={(v: number) => `${Math.round(v * 100)}%`}
                  onRelease={(v: number) => run(() => sendOps([op('set_opacity', {track_id: selected!.trackId, clip_id: clip.id, value: v})], 'opaklık ayarlandı'))} />
                <Slider key={'sc' + clip.id} label="Ölçek" value={clip.transform?.scale_x ?? 1}
                  min={0.2} max={3} step={0.05} format={(v: number) => `${v.toFixed(2)}×`}
                  onRelease={(v: number) => run(() => sendOps([op('set_transform', {track_id: selected!.trackId, clip_id: clip.id, scale_x: v, scale_y: v})], 'ölçek ayarlandı'))} />
                <Slider key={'rot' + clip.id} label="Döndürme" value={clip.transform?.rotation ?? 0}
                  min={-180} max={180} step={1} format={(v: number) => `${Math.round(v)}°`}
                  onRelease={(v: number) => run(() => sendOps([op('set_transform', {track_id: selected!.trackId, clip_id: clip.id, rotation: v})], 'döndürüldü'))} />
                <Slider key={'x' + clip.id} label="X konumu" value={clip.transform?.x ?? 0}
                  min={-640} max={640} step={5} format={(v: number) => `${Math.round(v)}`}
                  onRelease={(v: number) => run(() => sendOps([op('set_transform', {track_id: selected!.trackId, clip_id: clip.id, x: v})], 'konum ayarlandı'))} />
                <Slider key={'y' + clip.id} label="Y konumu" value={clip.transform?.y ?? 0}
                  min={-360} max={360} step={5} format={(v: number) => `${Math.round(v)}`}
                  onRelease={(v: number) => run(() => sendOps([op('set_transform', {track_id: selected!.trackId, clip_id: clip.id, y: v})], 'konum ayarlandı'))} />
                <SectionTitle>Maske</SectionTitle>
                <ChipRow>
                  {['none', 'rect', 'ellipse'].map(m => (
                    <Chip key={m} label={m === 'none' ? 'yok' : m === 'rect' ? 'dikdörtgen' : 'elips'}
                      active={clip.mask?.type === m}
                      onPress={() => run(() => sendOps([op('set_mask', {track_id: selected!.trackId, clip_id: clip.id, type: m, feather: clip.mask?.feather ?? 10})], `maske: ${m}`))} />
                  ))}
                </ChipRow>
                <Slider key={'fe' + clip.id} label="Maske yumuşatma" value={clip.mask?.feather ?? 0}
                  min={0} max={40} step={1} format={(v: number) => `${Math.round(v)}`}
                  onRelease={(v: number) => run(() => sendOps([op('set_mask', {track_id: selected!.trackId, clip_id: clip.id, type: clip.mask?.type ?? 'none', feather: v})], 'maske yumuşatma'))} />
              </>
            )}
            {isAudioClip && (
              <>
                <SectionTitle>Ses</SectionTitle>
                <Slider key={'vol' + clip.id} label="Ses düzeyi" value={typeof clip.volume === 'number' ? clip.volume : 1}
                  min={0} max={2} step={0.05} format={(v: number) => `${Math.round(v * 100)}%`}
                  onRelease={(v: number) => run(() => sendOps([op('set_volume', {track_id: selected!.trackId, clip_id: clip.id, value: v})], 'ses düzeyi ayarlandı'))} />
                <Note tone="dim">Müzik önizlemede çalar ve MP4 export'a karıştırılır; export sesi cihazda henüz doğrulanmadı.</Note>
              </>
            )}
            {isTextClip && (
              <>
                <SectionTitle>Yazı</SectionTitle>
                <TextInput style={U.sheetInput} value={textDraft} onChangeText={setTextDraft} multiline />
                <Btn kind="soft" icon="check" label="Yazıyı güncelle" onPress={() => run(() => sendOps([op('set_text', {
                  track_id: selected!.trackId, clip_id: clip.id, content: textDraft,
                })], 'yazıyı güncelledi'), 'Yazı güncellendi')} />
              </>
            )}
            <SectionTitle>İşlemler</SectionTitle>
            <ChipRow>
              <Btn small icon="scissors" label="Böl (oynatıcı)" onPress={() => run(() => sendOps([op('split', {
                track_id: selected!.trackId, clip_id: clip.id, at_ms: Math.max(clip.timeline_start_ms + 1, Math.min(playhead, clip.timeline_start_ms + clip.duration_ms - 1)),
              })], 'klibi böldü'), 'Bölündü')} />
              <Btn small icon="copy" label="Çoğalt" onPress={() => run(() => sendOps([op('duplicate', {
                track_id: selected!.trackId, clip_id: clip.id})], 'klibi çoğalttı'), 'Çoğaltıldı')} />
              <Btn small icon="trash-2" kind="danger" label="Sil" onPress={() => { setSheet(null); setSelected(null); run(() => sendOps([op('delete', {
                track_id: selected!.trackId, clip_id: clip.id})], 'klibi sildi'), 'Silindi'); }} />
            </ChipRow>
            <SectionTitle>Opaklık anahtar karesi</SectionTitle>
            <ChipRow>
              <Btn small icon="key" label="Keyframe ekle (oynatıcı)" onPress={() => run(() => sendOps([op('set_keyframe', {
                track_id: selected!.trackId, clip_id: clip.id, property: 'opacity',
                time_ms: Math.max(0, Math.min(playhead - clip.timeline_start_ms, clip.duration_ms)),
                value: 0.3, easing: 'ease-in-out'})], 'opaklık keyframe ekledi'), 'Keyframe eklendi')} />
            </ChipRow>
            <Note tone="dim">{(clip.keyframes?.length ?? 0)} anahtar kare · özellik değerleri oynatıcı konumunda uygulanır</Note>
          </>
        ) : (
          <Note>Zaman çizelgesinden bir klip seç — sürükleyerek taşı, kenarlardan kırp.</Note>
        )}
      </Sheet>
  );
}
