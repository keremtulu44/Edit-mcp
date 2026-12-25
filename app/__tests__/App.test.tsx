import React from 'react';
import {NativeModules} from 'react-native';
import renderer, {act} from 'react-test-renderer';
import {beforeEach, expect, it, jest} from '@jest/globals';
import App, {call} from '../App';

const project = {id:'proj_test',version:1,tracks:[{id:'track_v1',type:'video',blend_mode:'normal',clips:[]}],settings:{width:1280,height:720}};
const mockEngine = {
  initProject: jest.fn(async () => JSON.stringify(project)),
  getProjectState: jest.fn(async () => JSON.stringify(project)),
  getOpLog: jest.fn(async () => '[]'),
  getCapabilities: jest.fn(async () => JSON.stringify({shader_dialect:'AGSL',ms_per_frame_160x90:2,agent_enabled:true})),
  getFrames: jest.fn(async () => JSON.stringify({frames:[]})),
  getCatalogSeed: jest.fn(async () => '[]'),
  pickMedia: jest.fn(async () => JSON.stringify({cancelled:true})),
};

beforeEach(() => { NativeModules.EditorEngine = mockEngine; jest.clearAllMocks(); });

it('renders ClipMcp and calls native Promise methods without callback arguments', async () => {
  let tree: any;
  await act(async () => { tree = renderer.create(<App />); });
  expect(JSON.stringify(tree.toJSON())).toContain('ClipMcp Editör');
  expect(mockEngine.getProjectState).toHaveBeenCalledWith();
  expect(mockEngine.getFrames).toHaveBeenCalledWith('[1500]',480);
  await act(async () => { tree.unmount(); });
});

it('parses native JSON and preserves plain results', async () => {
  expect(await call('getProjectState')).toEqual(project);
  NativeModules.EditorEngine = {...mockEngine, plain: jest.fn(async () => 'ok')};
  expect(await call('plain')).toBe('ok');
});
