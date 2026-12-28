import test from 'node:test';
import assert from 'node:assert/strict';
import {selectMotion3d,validateSpec,listMotion3d,compositionFor} from '../plan.mjs';
import {recommend} from '../../router/lib/plan.mjs';
import {loadData} from '../../router/lib/data.mjs';
test('template registry, deterministic params and explicit selection',()=>{
 assert.equal(listMotion3d().templates.length,2);
 let p=selectMotion3d('Three.js 星球轨道粒子');assert.equal(p.template,'orbital-core');assert.equal(compositionFor(p.spec),'OrbitalCore');
 assert.equal(selectMotion3d('我要产品旋转，产品三维展示').template,'product-reveal');
 assert.equal(selectMotion3d('Three.js 真实三维产品旋转展示').template,'product-reveal');
 assert.equal(selectMotion3d('',{template:'product-reveal',aspect:'9:16',duration_s:60}).spec.duration_s,30);
 assert.throws(()=>selectMotion3d('',{template:'invalid'}));
 assert.equal(selectMotion3d('PPT 知识讲解'),null);assert.equal(selectMotion3d('PPT 科普星球轨道'),null);assert.equal(selectMotion3d('不要三维动画，PPT'),null);
});
test('strict spec, no arbitrary executable content',()=>{
 const s=selectMotion3d('three.js').spec;
 for(const x of [{...s,template:'../../evil'},{...s,duration_s:300},{...s,script:'alert(1)'},{...s,seed:-1},{...s,palette:'file://foo'}]) assert.throws(()=>validateSpec(x));
 assert.deepEqual(validateSpec(s),s);
});
test('main router chooses actual 3D pipeline without replacing ordinary PPT route',()=>{
 const data=loadData();const p=recommend(data,'三维动画：产品旋转与三维展示',{budget:'free-cpu',duration:8,aspect:'16:9'});
 assert.equal(p.route.primary,'C');assert.equal(p.inputs.aspect,p.motion3d.spec.aspect);assert.equal(p.inputs.duration_s,p.motion3d.spec.duration_s);assert.equal(p.motion3d.template,'product-reveal');assert.ok(p.steps.some(s=>s.cmds.some(c=>c.includes('motion3d/cli.mjs render'))));
 assert.equal(recommend(data,'PPT 幻灯片科普',{budget:'free-cpu'}).route.primary,'P');
});
