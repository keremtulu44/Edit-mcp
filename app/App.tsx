import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  ActivityIndicator, Alert, AppState, NativeModules, ScrollView,
  Image as PreviewImage, StyleSheet, Text, TextInput, TouchableOpacity,
  useWindowDimensions, View,
} from 'react-native';
import {bridgeHeaders, bridgeSocketUrl, executeBridgeMessage, mutatesProject, needsApproval, normalizeBridgeUrl, validateBridgeToken} from './bridge';
import Icon from './src/Icon';
import Timeline, {SelRef} from './src/Timeline';
import {Btn, Chip, ChipRow, Note, SectionTitle, Sheet, Slider, ToolButton, U} from './src/ui';
import {T, fmtTime} from './src/theme';

const engine = () => NativeModules.EditorEngine;
export const call = async <T,>(fn: string, ...args: any[]): Promise<T> => {
  const Engine = engine();
  if (!Engine?.[fn]) throw new Error(`NATIVE_MODULE_UNAVAILABLE: ${fn}`);
  const value = await (Engine as any)[fn](...args);
  if (typeof value !== 'string') return value as T;
  try { return JSON.parse(value) as T; } catch { return value as unknown as T; }
};

type Clip = any; type Track = any; type Project = any;
type Cap = any; type OpLogItem = any; type CatalogItem = any;

type SheetKey = 'edit' | 'media' | 'audio' | 'text' | 'transition' | 'effects' | 'export' | 'ai' | null;

/** Cihaza gömülü geçişler (app assets/shaders) — bunlar gerçek görsel üretir. */
const EMBEDDED_EFFECTS = ['Fade', 'BlockSlide', 'SlideAwayRight', 'DuotoneFade', 'FadeColor', 'FadeGrayscale'];
const TEXT_COLORS = ['#FFFFFF', '#0B0D13', '#FFD166', '#EF476F', '#06D6A0', '#4CC3FF'];

const op = (type: string, extra: Record<string, any> = {}) => ({type, ...extra});

const effectIdOf = (item: CatalogItem) =>
  (item?.source?.file || item?.id || '').split('/').pop()?.replace(/\.(glsl|sksl)$/i, '') || item?.id;

const maxEndOf = (track?: Track) =>
  (track?.clips || []).reduce((m: number, c: Clip) => Math.max(m, c.timeline_start_ms + c.duration_ms), 0);

