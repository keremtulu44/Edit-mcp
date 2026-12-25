import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator, Alert, NativeModules, Pressable, ScrollView,
  Image as PreviewImage, StyleSheet, Text, TextInput, TouchableOpacity,
  useWindowDimensions, View,
} from 'react-native';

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
  const [pair, setPair] = useState<any>(null);
  const [approval, setApproval] = useState<any>(null);
  const [catalog, setCatalog] = useState<CatalogItem[]>([]);
  const [exportJob, setExportJob] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('Hazır');
  const [textDraft, setTextDraft] = useState('ClipMcp · AI ile düzenlendi');
  const [bridgeUrl, setBridgeUrl] = useState('');
  const [bridgeState, setBridgeState] = useState<'offline' | 'connecting' | 'online'>('offline');
  const playTimer = useRef<any>(null);
  const socket = useRef<any>(null);
  const bridgeIdentity = useRef<any>(null);
  const reconnectTimer = useRef<any>(null);

  const refresh = useCallback(async () => {
    const [p, l, c] = await Promise.all([
      call<Project>('getProjectState'),
      call<OpLogItem[]>('getOpLog', 25),
      call<Cap>('getCapabilities'),
    ]);
    setProject(p); setOpLog(l); setCap(c);
    setApproval(c.approval_pending ? {summary_tr:c.approval_summary || 'AI op paketi'} : null);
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
        setExportJob(s);
        if (s.state === 'done') setStatus('Export tamamlandı: ' + s.output_path);
      } catch (e: any) { setStatus(e.message); clearInterval(id); }
    }, 500);
    return () => clearInterval(id);
  }, [tab, exportJob]);

  const syncBackup = useCallback(async () => {
    if (socket.current?.readyState !== 1) return;
    try {
      const [p, log] = await Promise.all([call<Project>('getProjectState'), call<OpLogItem[]>('getOpLog', 25)]);
      socket.current.send(JSON.stringify({type:'sync_backup',project_json:JSON.stringify(p),version:p.version,op_log:log}));
    } catch (e: any) { setStatus('Yedek gönderilemedi: ' + e.message); }
  }, []);

  const connectBridge = useCallback((base: string, identity: any) => {
    if (socket.current) { socket.current.onclose = null; socket.current.close(); }
    if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
    const wsBase = base.replace(/^https:/i, 'wss:').replace(/^http:/i, 'ws:');
    const url = `${wsBase}/ws?project_id=${encodeURIComponent(identity.project_id)}`;
    setBridgeState('connecting');
    const ws = new (WebSocket as any)(url, undefined, {
      headers: {Authorization: `Bearer ${identity.device_secret}`},
    });
    socket.current = ws;
    ws.onopen = () => { setBridgeState('online'); void syncBackup(); };
    ws.onerror = () => setBridgeState('offline');
    ws.onclose = () => {
      setBridgeState('offline');
      reconnectTimer.current = setTimeout(() => connectBridge(base, identity), 5000);
    };
    ws.onmessage = async (event: any) => {
      try {
        const msg = JSON.parse(String(event.data));
        if (msg.type === 'sync_ack' && msg.status !== 200) { setStatus('Cloud yedekleme hatası: ' + msg.status); return; }
        if (msg.type !== 'op' || !msg.correlation_id) return;
        let result: any;
        try { result = await call('applyOps', JSON.stringify({...msg.payload, source: 'ajan'})); }
        catch (e: any) { result = {error: e.code || 'ENGINE_ERROR', message: e.message}; }
        ws.send(JSON.stringify({type: 'op_result', correlation_id: msg.correlation_id, result}));
        await refresh(); await renderPreview(playhead); await syncBackup();
      } catch (e: any) { setStatus(e.message); }
    };
  }, [playhead, refresh, renderPreview, syncBackup]);

  useEffect(() => () => {
    if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
    if (socket.current) { socket.current.onclose = null; socket.current.close(); }
  }, []);

  const startPairing = async () => {
    if (!/^https?:\/\//i.test(bridgeUrl.trim())) throw new Error('Geçerli bir Cloudflare Worker HTTPS adresi girin.');
    const base = bridgeUrl.trim().replace(/\/$/, '');
    const identity = await call<any>('getBridgeIdentity');
    bridgeIdentity.current = identity;
    const response = await fetch(`${base}/pair`, {method: 'POST', headers: {
      'Content-Type': 'application/json', Authorization: `Bearer ${identity.device_secret}`,
    }, body: JSON.stringify({project_id: identity.project_id})});
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Eşleştirme başarısız');
    setPair(data); connectBridge(base, identity);
  };

  const run = async (fn: () => Promise<any>, okMsg?: string) => {
    setBusy(true);
    try {
      const r = await fn();
      const p = await refresh();
      await renderPreview(playhead);
      if (p) await syncBackup();
      if (okMsg) setStatus(okMsg);
      return r;
    } catch (e: any) {
      setStatus(e.message);
      if (e.code === 'APPROVAL_REQUIRED' || e.message.startsWith('APPROVAL_REQUIRED')) {
        try { const c = await call<Cap>('getCapabilities'); setApproval({summary_tr:c.approval_summary || 'AI op paketi'}); } catch {}
      }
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
          {cap?.agent_enabled && <View style={S.badge}><Text style={S.badgeTxt}>AI düzenliyor</Text></View>}
          <TouchableOpacity style={S.btnSmall} onPress={() => run(async () => {
            await call('takeover');
            if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
            if (socket.current) { socket.current.onclose = null; socket.current.close(); socket.current = null; }
            setBridgeState('offline'); setPair(null);
            if (bridgeIdentity.current && bridgeUrl) {
              await fetch(`${bridgeUrl.replace(/\/$/, '')}/revoke`, {method: 'POST', headers: {
                'Content-Type': 'application/json', Authorization: `Bearer ${bridgeIdentity.current.device_secret}`,
              }, body: JSON.stringify({project_id: bridgeIdentity.current.project_id})}).catch(() => undefined);
            }
            await refresh(); setStatus('İnsan devraldı');
          })}><Text style={S.btnTxt}>Devral</Text></TouchableOpacity>
        </View>
      </View>

      {approval && <View style={S.approval}>
        <Text style={S.approvalTxt}>Yıkıcı işlem onayı bekleniyor: {approval?.summary_tr || 'AI op paketi'}</Text>
        <View style={S.row}>
          <TouchableOpacity style={S.btnOk} onPress={() => run(async () => {
            await call('approvePending', true); setApproval(null);
          }, 'Onaylandı')}><Text style={S.btnTxt}>İzin ver</Text></TouchableOpacity>
          <TouchableOpacity style={S.btnDanger} onPress={() => run(async () => {
            await call('approvePending', false); setApproval(null);
          }, 'Reddedildi')}><Text style={S.btnTxt}>Reddet</Text></TouchableOpacity>
        </View>
      </View>}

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
              {timeline: 'Zaman', effects: 'Efekt/Maske', ai: 'AI / Log', export: 'Export'}[t]}</Text>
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
            <Text style={S.cardTitle}>AI Ajan Eşleştirme</Text>
            <Text style={S.dimTxt}>Cloudflare Worker adresi (https://…)</Text>
            <TextInput style={S.input} value={bridgeUrl} onChangeText={setBridgeUrl}
              autoCapitalize="none" autoCorrect={false} placeholder="https://clipmcp-bridge.…workers.dev" placeholderTextColor={C.dim} />
            <Text style={S.pairCode}>{pair?.code ?? '------'}</Text>
            <Text style={S.dimTxt}>Bu kodu Arena ajanına ver. Durum: {bridgeState} · Proje: {project?.id}</Text>
            <TouchableOpacity style={S.btn} onPress={() => run(startPairing, 'Eşleştirme kodu üretildi')}><Text style={S.btnTxt}>6 Haneli Kod Üret</Text></TouchableOpacity>
            <TouchableOpacity style={S.btnSmall} onPress={() => run(async () => {
              await call('setAgentEnabled', true);
            }, 'Ajan yazmaya açıldı')}><Text style={S.btnTxt}>Ajanı Etkinleştir</Text></TouchableOpacity>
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
  btnOk: {backgroundColor: '#1c6b4e', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6},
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
  pairCode: {color: C.accent2, fontSize: 32, fontWeight: '800', letterSpacing: 6, marginVertical: 6},
  logTxt: {color: C.dim, fontSize: 11, lineHeight: 17},
  okTxt: {color: C.ok, fontSize: 11, marginTop: 6},
  status: {color: C.dim, fontSize: 11, marginTop: 6, marginBottom: 10},
  approval: {backgroundColor: '#4a2a16', padding: 10, borderRadius: 8, marginBottom: 8, borderWidth: 1, borderColor: C.accent2},
  approvalTxt: {color: C.accent2, fontSize: 12, fontWeight: '600', marginBottom: 6},
  progressBg: {height: 8, backgroundColor: C.panel2, borderRadius: 4, marginTop: 8, overflow: 'hidden'},
  progressFill: {height: 8, backgroundColor: C.accent},
});
