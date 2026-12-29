import React from 'react';
import {Alert, AppState, NativeModules, Text, TouchableOpacity} from 'react-native';
import renderer, {act} from 'react-test-renderer';
import {afterEach, beforeEach, expect, it, jest} from '@jest/globals';
import App, {call} from '../App';
import {bridgeSocketUrl, executeBridgeMessage, needsApproval, normalizeBridgeUrl, validateBridgeToken} from '../bridge';
import {moveRange, trimRange} from '../src/Timeline';

const project = {id:'proj_test',version:1,tracks:[{id:'track_v1',type:'video',blend_mode:'normal',clips:[]}],settings:{width:1280,height:720}};
const mockEngine = {
  initProject: jest.fn(async () => JSON.stringify(project)),
  getProjectState: jest.fn(async () => JSON.stringify(project)),
  getOpLog: jest.fn(async () => '[]'),
  getCapabilities: jest.fn(async () => JSON.stringify({shader_dialect:'AGSL',ms_per_frame_160x90:2,agent_enabled:true})),
  getFrames: jest.fn(async () => JSON.stringify({frames:[]})),
  getCatalogSeed: jest.fn(async () => '[]'),
  pickMedia: jest.fn(async () => JSON.stringify({cancelled:true})),
  getBridgeConfig: jest.fn(async () => JSON.stringify({url:'',token:''})),
  saveBridgeConfig: jest.fn(async () => JSON.stringify({saved:true})),
  clearBridgeConfig: jest.fn(async () => JSON.stringify({cleared:true})),
  setAgentEnabled: jest.fn(async () => JSON.stringify({agent_enabled:true})),
  takeover: jest.fn(async () => JSON.stringify({takeover:true})),
  bridgeRequest: jest.fn(async () => JSON.stringify({ok:true})),
  applyOps: jest.fn(async () => JSON.stringify({version_after:2})),
  importTemplate: jest.fn(async () => JSON.stringify({imported:true,slots:1})),
  installShader: jest.fn(async () => JSON.stringify({installed:true,params:0})),
  removeUserShader: jest.fn(async () => JSON.stringify({removed:true,id:'user_x'})),
} as any;
const originalWebSocket=global.WebSocket,originalFetch=global.fetch;
let sockets:any[]=[];
class FakeSocket {
  readyState=0;onopen:any;onclose:any;onerror:any;onmessage:any;sent:any[]=[];
  constructor(public url:string,public protocols:any,public options:any){sockets.push(this);}
  send(data:string){this.sent.push(data);}
  close(){this.readyState=3;this.onclose?.();}
  open(){this.readyState=1;this.onopen?.();}
}

beforeEach(() => {
  NativeModules.EditorEngine=mockEngine; sockets=[]; global.WebSocket=FakeSocket as any; global.fetch=jest.fn(async()=>({ok:true,json:async()=>({saved:true,version:1})})) as any;
  jest.clearAllMocks(); mockEngine.getBridgeConfig.mockImplementation(async()=>JSON.stringify({url:'',token:''}));
});

afterEach(() => {global.WebSocket=originalWebSocket;global.fetch=originalFetch;});

const findButton = (tree:any, label:string) => tree.root.findAllByType(TouchableOpacity)
  .find((x:any)=>JSON.stringify(x.findAllByType(Text).map((t:any)=>t.props.children)).includes(label));

it('renders ClipMcp and calls native Promise methods without callback arguments', async () => {
  let tree:any;await act(async()=>{tree=renderer.create(<App/>);});
  expect(JSON.stringify(tree.toJSON())).toContain('ClipMcp');expect(mockEngine.getProjectState).toHaveBeenCalledWith();expect(mockEngine.getFrames).toHaveBeenCalledWith('[1500]',480);
  await act(async()=>{tree.unmount();});
});

it('parses native JSON and preserves plain results',async()=>{
  expect(await call('getProjectState')).toEqual(project);NativeModules.EditorEngine={...mockEngine,plain:jest.fn(async()=> 'ok')};expect(await call('plain')).toBe('ok');
});

