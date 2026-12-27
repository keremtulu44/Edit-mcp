import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator, Alert, AppState, NativeModules, ScrollView,
  Image as PreviewImage, StyleSheet, Text, TextInput, TouchableOpacity,
  useWindowDimensions, View,
} from 'react-native';
import {bridgeHeaders, bridgeSocketUrl, executeBridgeMessage, mutatesProject, normalizeBridgeUrl, validateBridgeToken} from './bridge';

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

const C = {
  bg: '#0b0d13', panel: '#141822', panel2: '#1c2230', line: '#2a3244',
  text: '#eef2fa', dim: '#8f9bb3', accent: '#5cc8ff', accent2: '#ffb84d',
  danger: '#ff5c72', ok: '#5be2a2',
};

const op = (type: string, extra: Record<string, any> = {}) => ({type, ...extra});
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
  const [tab, setTab] = useState<'timeline' | 'effects' | 'ai' | 'export'>('timeline');
  const [selected, setSelected] = useState<{trackId: string; clipId: string} | null>(null);
  const [opLog, setOpLog] = useState<OpLogItem[]>([]);
  const [cap, setCap] = useState<Cap | null>(null);
  const [catalog, setCatalog] = useState<CatalogItem[]>([]);
  const [exportJob, setExportJob] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('Hazır');
  const [textDraft, setTextDraft] = useState('ClipMcp · AI ile düzenlendi');
  const [bridgeUrl, setBridgeUrl] = useState('');
  const [bridgeToken, setBridgeToken] = useState('');
  const [bridgeState, setBridgeState] = useState<'offline' | 'connecting' | 'online'>('offline');
  const [bridgeError, setBridgeError] = useState('');
  const playTimer = useRef<any>(null);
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

  useEffect(() => {
    (async () => {
      try {
        await call('initProject', JSON.stringify({reset_demo: false}));
        await refresh();
        await renderPreview(1500);
        try {
          const cat = await call<CatalogItem[]>('getCatalogSeed');
          setCatalog(Array.isArray(cat) ? cat : []);
        } catch {}
        setStatus('Motor hazır');
      } catch (e: any) { setStatus('Başlatma hatası: ' + e.message); }
    })();
  }, [refresh, renderPreview]);

  useEffect(() => {
    if (!playing) { if (playTimer.current) clearInterval(playTimer.current); return; }
    playTimer.current = setInterval(() => {
      setPlayhead(prev => {
        const dur = project ? Math.max(1000,
          ...flattenClips(project).map(c => c.timeline_start_ms + c.duration_ms)) : 8000;
        const next = prev + 100;
        const t = next > dur ? 0 : next;
        renderPreview(t);
        return t;
      });
    }, 110);
    return () => { if (playTimer.current) clearInterval(playTimer.current); };
  }, [playing, project, renderPreview]);

  useEffect(() => {
    if (tab !== 'export' || !exportJob || exportJob.state === 'done' || exportJob.state === 'error') return;
    const id = setInterval(async () => {
      try {
        const s = await call<any>('exportStatus', exportJob.job_id);
        setExportJob((prev: any) => ({...s, job_id: s.job_id ?? prev?.job_id}));
        if (s.state === 'done') setStatus('Export tamamlandı: ' + s.output_path);
      } catch (e: any) { setStatus(e.message); clearInterval(id); }
    }, 500);
    return () => clearInterval(id);
  }, [tab, exportJob]);

  const closeSocket = useCallback(() => {
    if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
    if (heartbeatTimer.current) clearInterval(heartbeatTimer.current);
    reconnectTimer.current = null; heartbeatTimer.current = null;
    if (socket.current) { socket.current.onclose = null; socket.current.close(); socket.current = null; }
  }, []);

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
          try { result = await executeBridgeMessage(msg, call); }
          catch (e: any) { result = {error: e.code || 'ENGINE_ERROR', message: e.message}; }
          if (ws.readyState === 1) ws.send(JSON.stringify({type: msg.type === 'op' ? 'op_result' : 'request_result', correlation_id: msg.correlation_id, result}));
          if (mutatesProject(msg) && !result?.error) { await refresh(); await renderPreview(playheadRef.current); }
        } catch (e: any) { setStatus(e.message); }
      };
    })().catch((e: any) => { setBridgeState('offline'); setBridgeError(e.message); setStatus(e.message); schedule(); });
  }, [closeSocket, refresh, renderPreview]);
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

  const totalDur = project ? Math.max(1000, ...flattenClips(project).map(
    c => c.timeline_start_ms + c.duration_ms)) : 8000;
  const fmt = (ms: number) => `${(ms / 1000).toFixed(1)}s`;

  return (
    <View style={[S.root, {paddingTop: compact ? 6 : 16}]}>
      {/* Üst çubuk */}
      <View style={S.header}>
        <View>
          <Text style={S.title}>ClipMcp Editör</Text>
          <Text style={S.sub}>v{project?.version ?? '-'} · {cap?.shader_dialect} · {cap?.ms_per_frame_160x90 ?? '?'} ms/kare</Text>
        </View>
        <View style={S.row}>
          {bridgeState === 'online' && cap?.agent_enabled && <View style={S.badge}><Text style={S.badgeTxt}>AI bağlı</Text></View>}
          <TouchableOpacity style={S.btnSmall} onPress={() => run(disconnectBridge)}><Text style={S.btnTxt}>Devral</Text></TouchableOpacity>
        </View>
      </View>

      {/* Önizleme */}
      <View style={[S.previewBox, {height: compact ? 130 : Math.min(230, Math.round(height * 0.28))}]}>
        {preview && <PreviewImage source={{uri: preview}} resizeMode="contain"
          style={{width: '100%', height: '100%'}} />}
        <View style={S.previewOverlay}>
          <Text style={S.timeTxt}>{fmt(playhead)} / {fmt(totalDur)}</Text>
        </View>
      </View>

      {/* Oynatma ve zaman çubuğu */}
      <View style={S.row}>
        <TouchableOpacity style={S.btn} onPress={() => setPlaying(!playing)}>
          <Text style={S.btnTxt}>{playing ? '⏸ Duraklat' : '▶ Oynat'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={S.btnSmall} onPress={() => { const t = Math.max(0, playhead - 500); setPlayhead(t); renderPreview(t); }}>
          <Text style={S.btnTxt}>◀ 0.5s</Text>
        </TouchableOpacity>
        <TouchableOpacity style={S.btnSmall} onPress={() => { const t = Math.min(totalDur, playhead + 500); setPlayhead(t); renderPreview(t); }}>
          <Text style={S.btnTxt}>0.5s ▶</Text>
        </TouchableOpacity>
        <TouchableOpacity style={S.btnSmall} onPress={() => run(() => call('undo'), 'Geri alındı')}>
          <Text style={S.btnTxt}>↶ Geri</Text>
        </TouchableOpacity>
        <TouchableOpacity style={S.btnSmall} onPress={() => run(() => call('redo'), 'İleri alındı')}>
          <Text style={S.btnTxt}>↷ İleri</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={S.ruler}
        onPress={e => { const t = Math.round((e.nativeEvent.locationX / Math.max(1, width - 28)) * totalDur); setPlayhead(t); renderPreview(t); }}>
        <View style={[S.playhead, {left: `${Math.min(99, (playhead / totalDur) * 100)}%`}]} />
        <Text style={S.rulerTxt}>Zaman çizelgesi · dokunarak konum seç</Text>
      </TouchableOpacity>

      {/* Sekmeler */}
      <View style={S.tabs}>
        {(['timeline', 'effects', 'ai', 'export'] as const).map(t => (
          <TouchableOpacity key={t} style={[S.tab, tab === t && S.tabActive]}
            onPress={() => setTab(t)}>
            <Text style={[S.tabTxt, tab === t && S.tabTxtActive]}>{
              {timeline: 'Zaman', effects: 'Efekt/Maske', ai: 'AI / Köprü', export: 'Export'}[t]}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={S.body} contentContainerStyle={{paddingBottom: 30}}>
        {tab === 'timeline' && project && <>
          {project.tracks.map((tr: Track) => (
            <View key={tr.id} style={S.track}>
              <Text style={S.trackLabel}>{tr.type} · {tr.blend_mode}</Text>
              <View style={S.trackLane}>
                {tr.clips.map((c: Clip) => {
                  const isSel = selected?.clipId === c.id;
                  return <TouchableOpacity key={c.id}
                    style={[S.clipBar, {left: `${(c.timeline_start_ms / totalDur) * 100}%`,
                      width: `${Math.max(3, (c.duration_ms / totalDur) * 100)}%`},
                      isSel && S.clipSel, c.kind === 'text' && S.clipText]}
                    onPress={() => { setSelected({trackId: tr.id, clipId: c.id}); setPlayhead(c.timeline_start_ms); renderPreview(c.timeline_start_ms); }}>
                    <Text numberOfLines={1} style={S.clipTxt}>{c.kind === 'text' ? c.text?.content : c.id.slice(0, 9)}</Text>
                  </TouchableOpacity>;
                })}
              </View>
            </View>
          ))}
          <View style={S.rowWrap}>
            <TouchableOpacity style={S.btn} onPress={() => run(async () => {
              const result = await call<any>('pickMedia');
              if (result?.cancelled) return result;
              setStatus('Medya eklendi');
              return result;
            })}><Text style={S.btnTxt}>＋ Medya</Text></TouchableOpacity>
            <TouchableOpacity style={S.btnSmall} onPress={() => run(() => sendOps([
              op('split', {track_id: selected?.trackId, clip_id: selClip()?.id, at_ms: playhead}),
            ], 'klibi böldü'), 'Bölündü')}><Text style={S.btnTxt}>✂ Böl</Text></TouchableOpacity>
            <TouchableOpacity style={S.btnSmall} onPress={() => run(() => sendOps([
              op('duplicate', {track_id: selected?.trackId, clip_id: selected?.clipId}),
            ], 'klibi çoğalttı'), 'Çoğaltıldı')}><Text style={S.btnTxt}>⧉ Çoğalt</Text></TouchableOpacity>
            <TouchableOpacity style={S.btnDanger} onPress={() => run(() => sendOps([
              op('delete', {track_id: selected?.trackId, clip_id: selected?.clipId}),
            ], 'klibi sildi'), 'Silindi')}><Text style={S.btnTxt}>🗑 Sil</Text></TouchableOpacity>
            <TouchableOpacity style={S.btnSmall} onPress={() => run(() => sendOps([
              op('set_keyframe', {track_id: selected?.trackId, clip_id: selected?.clipId,
                property: 'opacity', time_ms: Math.max(0, playhead - (selClip()?.timeline_start_ms || 0)),
                value: 0.3, easing: 'ease-in-out'}),
            ], 'opacity keyframe eklendi'), 'Keyframe eklendi')}><Text style={S.btnTxt}>◆ Keyframe</Text></TouchableOpacity>
          </View>

          {selClip() && <View style={S.card}>
            <Text style={S.cardTitle}>Seçili klip: {selected?.clipId}</Text>
            <View style={S.row}>
              <Text style={S.lbl}>Opaklık</Text>
              {[0.2, 0.5, 1].map(v => <TouchableOpacity key={v} style={S.chip}
                onPress={() => run(() => sendOps([op('set_opacity', {
                  track_id: selected?.trackId, clip_id: selected?.clipId, value: v})], 'opaklık ayarlandı'))}>
                <Text style={S.chipTxt}>{v}</Text></TouchableOpacity>)}
            </View>
            <View style={S.row}>
              <Text style={S.lbl}>Maske</Text>
              {['none', 'rect', 'ellipse'].map(m => <TouchableOpacity key={m} style={S.chip}
                onPress={() => run(() => sendOps([op('set_mask', {
                  track_id: selected?.trackId, clip_id: selected?.clipId, type: m, feather: 10})],
                  `maske: ${m}`))}><Text style={S.chipTxt}>{m}</Text></TouchableOpacity>)}
            </View>
            <View style={S.row}>
              <Text style={S.lbl}>X kaydırma</Text>
              {[-120, 0, 120].map(v => <TouchableOpacity key={v} style={S.chip}
                onPress={() => run(() => sendOps([op('set_transform', {
                  track_id: selected?.trackId, clip_id: selected?.clipId, x: v})], 'konum ayarlandı'))}>
                <Text style={S.chipTxt}>{v}</Text></TouchableOpacity>)}
            </View>
            <View style={S.row}>
              <Text style={S.lbl}>Geçiş</Text>
              {['Fade', 'BlockSlide', 'SlideAwayRight'].map(e => <TouchableOpacity key={e} style={S.chip}
                onPress={() => run(() => sendOps([op('set_transition', {
                  track_id: selected?.trackId, clip_id: selected?.clipId,
                  effect_id: e, duration_ms: 600, when: 'out'})], `geçiş: ${e}`))}>
                <Text style={S.chipTxt}>{e.slice(0, 11)}</Text></TouchableOpacity>)}
            </View>
            <View style={S.row}>
              <Text style={S.lbl}>Keyframe Sayısı</Text>
              <Text style={S.dimTxt}>{selClip()?.keyframes?.length ?? 0}</Text>
            </View>
          </View>}

          <View style={S.card}>
            <Text style={S.cardTitle}>Yazı ekle</Text>
            <TextInput style={S.input} value={textDraft} onChangeText={setTextDraft} />
            <TouchableOpacity style={S.btn} onPress={() => run(() => sendOps([
              op('add_text', {content: textDraft, timeline_start_ms: playhead,
                duration_ms: 2500, size: 42}),
            ], 'yazı eklendi'), 'Yazı eklendi')}><Text style={S.btnTxt}>T ekle</Text></TouchableOpacity>
          </View>
        </>}

        {tab === 'effects' && <>
          <Text style={S.cardTitle}>Gömülü efekt paketi ({catalog.length})</Text>
          {catalog.map((e: CatalogItem) => (
            <View key={e.id} style={S.card}>
              <Text style={S.effName}>{e.name_tr}</Text>
              <Text style={S.dimTxt}>{e.source?.file} · {e.performance} · {e.license?.spdx}</Text>
              <TouchableOpacity style={S.btnSmall} onPress={() => run(() => sendOps([
                op('set_effect', {track_id: selected?.trackId || 'track_v1',
                  clip_id: selected?.clipId || 'clip_a', effect_id: e.source.file.split('/').pop().replace('.glsl','')}),
              ], `efekt: ${e.name_tr}`), 'Efekt uygulandı')}><Text style={S.btnTxt}>Uygula</Text></TouchableOpacity>
            </View>
          ))}
          <View style={S.card}>
            <Text style={S.cardTitle}>Track blend modu</Text>
            <View style={S.rowWrap}>
              {['normal', 'multiply', 'screen', 'overlay', 'difference'].map(m => (
                <TouchableOpacity key={m} style={S.chip} onPress={() => run(() => sendOps([
                  op('set_blend_mode', {track_id: 'track_o1', value: m})], `blend: ${m}`))}>
                  <Text style={S.chipTxt}>{m}</Text></TouchableOpacity>))}
            </View>
          </View>
        </>}

        {tab === 'ai' && <>
          <View style={S.card}>
            <Text style={S.cardTitle}>AI / Cloudflare Köprüsü</Text>
            <Text style={S.dimTxt}>Worker URL</Text>
            <TextInput style={S.input} value={bridgeUrl} onChangeText={setBridgeUrl}
              autoCapitalize="none" autoCorrect={false} placeholder="https://clipmcp-bridge.…workers.dev" placeholderTextColor={C.dim} />
            <Text style={S.dimTxt}>Ortak token · CLIPMCP_BRIDGE_TOKEN</Text>
            <TextInput style={S.input} value={bridgeToken} onChangeText={setBridgeToken}
              autoCapitalize="none" autoCorrect={false} secureTextEntry placeholder="Kendi seçtiğin token" placeholderTextColor={C.dim} />
            <Text style={S.dimTxt}>Durum: {{offline: 'Çevrimdışı', connecting: 'Bağlanıyor', online: 'Çevrimiçi'}[bridgeState]} · Proje: {project?.id}</Text>
            {bridgeError ? <Text style={S.bridgeErr}>{bridgeError}</Text> : null}
            <Text style={S.dimTxt}>Aynı tokenı Cloudflare secret alanına ve Arena’ya güvenli biçimde ver; burada paylaşma. Uygulama ön plandayken bağlanır.</Text>
            <View style={S.rowWrap}>
              <TouchableOpacity style={S.btn} onPress={() => run(saveAndConnect)}><Text style={S.btnTxt}>Kaydet ve Bağlan</Text></TouchableOpacity>
              <TouchableOpacity style={S.btnSmall} onPress={() => run(disconnectBridge)}><Text style={S.btnTxt}>Bağlantıyı Kes</Text></TouchableOpacity>
              <TouchableOpacity style={S.btnSmall} onPress={() => run(clearBridge)}><Text style={S.btnTxt}>Ayarları Sil</Text></TouchableOpacity>
            </View>
            <TouchableOpacity style={S.btnSmall} onPress={() => run(manualBackup)}><Text style={S.btnTxt}>Şimdi Yedekle (manuel)</Text></TouchableOpacity>
            <Text style={S.dimTxt}>Otomatik yedek yok; medya yalnızca istendiğinde geçici aktarılır.</Text>
          </View>
          <View style={S.card}>
            <Text style={S.cardTitle}>Doğrulama</Text>
            <TouchableOpacity style={S.btnSmall} onPress={() => run(async () => {
              const r = await call<any>('verifyParity', JSON.stringify([playhead]));
              Alert.alert('Parite Raporu', JSON.stringify(r.results, null, 2));
            })}><Text style={S.btnTxt}>Önizleme = Export Paritesini Ölç</Text></TouchableOpacity>
          </View>
          <View style={S.card}>
            <Text style={S.cardTitle}>İşlem Günlüğü (Son {opLog.length})</Text>
            {opLog.slice().reverse().map((l, i) => (
              <Text key={i} style={S.logTxt}>v{l.version} · {l.source} · {l.summary_tr}</Text>
            ))}
          </View>
        </>}

        {tab === 'export' && <>
          <View style={S.card}>
            <Text style={S.cardTitle}>Cihazda MP4 Export</Text>
            <Text style={S.dimTxt}>Aynı kompozisyon çizicisiyle kodlanır; cloud kullanılmaz.</Text>
            <TouchableOpacity style={S.btn} disabled={busy} onPress={() => run(async () => {
              const j = await call<any>('startExport', JSON.stringify({fps: 24}));
              setExportJob(j);
            }, 'Export başlatıldı')}><Text style={S.btnTxt}>▶ Export Başlat</Text></TouchableOpacity>
            {exportJob && <>
              <Text style={S.logTxt}>Durum: {exportJob.state} · %{Math.round((exportJob.progress || 0) * 100)} · sürüm {exportJob.exported_version}</Text>
              <View style={S.progressBg}>
                <View style={[S.progressFill, {width: `${Math.round((exportJob.progress || 0) * 100)}%`}]} />
              </View>
              {exportJob.output_path && <Text style={S.okTxt}>Dosya: {exportJob.output_path}</Text>}
              {exportJob.state === 'running' && <TouchableOpacity style={S.btnDanger}
                onPress={() => run(() => call('cancelExport', exportJob.job_id))}>
                <Text style={S.btnTxt}>İptal Et</Text></TouchableOpacity>}
            </>}
          </View>
        </>}

        <Text style={S.status}>{status} {busy && <ActivityIndicator size="small" color={C.accent} />}</Text>
      </ScrollView>
    </View>
  );
}

function flattenClips(p: Project): Clip[] {
  return (p?.tracks || []).flatMap((t: Track) => t.clips || []);
}

const S = StyleSheet.create({
  root: {flex: 1, backgroundColor: C.bg, paddingHorizontal: 12},
  header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8},
  title: {color: C.text, fontSize: 18, fontWeight: '700'},
  sub: {color: C.dim, fontSize: 11},
  row: {flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap'},
  rowWrap: {flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginVertical: 8},
  badge: {backgroundColor: '#17445c', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6},
  badgeTxt: {color: C.accent, fontSize: 11, fontWeight: '700'},
  previewBox: {backgroundColor: '#000', borderRadius: 10, overflow: 'hidden', borderWidth: 1, borderColor: C.line},
  previewCanvas: {position: 'absolute', top: 0, left: 0, right: 0, bottom: 0},
  previewImg: {position: 'absolute', opacity: 0},
  previewPlaceholder: {color: 'transparent'},
  previewOverlay: {position: 'absolute', right: 8, bottom: 6, backgroundColor: '#000a', padding: 4, borderRadius: 4},
  timeTxt: {color: C.text, fontSize: 11, fontVariant: ['tabular-nums']},
  btn: {backgroundColor: C.accent, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 7},
  btnSmall: {backgroundColor: C.panel2, paddingHorizontal: 9, paddingVertical: 7, borderRadius: 7, borderWidth: 1, borderColor: C.line},
  btnDanger: {backgroundColor: '#7a2534', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 7},
  btnTxt: {color: C.text, fontSize: 12, fontWeight: '600'},
  ruler: {height: 30, backgroundColor: C.panel, borderRadius: 6, marginTop: 8,
    justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: C.line},
  rulerTxt: {color: C.dim, fontSize: 10},
  playhead: {position: 'absolute', top: 0, bottom: 0, width: 2, backgroundColor: C.accent2},
  tabs: {flexDirection: 'row', gap: 6, marginTop: 10},
  tab: {flex: 1, backgroundColor: C.panel, paddingVertical: 8, borderRadius: 7, alignItems: 'center'},
  tabActive: {backgroundColor: '#1c3a52', borderWidth: 1, borderColor: C.accent},
  tabTxt: {color: C.dim, fontSize: 12, fontWeight: '600'},
  tabTxtActive: {color: C.accent},
  body: {flex: 1, marginTop: 8},
  track: {marginBottom: 8},
  trackLabel: {color: C.dim, fontSize: 10, marginBottom: 3, textTransform: 'uppercase'},
  trackLane: {height: 40, backgroundColor: C.panel, borderRadius: 6, borderWidth: 1, borderColor: C.line, position: 'relative'},
  clipBar: {position: 'absolute', top: 3, bottom: 3, backgroundColor: '#25527a',
    borderRadius: 5, justifyContent: 'center', paddingHorizontal: 5, borderWidth: 1, borderColor: '#3f7db3'},
  clipSel: {borderColor: C.accent2, borderWidth: 2, backgroundColor: '#316a99'},
  clipText: {backgroundColor: '#5d4a25', borderColor: C.accent2},
  clipTxt: {color: C.text, fontSize: 10, fontWeight: '600'},
  card: {backgroundColor: C.panel, borderRadius: 9, padding: 10, marginBottom: 8, borderWidth: 1, borderColor: C.line},
  cardTitle: {color: C.text, fontSize: 13, fontWeight: '700', marginBottom: 6},
  lbl: {color: C.dim, fontSize: 12, marginRight: 4},
  dimTxt: {color: C.dim, fontSize: 11, marginBottom: 4},
  chip: {backgroundColor: C.panel2, paddingHorizontal: 9, paddingVertical: 5, borderRadius: 6, borderWidth: 1, borderColor: C.line},
  chipTxt: {color: C.text, fontSize: 11},
  input: {backgroundColor: C.panel2, color: C.text, borderRadius: 6, padding: 8, marginBottom: 6, borderWidth: 1, borderColor: C.line},
  effName: {color: C.accent, fontSize: 13, fontWeight: '700'},
  logTxt: {color: C.dim, fontSize: 11, lineHeight: 17},
  okTxt: {color: C.ok, fontSize: 11, marginTop: 6},
  bridgeErr: {color: C.danger, fontSize: 11, marginBottom: 4},
  status: {color: C.dim, fontSize: 11, marginTop: 6, marginBottom: 10},
  progressBg: {height: 8, backgroundColor: C.panel2, borderRadius: 4, marginTop: 8, overflow: 'hidden'},
  progressFill: {height: 8, backgroundColor: C.accent},
});
