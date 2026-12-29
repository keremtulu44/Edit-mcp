import React from 'react';
import {TextInput} from 'react-native';
import {Btn, Chip, ChipRow, Note, Sheet, Slider, U} from '../ui';
import {fmtTime} from '../theme';
import {sendOps, op, TEXT_COLORS} from '../engine';
import type {SheetCtx} from '../engine';

export default function TextSheet({c}: {c: SheetCtx}) {
  const {playhead, sheet, setSheet, selected, textDraft, setTextDraft, textSize, setTextSize, textColor, setTextColor, textDur, setTextDur, run, clip, isTextClip} = c;
  return (
      <Sheet title="Yazı" subtitle={isTextClip ? 'seçili yazı klibini düzenle' : 'yeni yazı ekle'}
        visible={sheet === 'text'} onClose={() => setSheet(null)}>
        <TextInput style={U.sheetInput} value={textDraft} onChangeText={setTextDraft} multiline placeholder="Yazı içeriği" />
        <Slider label="Boyut" value={textSize} min={16} max={120} step={2} format={(v: number) => `${Math.round(v)}pt`} onRelease={setTextSize} />
        <ChipRow>
          {TEXT_COLORS.map((c: any) => (
            <Chip key={c} label={c} active={textColor === c} onPress={() => setTextColor(c)} />
          ))}
        </ChipRow>
        {!isTextClip && (
          <>
            <Slider label="Süre" value={textDur} min={500} max={8000} step={100} format={(v: number) => fmtTime(v)} onRelease={setTextDur} />
            <Btn kind="primary" icon="type" label="Yazı ekle (oynatıcı konumuna)"
              onPress={() => run(() => sendOps([op('add_text', {content: textDraft, timeline_start_ms: playhead, duration_ms: textDur, size: textSize, color: textColor})], 'yazı ekledi'), 'Yazı eklendi')} />
          </>
        )}
        {isTextClip && (
          <Btn kind="primary" icon="check" label="Seçili yazıyı güncelle" onPress={() => run(() => sendOps([op('set_text', {
            track_id: selected!.trackId, clip_id: clip!.id, content: textDraft, size: textSize, color: textColor,
          })], 'yazıyı güncelledi'), 'Yazı güncellendi')} />
        )}
        <Note tone="dim">Yazı klibini zaman çizelgesinden taşıyıp kırpabilirsin.</Note>
      </Sheet>
  );
}
