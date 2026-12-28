// Read-only discovery and deterministic ranking. Original work, Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';

const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('zh', { granularity: 'word' }) : null;
const stop = new Set(['一个','这个','我要','希望','制作','视频','提示词','的','和','是','用','为','想','让','给','一个','一个人','the','a','an','of','to','and','with','for','video','prompt','make','create']);
export const normalize = (x) => String(x ?? '').normalize('NFKC').toLowerCase().trim();
export function queryTerms(input) {
  const s = normalize(input).slice(0, 1500);
  const words = segmenter ? [...segmenter.segment(s)].filter(x=>x.isWordLike).map(x=>x.segment) : (s.match(/[\p{L}\p{N}]+/gu) || []);
  return [...new Set(words.filter(x=>x.length>1 && !stop.has(x)))].slice(0, 24);
}
const includes = (s,q) => normalize(s).includes(normalize(q));
const text = (a) => Array.isArray(a) ? a.join(' ') : String(a || '');
export function rankPromptRecords(rows, q={}) {
  const full=normalize(q.query),terms=queryTerms(full),hits=[];
  const limit=Math.max(1,Math.min(50,Number.isFinite(q.limit)?Math.trunc(q.limit):10));
  const rawOffset=Number(q.cursor??0),offset=Number.isSafeInteger(rawOffset)&&rawOffset>=0?rawOffset:0;
  for(const p of rows){
    const link = p.access==='link-only'||!String(p.prompt||'').trim();
    if(!q.include_link_only&&q.access!=='link-only'&&link)continue;
    if(q.access==='full'&&link||q.access==='link-only'&&!link)continue;
    if(q.medium&&p.medium!==q.medium||q.direction&&p.direction!==q.direction||q.art_style&&(p.art_style||'')!==q.art_style||q.language&&p.language!==q.language)continue;
    if(q.genre&&!includes(p.genre,q.genre)||q.model&&!includes(p.model,q.model)||q.source_repo&&p.source_repo!==q.source_repo)continue;
    if(q.aspect&&p.aspect!==q.aspect||q.generation_mode&&!includes(p.generation_mode,q.generation_mode))continue;
    if(q.duration_s_max!=null&&(!Number.isFinite(Number(p.duration_s))||p.duration_s==null||Number(p.duration_s)>q.duration_s_max))continue;
    const title=normalize(`${p.title||''} ${p.title_en||''}`), meta=normalize(`${p.genre||''} ${p.art_style||''} ${p.medium||''} ${p.direction||''} ${p.model||''} ${text(p.tags)}`);
    const body=link?'':normalize(String(p.prompt||'').slice(0,5000));
    let score=0;const matched=[];
    if(full&&title.includes(full))score+=30;
    if(full&&meta.includes(full))score+=12;
    if(full&&body.includes(full))score+=6;
    for(const t of terms){const v=(title.includes(t)?8:0)+(meta.includes(t)?4:0)+(body.includes(t)?1:0);if(v){score+=v;matched.push(t);}}
    if(full&&score===0)continue;
    if(score>0&&terms.length)score+=Math.round(4*matched.length/terms.length);
    // Never imply source verification is a reproduced video output. When tied, prioritize full text and stable IDs.
    const date=String(p.source_sync||p.published||'');
    hits.push({p,score,matched,date,link});
  }
  if(q.sort==='recent'){hits.sort((a,b)=>b.date.localeCompare(a.date)||b.score-a.score||a.p.id.localeCompare(b.p.id));}
  else if(q.sort!=='id'&&full){hits.sort((a,b)=>b.score-a.score||Number(a.link)-Number(b.link)||a.p.id.localeCompare(b.p.id));}
  else hits.sort((a,b)=>a.p.id.localeCompare(b.p.id));
  return {rows:hits.slice(offset,offset+limit),total:hits.length,next_cursor:offset+limit<hits.length?String(offset+limit):null};
}
let registryCache;
export function readAgentRegistry(root){
  const file=path.join(root,'data/agent_registry.json');
  if(!registryCache||registryCache.file!==file){const data=JSON.parse(fs.readFileSync(file,'utf8'));registryCache={file,data};}
  return registryCache.data;
}
export function listRegistry(registry,args={}){
  const query=normalize(args.query),limit=Math.max(1,Math.min(50,args.limit??30));
  const rows=registry.sources.filter(s=>(!args.kind||s.kind===args.kind)&&(!args.model||includes(text(s.models),args.model))&&(!query||includes(`${s.repo} ${text(s.tags)} ${text(s.models)} ${s.description||''}`,query)));
  return {schema_version:registry.schema_version,checked_at:registry.checked_at,note:registry.note,total:rows.length,sources:rows.slice(0,limit),styles:registry.styles};
}
export function styleChoices(registry,args={}){
  const content=normalize(args.content),preferred=normalize(args.preferred_style),limit=Math.max(1,Math.min(8,args.limit??3));
  const rows=registry.styles.map(s=>{
    const matched=s.aliases.filter(a=>includes(content,a));
    const explicit=preferred&&(s.id===preferred||normalize(s.label)===preferred||s.aliases.some(a=>normalize(a)===preferred));
    const compatible=!args.medium||s.medium.includes(args.medium);
    let score=matched.reduce((n,a)=>n+(a.length>=4?5:3),0)+(explicit?100:0)+(compatible&&args.medium?2:0);
    if(args.route&&s.routes.includes(args.route))score+=3;
    if(!compatible&&!explicit)score-=5;
    return {...s,score,matched_terms:matched,explicit_preference:!!explicit,why:explicit?'用户明确指定':matched.length?`内容匹配：${matched.join('、')}`:args.medium&&compatible?'媒介与可用路线匹配':'通用备选，依据不足，建议确认'};
  });
  rows.sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
  return {choices:rows.slice(0,limit),custom_style:preferred&&!rows.some(x=>x.explicit_preference)?args.preferred_style:null,requires_confirmation:!preferred&&!rows.some(x=>x.matched_terms.length),note:'只读建议；自由风格文字覆盖注册风格，模型和成本/权限须在实际生成前独立核验。'};
}
