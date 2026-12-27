import React from 'react';
import {Text, View} from 'react-native';
import {Btn, Note, SectionTitle, Sheet, Slider} from '../ui';
import Icon from '../Icon';
import {T, fmtTime} from '../theme';
import {sendOps, op} from '../engine';
import {S} from '../styles';
import type {SheetCtx} from '../engine';

export default function AudioSheet({c}: {c: SheetCtx}) {
  const {sheet, setSheet, selected, run, clip, isAudioClip, audioAssets, pickMedia, addAssetToTimeline} = c;
  return (
      <Sheet title="Ses / Müzik" subtitle={`${audioAssets.length} ses varlığı`}
        visible={sheet === 'audio'} onClose={() => setSheet(null)}>
        <Btn kind="primary" icon="music" label="Cihazdan müzik seç" onPress={pickMedia} />
        <SectionTitle>Müzikler</SectionTitle>
        {audioAssets.map((a: any) => (
          <View key={a.id} style={S.audioRow}>
            <View style={[S.audioIcon, {backgroundColor: T.purpleSoft}]}><Icon name="music" size={16} color={T.purple} /></View>
            <View style={{flex: 1}}>
              <Text style={S.mediaName} numberOfLines={1}>{a.name || a.id}</Text>
              <Text style={S.mediaMeta}>{fmtTime(a.duration_ms || 0)}</Text>
            </View>
            <Btn small icon="plus" label="Ekle" onPress={() => addAssetToTimeline(a)} />
          </View>
        ))}
        {audioAssets.length === 0 && <Note tone="dim">Henüz ses yok. Cihazdan mp3/m4a/wav seçebilirsin; AI köprüsüyle de yüklenebilir.</Note>}
        {clip && isAudioClip && (
          <>
            <SectionTitle>Seçili ses klibi</SectionTitle>
            <Slider key={'vola' + clip.id} label="Ses düzeyi" value={typeof clip.volume === 'number' ? clip.volume : 1}
              min={0} max={2} step={0.05} format={(v: number) => `${Math.round(v * 100)}%`}
              onRelease={(v: number) => run(() => sendOps([op('set_volume', {track_id: selected!.trackId, clip_id: clip.id, value: v})], 'ses düzeyi ayarlandı'))} />
          </>
        )}
        <Note tone="dim">Müzik önizlemede çalar ve MP4 export'a karıştırılır; export sesi cihazda henüz doğrulanmadı.</Note>
      </Sheet>
  );
}
