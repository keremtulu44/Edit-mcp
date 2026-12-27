import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {Image, PanResponder, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Icon from './Icon';
import {T, fmtTime} from './theme';

export type SelRef = {trackId: string; clipId: string} | null;

export type ClipLike = {
  id: string;
  kind?: string;
  asset_id?: string;
  timeline_start_ms: number;
  duration_ms: number;
  text?: {content?: string; color?: string; size?: number};
  transition_in?: {effect_id?: string; duration_ms?: number} | null;
  transition_out?: {effect_id?: string; duration_ms?: number} | null;
};

export type TrackLike = {id: string; type: string; clips: ClipLike[]};

const MIN_DUR = 200;
const SNAP_PX = 16;

/**
 * Bir klibin aynı track'te çakışma değişkenini aşmayan taşıma aralığı.
 * Motor değişkeni: prev.end - start ≤ max(prev.trOut, cur.trIn) ve
 * cur.end - next.start ≤ max(cur.trOut, next.trIn). Muhafazakâr sınır burada.
 */
export function moveRange(track: TrackLike | undefined, clipId: string, dur: number, curStart: number): [number, number] {
  if (!track) return [curStart, curStart];
  const clips = [...(track.clips || [])].sort((a, b) => a.timeline_start_ms - b.timeline_start_ms);
  const idx = clips.findIndex(c => c.id === clipId);
  if (idx < 0) return [curStart, curStart];
  const cur = clips[idx];
  const prev = clips[idx - 1];
  const next = clips[idx + 1];
  const limitLeft = Math.max(prev?.transition_out?.duration_ms || 0, cur.transition_in?.duration_ms || 0);
  const limitRight = Math.max(cur.transition_out?.duration_ms || 0, next?.transition_in?.duration_ms || 0);
  const lower = prev ? prev.timeline_start_ms + prev.duration_ms - limitLeft : 0;
  const upper = next ? next.timeline_start_ms + limitRight - dur : Number.MAX_SAFE_INTEGER;
  return lower > upper ? [curStart, curStart] : [Math.max(0, lower), upper];
}

export function trimRange(track: TrackLike | undefined, clipId: string, side: 'l' | 'r', clip: ClipLike): {minStart: number; maxStart: number; minDur: number; maxDur: number} {
  const none = {minStart: clip.timeline_start_ms, maxStart: clip.timeline_start_ms, minDur: clip.duration_ms, maxDur: clip.duration_ms};
  if (!track) return none;
  const clips = [...(track.clips || [])].sort((a, b) => a.timeline_start_ms - b.timeline_start_ms);
  const idx = clips.findIndex(c => c.id === clipId);
  if (idx < 0) return none;
  const prev = clips[idx - 1];
  const next = clips[idx + 1];
  const limitLeft = Math.max(prev?.transition_out?.duration_ms || 0, clip.transition_in?.duration_ms || 0);
  const limitRight = Math.max(clip.transition_out?.duration_ms || 0, next?.transition_in?.duration_ms || 0);
  const end = clip.timeline_start_ms + clip.duration_ms;
  if (side === 'l') {
    return {
      minStart: prev ? Math.max(0, prev.timeline_start_ms + prev.duration_ms - limitLeft) : 0,
      maxStart: end - MIN_DUR,
      minDur: MIN_DUR,
      maxDur: end - (prev ? Math.max(0, prev.timeline_start_ms + prev.duration_ms - limitLeft) : 0),
    };
  }
  return {
    minStart: clip.timeline_start_ms,
    maxStart: clip.timeline_start_ms,
    minDur: MIN_DUR,
    maxDur: next ? Math.max(MIN_DUR, next.timeline_start_ms + limitRight - clip.timeline_start_ms) : Number.MAX_SAFE_INTEGER,
  };
}

type DragState = {
  trackId: string;
  clipId: string;
  mode: 'move' | 'trim-l' | 'trim-r';
  originStart: number;
  originDur: number;
  start: number;
  dur: number;
  moved: boolean;
} | null;

export default function Timeline({
  project, playhead, playing, selected, thumbs, onSeek, onSelect, onMoveClip, onTrimClip, scrollerRef,
}: {
  project: any;
  playhead: number;
  playing: boolean;
  selected: SelRef;
  thumbs: Record<string, string>;
  onSeek: (t: number) => void;
  onSelect: (sel: SelRef) => void;
  onMoveClip: (trackId: string, clipId: string, startMs: number) => void;
  onTrimClip: (trackId: string, clipId: string, patch: {timeline_start_ms?: number; duration_ms?: number}) => void;
  scrollerRef: {current: {scrollToTime: (t: number, animate?: boolean) => void} | null};
}) {
  const [px, setPx] = useState(0.12);
  const [vw, setVw] = useState(0);
  const [drag, setDrag] = useState<DragState>(null);
  const dragRef = useRef<DragState>(null);
  const scrollRef = useRef<ScrollView>(null);
  const pxRef = useRef(px);
  pxRef.current = px;
  const playheadRef = useRef(playhead);
  playheadRef.current = playhead;
  const playingRef = useRef(playing);
  playingRef.current = playing;
  const scrubbing = useRef(false);
  const selfScrollUntil = useRef(0);
  const pinch = useRef<{dist: number; px: number} | null>(null);

  const totalDur = useMemo(() => {
    let max = 8000;
    for (const tr of project?.tracks || []) for (const c of tr.clips || []) {
      max = Math.max(max, c.timeline_start_ms + c.duration_ms);
    }
    return max;
  }, [project]);

  const lanes = useMemo(() => {
    const tracks: TrackLike[] = project?.tracks || [];
    const known = (['text', 'overlay', 'video', 'audio'] as const)
      .map(type => ({type, track: tracks.find(x => x.type === type)}))
      .filter((x): x is {type: 'text' | 'overlay' | 'video' | 'audio'; track: TrackLike} => !!x.track);
    const extra = tracks.filter(x => !known.some(k => k.track === x) && (x.clips || []).length > 0);
    return [...known.map(k => k.track), ...extra];
  }, [project]);

  const pad = vw / 2;
  const contentWidth = vw > 0 ? pad + totalDur * px + pad : 1;
  const laneH = (type: string) => (type === 'video' ? 58 : type === 'audio' ? 40 : 34);
  const lanesRef = useRef(lanes);
  lanesRef.current = lanes;

  const scrollToTime = useCallback((t: number, animate = false) => {
    selfScrollUntil.current = Date.now() + 80;
    scrollRef.current?.scrollTo({x: Math.max(0, t * pxRef.current), y: 0, animated: animate});
  }, []);
  useEffect(() => {
    scrollerRef.current = {scrollToTime};
    return () => { scrollerRef.current = null; };
  }, [scrollerRef, scrollToTime]);
  useEffect(() => {
    // Yakınlaştırma sonrası oynatıcıyı merkezde tut.
    selfScrollUntil.current = Date.now() + 80;
    scrollRef.current?.scrollTo({x: Math.max(0, playheadRef.current * px), y: 0, animated: false});
  }, [px]);

  useEffect(() => { dragRef.current = drag; }, [drag]);

  const beginDrag = useCallback((trackId: string, clipId: string, mode: 'move' | 'trim-l' | 'trim-r', track: TrackLike, clip: ClipLike, _pageX: number) => {
    const next: DragState = {
      trackId, clipId, mode, originStart: clip.timeline_start_ms, originDur: clip.duration_ms,
      start: clip.timeline_start_ms, dur: clip.duration_ms, moved: false,
    };
    dragRef.current = next;
    setDrag(next);
  }, []);

  function updateDrag(trackId: string, clipId: string, mode: 'move' | 'trim-l' | 'trim-r', dxMs: number) {
    const d = dragRef.current;
    if (!d || d.trackId !== trackId || d.clipId !== clipId || d.mode !== mode) return;
    const track = lanesRef.current.find(x => x.id === trackId);
    const clip = track?.clips.find(c => c.id === clipId);
    if (!track || !clip) return;
    let start = d.originStart;
    let dur = d.originDur;
    if (mode === 'move') {
      const [lo, hi] = moveRange(track, clipId, d.originDur, d.originStart);
      start = d.originStart + dxMs;
      // Yakalanma: 0, mevcut konum, komşu kenarları ve oynatıcı hizası.
      const cands = [0, d.originStart, playheadRef.current];
      const sorted = [...track.clips].sort((a, b) => a.timeline_start_ms - b.timeline_start_ms);
      const idx = sorted.findIndex(c => c.id === clipId);
      if (idx > 0 && sorted[idx - 1]) cands.push(sorted[idx - 1]!.timeline_start_ms + sorted[idx - 1]!.duration_ms);
      if (idx < sorted.length - 1 && sorted[idx + 1]) cands.push(sorted[idx + 1]!.timeline_start_ms - d.originDur);
      for (const c of cands) {
        if (Math.abs((d.originStart + dxMs) - c) * pxRef.current < SNAP_PX) { start = c; break; }
      }
      start = Math.min(hi, Math.max(lo, Math.round(start)));
    } else if (mode === 'trim-l') {
      const r = trimRange(track, clipId, 'l', clip);
      start = Math.min(r.maxStart, Math.max(r.minStart, Math.round(d.originStart + dxMs)));
      dur = d.originDur + (d.originStart - start);
    } else {
      const r = trimRange(track, clipId, 'r', clip);
      dur = Math.min(r.maxDur, Math.max(r.minDur, Math.round(d.originDur + dxMs)));
    }
    const next: DragState = {...d, start, dur, moved: true};
    dragRef.current = next;
    setDrag(next);
  }
  const endDrag = useCallback(() => {
    const d = dragRef.current;
    dragRef.current = null;
    setDrag(null);
    if (!d || !d.moved) return;
    if (d.mode === 'move') onMoveClip(d.trackId, d.clipId, d.start);
    else if (d.mode === 'trim-l') onTrimClip(d.trackId, d.clipId, {timeline_start_ms: d.start, duration_ms: d.dur});
    else onTrimClip(d.trackId, d.clipId, {duration_ms: d.dur});
  }, [onMoveClip, onTrimClip]);

  const updateDragStable = useCallback(updateDrag, []);

  // İki parmakla yakınlaştırma: capture fazında ScrollView'den önce yakala.
  const pinchResponder = useRef(PanResponder.create({
    onStartShouldSetPanResponderCapture: (e) => e.nativeEvent.touches.length >= 2,
    onPanResponderGrant: (e) => {
      const [a, b] = [e.nativeEvent.touches[0], e.nativeEvent.touches[1]];
      pinch.current = {dist: Math.abs(a.pageX - b.pageX) + Math.abs(a.pageY - b.pageY), px: pxRef.current};
    },
    onPanResponderMove: (e) => {
      if (!pinch.current || e.nativeEvent.touches.length < 2) return;
      const [a, b] = [e.nativeEvent.touches[0], e.nativeEvent.touches[1]];
      const dist = Math.abs(a.pageX - b.pageX) + Math.abs(a.pageY - b.pageY);
      const ratio = dist / Math.max(1, pinch.current.dist);
      setPx(Math.min(0.6, Math.max(0.02, pinch.current.px * ratio)));
    },
    onPanResponderRelease: () => { pinch.current = null; },
  })).current;

  function zoom(factor: number) {
    setPx(p => Math.min(0.6, Math.max(0.02, p * factor)));
  }

  const onScroll = (e: any) => {
    if (Date.now() < selfScrollUntil.current) return;
    if (playingRef.current || !scrubbing.current) return;
    const t = Math.max(0, Math.round(e.nativeEvent.contentOffset.x / pxRef.current));
    onSeek(t);
  };

  const findClip = (trackId: string, clipId: string) => {
    const tr = (project?.tracks || []).find((x: TrackLike) => x.id === trackId);
    return tr?.clips?.find((c: ClipLike) => c.id === clipId);
  };
  const selClip = selected ? findClip(selected.trackId, selected.clipId) : null;

  return (
    <View style={S.wrap}>
      <View style={S.headRow}>
        <Text style={S.timeLabel}>{fmtTime(playhead)} <Text style={{color: T.faint}}>/ {fmtTime(totalDur)}</Text></Text>
        <View style={{flexDirection: 'row', gap: 8, alignItems: 'center'}}>
          {drag ? <Text style={S.dragHint}>{drag.mode === 'move' ? 'taşınıyor' : 'kırpılıyor'} · bırakınca uygulanır</Text> : null}
          <TouchableOpacity style={S.zoomBtn} onPress={() => zoom(0.8)} accessibilityLabel="Uzaklaştır">
            <Icon name="minus" size={13} color={T.dim} />
          </TouchableOpacity>
          <TouchableOpacity style={S.zoomBtn} onPress={() => zoom(1.25)} accessibilityLabel="Yakınlaştır">
            <Icon name="plus" size={13} color={T.dim} />
          </TouchableOpacity>
        </View>
      </View>
      <View style={{flex: 1}} onLayout={e => setVw(e.nativeEvent.layout.width)}>
        <View style={{flex: 1, overflow: 'hidden'}} {...pinchResponder.panHandlers}>
          <ScrollView
            horizontal
            ref={scrollRef}
            scrollEventThrottle={16}
            showsHorizontalScrollIndicator={false}
            onScrollBeginDrag={() => { scrubbing.current = true; }}
            onScroll={onScroll}
            onMomentumScrollEnd={() => { scrubbing.current = false; }}
            onScrollEndDrag={() => { scrubbing.current = false; }}>
            <View style={{width: contentWidth}}>
              <Ruler totalDur={totalDur} px={px} pad={pad} />
              {lanes.map(track => (
                <Lane key={track.id} track={track} px={px} pad={pad} height={laneH(track.type)}
                  selected={selected} drag={drag} thumbs={thumbs}
                  onSelect={onSelect}
                  onBegin={beginDrag} onUpdate={updateDragStable} onEnd={endDrag} />
              ))}
              <View style={{height: 10}} />
            </View>
          </ScrollView>
          {vw > 0 && (
            <View pointerEvents="none" style={[S.playheadLine, {left: vw / 2 - 1}]}>
              <View style={S.playheadCap} />
            </View>
          )}
        </View>
      </View>
      {selClip ? (
        <View style={S.selInfo}>
          <Text style={S.selInfoText} numberOfLines={1}>
            {selClip.kind === 'text' ? selClip.text?.content : (selClip.id)}
          </Text>
          <Text style={S.selInfoTime}>{fmtTime(selClip.duration_ms)}</Text>
        </View>
      ) : (
        <View style={S.selInfo}>
          <Text style={[S.selInfoText, {color: T.faint}]}>Klip seçmek için dokun · taşımak için sürükle · kenarlardan kırp</Text>
        </View>
      )}
    </View>
  );
}

function Ruler({totalDur, px, pad}: {totalDur: number; px: number; pad: number}) {
  const secPx = px * 1000;
  const stepMs = secPx >= 130 ? 1000 : secPx >= 65 ? 2000 : secPx >= 26 ? 5000 : 10000;
  const minorMs = stepMs / 2;
  const ticks: number[] = [];
  for (let t = 0; t <= totalDur + stepMs; t += minorMs) ticks.push(t);
  return (
    <View style={[S.ruler, {height: 26}]}>
      {ticks.map(t => {
        const major = t % stepMs === 0;
        return (
          <View key={t} style={[S.tick, major && S.tickMajor, {left: pad + t * px}]}>
            {major && <Text style={S.tickLabel}>{fmtTime(t)}</Text>}
          </View>
        );
      })}
    </View>
  );
}

const Lane = React.memo(function Lane({
  track, px, pad, height, selected, drag, thumbs, onSelect, onBegin, onUpdate, onEnd,
}: {
  track: TrackLike;
  px: number;
  pad: number;
  height: number;
  selected: SelRef;
  drag: DragState;
  thumbs: Record<string, string>;
  onSelect: (sel: SelRef) => void;
  onBegin: (trackId: string, clipId: string, mode: 'move' | 'trim-l' | 'trim-r', track: TrackLike, clip: ClipLike, pageX: number) => void;
  onUpdate: (trackId: string, clipId: string, mode: 'move' | 'trim-l' | 'trim-r', dxMs: number) => void;
  onEnd: () => void;
}) {
  return (
    <View style={[S.lane, {height}]}>
      {pad > 46 && (
        <View style={S.laneLabel}>
          <Text style={S.laneLabelText}>{laneTitle(track.type)}</Text>
        </View>
      )}
      <View style={[S.laneBody, {left: pad}]}>
        {(track.clips || []).map(clip => (
          <TimelineClip key={clip.id} track={track} clip={clip} px={px} height={height}
            isSelected={selected?.clipId === clip.id}
            ghost={drag?.clipId === clip.id ? {start: drag.start, dur: drag.dur, active: !!drag.moved || !!drag} : null}
            thumb={clip.asset_id ? thumbs[clip.asset_id] : undefined}
            onSelect={onSelect} onBegin={onBegin} onUpdate={onUpdate} onEnd={onEnd} />
        ))}
        {(track.clips || []).length === 0 && (
          <View style={[S.emptyLane]}><Text style={S.emptyLaneText}>{laneHint(track.type)}</Text></View>
        )}
      </View>
    </View>
  );
});

const TimelineClip = React.memo(function TimelineClip({
  track, clip, px, height, isSelected, ghost, thumb, onSelect, onBegin, onUpdate, onEnd,
}: {
  track: TrackLike;
  clip: ClipLike;
  px: number;
  height: number;
  isSelected: boolean;
  ghost: {start: number; dur: number; active: boolean} | null;
  thumb?: string;
  onSelect: (sel: SelRef) => void;
  onBegin: (trackId: string, clipId: string, mode: 'move' | 'trim-l' | 'trim-r', track: TrackLike, clip: ClipLike, pageX: number) => void;
  onUpdate: (trackId: string, clipId: string, mode: 'move' | 'trim-l' | 'trim-r', dxMs: number) => void;
  onEnd: () => void;
}) {
  const info = useRef({pageX: 0, mode: 'move' as 'move' | 'trim-l' | 'trim-r'});
  const propsRef = useRef({track, clip, px});
  propsRef.current = {track, clip, px};

  const shown = ghost ?? {start: clip.timeline_start_ms, dur: clip.duration_ms, active: false};
  const isAudio = track.type === 'audio' || clip.kind === 'audio';
  const isText = clip.kind === 'text';

  const body = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: (_e, g) => Math.abs(g.dx) > 3 || Math.abs(g.dy) > 3,
    onPanResponderGrant: (e) => {
      const p = propsRef.current;
      onSelect({trackId: p.track.id, clipId: p.clip.id});
      info.current = {pageX: e.nativeEvent.pageX, mode: 'move'};
      p_track_onBegin(p, e.nativeEvent.pageX, 'move');
    },
    onPanResponderMove: (e) => {
      const p = propsRef.current;
      const dxMs = (e.nativeEvent.pageX - info.current.pageX) / p.px;
      onUpdate(p.track.id, p.clip.id, 'move', dxMs);
    },
    onPanResponderRelease: () => { onEnd(); },
    onPanResponderTerminate: () => { onEnd(); },
  })).current;

  function p_track_onBegin(p: {track: TrackLike; clip: ClipLike}, pageX: number, mode: 'move' | 'trim-l' | 'trim-r') {
    onBegin(p.track.id, p.clip.id, mode, p.track, p.clip, pageX);
  }
  const trimL = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderGrant: (e) => {
      info.current = {pageX: e.nativeEvent.pageX, mode: 'trim-l'};
      p_track_onBegin(propsRef.current, e.nativeEvent.pageX, 'trim-l');
    },
    onPanResponderMove: (e) => {
      const p = propsRef.current;
      onUpdate(p.track.id, p.clip.id, 'trim-l', (e.nativeEvent.pageX - info.current.pageX) / p.px);
    },
    onPanResponderRelease: () => { onEnd(); },
    onPanResponderTerminate: () => { onEnd(); },
  })).current;
  const trimR = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderGrant: (e) => {
      info.current = {pageX: e.nativeEvent.pageX, mode: 'trim-r'};
      p_track_onBegin(propsRef.current, e.nativeEvent.pageX, 'trim-r');
    },
    onPanResponderMove: (e) => {
      const p = propsRef.current;
      onUpdate(p.track.id, p.clip.id, 'trim-r', (e.nativeEvent.pageX - info.current.pageX) / p.px);
    },
    onPanResponderRelease: () => { onEnd(); },
    onPanResponderTerminate: () => { onEnd(); },
  })).current;

  const left = shown.start * px;
  const width = Math.max(3, shown.dur * px);
  const label = isText ? (clip.text?.content || 'Yazı') : clip.id.slice(0, 10);
  const color = isAudio ? S.clipAudio : isText ? S.clipText : S.clipVideo;

  return (
    <View style={[S.clip, color, {left, width, height: height - 8},
      isSelected && S.clipSelected, shown.active && S.clipDragging]}>
      {isAudio ? <WaveBars id={clip.id} /> : thumb ? (
        <Image source={{uri: thumb}} style={StyleSheet.absoluteFill} resizeMode="cover" />
      ) : null}
      <View style={S.clipShade} pointerEvents="none" />
      <View style={S.clipInner} pointerEvents="box-none">
        <View style={S.clipBody} {...body.panHandlers}>
          {isAudio ? <Icon name="music" size={11} color={T.purple} style={{opacity: 0.9}} /> : null}
          <Text style={S.clipLabel} numberOfLines={1}>{label}</Text>
        </View>
        {isSelected && (
          <View style={[S.handle, {left: -7}]} {...trimL.panHandlers}>
            <View style={S.handleBar} />
          </View>
        )}
        {isSelected && (
          <View style={[S.handle, {right: -7}]} {...trimR.panHandlers}>
            <View style={S.handleBar} />
          </View>
        )}
      </View>
      {!isAudio && (clip.transition_out?.duration_ms || 0) > 0 ? (
        <View style={[S.trFade, {right: 0, width: Math.min(width / 2, (clip.transition_out?.duration_ms || 0) * px)}]} pointerEvents="none" />
      ) : null}
      {!isAudio && (clip.transition_in?.duration_ms || 0) > 0 ? (
        <View style={[S.trFade, {left: 0, width: Math.min(width / 2, (clip.transition_in?.duration_ms || 0) * px)}]} pointerEvents="none" />
      ) : null}
    </View>
  );
});

