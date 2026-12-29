import {useCallback, useEffect, useRef, useState} from 'react';
import {Alert, AppState} from 'react-native';
import {bridgeHeaders, bridgeSocketUrl, executeBridgeMessage, mutatesProject, needsApproval, normalizeBridgeUrl, validateBridgeToken} from '../bridge';
import {call, Cap, OpLogItem, Project} from './engine';

export type BridgeState = 'offline' | 'connecting' | 'online';

/** Telefon ↔ Cloudflare köprüsü: WebSocket, yeniden bağlanma, onay kartları, manuel yedek. */
export function useBridge({refresh, renderPreview, setCap, setStatus, playheadRef}: {
  refresh: () => Promise<any>;
  renderPreview: (t: number) => Promise<void>;
  setCap: (c: Cap) => void;
  setStatus: (s: string) => void;
  playheadRef: {current: number};
}) {
  const [bridgeUrl, setBridgeUrl] = useState('');
  const [bridgeToken, setBridgeToken] = useState('');
  const [bridgeState, setBridgeState] = useState<BridgeState>('offline');
  const [bridgeError, setBridgeError] = useState('');
  const [approvalNote, setApprovalNote] = useState('');
  const socket = useRef<any>(null);
  const bridgeConfig = useRef<{url: string; token: string} | null>(null);
  const reconnectTimer = useRef<any>(null);
  const heartbeatTimer = useRef<any>(null);
  const reconnectDelay = useRef(5000);
  const manualDisconnect = useRef(false);
  const appActive = useRef(true);
  const lastPong = useRef(0);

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
  }, [closeSocket, refresh, renderPreview, askApproval, setCap, setStatus, playheadRef]);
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
  }, [closeSocket, connectBridge, setStatus]);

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

  return {bridgeUrl, setBridgeUrl, bridgeToken, setBridgeToken, bridgeState, bridgeError, approvalNote,
    saveAndConnect, disconnectBridge, clearBridge, manualBackup};
}
