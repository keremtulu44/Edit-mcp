/** CapCut tarzı koyu tema — tek doğruluk kaynağı; renkleri buradan al. */
export const T = {
  bg: '#0d0f14',
  surface: '#161922',
  surface2: '#1f2330',
  surface3: '#2a3040',
  line: '#2b3143',
  lineSoft: '#232939',
  text: '#f3f5fa',
  dim: '#98a1b5',
  faint: '#667088',
  accent: '#4cc3ff',
  accentSoft: 'rgba(76,195,255,0.14)',
  accent2: '#ffb64d',
  danger: '#ff5d70',
  dangerSoft: 'rgba(255,93,112,0.16)',
  ok: '#4ade9c',
  okSoft: 'rgba(74,222,156,0.14)',
  purple: '#a78bfa',
  purpleSoft: 'rgba(167,139,250,0.16)',
  radiusS: 7,
  radiusM: 11,
  radiusL: 16,
  previewMax: 240,
  laneVideo: 58,
  laneOther: 36,
} as const;

export type Theme = typeof T;

/** ms → m:ss.s biçimi; zaman etiketleri için tek yer. */
export function fmtTime(ms: number): string {
  const s = Math.max(0, ms) / 1000;
  const m = Math.floor(s / 60);
  const rest = s - m * 60;
  return m > 0 ? `${m}:${rest.toFixed(1).padStart(4, '0')}` : `${rest.toFixed(1)}s`;
}

export function fmtBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '?';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
