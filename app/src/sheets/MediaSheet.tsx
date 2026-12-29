import React from 'react';
import {Image as PreviewImage, Text, TouchableOpacity, View} from 'react-native';
import {Btn, Note, SectionTitle, Sheet} from '../ui';
import Icon from '../Icon';
import {T, fmtTime} from '../theme';
import {S} from '../styles';
import type {SheetCtx} from '../engine';

export default function MediaSheet({c}: {c: SheetCtx}) {
  const {sheet, setSheet, thumbs, mediaAssets, pickMedia, addAssetToTimeline} = c;
  return (
      <Sheet title="Medya" subtitle={`${mediaAssets.length} görsel/video varlık`}
        visible={sheet === 'media'} onClose={() => setSheet(null)}>
        <Btn kind="primary" icon="plus" label="Cihazdan medya seç" onPress={pickMedia} />
        <SectionTitle>Kütüphane</SectionTitle>
        <View style={S.mediaGrid}>
          {mediaAssets.map((a: any) => (
            <TouchableOpacity key={a.id} style={S.mediaTile} onPress={() => addAssetToTimeline(a)}>
              {thumbs[a.id]
                ? <PreviewImage source={{uri: thumbs[a.id]}} style={S.mediaThumb} resizeMode="cover" />
                : <View style={[S.mediaThumb, S.mediaThumbEmpty]}><Icon name={a.type === 'video' ? 'film' : 'image'} size={20} color={T.dim} /></View>}
              <Text style={S.mediaName} numberOfLines={1}>{a.name || a.id}</Text>
              <Text style={S.mediaMeta}>{a.type} · {fmtTime(a.duration_ms || 0)}</Text>
            </TouchableOpacity>
          ))}
          {mediaAssets.length === 0 && <Note>Kütüphane boş — cihazdan medya seç veya AI köprüsüyle yükle.</Note>}
        </View>
        <Note tone="dim">Karta dokunmak klibi video track'inin sonuna ekler; süreklilik için kenarlara yapışır.</Note>
      </Sheet>
  );
}
