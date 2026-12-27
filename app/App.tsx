import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  ActivityIndicator, ScrollView,
  Image as PreviewImage, Text, TouchableOpacity, useWindowDimensions, View,
} from 'react-native';
import Icon from './src/Icon';
import Timeline, {SelRef} from './src/Timeline';
import {ToolButton} from './src/ui';
import {T, fmtTime} from './src/theme';
import {call, sendOps, op, maxEndOf, Clip, Track, Project, Cap, OpLogItem, CatalogItem, SheetKey} from './src/engine';
import {useBridge} from './src/useBridge';
import {S} from './src/styles';
import EditSheet from './src/sheets/EditSheet';
import MediaSheet from './src/sheets/MediaSheet';
import AudioSheet from './src/sheets/AudioSheet';
import TextSheet from './src/sheets/TextSheet';
import TransitionSheet from './src/sheets/TransitionSheet';
import EffectsSheet from './src/sheets/EffectsSheet';
import ExportSheet from './src/sheets/ExportSheet';
import AiSheet from './src/sheets/AiSheet';

export {call};

export default function App() {
  const {width, height} = useWindowDimensions();
  const compact = height < 620;
  const [project, setProject] = useState<Project | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [playhead, setPlayhead] = useState(1500);
  const [playing, setPlaying] = useState(false);
  const [sheet, setSheet] = useState<SheetKey>(null);
  const [selected, setSelected] = useState<SelRef>(null);
  const [opLog, setOpLog] = useState<OpLogItem[]>([]);
  const [cap, setCap] = useState<Cap | null>(null);
  const [catalog, setCatalog] = useState<CatalogItem[]>([]);
  const [exportJob, setExportJob] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('Hazır');
  const [thumbs, setThumbs] = useState<Record<string, string>>({});
  const [fps, setFps] = useState(24);
  const [effectQuery, setEffectQuery] = useState('');
  const [effectCat, setEffectCat] = useState<string | null>(null);
  const [transitionWhen, setTransitionWhen] = useState<'in' | 'out'>('out');
  const [transitionDur, setTransitionDur] = useState(600);
  const [textDraft, setTextDraft] = useState('ClipMcp · AI ile düzenlendi');
  const [textSize, setTextSize] = useState(42);
  const [textColor, setTextColor] = useState('#FFFFFF');
  const [textDur, setTextDur] = useState(2500);

  const playTimer = useRef<any>(null);
  const tickCount = useRef(0);
  const playheadRef = useRef(playhead);
  playheadRef.current = playhead;
  const projectRef = useRef(project);
  projectRef.current = project;
  const audioActive = useRef<string | null>(null);
  const audioUnsupported = useRef(false);
  const thumbsUnsupported = useRef(false);
  const thumbsRef = useRef(thumbs);
  thumbsRef.current = thumbs;
  const scrollerRef = useRef<{scrollToTime: (t: number, animate?: boolean) => void} | null>(null);

  const refresh = useCallback(async () => {
    const [p, l, c] = await Promise.all([
      call<Project>('getProjectState'),
      call<OpLogItem[]>('getOpLog', 25),
      call<Cap>('getCapabilities'),
    ]);
    setProject(p); setOpLog(l); setCap(c);
    return p;
  }, []);

  const renderPreview = useCallback(async (t: number) => {
    try {
      const res = await call<any>('getFrames', JSON.stringify([Math.round(t)]), 480);
      const f = res.frames?.[0];
      if (f?.png_base64) setPreview(`data:image/png;base64,${f.png_base64}`);
    } catch (e: any) { setStatus(e.message); }
  }, []);

  /** Oynatıcı konumundaki ses klibi (müzik) — önizleme sesi için. */
  const activeAudioAt = useCallback((t: number) => {
    const p = projectRef.current;
    if (!p) return null;
    for (const tr of p.tracks || []) {
      if (tr.type !== 'audio') continue;
      for (const c of tr.clips || []) {
        const s = c.timeline_start_ms ?? 0;
        const d = c.duration_ms ?? 0;
        if (t >= s && t < s + d && c.asset_id) {
          return {assetId: c.asset_id as string, local: t - s, volume: typeof c.volume === 'number' ? c.volume : 1};
        }
      }
    }
    return null;
  }, []);

  const stopAudioPreview = useCallback(() => {
    if (audioActive.current === null) return;
    audioActive.current = null;
    if (audioUnsupported.current) return;
    call('stopAudioPreview').catch(() => { audioUnsupported.current = true; });
  }, []);

  const syncAudioPreview = useCallback((t: number) => {
    if (audioUnsupported.current) return;
    const a = activeAudioAt(t);
    const id = a?.assetId ?? null;
    if (id === audioActive.current) return;
    audioActive.current = id;
    if (!a) { call('stopAudioPreview').catch(() => { audioUnsupported.current = true; }); return; }
    call('previewAudio', a.assetId, Math.round(a.local), a.volume).catch(() => {
      audioUnsupported.current = true;
      audioActive.current = null;
    });
  }, [activeAudioAt]);

  /** Varlık thumbnail'ları (klip şeridi ve medya kütüphanesi için). */
  useEffect(() => {
    if (thumbsUnsupported.current || !project) return;
    const assets: any[] = (project.assets || []).filter((a: any) =>
      (a.type === 'video' || a.type === 'image') && !thumbsRef.current[a.id]);
    if (assets.length === 0) return;
    let cancelled = false;
    (async () => {
      for (const a of assets) {
        if (cancelled || thumbsUnsupported.current) return;
        try {
          const r = await call<any>('getAssetThumbnail', a.id, Math.round((a.duration_ms || 0) / 2), 160);
          if (!cancelled && r?.jpeg_base64) {
            const uri = `data:image/jpeg;base64,${r.jpeg_base64}`;
            setThumbs(prev => ({...prev, [a.id]: uri}));
          }
        } catch {
          thumbsUnsupported.current = true;
        }
      }
    })();
    return () => { cancelled = true; };
  }, [project]);

  useEffect(() => {
    (async () => {
      try {
        await call('initProject', JSON.stringify({reset_demo: false}));
        await refresh();
        await renderPreview(1500);
        try {
          let raw: CatalogItem[] = [];
          try { raw = await call<CatalogItem[]>('getCatalogIndex'); } catch { raw = [] as any; }
          if (!Array.isArray(raw) || raw.length === 0) raw = await call<CatalogItem[]>('getCatalogSeed');
          setCatalog(Array.isArray(raw) ? raw : []);
        } catch {}
        setStatus('Motor hazır');
      } catch (e: any) { setStatus('Başlatma hatası: ' + e.message); }
    })();
  }, [refresh, renderPreview]);

  useEffect(() => {
    if (!playing) { if (playTimer.current) clearInterval(playTimer.current); return; }
    playTimer.current = setInterval(() => {
      setPlayhead(prev => {
        let dur = 8000;
        for (const tr of projectRef.current?.tracks || []) {
          for (const c of tr.clips || []) dur = Math.max(dur, c.timeline_start_ms + c.duration_ms);
        }
        let next = prev + 100;
        if (next > dur) next = 0;
        tickCount.current += 1;
        scrollerRef.current?.scrollToTime(next);
        syncAudioPreview(next);
        if (tickCount.current % 2 === 0) renderPreview(next);
        return next;
      });
    }, 100);
    return () => { if (playTimer.current) clearInterval(playTimer.current); };
  }, [playing, renderPreview, syncAudioPreview]);

  useEffect(() => {
    if (!playing) stopAudioPreview();
  }, [playing, stopAudioPreview]);

  useEffect(() => {
    if (!sheet || sheet !== 'export' || !exportJob || exportJob.state === 'done' || exportJob.state === 'error') return;
    const id = setInterval(async () => {
      try {
        const s = await call<any>('exportStatus', exportJob.job_id);
        setExportJob((prev: any) => ({...s, job_id: s.job_id ?? prev?.job_id}));
        if (s.state === 'done') setStatus('Export tamamlandı: ' + s.output_path);
      } catch (e: any) { setStatus(e.message); clearInterval(id); }
    }, 500);
    return () => clearInterval(id);
  }, [sheet, exportJob]);

  const seek = useCallback((t: number) => {
    setPlayhead(t);
    scrollerRef.current?.scrollToTime(t);
    renderPreview(t);
  }, [renderPreview]);

  const bridge = useBridge({refresh, renderPreview, setCap, setStatus, playheadRef});
  const {bridgeUrl, setBridgeUrl, bridgeToken, setBridgeToken, bridgeState, bridgeError, approvalNote,
    saveAndConnect, disconnectBridge, clearBridge, manualBackup} = bridge;

  const run = async (fn: () => Promise<any>, okMsg?: string) => {
    setBusy(true);
    try {
      const r = await fn();
      await refresh();
      await renderPreview(playhead);
      if (okMsg) setStatus(okMsg);
      return r;
    } catch (e: any) {
      setStatus(e.message);
      return null;
    } finally { setBusy(false); }
  };

  const selClip = (): Clip | null => {
    if (!selected || !project) return null;
    const tr = project.tracks.find((t: Track) => t.id === selected.trackId);
    return tr?.clips.find((c: Clip) => c.id === selected.clipId) ?? null;
  };
  const selTrack = (): Track | null => {
    if (!selected || !project) return null;
    return project.tracks.find((t: Track) => t.id === selected.trackId) ?? null;
  };

  const totalDur = useMemo(() => {
    let max = 8000;
    for (const tr of project?.tracks || []) for (const c of tr.clips || []) {
      max = Math.max(max, c.timeline_start_ms + c.duration_ms);
    }
    return max;
  }, [project]);

  const assets: any[] = project?.assets || [];
  const audioAssets = assets.filter(a => a.type === 'audio');
  const mediaAssets = assets.filter(a => a.type === 'video' || a.type === 'image');
  const categories = useMemo(() =>
    Array.from(new Set(catalog.map((e: CatalogItem) => e.category).filter(Boolean))), [catalog]);
  const filteredEffects = useMemo(() => {
    const q = effectQuery.trim().toLocaleLowerCase('tr');
    return catalog.filter((e: CatalogItem) =>
      (!effectCat || e.category === effectCat) &&
      (!q || [e.name_tr, e.description_tr, ...(e.keywords_tr || []), ...(e.tags || [])]
        .join(' ').toLocaleLowerCase('tr').includes(q)));
  }, [catalog, effectQuery, effectCat]);

  /** Varlığı zaman çizgisine ekle (video/görsel → video track sonu; ses → ses track sonu). */
  const addAssetToTimeline = (asset: any) => run(async () => {
    const tracks = projectRef.current?.tracks || [];
    if (asset.type === 'audio') {
      let audioTrack = tracks.find((t: Track) => t.type === 'audio');
      const ops: any[] = [];
      if (!audioTrack) {
        ops.push(op('add_track', {track: {id: 'track_a1', type: 'audio', order: 3,
          blend_mode: 'normal', opacity: 1, clips: []}}));
      }
      const trackId = audioTrack?.id || 'track_a1';
      const start = Math.max(maxEndOf(audioTrack), 0);
      ops.push(op('add_clip', {track_id: trackId, clip: {
        id: 'mus_' + Math.random().toString(36).slice(2, 10),
        kind: 'audio', asset_id: asset.id,
        source_in_ms: 0, source_out_ms: Math.max(1, asset.duration_ms || 30000),
        timeline_start_ms: start, duration_ms: Math.max(1, asset.duration_ms || 30000),
        opacity: 1, volume: 1,
      }}));
      await sendOps(ops, 'müzik ekledi: ' + (asset.name || asset.id));
    } else {
      const videoTrack = tracks.find((t: Track) => t.type === 'video') || tracks[0];
      if (!videoTrack) throw new Error('video track bulunamadı');
      const dur = asset.type === 'image' ? 4000 : Math.max(1, asset.duration_ms || 4000);
      await sendOps([op('add_clip', {track_id: videoTrack.id, clip: {
        id: 'clip_' + Math.random().toString(36).slice(2, 10),
        kind: asset.type, asset_id: asset.id,
        source_in_ms: 0, source_out_ms: dur,
        timeline_start_ms: maxEndOf(videoTrack), duration_ms: dur,
        opacity: 1, volume: 1,
      }})], 'klip ekledi: ' + (asset.name || asset.id));
    }
  }, 'Zaman çizgisine eklendi');

  const pickMedia = () => run(async () => {
    const result = await call<any>('pickMedia');
    if (result?.cancelled) { setStatus('Medya seçimi iptal edildi'); return result; }
    setStatus('Medya eklendi');
    return result;
  });

  const openSheet = (key: SheetKey) => { setSheet(key); setStatus('Hazır'); };

  const previewH = Math.min(compact ? 150 : T.previewMax, Math.round(width * 9 / 16));
  const clip = selClip();
  const clipTrack = selTrack();
  const isAudioClip = clip && (clipTrack?.type === 'audio' || clip.kind === 'audio');
  const isTextClip = clip?.kind === 'text';

  const ctx = {
    addAssetToTimeline,
    approvalNote,
    audioAssets,
    bridgeError,
    bridgeState,
    bridgeToken,
    bridgeUrl,
    busy,
    catalog,
    categories,
    clearBridge,
    clip,
    disconnectBridge,
    effectCat,
    effectQuery,
    exportJob,
    filteredEffects,
    fps,
    isAudioClip,
    isTextClip,
    manualBackup,
    mediaAssets,
    opLog,
    pickMedia,
    playhead,
    project,
    run,
    saveAndConnect,
    selected,
    setBridgeToken,
    setBridgeUrl,
    setEffectCat,
    setEffectQuery,
    setExportJob,
    setFps,
    setSelected,
    setSheet,
    setTextColor,
    setTextDraft,
    setTextDur,
    setTextSize,
    setTransitionDur,
    setTransitionWhen,
    sheet,
    textColor,
    textDraft,
    textDur,
    textSize,
    thumbs,
    transitionDur,
    transitionWhen,
    width,
  };

  return (
    <View style={S.root}>
      {/* Üst çubuk */}
      <View style={S.header}>
        <View style={{flex: 1}}>
          <Text style={S.title}>ClipMcp</Text>
          <Text style={S.sub}>v{project?.version ?? '-'} · {cap?.shader_dialect} · {cap?.ms_per_frame_160x90 ?? '?'} ms/kare</Text>
        </View>
        <TouchableOpacity style={S.iconBtn} onPress={() => run(() => call('undo'), 'Geri alındı')} accessibilityLabel="Geri al">
          <Icon name="corner-up-left" size={16} color={T.text} />
        </TouchableOpacity>
        <TouchableOpacity style={S.iconBtn} onPress={() => run(() => call('redo'), 'İleri alındı')} accessibilityLabel="İleri al">
          <Icon name="corner-up-right" size={16} color={T.text} />
        </TouchableOpacity>
        {bridgeState === 'online' && cap?.agent_enabled ? (
          <View style={S.badge}><Icon name="zap" size={11} color={T.ok} /><Text style={[S.badgeTxt, {color: T.ok}]}>AI</Text></View>
        ) : (
          <View style={[S.badge, {backgroundColor: T.surface2}]}><Icon name="zap-off" size={11} color={T.faint} /><Text style={[S.badgeTxt, {color: T.faint}]}>AI</Text></View>
        )}
      </View>

      {/* Önizleme */}
      <TouchableOpacity activeOpacity={1} style={[S.preview, {height: previewH}]} onPress={() => setPlaying(p => !p)}>
        {preview
          ? <PreviewImage source={{uri: preview}} resizeMode="contain" style={{width: '100%', height: '100%'}} />
          : <Text style={S.previewEmpty}>Önizleme oluşturuluyor…</Text>}
        <View style={S.previewOverlay} pointerEvents="none">
          <Text style={S.timeTxt}>{fmtTime(playhead)} / {fmtTime(totalDur)}</Text>
        </View>
        {!playing && (
          <View style={S.playOverlay} pointerEvents="none">
            <View style={S.playCircle}><Icon name="play" size={22} color="#fff" /></View>
          </View>
        )}
      </TouchableOpacity>

      {/* Oynatma çubuğu */}
      <View style={S.transport}>
        <TouchableOpacity style={S.playBtn} onPress={() => setPlaying(p => !p)}>
          <Icon name={playing ? 'pause' : 'play'} size={19} color="#06121c" />
        </TouchableOpacity>
        <TouchableOpacity style={S.tBtn} onPress={() => seek(0)} accessibilityLabel="Başa al">
          <Icon name="skip-back" size={15} color={T.dim} />
        </TouchableOpacity>
        <TouchableOpacity style={S.tBtn} onPress={() => seek(Math.max(0, playhead - 500))}>
          <Text style={S.tBtnTxt}>−0.5s</Text>
        </TouchableOpacity>
        <TouchableOpacity style={S.tBtn} onPress={() => seek(Math.min(totalDur, playhead + 500))}>
          <Text style={S.tBtnTxt}>+0.5s</Text>
        </TouchableOpacity>
        <View style={{flex: 1}} />
        <Text style={S.statusInline} numberOfLines={1}>{status}</Text>
      </View>

      {/* Zaman çizelgesi */}
      <Timeline
        project={project}
        playhead={playhead}
        playing={playing}
        selected={selected}
        thumbs={thumbs}
        onSeek={seek}
        onSelect={setSelected}
        onMoveClip={(trackId, clipId, startMs) => run(
          () => sendOps([op('move', {track_id: trackId, clip_id: clipId, timeline_start_ms: startMs})], 'klibi taşıdı'),
          'Klip taşındı')}
        onTrimClip={(trackId, clipId, patch) => run(
          () => sendOps([op('trim', {track_id: trackId, clip_id: clipId, ...patch})], 'klibi kırpıldı'),
          'Klip kırpıldı')}
        scrollerRef={scrollerRef}
      />

      {/* Araç rayı */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={S.rail}
        contentContainerStyle={S.railContent}>
        <ToolButton icon="sliders" label="Düzenle" onPress={() => openSheet('edit')} />
        <ToolButton icon="film" label="Medya" onPress={() => openSheet('media')} />
        <ToolButton icon="music" label="Ses" tint={T.purple} onPress={() => openSheet('audio')} />
        <ToolButton icon="type" label="Yazı" tint={T.accent2} onPress={() => openSheet('text')} />
        <ToolButton icon="repeat" label="Geçiş" onPress={() => openSheet('transition')} />
        <ToolButton icon="droplet" label="Efekt" onPress={() => openSheet('effects')} />
        <ToolButton icon="download" label="Export" tint={T.ok} onPress={() => openSheet('export')} />
        <ToolButton icon="zap" label="AI / Köprü" tint={T.accent} onPress={() => openSheet('ai')} />
      </ScrollView>

      {busy && <View style={S.busyBar}><ActivityIndicator size="small" color={T.accent} /></View>}

      {/* Paneller */}
      <EditSheet c={ctx} />
      <MediaSheet c={ctx} />
      <AudioSheet c={ctx} />
      <TextSheet c={ctx} />
      <TransitionSheet c={ctx} />
      <EffectsSheet c={ctx} />
      <ExportSheet c={ctx} />
      <AiSheet c={ctx} />
    </View>
  );
}