function WaveBars({id}: {id: string}) {
  const bars = useMemo(() => {
    let h = 0;
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    return Array.from({length: 26}, () => {
      h = (h * 1103515245 + 12345) >>> 0;
      return 0.25 + ((h >>> 16) % 1000) / 1000 * 0.75;
    });
  }, [id]);
  return (
    <View style={S.wave} pointerEvents="none">
      {bars.map(b => <View style={[S.waveBar, {height: `${Math.round(b * 100)}%`}]} />)}
    </View>
  );
}

function laneTitle(type: string): string {
  return ({text: 'YAZI', overlay: 'KATMAN', video: 'VİDEO', audio: 'SES'} as Record<string, string>)[type] || type.toUpperCase();
}
function laneHint(type: string): string {
  return ({text: 'yazı eklemek için T panelini kullan', overlay: 'katman klipleri burada', video: 'medya eklemek için Medya panelini kullan', audio: 'müzik eklemek için Ses panelini kullan'} as Record<string, string>)[type] || '';
}

const S = StyleSheet.create({
  wrap: {backgroundColor: T.bg, borderTopWidth: 1, borderTopColor: T.lineSoft, borderBottomWidth: 1, borderBottomColor: T.lineSoft},
  headRow: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, paddingVertical: 6},
  timeLabel: {color: T.text, fontSize: 13, fontWeight: '800', fontVariant: ['tabular-nums']},
  dragHint: {color: T.accent2, fontSize: 10, fontWeight: '700'},
  zoomBtn: {width: 26, height: 26, borderRadius: 8, backgroundColor: T.surface2, borderWidth: 1, borderColor: T.line, alignItems: 'center', justifyContent: 'center'},
  ruler: {position: 'relative', backgroundColor: T.bg},
  tick: {position: 'absolute', top: 17, width: 1, height: 5, backgroundColor: T.line},
  tickMajor: {top: 12, height: 10, backgroundColor: T.surface3},
  tickLabel: {position: 'absolute', top: -13, left: 3, color: T.faint, fontSize: 9, fontVariant: ['tabular-nums']},
  lane: {position: 'relative', marginBottom: 3},
  laneLabel: {position: 'absolute', left: 6, top: 0, bottom: 0, justifyContent: 'center', zIndex: 2},
  laneLabelText: {color: T.faint, fontSize: 8, fontWeight: '800', letterSpacing: 0.8},
  laneBody: {position: 'absolute', top: 0, bottom: 0, right: 0},
  emptyLane: {position: 'absolute', left: 0, top: 3, bottom: 3, right: 12, borderRadius: 6,
    borderWidth: 1, borderStyle: 'dashed', borderColor: T.lineSoft, alignItems: 'center', justifyContent: 'center'},
  emptyLaneText: {color: T.faint, fontSize: 9},
  clip: {position: 'absolute', top: 4, borderRadius: 6, overflow: 'visible', borderWidth: 1},
  clipVideo: {backgroundColor: '#1d3a54', borderColor: '#2f6793'},
  clipText: {backgroundColor: '#4a3a17', borderColor: T.accent2},
  clipAudio: {backgroundColor: '#2a2340', borderColor: T.purple},
  clipSelected: {borderColor: '#ffffff', borderWidth: 2},
  clipDragging: {shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 8, elevation: 6, opacity: 0.92},
  clipShade: {...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.18)', borderRadius: 6},
  clipInner: {...StyleSheet.absoluteFillObject},
  clipBody: {flex: 1, flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 5, overflow: 'hidden', borderRadius: 6},
  clipLabel: {color: '#eef2fa', fontSize: 9, fontWeight: '700'},
  handle: {position: 'absolute', top: -3, bottom: -3, width: 20, alignItems: 'center', justifyContent: 'center'},
  handleBar: {width: 8, height: '100%', borderRadius: 5, backgroundColor: '#ffffff'},
  trFade: {position: 'absolute', top: 0, bottom: 0, backgroundColor: 'rgba(76,195,255,0.20)',
    borderLeftWidth: 1, borderRightWidth: 1, borderColor: 'rgba(76,195,255,0.45)'},
  wave: {position: 'absolute', left: 6, right: 6, top: 4, bottom: 4, flexDirection: 'row', alignItems: 'center', gap: 2, opacity: 0.85},
  waveBar: {flex: 1, backgroundColor: T.purple, borderRadius: 1, minHeight: 2},
  playheadLine: {position: 'absolute', top: 0, bottom: 0, width: 2, backgroundColor: T.accent2},
  playheadCap: {position: 'absolute', top: 0, left: -5, width: 12, height: 12, borderRadius: 3, backgroundColor: T.accent2},
  selInfo: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, paddingVertical: 5, backgroundColor: T.surface},
  selInfoText: {color: T.dim, fontSize: 11, flex: 1},
  selInfoTime: {color: T.text, fontSize: 11, fontWeight: '700', fontVariant: ['tabular-nums']},
});