it('normalizes HTTPS URLs, rejects token leakage in URLs, and builds a single-project socket',()=>{
  expect(normalizeBridgeUrl(' https://bridge.example.workers.dev/ ')).toBe('https://bridge.example.workers.dev');
  expect(normalizeBridgeUrl('http://bridge.example.workers.dev')).toBe('https://bridge.example.workers.dev');
  expect(normalizeBridgeUrl('bridge.example.workers.dev/')).toBe('https://bridge.example.workers.dev');
  expect(normalizeBridgeUrl('http://127.0.0.1:8787')).toBe('http://127.0.0.1:8787');
  expect(()=>normalizeBridgeUrl('https://bridge.example.workers.dev?token=bad')).toThrow();
  expect(()=>validateBridgeToken('bad token')).toThrow();
  expect(bridgeSocketUrl('https://bridge.example.workers.dev','proj_test')).toBe('wss://bridge.example.workers.dev/ws?project_id=proj_test');
});

it('flags approval-threshold packages and blocks unapproved destructive ops',async()=>{
  expect(needsApproval([{type:'delete'},{type:'delete'},{type:'delete'},{type:'delete'},{type:'delete'}])).toBe(false);
  expect(needsApproval([{type:'delete'},{type:'delete'},{type:'delete'},{type:'delete'},{type:'delete'},{type:'delete'}])).toBe(true);
  expect(needsApproval([{type:'apply_project_patch'}])).toBe(true);
  expect(needsApproval([{type:'set_opacity'}])).toBe(false);
  mockEngine.getBridgeConfig.mockImplementation(async()=>JSON.stringify({url:'https://bridge.example.workers.dev',token:'fixture-token'}));
  let tree:any;await act(async()=>{tree=renderer.create(<App/>);});
  await act(async()=>{sockets[0].open();});
  const ops=Array.from({length:6},(_,i)=>({type:'delete',track_id:'track_v1',clip_id:'c'+i}));
  await act(async()=>{sockets[0].onmessage({data:JSON.stringify({type:'op',correlation_id:'x1',payload:{base_version:1,ops}})});});
    const rejected=JSON.parse(sockets[0].sent.find((x:any)=>x.includes('"correlation_id":"x1"')));
  expect(rejected.result.error).toBe('APPROVAL_REQUIRED');
  expect(mockEngine.applyOps).not.toHaveBeenCalled();
  // approval_token ile geçer
  await act(async()=>{sockets[0].onmessage({data:JSON.stringify({type:'op',correlation_id:'x2',payload:{base_version:1,ops,approval_token:'tok'}})});});
  expect(mockEngine.applyOps).toHaveBeenCalled();
  await act(async()=>{tree.unmount();});
});

it('shows an approval card for request_approval and returns the decision over correlation',async()=>{
  const spy=jest.spyOn(Alert,'alert').mockImplementation(()=>{});
  mockEngine.getBridgeConfig.mockImplementation(async()=>JSON.stringify({url:'https://bridge.example.workers.dev',token:'fixture-token'}));
  let tree:any;await act(async()=>{tree=renderer.create(<App/>);});
  await act(async()=>{sockets[0].open();});
  await act(async()=>{sockets[0].onmessage({data:JSON.stringify({type:'request',action:'request_approval',correlation_id:'a1',payload:{summary_tr:'100 klip silme',op_types:['delete'],affected_count:100}})});});
  expect(spy.mock.calls[0][0]).toBe('Onay Gerekli');
  expect(spy.mock.calls[0][1]).toContain('100 klip silme');
  const buttons=spy.mock.calls[0]![2]!;
  await act(async()=>{(buttons.find((b:any)=>b.text==='Onayla') as any).onPress();});
  const sent=JSON.parse(sockets[0].sent.find((x:any)=>x.includes('"correlation_id":"a1"')));
  expect(sent.result.approved).toBe(true);expect(sent.result.reason).toBe('user_approved');
  await act(async()=>{sockets[0].onmessage({data:JSON.stringify({type:'request',action:'request_approval',correlation_id:'a2',payload:{summary_tr:'Şablon yükle'}})});});
  const buttons2=spy.mock.calls[1]![2]!;
  await act(async()=>{(buttons2.find((b:any)=>b.text==='Reddet') as any).onPress();});
  const sent2=JSON.parse(sockets[0].sent.find((x:any)=>x.includes('"correlation_id":"a2"')));
  expect(sent2.result.approved).toBe(false);expect(sent2.result.reason).toBe('user_rejected');
  spy.mockRestore();
  await act(async()=>{tree.unmount();});
});

