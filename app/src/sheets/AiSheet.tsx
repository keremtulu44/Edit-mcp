import React from 'react';
import {Alert, Text, TextInput} from 'react-native';
import {Btn, ChipRow, SectionTitle, Sheet, U} from '../ui';
import {T} from '../theme';
import {call} from '../engine';
import {S} from '../styles';
import type {SheetCtx} from '../engine';

export default function AiSheet({c}: {c: SheetCtx}) {
  const {project, playhead, sheet, setSheet, opLog, bridgeUrl, setBridgeUrl, bridgeToken, setBridgeToken, bridgeState, bridgeError, approvalNote, run, saveAndConnect, disconnectBridge, clearBridge, manualBackup} = c;
  return (
      <Sheet title="AI / Köprü" subtitle="Cloudflare Worker üzerinden MCP bağlantısı"
        visible={sheet === 'ai'} onClose={() => setSheet(null)}>
        <Text style={S.dimTxt}>Worker URL</Text>
        <TextInput style={U.sheetInput} value={bridgeUrl} onChangeText={setBridgeUrl}
          autoCapitalize="none" autoCorrect={false} placeholder="https://clipmcp-bridge.…workers.dev" placeholderTextColor={T.faint} />
        <Text style={S.dimTxt}>Ortak token · CLIPMCP_BRIDGE_TOKEN</Text>
        <TextInput style={U.sheetInput} value={bridgeToken} onChangeText={setBridgeToken}
          autoCapitalize="none" autoCorrect={false} secureTextEntry placeholder="Kendi seçtiğin token" placeholderTextColor={T.faint} />
        <Text style={S.dimTxt}>Durum: {({offline: 'Çevrimdışı', connecting: 'Bağlanıyor', online: 'Çevrimiçi'} as Record<string, string>)[bridgeState]} · Proje: {project?.id}</Text>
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
        {opLog.slice().reverse().map((l: any, i: number) => (
          <Text key={i} style={S.logTxt}>v{l.version} · {l.source} · {l.summary_tr}</Text>
        ))}
      </Sheet>
  );
}
