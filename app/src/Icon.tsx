import React from 'react';
import {Text, TextStyle} from 'react-native';
import {FEATHER_GLYPHS} from './feather-glyphmap';

/**
 * Feather ikon fontu (MIT, https://feathericons.com) — TTF Android
 * assets/fonts altında gömülü; ek native bağımlılık gerektirmez.
 * Font yüklenemezse glyph yerine boşluk düşer; her ikon yanında
 * metin etiketi kullanıldığı için kullanıcı deneyimi bozulmaz.
 */
export type IconName = keyof typeof FEATHER_GLYPHS;

export default function Icon({
  name,
  size = 18,
  color = '#f3f5fa',
  style,
}: {
  name: IconName;
  size?: number;
  color?: string;
  style?: TextStyle | TextStyle[];
}) {
  const code = (FEATHER_GLYPHS as Record<string, number>)[name as string];
  if (!code) return null;
  return (
    <Text style={[{fontFamily: 'Feather', fontSize: size, color, backgroundColor: 'transparent'}, style]}>
      {String.fromCharCode(code)}
    </Text>
  );
}