it('applies an imported template only after the approval card is accepted',async()=>{
  const spy=jest.spyOn(Alert,'alert').mockImplementation(()=>{});
  mockEngine.getBridgeConfig.mockImplementation(async()=>JSON.stringify({url:'https://bridge.example.workers.dev',token:'fixture-token'}));
  let tree:any;await act(async()=>{tree=renderer.create(<App/>);});
  await act(async()=>{sockets[0].open();});
  const payload={project_json:JSON.stringify({id:'proj_test',version:1,tracks:[]}),asset_map:{slot:'asset_a'}};
  // Reddet: native çağrılmaz
  await act(async()=>{sockets[0].onmessage({data:JSON.stringify({type:'request',action:'import_template',correlation_id:'i1',payload})});});
  const reject=(spy.mock.calls[0]![2] as any[]).find((b:any)=>b.text==='Reddet') as any;
  await act(async()=>{reject.onPress();});
  const sent=JSON.parse(sockets[0].sent.find((x:any)=>x.includes('"correlation_id":"i1"')));
  expect(sent.result.approved).toBe(false);expect(mockEngine.importTemplate).not.toHaveBeenCalled();
  // Onayla: native çağrılır ve sonuç correlation ile döner
  await act(async()=>{sockets[0].onmessage({data:JSON.stringify({type:'request',action:'import_template',correlation_id:'i2',payload})});});
  const approve=(spy.mock.calls[1]![2] as any[]).find((b:any)=>b.text==='Onayla') as any;
  await act(async()=>{approve.onPress();});
  expect(mockEngine.importTemplate).toHaveBeenCalledWith(JSON.stringify(payload));
  const sent2=JSON.parse(sockets[0].sent.find((x:any)=>x.includes('"correlation_id":"i2"')));
  expect(sent2.result.imported).toBe(true);
  spy.mockRestore();
  await act(async()=>{tree.unmount();});
});

