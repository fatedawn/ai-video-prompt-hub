import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { toBoard, exportPack } from '../lib/core.mjs';
import { validateDoc } from '../lib/gates.mjs';
import { planLimits } from '../lib/duration.mjs';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const cli = (entry, ...args) => spawnSync(process.execPath, [path.join(root, entry), ...args], {encoding:'utf8'});
const doc = durations => ({shots:durations.map((duration,i)=>({id:'s'+i, segment:1, duration, shot_text:'远景。'}))});
const sizes = board => board.episodes[0].segments.map(s=>s.hubShotIds);

test('default project groups 12s into one segment; 8s budget groups it into two',()=>{
  const d = doc([4,4,4]);
  assert.deepEqual(sizes(toBoard(d)), [['s0','s1','s2']]);
  d.params = {maxSegmentSeconds:8, minCutSeconds:2, maxCutSeconds:5};
  assert.deepEqual(sizes(toBoard(d)), [['s0','s1'],['s2']]);
  assert.equal(validateDoc(d).ok,true);
});
test('reject malformed, inconsistent, and nonfinite budgets',()=>{
  for(const x of [true,'',' ','-1','0','NaN','Infinity','8s'])
    assert.throws(()=>planLimits({'max-segment':x}));
  assert.throws(()=>planLimits({'min-cut':'5','max-cut':'4'}));
  assert.throws(()=>planLimits({'min-cut':'5','max-segment':'4'}));
  assert.throws(()=>toBoard({...doc([3]),params:{maxSegmentSeconds:null}}));
  for(const x of [0,-1,'3',null,NaN,Infinity]) assert.throws(()=>toBoard(doc([x])));
});
test('boundary does not split decimal sums due to floating point',()=>{
  const d = {...doc([0.1,0.2]),params:{minCutSeconds:0.1,maxCutSeconds:0.2,maxSegmentSeconds:0.3}};
  assert.deepEqual(sizes(toBoard(d)),[['s0','s1']]);
  assert.equal(validateDoc(d).ok,true);
  d.shots[1].duration=0.21;
  assert.equal(validateDoc(d).ok,false);
});
test('both protocols keep centisecond duration at the cap and exact cut offsets',()=>{
  for (const d of [doc([4.06]),doc([1.03,3.03])]) {
    d.params={minCutSeconds:1,maxCutSeconds:4.06,maxSegmentSeconds:4.06};
    assert.equal(validateDoc(d).ok,true);
    for(const protocol of ['h3','seedance']){
      const [item]=exportPack(toBoard(d),{protocol}).manifest;
      assert.equal(item.seconds,4.06);
      if(protocol==='h3') assert.deepEqual(item.cutStarts,d.shots.length===1?[0]:[0,1.03]);
    }
  }
  assert.throws(()=>toBoard(doc([1.001])),/0.01/);
});
test('native boards are not resegmented; unrounded summed lengths and empty boards fail',()=>{
  const d={params:{maxSegmentSeconds:6,minCutSeconds:1,maxCutSeconds:4},episodes:[{segments:[{id:'A',cuts:[{seconds:3.01,shot:'静'},{seconds:3,shot:'静'}]}]}]};
  const b=toBoard(d);
  assert.equal(b.episodes[0].segments.length,1);
  assert.equal(validateDoc(d).gates.find(g=>g.id==='segment-cap').ok,false);
  assert.throws(()=>exportPack(b),/A/);
  assert.throws(()=>exportPack(toBoard(doc([]))),/分段/);
});
test('strict drama narrows rather than widens a project limit',()=>{
  const d={...doc([4]),params:{maxSegmentSeconds:8,minCutSeconds:2,maxCutSeconds:3}};
  assert.equal(validateDoc(d,{strictDrama:true}).gates.find(g=>g.id==='cut-length').ok,false);
});
test('CLI plan → validate → both packs; over-budget clip fails without writing a pack', t=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'shot-budget-'));
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  const md=path.join(dir,'shots.md'), json=path.join(dir,'shots.json');
  fs.writeFileSync(md,'[0-4秒] 远景。\n[4-8秒] 近景。\n[8-12秒] 特写。');
  const vg='videogen/cli.mjs', ex='tools/shuohao-export/cli.mjs';
  assert.equal(cli(vg,'plan',md,'--out',json,'--max-segment','8','--min-cut','2','--max-cut','5').status,0);
  const d=JSON.parse(fs.readFileSync(json));
  assert.deepEqual(d.params,{maxSegmentSeconds:8,minCutSeconds:2,maxCutSeconds:5});
  const checked=cli(vg,'validate',json); assert.equal(checked.status,0,checked.stderr);
  for(const protocol of ['h3','seedance']){
    const out=path.join(dir,protocol), res=cli(ex,'export',json,'--protocol',protocol,'--out',out);
    assert.equal(res.status,0,res.stderr);
    const manifest=JSON.parse(fs.readFileSync(path.join(out,protocol==='h3'?'manifest.json':'seedance-manifest.json')));
    assert.deepEqual(manifest.map(m=>m.seconds),[8,4]);
    assert.deepEqual(manifest.flatMap(m=>m.hubShotIds),d.shots.map(s=>s.id));
  }
  d.shots[0].duration=9;fs.writeFileSync(json,JSON.stringify(d));
  assert.notEqual(cli(vg,'validate',json).status,0);
  for(const protocol of ['h3','seedance']){
    const out=path.join(dir,'bad-'+protocol), res=cli(ex,'export',json,'--protocol',protocol,'--out',out);
    assert.notEqual(res.status,0);assert.match(res.stderr,/9 秒/);assert.equal(fs.existsSync(out),false);
  }
  fs.writeFileSync(md,'[0-0.5秒] 远景。\n[0.5-1.0秒] 近景。');
  const half=cli(vg,'plan',md,'--out',json,'--min-cut','0.5','--max-cut','0.5','--max-segment','1');
  assert.equal(half.status,0,half.stderr);
  assert.deepEqual(JSON.parse(fs.readFileSync(json)).shots.map(s=>s.duration),[0.5,0.5]);
  assert.equal(cli(vg,'validate',json).status,0);
  const halfOut=path.join(dir,'half');
  assert.equal(cli(ex,'export',json,'--protocol','h3','--out',halfOut).status,0);
  const [h]=JSON.parse(fs.readFileSync(path.join(halfOut,'manifest.json')));
  assert.deepEqual([h.seconds,h.cutStarts],[1,[0,0.5]]);
  const missing=path.join(dir,'no-plan.json');
  assert.notEqual(cli(vg,'plan',md,'--out',missing,'--max-segment').status,0);
  assert.equal(fs.existsSync(missing),false);
});
