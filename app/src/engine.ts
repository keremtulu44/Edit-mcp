import {NativeModules} from 'react-native';
/** Yerel motor çağrıları ve ortak yardımcılar. Uygulama durumu App.tsx'te, köprü useBridge.ts'te. */
const engine = () => NativeModules.EditorEngine;
export const call = async <T,>(fn: string, ...args: any[]): Promise<T> => {
  const Engine = engine();
  if (!Engine?.[fn]) throw new Error(`NATIVE_MODULE_UNAVAILABLE: ${fn}`);
  const value = await (Engine as any)[fn](...args);
  if (typeof value !== 'string') return value as T;
  try { return JSON.parse(value) as T; } catch { return value as unknown as T; }
};

export type Clip = any; export type Track = any; export type Project = any;
export type Cap = any; export type OpLogItem = any; export type CatalogItem = any;

export type SheetKey = 'edit' | 'media' | 'audio' | 'text' | 'transition' | 'effects' | 'export' | 'ai' | null;

/** Cihaza gömülü geçişler (app assets/shaders) — bunlar gerçek görsel üretir. */
export const EMBEDDED_EFFECTS = ['Fade', 'BlockSlide', 'SlideAwayRight', 'DuotoneFade', 'FadeColor', 'FadeGrayscale'];
export const TEXT_COLORS = ['#FFFFFF', '#0B0D13', '#FFD166', '#EF476F', '#06D6A0', '#4CC3FF'];

export const op = (type: string, extra: Record<string, any> = {}) => ({type, ...extra});

export const effectIdOf = (item: CatalogItem) =>
  (item?.source?.file || item?.id || '').split('/').pop()?.replace(/\.(glsl|sksl)$/i, '') || item?.id;

export const maxEndOf = (track?: Track) =>
  (track?.clips || []).reduce((m: number, c: Clip) => Math.max(m, c.timeline_start_ms + c.duration_ms), 0);

export async function sendOps(ops: any[], summary_tr: string, source = 'insan') {
  const st = await call<any>('getProjectState');
  return call<any>('applyOps', JSON.stringify({
    base_version: st.version, source, summary_tr, ops,
  }));
}

/** Panellerin App'ten aldığı durum ve işlevler. */
export type SheetCtx = Record<string, any>;

/** Cihaza gömülü (AGSL) hazır filtreler — assets/shaders/catalog/<id>.agsl ile birebir. */
export const BUNDLED_FILTERS = [
  {id: 'filter_brightnesscontrast', name: 'Parlaklık / kontrast'},
  {id: 'filter_saturation', name: 'Doygunluk'},
  {id: 'filter_temperature', name: 'Sıcaklık'},
  {id: 'filter_vignette', name: 'Vinyet'},
  {id: 'filter_grain', name: 'Tane'},
  {id: 'filter_sharpen', name: 'Keskinleştirme'},
] as const;