it('routes shader lab installs through the approval card and removes on consent',async()=>{
  const spy=jest.spyOn(Alert,'alert').mockImplementation(()=>{});
  mockEngine.getBridgeConfig.mockImplementation(async()=>JSON.stringify({url:'https://bridge.example.workers.dev',token:'fixture-token'}));
  let tree:any;await act(async()=>{tree=renderer.create(<App/>);});
  await act(async()=>{sockets[0].open();});
  const payload={id:'user_grain',agsl:'uniform shader _from; half4 main(float2 p){return _from.eval(p);}'} as Record<string,unknown>;
  // Kurulum reddi: native çağrılmaz
  await act(async()=>{sockets[0].onmessage({data:JSON.stringify({type:'request',action:'install_shader',correlation_id:'s1',payload})});});
  const reject=(spy.mock.calls[0]![2] as any[]).find((b:any)=>b.text==='Reddet') as any;
  await act(async()=>{reject.onPress();});
  const sent=JSON.parse(sockets[0].sent.find((x:any)=>x.includes('"correlation_id":"s1"')));
  expect(sent.result.approved).toBe(false);expect(mockEngine.installShader).not.toHaveBeenCalled();
  // Onay: installShader string payload ile çağrılır, sonuç correlation ile döner
  await act(async()=>{sockets[0].onmessage({data:JSON.stringify({type:'request',action:'install_shader',correlation_id:'s2',payload})});});
  const approve=(spy.mock.calls[1]![2] as any[]).find((b:any)=>b.text==='Onayla') as any;
  await act(async()=>{approve.onPress();});
  expect(mockEngine.installShader).toHaveBeenCalledWith(JSON.stringify(payload));
  const sent2=JSON.parse(sockets[0].sent.find((x:any)=>x.includes('"correlation_id":"s2"')));
  expect(sent2.result.installed).toBe(true);
  // Silme reddi: removeUserShader çağrılmaz
  await act(async()=>{sockets[0].onmessage({data:JSON.stringify({type:'request',action:'remove_user_shader',correlation_id:'s3',payload:{id:'user_grain'}})});});
  const reject2=(spy.mock.calls[2]![2] as any[]).find((b:any)=>b.text==='Reddet') as any;
  await act(async()=>{reject2.onPress();});
  const sent3=JSON.parse(sockets[0].sent.find((x:any)=>x.includes('"correlation_id":"s3"')));
  expect(sent3.result.approved).toBe(false);expect(mockEngine.removeUserShader).not.toHaveBeenCalled();
  spy.mockRestore();
  await act(async()=>{tree.unmount();});
});

it('timeline move and trim ranges respect neighbors and transition overlaps',()=>{
  const track={id:'track_v1',type:'video',clips:[
    {id:'a',timeline_start_ms:0,duration_ms:4000},
    {id:'b',timeline_start_ms:3400,duration_ms:4000,transition_in:{effect_id:'Fade',duration_ms:600}},
    {id:'c',timeline_start_ms:8000,duration_ms:2000},
  ]};
  // b'nin taşıma aralığı: a'nın Fade çıkışı 600ms çakışmaya izin verir → 3400'e kadar; üst sınır c.start+0-dur
  const [lo,hi]=moveRange(track as any,'b',4000,3400);
  expect(lo).toBe(3400); expect(hi).toBe(4000);
  // a: alt sınır 0, üst sınır b.start+limit-dur
  const [alo,ahi]=moveRange(track as any,'a',4000,0);
  expect(alo).toBe(0); expect(ahi).toBe(0); // b 3400'de başlıyor; a'nın sonuna taşınması çakışma üretir → mevcut konum
  // Sol kırpma: başlangıç a'nın sonu (4000) - 600 çakışma payına kadar inebilir; sağ uç sabit → en fazla end - MIN_DUR
  const tl=trimRange(track as any,'b','l',{id:'b',timeline_start_ms:3400,duration_ms:4000,transition_in:{effect_id:'Fade',duration_ms:600}} as any);
  expect(tl.minStart).toBe(3400); expect(tl.maxStart).toBe(7200);
  // Sağ kırpma: b'nin süresi c.start+0-b.start'a kadar uzayabilir
  const tr=trimRange(track as any,'b','r',{id:'b',timeline_start_ms:3400,duration_ms:4000,transition_in:{effect_id:'Fade',duration_ms:600}} as any);
  expect(tr.maxDur).toBe(4600);
  // Tek klip: sınırsız
  const solo={id:'t',type:'video',clips:[{id:'x',timeline_start_ms:1000,duration_ms:2000}]};
  const [slo,shi]=moveRange(solo as any,'x',2000,1000);
  expect(slo).toBe(0); expect(shi).toBe(Number.MAX_SAFE_INTEGER);
});

