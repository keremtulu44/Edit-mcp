export type BridgeConfig = {url: string; token: string};

const LOCAL_AUTHORITY = /^(?:localhost|127\.0\.0\.1|10\.0\.2\.2)(?::[0-9]+)?(?:\/|$)/i;

export function normalizeBridgeUrl(value: string): string {
  let url = value.trim().replace(/\/+$/, '');
  if (!url) throw new Error('Worker adresi boş olamaz.');
  // Kullanıcı bazen http:// yazar veya şemayı atlar; yerel adresler hariç https'e yükselt.
  const withScheme = /^([a-z][a-z0-9+.-]*):\/\/(.*)$/i.exec(url);
  if (withScheme) {
    if (/^http$/i.test(withScheme[1]) && !LOCAL_AUTHORITY.test(withScheme[2])) url = 'https://' + withScheme[2];
  } else {
    url = (LOCAL_AUTHORITY.test(url) ? 'http://' : 'https://') + url;
  }
  if (!/^https:\/\/[A-Za-z0-9.-]+(?::[0-9]+)?(?:\/[^\s?#]*)?$/i.test(url) &&
      !/^http:\/\/(?:localhost|127\.0\.0\.1|10\.0\.2\.2)(?::[0-9]+)?(?:\/[^\s?#]*)?$/i.test(url)) {
    throw new Error('Geçerli bir HTTPS Worker adresi girin; kullanıcı adı, sorgu veya fragment kullanmayın.');
  }
  if (url.includes('@') || /[\s?#]/.test(url)) throw new Error('Worker adresi boşluk, kullanıcı adı, sorgu veya fragment içeremez.');
  return url;
}

export function validateBridgeToken(token: string): string {
  const value = token.trim();
  if (!value || value.length > 256 || /[\s\u0000-\u001f\u007f]/.test(value)) {
    throw new Error('Ortak token boş olamaz, 256 karakteri aşamaz veya boşluk/kontrol karakteri içeremez.');
  }
  return value;
}

export function bridgeSocketUrl(base: string, projectId: string): string {
  return `${base.replace(/^https:/i, 'wss:').replace(/^http:/i, 'ws:')}/ws?project_id=${encodeURIComponent(projectId)}`;
}

export function bridgeHeaders(token: string): Record<string, string> {
  return {'Content-Type': 'application/json', Authorization: `Bearer ${token}`};
}

export function mutatesProject(message: any): boolean {
  return message?.type === 'op' || (message?.type === 'request' &&
    ['undo', 'redo', 'finish_media_upload', 'upload_media'].includes(message.action));
}

/** WP-3: telefon onayı eşikleri — bu paketler ajan token'sız uygulanamaz. */
export const APPROVAL_DELETE_THRESHOLD = 5;
export const APPROVAL_REQUIRES: string[] = ['apply_project_patch'];

export function needsApproval(ops: any[]): boolean {
  if (!Array.isArray(ops)) return false;
  const deletes = ops.filter(o => o?.type === 'delete').length;
  return deletes > APPROVAL_DELETE_THRESHOLD || ops.some(o => APPROVAL_REQUIRES.includes(o?.type));
}

export async function executeBridgeMessage(message: any, invoke: (fn: string, ...args: any[]) => Promise<any>): Promise<any> {
  if (message?.type === 'op') return invoke('applyOps', JSON.stringify({...message.payload, source: 'ajan'}));
  if (message?.type === 'request' && typeof message.action === 'string') {
    return invoke('bridgeRequest', message.action, JSON.stringify(message.payload || {}));
  }
  return null;
}
