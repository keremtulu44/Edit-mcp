import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Animated, Easing, PanResponder, ScrollView, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import Icon, {IconName} from './Icon';
import {T} from './theme';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * PanResponder tabanlı slider — core RN, ek native bağımlılık yok.
 * Değerler ref üzerinden okunur; PanResponder bir kez oluşturulur,
 * her render'da taze closure sorun yaşanmaz.
 */
export function Slider({
  label, value, min, max, step = 0.01, format, onRelease, onLive,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  format?: (v: number) => string;
  onRelease: (v: number) => void;
  onLive?: (v: number) => void;
}) {
  const [drag, setDrag] = useState<number | null>(null);
  const dragRef = useRef<number | null>(null);
  const widthRef = useRef(0);
  const bounds = useRef({min, max, step, value});
  bounds.current = {min, max, step, value};
  const releaseRef = useRef(onRelease);
  releaseRef.current = onRelease;
  const liveRef = useRef(onLive);
  liveRef.current = onLive;

  const responder = useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (e) => { apply(valueFor(e)); },
    onPanResponderMove: (e) => { apply(valueFor(e)); },
    onPanResponderRelease: () => { commit(); },
    onPanResponderTerminate: () => { dragRef.current = null; setDrag(null); },
  }), []);

  function valueFor(e: {nativeEvent: {locationX: number}}): number {
    const {min: lo, max: hi} = bounds.current;
    const t = clamp01(e.nativeEvent.locationX / Math.max(1, widthRef.current));
    return lo + t * (hi - lo);
  }
  function apply(raw: number) {
    const {min: lo, max: hi, step: st} = bounds.current;
    const v = Math.round(Math.min(hi, Math.max(lo, raw)) / st) * st;
    dragRef.current = v;
    setDrag(v);
    liveRef.current?.(v);
  }
  function commit() {
    const v = dragRef.current;
    dragRef.current = null;
    setDrag(null);
    if (v !== null) releaseRef.current(v);
  }

  const shown = drag ?? value;
  const {min: lo, max: hi} = bounds.current;
  const pct = hi > lo ? (shown - lo) / (hi - lo) : 0;
  return (
    <View style={U.sliderRow}>
      <Text style={U.sliderLabel}>{label}</Text>
      <View style={U.sliderTrackWrap}
        onLayout={e => { widthRef.current = e.nativeEvent.layout.width; }}
        {...responder.panHandlers}>
        <View style={U.sliderTrack}>
          <View style={[U.sliderFill, {width: `${Math.round(pct * 100)}%`}]} />
        </View>
        <View style={[U.sliderThumb, {left: `${Math.round(pct * 100)}%`}]} />
      </View>
      <Text style={U.sliderValue}>{format ? format(shown) : shown.toFixed(2)}</Text>
    </View>
  );
}

export function Sheet({
  title, subtitle, visible, onClose, children, footer,
}: {
  title: string;
  subtitle?: string;
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!visible) { anim.stopAnimation(); anim.setValue(0); return; }
    anim.setValue(0);
    Animated.timing(anim, {toValue: 1, duration: 220, easing: Easing.out(Easing.cubic), useNativeDriver: true}).start();
    return () => { anim.stopAnimation(); };
  }, [visible, anim]);
  if (!visible) return null;
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Animated.View style={[U.sheetBackdrop, {opacity: anim.interpolate({inputRange: [0, 1], outputRange: [0, 0.6]})}]} />
      <Animated.View style={[U.sheetPanel, {transform: [{translateY: anim.interpolate({inputRange: [0, 1], outputRange: [440, 0]})}]}]}>
        <View style={U.sheetGrabber} />
        <View style={U.sheetHead}>
          <View style={{flex: 1}}>
            <Text style={U.sheetTitle}>{title}</Text>
            {subtitle ? <Text style={U.sheetSubtitle}>{subtitle}</Text> : null}
          </View>
          <TouchableOpacity style={U.sheetClose} onPress={onClose} accessibilityLabel="Paneli kapat">
            <Icon name="x" size={17} color={T.dim} />
          </TouchableOpacity>
        </View>
        <ScrollView style={{flex: 1}} contentContainerStyle={{padding: 14, paddingBottom: 26}}
          keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
        {footer ? <View style={U.sheetFooter}>{footer}</View> : null}
      </Animated.View>
    </View>
  );
}

export function ToolButton({icon, label, onPress, tint = T.text}: {
  icon: IconName; label: string; onPress: () => void; tint?: string;
}) {
  return (
    <TouchableOpacity style={U.toolBtn} onPress={onPress} activeOpacity={0.75}>
      <Icon name={icon} size={19} color={tint} />
      <Text style={[U.toolLabel, {color: tint}]} numberOfLines={1}>{label}</Text>
    </TouchableOpacity>
  );
}

export function Btn({icon, label, onPress, kind = 'ghost', disabled, small, tint}: {
  icon?: IconName;
  label: string;
  onPress: () => void;
  kind?: 'primary' | 'ghost' | 'danger' | 'soft';
  disabled?: boolean;
  small?: boolean;
  tint?: string;
}) {
  const style = [U.btn, kind === 'primary' && U.btnPrimary, kind === 'danger' && U.btnDanger,
    kind === 'soft' && U.btnSoft, small && U.btnSmall, disabled && U.btnDisabled];
  const color = tint ?? (kind === 'primary' ? '#06121c' : kind === 'danger' ? T.danger : T.text);
  return (
    <TouchableOpacity style={style} onPress={onPress} disabled={disabled} activeOpacity={0.75}>
      {icon ? <Icon name={icon} size={small ? 13 : 15} color={color} /> : null}
      <Text style={[U.btnLabel, {color}]} numberOfLines={1}>{label}</Text>
    </TouchableOpacity>
  );
}

