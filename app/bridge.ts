export type BridgeConfig = {url: string; token: string};

export function normalizeBridgeUrl(value: string): string {
  const url = value.trim().replace(/\/+$/, '');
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

export async function executeBridgeMessage(message: any, invoke: (fn: string, ...args: any[]) => Promise<any>): Promise<any> {
  if (message?.type === 'op') return invoke('applyOps', JSON.stringify({...message.payload, source: 'ajan'}));
  if (message?.type === 'request' && typeof message.action === 'string') {
    return invoke('bridgeRequest', message.action, JSON.stringify(message.payload || {}));
  }
  return null;
}
