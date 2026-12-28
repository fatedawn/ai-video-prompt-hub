import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
const registry=JSON.parse(fs.readFileSync(new URL('./templates.json',import.meta.url),'utf8'));
const norm=s=>String(s??'').normalize('NFKC').toLowerCase();
export const listMotion3d=()=>structuredClone(registry);
export function selectMotion3d(content='',opts={}){
  const txt=norm(content), preferred=norm(opts.preferred_style), explicit=opts.template;
  const denied=/(?:不要|不用|无需|不需要|禁止|避免|no\s+|without\s+)(?:three\.?js|3d|三维|webgl)/i.test(txt);
  if(denied&&!explicit)return null;
  if(!explicit&&!preferred&&/(?:ppt|幻灯片|白板|2d|二维)/i.test(txt)&&!/(?:three\.?js|3d|三维|webgl)/i.test(txt))return null;
  const explicitStyle=preferred==='three-dimensional-code'||preferred==='真实三维程序动画';
  const ranked=registry.templates.map(t=>{const matched=t.aliases.filter(x=>txt.includes(norm(x))||preferred===norm(x));const score=matched.reduce((n,a)=>n+(t.id==='product-reveal'?3:1)*a.length,0)+((explicit===t.id||preferred===t.id)?1000:(explicitStyle&&t.id==='orbital-core'?1:0));return {t,matched,score};}).sort((a,b)=>b.score-a.score||a.t.id.localeCompare(b.t.id));
  if(explicit&&!registry.templates.some(t=>t.id===explicit))throw new Error('Unknown template');
  const best=ranked[0];if(!best.score)return null;
  const {t,matched}=best;const requested=Number(opts.duration_s??opts.duration??t.default_duration_s);
  const duration_s=Number.isFinite(requested)?Math.max(2,Math.min(30,requested)):t.default_duration_s;
  const aspect=['16:9','9:16','1:1'].includes(opts.aspect)?opts.aspect:t.aspect;
  const spec=validateSpec({template:t.id,duration_s,aspect,palette:t.palette,seed:42});
  return {read_only:true,engine:registry.engine,template:t.id,matched_terms:matched,label:t.label,spec,render_command:'node motion3d/cli.mjs render --spec scene.json --out motion.mp4',setup_command:'cd motion3d && npm ci && cd ..',license_note:registry.license_note,limits:[...(requested!==duration_s?['单场景限制 2–30 秒；长视频需拆镜头。']:[]),'程序化模板，不代表任意模型、真实商品或完整剧情已生成。','模板仅支持本地参数化几何；需要兼容 WebGL 的 Chromium。']};
}
export function validateSpec(s){
  if(!s||typeof s!=='object'||Array.isArray(s))throw new Error('spec must be object');
  const allowed=['template','duration_s','aspect','palette','seed'];if(Object.keys(s).some(k=>!allowed.includes(k)))throw new Error('Unknown spec key');
  if(!registry.templates.some(t=>t.id===s.template))throw new Error('Unknown template');
  if(typeof s.duration_s!=='number'||!Number.isFinite(s.duration_s)||s.duration_s<2||s.duration_s>30)throw new Error('duration_s must be 2–30');
  if(!['16:9','9:16','1:1'].includes(s.aspect))throw new Error('Unknown aspect');
  if(!['cyan','amber','violet'].includes(s.palette))throw new Error('Unknown palette');
  if(!Number.isInteger(s.seed)||s.seed<0||s.seed>2147483647)throw new Error('Invalid seed');
  return {...s};
}
export function compositionFor(s){return registry.templates.find(t=>t.id===s.template).composition;}