export function Chip({label, active, onPress, tint}: {
  label: string; active?: boolean; onPress: () => void; tint?: string;
}) {
  return (
    <TouchableOpacity onPress={onPress} style={[U.chip, active && U.chipActive]} activeOpacity={0.75}>
      <Text style={[U.chipLabel, active && {color: tint ?? T.accent}]} numberOfLines={1}>{label}</Text>
    </TouchableOpacity>
  );
}

export function ChipRow({children}: {children: React.ReactNode}) {
  return <View style={U.chipRow}>{children}</View>;
}

export function Note({icon = 'alert-triangle', children, tone = 'dim'}: {
  icon?: IconName; children: React.ReactNode; tone?: 'dim' | 'ok' | 'danger';
}) {
  const color = tone === 'ok' ? T.ok : tone === 'danger' ? T.danger : T.faint;
  return (
    <View style={U.note}>
      <Icon name={icon} size={13} color={color} />
      <Text style={[U.noteText, {color}]}>{children}</Text>
    </View>
  );
}

export function SectionTitle({children}: {children: React.ReactNode}) {
  return <Text style={U.sectionTitle}>{children}</Text>;
}

export const U = StyleSheet.create({
  sliderRow: {flexDirection: 'row', alignItems: 'center', gap: 8, marginVertical: 7},
  sliderLabel: {color: T.dim, fontSize: 12, width: 82},
  sliderTrackWrap: {flex: 1, height: 30, justifyContent: 'center'},
  sliderTrack: {height: 4, borderRadius: 2, backgroundColor: T.surface3, overflow: 'hidden'},
  sliderFill: {height: 4, borderRadius: 2, backgroundColor: T.accent},
  sliderThumb: {position: 'absolute', top: 7, marginLeft: -9, width: 18, height: 18, borderRadius: 9,
    backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 3, elevation: 3},
  sliderValue: {color: T.text, fontSize: 12, width: 52, textAlign: 'right', fontVariant: ['tabular-nums']},
  sheetBackdrop: {...StyleSheet.absoluteFillObject, backgroundColor: '#000'},
  sheetPanel: {position: 'absolute', left: 0, right: 0, bottom: 0, height: 440,
    backgroundColor: T.surface, borderTopLeftRadius: T.radiusL, borderTopRightRadius: T.radiusL,
    borderTopWidth: 1, borderColor: T.line},
  sheetGrabber: {alignSelf: 'center', marginTop: 8, width: 44, height: 4, borderRadius: 2, backgroundColor: T.surface3},
  sheetHead: {flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingTop: 8, gap: 8},
  sheetTitle: {color: T.text, fontSize: 16, fontWeight: '800'},
  sheetSubtitle: {color: T.faint, fontSize: 11, marginTop: 2},
  sheetClose: {width: 32, height: 32, borderRadius: 16, backgroundColor: T.surface2, alignItems: 'center', justifyContent: 'center'},
  sheetFooter: {borderTopWidth: 1, borderTopColor: T.lineSoft, padding: 10, backgroundColor: T.surface},
  toolBtn: {width: 62, alignItems: 'center', gap: 4, paddingVertical: 7, borderRadius: T.radiusM, backgroundColor: T.surface},
  toolLabel: {fontSize: 10, fontWeight: '600'},
  btn: {flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 9, borderRadius: T.radiusS, backgroundColor: T.surface2,
    borderWidth: 1, borderColor: T.line},
  btnPrimary: {backgroundColor: T.accent, borderColor: T.accent},
  btnDanger: {backgroundColor: T.dangerSoft, borderColor: 'rgba(255,93,112,0.4)'},
  btnSoft: {backgroundColor: T.accentSoft, borderColor: 'rgba(76,195,255,0.35)'},
  btnSmall: {paddingHorizontal: 9, paddingVertical: 7},
  btnDisabled: {opacity: 0.45},
  btnLabel: {fontSize: 12, fontWeight: '700'},
  chip: {paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: T.surface2,
    borderWidth: 1, borderColor: T.line},
  chipActive: {backgroundColor: T.accentSoft, borderColor: T.accent},
  chipLabel: {color: T.dim, fontSize: 11, fontWeight: '600'},
  chipRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginVertical: 6},
  sheetInput: {backgroundColor: T.surface2, color: T.text, borderRadius: 8, padding: 10, marginBottom: 8,
    borderWidth: 1, borderColor: T.line, fontSize: 13},
  note: {flexDirection: 'row', gap: 6, alignItems: 'flex-start', marginVertical: 6},
  noteText: {fontSize: 11, lineHeight: 15, flex: 1},
  sectionTitle: {color: T.dim, fontSize: 11, fontWeight: '800', textTransform: 'uppercase',
    letterSpacing: 0.6, marginTop: 10, marginBottom: 4},
});