it('restores the shared token and auto-connects without pairing or automatic backup',async()=>{
  mockEngine.getBridgeConfig.mockImplementation(async()=>JSON.stringify({url:'https://bridge.example.workers.dev',token:'fixture-token'}));
  let tree:any;await act(async()=>{tree=renderer.create(<App/>);});
  expect(sockets).toHaveLength(1);expect(sockets[0].url).toBe('wss://bridge.example.workers.dev/ws?project_id=proj_test');expect(sockets[0].options.headers.Authorization).toBe('Bearer fixture-token');
  await act(async()=>{sockets[0].open();});expect(sockets[0].sent.some((x:string)=>x.includes('sync_backup'))).toBe(false);expect(global.fetch).not.toHaveBeenCalled();
  await act(async()=>{tree.unmount();});
});

it('forwards reads and forces agent source for destructive operations',async()=>{
  const invoke=jest.fn(async()=>({ok:true}));
  await executeBridgeMessage({type:'request',action:'get_project',payload:{}},invoke);expect(invoke).toHaveBeenCalledWith('bridgeRequest','get_project','{}');
  await executeBridgeMessage({type:'op',payload:{base_version:1,ops:[{type:'delete'}],source:'insan'}},invoke);
  expect(JSON.parse((invoke.mock.calls[1] as any[])[1])).toMatchObject({source:'ajan',ops:[{type:'delete'}]});
});

it('shows token fields instead of pairing and offers explicit manual backup',async()=>{
  let tree:any;await act(async()=>{tree=renderer.create(<App/>);});
  const tab=findButton(tree,'AI / Köprü');
  await act(async()=>{tab.props.onPress();});const text=JSON.stringify(tree.toJSON());
  expect(text).toContain('CLIPMCP_BRIDGE_TOKEN');expect(text).toContain('Şimdi Yedekle (manuel)');expect(text).not.toContain('6 Haneli');
  await act(async()=>{tree.unmount();});
});

it('disconnects in background and reconnects in foreground without automatic backup',async()=>{
  let listener:any;const spy=jest.spyOn(AppState,'addEventListener').mockImplementation((_event:any,cb:any)=>{listener=cb;return {remove:()=>{}} as any;});
  mockEngine.getBridgeConfig.mockImplementation(async()=>JSON.stringify({url:'https://bridge.example.workers.dev',token:'fixture-token'}));
  let tree:any;await act(async()=>{tree=renderer.create(<App/>);});expect(sockets).toHaveLength(1);
  await act(async()=>{listener('background');});expect(sockets[0].readyState).toBe(3);
  await act(async()=>{listener('active');});expect(sockets).toHaveLength(2);expect(global.fetch).not.toHaveBeenCalled();
  await act(async()=>{tree.unmount();});spy.mockRestore();
});

it('shows the socket error detail in the bridge card when the connection fails',async()=>{
  mockEngine.getBridgeConfig.mockImplementation(async()=>JSON.stringify({url:'https://bridge.example.workers.dev',token:'fixture-token'}));
  let tree:any;await act(async()=>{tree=renderer.create(<App/>);});expect(sockets).toHaveLength(1);
  await act(async()=>{sockets[0].onerror?.({message:'Network request failed'});});
  const tab=findButton(tree,'AI / Köprü');
  await act(async()=>{tab.props.onPress();});
  const text=JSON.stringify(tree.toJSON());
  expect(text).toContain('Bağlantı hatası: Network request failed');expect(text).toContain('Çevrimdışı');
  await act(async()=>{tree.unmount();});
});

it('sends backup only when the manual button is pressed',async()=>{
  mockEngine.getBridgeConfig.mockImplementation(async()=>JSON.stringify({url:'https://bridge.example.workers.dev',token:'fixture-token'}));
  let tree:any;await act(async()=>{tree=renderer.create(<App/>);});
  const tab=findButton(tree,'AI / Köprü');
  await act(async()=>{tab.props.onPress();});expect(global.fetch).not.toHaveBeenCalled();
  const button=findButton(tree,'Şimdi Yedekle (manuel)');
  await act(async()=>{button.props.onPress();});expect(global.fetch).toHaveBeenCalledWith('https://bridge.example.workers.dev/backup',expect.objectContaining({method:'POST'}));
  await act(async()=>{tree.unmount();});
});