async function sendOps(ops: any[], summary_tr: string, source = 'insan') {
  const st = await call<any>('getProjectState');
  return call<any>('applyOps', JSON.stringify({
    base_version: st.version, source, summary_tr, ops,
  }));
}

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
  const [bridgeUrl, setBridgeUrl] = useState('');
  const [bridgeToken, setBridgeToken] = useState('');
  const [bridgeState, setBridgeState] = useState<'offline' | 'connecting' | 'online'>('offline');
  const [bridgeError, setBridgeError] = useState('');
  const [approvalNote, setApprovalNote] = useState('');

  const playTimer = useRef<any>(null);
  const tickCount = useRef(0);
  const socket = useRef<any>(null);
  const bridgeConfig = useRef<{url: string; token: string} | null>(null);
  const reconnectTimer = useRef<any>(null);
  const heartbeatTimer = useRef<any>(null);
  const reconnectDelay = useRef(5000);
  const manualDisconnect = useRef(false);
  const appActive = useRef(true);
  const lastPong = useRef(0);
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

  const closeSocket = useCallback(() => {
    if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
    if (heartbeatTimer.current) clearInterval(heartbeatTimer.current);
    reconnectTimer.current = null; heartbeatTimer.current = null;
    if (socket.current) { socket.current.onclose = null; socket.current.close(); socket.current = null; }
  }, []);

  /** WP-3: yıkıcı işler için telefon onay kartı; karar correlation akışına döner. */
  const askApproval = useCallback((payload: any): Promise<boolean> => new Promise(resolve => {
    const summary = String(payload?.summary_tr || 'Yıkıcı işlem');
    const types = Array.isArray(payload?.op_types) ? `\nİşlemler: ${payload.op_types.join(', ')}` : '';
    const affected = typeof payload?.affected_count === 'number' ? `\nEtkilenen: ${payload.affected_count}` : '';
    setApprovalNote('Onay bekleniyor: ' + summary);
    Alert.alert('Onay Gerekli', `${summary}${types}${affected}`, [
      {text: 'Reddet', style: 'cancel', onPress: () => { setApprovalNote('Reddedildi: ' + summary); resolve(false); }},
      {text: 'Onayla', onPress: () => { setApprovalNote('Onaylandı: ' + summary); resolve(true); }},
    ]);
  }), []);

  const connectRef = useRef<(config: {url: string; token: string}) => void>(() => undefined);
  const connectBridge = useCallback((config: {url: string; token: string}) => {
    if (!appActive.current || manualDisconnect.current) return;
    closeSocket();
    setBridgeState('connecting'); setBridgeError('');
    const schedule = () => {
      if (!appActive.current || manualDisconnect.current || reconnectTimer.current) return;
      const delay = reconnectDelay.current;
      reconnectDelay.current = Math.min(30000, delay * 2);
      reconnectTimer.current = setTimeout(() => { reconnectTimer.current = null; connectRef.current(config); }, delay);
    };
    (async () => {
      await call('setAgentEnabled', true);
      const p = await call<Project>('getProjectState');
      if (!appActive.current || manualDisconnect.current) return;
      const ws = new (WebSocket as any)(bridgeSocketUrl(config.url, p.id), undefined, {
        headers: {Authorization: `Bearer ${config.token}`},
      });
      socket.current = ws;
      ws.onopen = () => {
        if (socket.current !== ws) return;
        reconnectDelay.current = 5000; lastPong.current = Date.now(); setBridgeState('online'); setBridgeError('');
        call<Cap>('getCapabilities').then(setCap).catch(() => {});
        heartbeatTimer.current = setInterval(() => {
          if (socket.current !== ws || ws.readyState !== 1) return;
          if (Date.now() - lastPong.current > 65000) { ws.close(); return; }
          ws.send(JSON.stringify({type: 'ping'}));
        }, 25000);
      };
      ws.onerror = (e: any) => {
        if (socket.current !== ws) return;
        setBridgeState('offline');
        setBridgeError('Bağlantı hatası: ' + (e?.message || 'ağ hatası — istek sunucuya ulaşmadı'));
        try { ws.close(); } catch {}
        schedule();
      };
      ws.onclose = (e: any) => {
        if (socket.current !== ws) return;
        if (heartbeatTimer.current) clearInterval(heartbeatTimer.current);
        socket.current = null; setBridgeState('offline');
        setBridgeError(prev => prev || ('Bağlantı kapandı (kod ' + (e?.code ?? '?') + (e?.reason ? ': ' + e.reason : '') + ')'));
        schedule();
      };
      ws.onmessage = async (event: any) => {
        try {
          const msg = JSON.parse(String(event.data));
          if (msg.type === 'pong') { lastPong.current = Date.now(); return; }
          if (!msg.correlation_id || !['op', 'request'].includes(msg.type)) return;
          let result: any;
          try {
            if (msg.type === 'request' && msg.action === 'request_approval') {
              const approved = await askApproval(msg.payload || {});
              result = {approved, reason: approved ? 'user_approved' : 'user_rejected'};
            } else if (msg.type === 'request' && msg.action === 'import_template') {
              const approved = await askApproval({summary_tr: 'Şablon uygulama (proje değişecek)', op_types: ['import_template']});
              if (!approved) { result = {approved: false, reason: 'user_rejected'}; }
              else { result = await call('importTemplate', JSON.stringify(msg.payload || {})); }
            } else if (msg.type === 'request' && msg.action === 'install_shader') {
              const approved = await askApproval({summary_tr: 'Shader kurulumu: ' + (msg.payload?.id || ''), op_types: ['install_shader']});
              if (!approved) { result = {approved: false, reason: 'user_rejected'}; }
              else { result = await call('installShader', JSON.stringify(msg.payload || {})); }
            } else if (msg.type === 'request' && msg.action === 'remove_user_shader') {
              const approved = await askApproval({summary_tr: 'Shader silme: ' + (msg.payload?.id || ''), op_types: ['remove_user_shader']});
              if (!approved) { result = {approved: false, reason: 'user_rejected'}; }
              else { result = await call('removeUserShader', String(msg.payload?.id || '')); }
            } else if (msg.type === 'op' && needsApproval(msg.payload?.ops || []) &&
              typeof msg.payload?.approval_token !== 'string') {
              result = {error: 'APPROVAL_REQUIRED', message: 'Bu paket telefon onayı gerektirir; önce request_approval çağırın.'};
            } else { result = await executeBridgeMessage(msg, call); }
          }
          catch (e: any) { result = {error: e.code || 'ENGINE_ERROR', message: e.message}; }
          if (ws.readyState === 1) ws.send(JSON.stringify({type: msg.type === 'op' ? 'op_result' : 'request_result', correlation_id: msg.correlation_id, result}));
          if (mutatesProject(msg) && !result?.error) { await refresh(); await renderPreview(playheadRef.current); }
        } catch (e: any) { setStatus(e.message); }
      };
    })().catch((e: any) => { setBridgeState('offline'); setBridgeError(e.message); setStatus(e.message); schedule(); });
  }, [closeSocket, refresh, renderPreview, askApproval]);
  connectRef.current = connectBridge;

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const config = await call<{url: string; token: string}>('getBridgeConfig');
        if (!mounted || !config?.url || !config?.token) return;
        const saved = {url: normalizeBridgeUrl(config.url), token: validateBridgeToken(config.token)};
        bridgeConfig.current = saved; setBridgeUrl(saved.url); setBridgeToken(saved.token); connectBridge(saved);
      } catch (e: any) { if (mounted) { setBridgeError(e.message); setStatus('Köprü ayarı okunamadı: ' + e.message); } }
    })();
    const sub = AppState.addEventListener('change', state => {
      appActive.current = state === 'active';
      if (appActive.current) {
        if (bridgeConfig.current && !manualDisconnect.current) connectBridge(bridgeConfig.current);
      } else { closeSocket(); setBridgeState('offline'); }
    });
    return () => { mounted = false; sub?.remove?.(); closeSocket(); };
  }, [closeSocket, connectBridge]);

  const saveAndConnect = async () => {
    try {
      const config = {url: normalizeBridgeUrl(bridgeUrl), token: validateBridgeToken(bridgeToken)};
      await call('saveBridgeConfig', config.url, config.token);
      bridgeConfig.current = config; manualDisconnect.current = false; reconnectDelay.current = 5000;
      setBridgeUrl(config.url); setBridgeToken(config.token); connectBridge(config);
      setStatus('Ayarlar kaydedildi; bağlantı kuruluyor.');
    } catch (e: any) { setBridgeError(e.message); throw e; }
  };

  const disconnectBridge = async () => {
    manualDisconnect.current = true; closeSocket(); setBridgeState('offline');
    await call('takeover'); await refresh(); setStatus('İnsan devraldı; bağlantı kesildi.');
  };

  const clearBridge = async () => {
    manualDisconnect.current = true; closeSocket(); setBridgeState('offline');
    await call('clearBridgeConfig'); bridgeConfig.current = null; setBridgeUrl(''); setBridgeToken('');
    setStatus('Telefon köprü ayarları silindi.');
  };

  const manualBackup = async () => {
    const config = bridgeConfig.current;
    if (!config) throw new Error('Önce Worker adresi ve ortak token kaydedilmeli.');
    const [p, log] = await Promise.all([call<Project>('getProjectState'), call<OpLogItem[]>('getOpLog', 25)]);
    const response = await fetch(`${config.url}/backup`, {method: 'POST', headers: bridgeHeaders(config.token),
      body: JSON.stringify({project_id: p.id, project_json: JSON.stringify(p), version: p.version, op_log: log})});
    const data = await response.json(); if (!response.ok) throw new Error(data.error || 'Yedek gönderilemedi');
    setStatus('Manuel yedek kaydedildi: v' + data.version);
  };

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
      <Sheet title="Klibi Düzenle" subtitle={clip ? `${clip.id} · ${isAudioClip ? 'ses' : isTextClip ? 'yazı' : 'video/görsel'}` : 'Bir klip seç'}
        visible={sheet === 'edit'} onClose={() => setSheet(null)}>
        {clip ? (
          <>
            {!isAudioClip && !isTextClip && (
              <>
                <SectionTitle>Görünüm</SectionTitle>
                <Slider key={'op' + clip.id} label="Opaklık" value={typeof clip.opacity === 'number' ? clip.opacity : 1}
                  min={0} max={1} step={0.05} format={v => `${Math.round(v * 100)}%`}
                  onRelease={v => run(() => sendOps([op('set_opacity', {track_id: selected!.trackId, clip_id: clip.id, value: v})], 'opaklık ayarlandı'))} />
                <Slider key={'sc' + clip.id} label="Ölçek" value={clip.transform?.scale_x ?? 1}
                  min={0.2} max={3} step={0.05} format={v => `${v.toFixed(2)}×`}
                  onRelease={v => run(() => sendOps([op('set_transform', {track_id: selected!.trackId, clip_id: clip.id, scale_x: v, scale_y: v})], 'ölçek ayarlandı'))} />
                <Slider key={'rot' + clip.id} label="Döndürme" value={clip.transform?.rotation ?? 0}
                  min={-180} max={180} step={1} format={v => `${Math.round(v)}°`}
                  onRelease={v => run(() => sendOps([op('set_transform', {track_id: selected!.trackId, clip_id: clip.id, rotation: v})], 'döndürüldü'))} />
                <Slider key={'x' + clip.id} label="X konumu" value={clip.transform?.x ?? 0}
                  min={-640} max={640} step={5} format={v => `${Math.round(v)}`}
                  onRelease={v => run(() => sendOps([op('set_transform', {track_id: selected!.trackId, clip_id: clip.id, x: v})], 'konum ayarlandı'))} />
                <Slider key={'y' + clip.id} label="Y konumu" value={clip.transform?.y ?? 0}
                  min={-360} max={360} step={5} format={v => `${Math.round(v)}`}
                  onRelease={v => run(() => sendOps([op('set_transform', {track_id: selected!.trackId, clip_id: clip.id, y: v})], 'konum ayarlandı'))} />
                <SectionTitle>Maske</SectionTitle>
                <ChipRow>
                  {['none', 'rect', 'ellipse'].map(m => (
                    <Chip key={m} label={m === 'none' ? 'yok' : m === 'rect' ? 'dikdörtgen' : 'elips'}
                      active={clip.mask?.type === m}
                      onPress={() => run(() => sendOps([op('set_mask', {track_id: selected!.trackId, clip_id: clip.id, type: m, feather: clip.mask?.feather ?? 10})], `maske: ${m}`))} />
                  ))}
                </ChipRow>
                <Slider key={'fe' + clip.id} label="Maske yumuşatma" value={clip.mask?.feather ?? 0}
                  min={0} max={40} step={1} format={v => `${Math.round(v)}`}
                  onRelease={v => run(() => sendOps([op('set_mask', {track_id: selected!.trackId, clip_id: clip.id, type: clip.mask?.type ?? 'none', feather: v})], 'maske yumuşatma'))} />
              </>
            )}
            {isAudioClip && (
              <>
                <SectionTitle>Ses</SectionTitle>
                <Slider key={'vol' + clip.id} label="Ses düzeyi" value={typeof clip.volume === 'number' ? clip.volume : 1}
                  min={0} max={2} step={0.05} format={v => `${Math.round(v * 100)}%`}
                  onRelease={v => run(() => sendOps([op('set_volume', {track_id: selected!.trackId, clip_id: clip.id, value: v})], 'ses düzeyi ayarlandı'))} />
                <Note tone="dim">Önizlemede müzik duyulur; MP4 export'a ses karışımı Faz B ile geliyor.</Note>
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
              min={0} max={2} step={0.05} format={v => `${Math.round(v * 100)}%`}
              onRelease={v => run(() => sendOps([op('set_volume', {track_id: selected!.trackId, clip_id: clip.id, value: v})], 'ses düzeyi ayarlandı'))} />
          </>
        )}
        <Note tone="dim">Müzik önizlemede çalar. Export'ta ses karışımı Faz B planında; şimdilik çıktı sessiz kalır.</Note>
      </Sheet>

      <Sheet title="Yazı" subtitle={isTextClip ? 'seçili yazı klibini düzenle' : 'yeni yazı ekle'}
        visible={sheet === 'text'} onClose={() => setSheet(null)}>
        <TextInput style={U.sheetInput} value={textDraft} onChangeText={setTextDraft} multiline placeholder="Yazı içeriği" />
        <Slider label="Boyut" value={textSize} min={16} max={120} step={2} format={v => `${Math.round(v)}pt`} onRelease={setTextSize} />
        <ChipRow>
          {TEXT_COLORS.map(c => (
            <Chip key={c} label={c} active={textColor === c} onPress={() => setTextColor(c)} />
          ))}
        </ChipRow>
        {!isTextClip && (
          <>
            <Slider label="Süre" value={textDur} min={500} max={8000} step={100} format={v => fmtTime(v)} onRelease={setTextDur} />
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

      <Sheet title="Geçiş" subtitle={clip ? `${clip.id}` : 'Bir klip seç'}
        visible={sheet === 'transition'} onClose={() => setSheet(null)}>
        {clip && !isAudioClip ? (
          <>
            <ChipRow>
              <Chip label="Girişte" active={transitionWhen === 'in'} onPress={() => setTransitionWhen('in')} />
              <Chip label="Çıkışta" active={transitionWhen === 'out'} onPress={() => setTransitionWhen('out')} />
            </ChipRow>
            <Slider label="Süre" value={transitionDur} min={100} max={1500} step={50} format={v => fmtTime(v)} onRelease={setTransitionDur} />
            <SectionTitle>Cihaza gömülü (gerçek görsel)</SectionTitle>
            <ChipRow>
              {EMBEDDED_EFFECTS.map(e => <Chip key={e} label={e} onPress={() => run(() => sendOps([op('set_transition', {
                track_id: selected!.trackId, clip_id: clip.id, effect_id: e, duration_ms: transitionDur, when: transitionWhen})], `geçiş: ${e}`), 'Geçiş uygulandı')} />)}
            </ChipRow>
            <SectionTitle>Katalogdan (gömme hattı Faz 3'te)</SectionTitle>
            <ChipRow>
              {catalog.slice(0, 24).map((e: CatalogItem) => {
                const id = effectIdOf(e);
                if (EMBEDDED_EFFECTS.includes(id)) return null;
                return <Chip key={e.id} label={e.name_tr || id} onPress={() => run(() => sendOps([op('set_transition', {
                  track_id: selected!.trackId, clip_id: clip.id, effect_id: id, duration_ms: transitionDur, when: transitionWhen})], `geçiş: ${e.name_tr || id}`), 'Geçiş uygulandı')} />;
              })}
            </ChipRow>
            <Btn small icon="x" label="Geçişi kaldır" onPress={() => run(() => sendOps([op('set_transition', {
              track_id: selected!.trackId, clip_id: clip.id, effect_id: 'Fade', duration_ms: 0, when: transitionWhen})], 'geçiş kaldırıldı'), 'Geçiş kaldırıldı')} />
          </>
        ) : <Note>Geçiş için zaman çizelgesinden bir video/görsel klip seç.</Note>}
      </Sheet>

      <Sheet title="Efektler" subtitle={`${filteredEffects.length} / ${catalog.length} efekt`}
        visible={sheet === 'effects'} onClose={() => setSheet(null)}>
        <TextInput style={U.sheetInput} value={effectQuery} onChangeText={setEffectQuery}
          placeholder="Ara: isim, anahtar kelime…" autoCorrect={false} />
        <ChipRow>
          <Chip label="tümü" active={effectCat === null} onPress={() => setEffectCat(null)} />
          {categories.map(c => <Chip key={c} label={c} active={effectCat === c} onPress={() => setEffectCat(c)} />)}
        </ChipRow>
        {filteredEffects.slice(0, 60).map((e: CatalogItem) => {
          const id = effectIdOf(e);
          const embedded = EMBEDDED_EFFECTS.includes(id);
          return (
            <View key={e.id} style={S.effectRow}>
              <View style={{flex: 1}}>
                <Text style={S.effectName}>{e.name_tr || id} {embedded ? '· cihazda' : ''}</Text>
                <Text style={S.mediaMeta} numberOfLines={2}>{e.description_tr || e.source?.file} · {e.performance} · {e.license?.spdx}</Text>
              </View>
              <Btn small icon="droplet" kind={embedded ? 'soft' : 'ghost'} label="Uygula"
                onPress={() => run(() => sendOps([op('set_effect', {
                  track_id: selected?.trackId || 'track_v1', clip_id: selected?.clipId || (clip?.id ?? 'clip_a'),
                  effect_id: id})], `efekt: ${e.name_tr || id}`), 'Efekt uygulandı')} />
            </View>
          );
        })}
        <Note tone="dim">Cihazda 6 geçiş gömülü; katalogun tamamı arama için hazır. Kalan efektlerin AGSL gömmesi Faz 3 hattıyla geliyor.</Note>
      </Sheet>

      <Sheet title="Export" subtitle="Cihazda MP4 · cloud kullanılmaz"
        visible={sheet === 'export'} onClose={() => setSheet(null)}>
        <ChipRow>
          {[24, 30].map(f => <Chip key={f} label={`${f} fps`} active={fps === f} onPress={() => setFps(f)} />)}
        </ChipRow>
        <Btn kind="primary" icon="download" label="Export başlat" disabled={busy}
          onPress={() => run(async () => {
            const j = await call<any>('startExport', JSON.stringify({fps}));
            setExportJob(j); setSheet('export');
          }, 'Export başlatıldı')} />
        {exportJob && (
          <>
            <Text style={S.logTxt}>Durum: {exportJob.state} · %{Math.round((exportJob.progress || 0) * 100)} · sürüm {exportJob.exported_version}</Text>
            <View style={S.progressBg}>
              <View style={[S.progressFill, {width: `${Math.round((exportJob.progress || 0) * 100)}%`}]} />
            </View>
            {exportJob.output_path ? <Text style={S.okTxt}>Dosya: {exportJob.output_path}</Text> : null}
            {exportJob.error && exportJob.error !== 'null' ? <Text style={S.bridgeErr}>Hata: {exportJob.error}</Text> : null}
            {exportJob.state === 'running' && (
              <Btn small kind="danger" icon="x" label="İptal et" onPress={() => run(() => call('cancelExport', exportJob.job_id))} />
            )}
          </>
        )}
        <Note tone="dim">Önizleme ile aynı render hattı kodlanır. Ses karışımı Faz B planında; çıktı şimdilik sessizdir.</Note>
      </Sheet>

      <Sheet title="AI / Köprü" subtitle="Cloudflare Worker üzerinden MCP bağlantısı"
        visible={sheet === 'ai'} onClose={() => setSheet(null)}>
        <Text style={S.dimTxt}>Worker URL</Text>
        <TextInput style={U.sheetInput} value={bridgeUrl} onChangeText={setBridgeUrl}
          autoCapitalize="none" autoCorrect={false} placeholder="https://clipmcp-bridge.…workers.dev" placeholderTextColor={T.faint} />
        <Text style={S.dimTxt}>Ortak token · CLIPMCP_BRIDGE_TOKEN</Text>
        <TextInput style={U.sheetInput} value={bridgeToken} onChangeText={setBridgeToken}
          autoCapitalize="none" autoCorrect={false} secureTextEntry placeholder="Kendi seçtiğin token" placeholderTextColor={T.faint} />
        <Text style={S.dimTxt}>Durum: {{offline: 'Çevrimdışı', connecting: 'Bağlanıyor', online: 'Çevrimiçi'}[bridgeState]} · Proje: {project?.id}</Text>
        {bridgeError ? <Text style={S.bridgeErr}>{bridgeError}</Text> : null}
        {approvalNote ? <Text style={S.okTxt}>Onay: {approvalNote}</Text> : null}
        <Text style={S.dimTxt}>Aynı tokenı Cloudflare secret alanına ve Arena'ya güvenli biçimde ver; burada paylaşma. Uygulama ön plandayken bağlanır.</Text>
        <ChipRow>
          <Btn kind="primary" icon="wifi" label="Kaydet ve Bağlan" onPress={() => run(saveAndConnect)} />
          <Btn small icon="wifi-off" label="Bağlantıyı Kes" onPress={() => run(disconnectBridge)} />
          <Btn small icon="trash-2" label="Ayarları Sil" onPress={() => run(clearBridge)} />
        </ChipRow>
        <Btn small icon="upload" label="Şimdi Yedekle (manuel)" onPress={() => run(manualBackup)} />
        <Text style={S.dimTxt}>Otomatik yedek yok; medya yalnızca istendiğinde geçici aktarılır.</Text>
        <SectionTitle>Doğrulama</SectionTitle>
        <Btn small icon="target" label="Önizleme = Export paritesini ölç" onPress={() => run(async () => {
          const r = await call<any>('verifyParity', JSON.stringify([playhead]));
          Alert.alert('Parite Raporu', JSON.stringify(r.results, null, 2));
        })} />
        <SectionTitle>İşlem Günlüğü (son {opLog.length})</SectionTitle>
        {opLog.slice().reverse().map((l, i) => (
          <Text key={i} style={S.logTxt}>v{l.version} · {l.source} · {l.summary_tr}</Text>
        ))}
      </Sheet>
    </View>
  );
}

const S = StyleSheet.create({
  root: {flex: 1, backgroundColor: T.bg, paddingTop: 6},
  header: {flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, marginBottom: 6, gap: 8},
  title: {color: T.text, fontSize: 17, fontWeight: '900', letterSpacing: 0.2},
  sub: {color: T.faint, fontSize: 10, marginTop: 1},
  iconBtn: {width: 32, height: 32, borderRadius: 9, backgroundColor: T.surface2, borderWidth: 1, borderColor: T.line, alignItems: 'center', justifyContent: 'center'},
  badge: {flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: T.okSoft, paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8},
  badgeTxt: {fontSize: 11, fontWeight: '800'},
  preview: {backgroundColor: '#000', borderRadius: T.radiusM, overflow: 'hidden', borderWidth: 1, borderColor: T.line, marginHorizontal: 12, alignItems: 'center', justifyContent: 'center'},
  previewEmpty: {color: T.faint, fontSize: 12},
  previewOverlay: {position: 'absolute', right: 8, bottom: 6, backgroundColor: '#000a', padding: 4, borderRadius: 4},
  playOverlay: {...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center'},
  playCircle: {width: 46, height: 46, borderRadius: 23, backgroundColor: 'rgba(10,14,20,0.55)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)', alignItems: 'center', justifyContent: 'center'},
  timeTxt: {color: T.text, fontSize: 11, fontVariant: ['tabular-nums']},
  transport: {flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 8},
  playBtn: {width: 38, height: 38, borderRadius: 19, backgroundColor: T.accent, alignItems: 'center', justifyContent: 'center'},
  tBtn: {paddingHorizontal: 9, paddingVertical: 8, borderRadius: 8, backgroundColor: T.surface2, borderWidth: 1, borderColor: T.line},
  tBtnTxt: {color: T.dim, fontSize: 11, fontWeight: '700', fontVariant: ['tabular-nums']},
  statusInline: {color: T.faint, fontSize: 10, flexShrink: 1, textAlign: 'right'},
  rail: {flexGrow: 0, paddingBottom: 4},
  railContent: {flexDirection: 'row', gap: 8, paddingHorizontal: 12, paddingVertical: 8},
  busyBar: {position: 'absolute', top: 6, right: 12, zIndex: 30},
  mediaGrid: {flexDirection: 'row', flexWrap: 'wrap', gap: 8},
  mediaTile: {width: '31%', backgroundColor: T.surface2, borderRadius: T.radiusS, borderWidth: 1, borderColor: T.line, padding: 5, gap: 3},
  mediaThumb: {width: '100%', aspectRatio: 1.4, borderRadius: 5, backgroundColor: T.surface3},
  mediaThumbEmpty: {alignItems: 'center', justifyContent: 'center'},
  mediaName: {color: T.text, fontSize: 10, fontWeight: '700'},
  mediaMeta: {color: T.faint, fontSize: 9},
  audioRow: {flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: T.surface2, borderRadius: T.radiusS, borderWidth: 1, borderColor: T.line, padding: 8, marginBottom: 6},
  audioIcon: {width: 30, height: 30, borderRadius: 8, alignItems: 'center', justifyContent: 'center'},
  effectRow: {flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: T.surface2, borderRadius: T.radiusS, borderWidth: 1, borderColor: T.line, padding: 8, marginBottom: 6},
  effectName: {color: T.accent, fontSize: 12, fontWeight: '800'},
  dimTxt: {color: T.dim, fontSize: 11, marginBottom: 4},
  logTxt: {color: T.dim, fontSize: 11, lineHeight: 16},
  okTxt: {color: T.ok, fontSize: 11, marginTop: 6},
  bridgeErr: {color: T.danger, fontSize: 11, marginBottom: 4},
  progressBg: {height: 8, backgroundColor: T.surface2, borderRadius: 4, marginTop: 8, overflow: 'hidden'},
  progressFill: {height: 8, backgroundColor: T.accent},
});

