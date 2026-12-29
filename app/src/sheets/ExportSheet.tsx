import React from 'react';
import {Text, View} from 'react-native';
import {Btn, Chip, ChipRow, Note, Sheet} from '../ui';
import {call} from '../engine';
import {S} from '../styles';
import type {SheetCtx} from '../engine';

export default function ExportSheet({c}: {c: SheetCtx}) {
  const {sheet, setSheet, exportJob, setExportJob, busy, fps, setFps, run} = c;
  return (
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
        <Note tone="dim">Önizleme ile aynı render hattı kodlanır; ses klipleri AAC olarak eklenir (cihazda henüz doğrulanmadı).</Note>
      </Sheet>
  );
}
