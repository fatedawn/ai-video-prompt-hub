import test from 'node:test';
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

test('real stdio registration, source lookup, style choice and integrated planning',async()=>{
  const client=new Client({name:'avph-agent-test',version:'0'});
  await client.connect(new StdioClientTransport({command:'node',args:['src/server.mjs'],cwd:new URL('..',import.meta.url).pathname}));
  try{
    const names=(await client.listTools()).tools.map(t=>t.name);
    for(const name of ['list_agent_registry','choose_video_style','select_agent_video_plan','search_video_prompts'])assert.ok(names.includes(name),name);
    const call=async(name,args)=>JSON.parse((await client.callTool({name,arguments:args})).content[0].text);
    const registry=await call('list_agent_registry',{model:'MiniMax H3'});assert.ok(registry.sources.some(x=>x.repo==='BeatAPI/awesome-minimax-h3-prompts'));assert.ok(registry.styles.length>=14);
    const style=await call('choose_video_style',{content:'国风水墨仙侠漫剧',medium:'漫剧'});assert.equal(style.choices[0].id,'ink-fantasy');
    const plan=await call('select_agent_video_plan',{content:'国风水墨仙侠漫剧',medium:'漫剧',budget:'api-key'});assert.ok(plan.read_only);assert.equal(plan.styles.choices[0].id,'ink-fantasy');assert.ok(plan.route.primary);assert.ok(plan.source_candidates.length);
    const cpu=await call('select_agent_video_plan',{content:'PPT 科普讲解',budget:'free-cpu'});assert.deepEqual(cpu.model_candidates,[]);
    const hits=await call('search_video_prompts',{query:'Seedance',source_repo:'AtlasCloudAI/awesome-seedance-2.5-prompts-skills',include_link_only:true,limit:2});assert.ok(hits.total>0);assert.ok(hits.hits.every(h=>h.access==='link-only'&&h.snippet===null));
    const record=await call('get_video_prompt',{id:hits.hits[0].id});assert.equal(record.prompt,null);assert.ok(record.read_at);
  }finally{await client.close();}
});

test('real 3D MCP planning and auto router: read-only, no AI provider',async()=>{
 const client=new Client({name:'avph-three-test',version:'0'});
 await client.connect(new StdioClientTransport({command:'node',args:['src/server.mjs'],cwd:new URL('..',import.meta.url).pathname}));
 try{
  const call=async(name,args)=>JSON.parse((await client.callTool({name,arguments:args})).content[0].text);
  const list=await call('list_motion3d_templates',{});assert.equal(list.templates.length,2);
  const plan=await call('get_motion3d_plan',{content:'Three.js 星球轨道运动',duration_s:6});assert.equal(plan.template,'orbital-core');assert.equal(plan.spec.duration_s,6);assert.equal(plan.read_only,true);
  const auto=await call('select_agent_video_plan',{content:'三维产品旋转 3d产品',budget:'free-cpu',duration_s:8});assert.equal(auto.route.primary,'C');assert.equal(auto.motion3d.template,'product-reveal');assert.deepEqual(auto.model_candidates,[]);
  const source=await call('list_agent_registry',{query:'three.js'});assert.ok(source.sources.some(s=>s.repo==='mrdoob/three.js'));
 }finally{await client.close();}
});
