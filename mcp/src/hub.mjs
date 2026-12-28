// Read-only data access for the MCP server. Original work, Apache-2.0, Copyright 2026 天机.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { loadData, ROOT } from '../../router/lib/data.mjs';
import { recommend } from '../../router/lib/plan.mjs';
import { ROUTES, SCENARIOS } from '../../router/lib/profiles.mjs';
import { INTAKE } from '../../router/cli.mjs';
import { parseStoryboard } from '../../videogen/lib/storyboard.mjs';
import { lintTextGates } from '../../videogen/lib/gates.mjs';
import { buildStoryboard, indexOf } from '../../stills2video/lib/storyboard.mjs';
import { findRecipe, loadRecipes } from '../../stills2video/lib/recipes.mjs';
import { resolveShot } from '../../stills2video/lib/plan.mjs';
import { tierOf, TIERS, selectBackend } from '../../stills2video/lib/hardware.mjs';
import {listMotion3d,selectMotion3d} from '../../motion3d/plan.mjs';
export function motion3dTemplates(){return listMotion3d();}
export function motion3dPlan(a){return selectMotion3d(a.content||'',a)||{read_only:true,matched:false,note:'无匹配 3D 模板；可指定 template 或选择其他路线。'};}
import { rankPromptRecords, readAgentRegistry, listRegistry, styleChoices } from './discovery.mjs';

let version = 'unknown';
try { version = execSync('git rev-parse --short HEAD', { cwd: ROOT, encoding: 'utf8' }).trim(); } catch { /* snapshot without git */ }

export function dataVersion() {
  return { commit: version, root: ROOT, checked_at: loadData({ prompts: false }).registry.checked_at, agent_registry_checked_at: readAgentRegistry(ROOT).checked_at };
}

function readJSONL(file) {
  if (!fs.existsSync(file)) return [];
  return fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
}

let prompts = null;
let byId = null;

export function allPrompts() {
  if (prompts) return prompts;
  prompts = [];
  const dir = path.join(ROOT, 'data/prompts');
  for (const f of fs.readdirSync(dir).filter((x) => /^part-\d+\.jsonl$/.test(x)).sort()) {
    for (const d of readJSONL(path.join(dir, f))) prompts.push(d);
  }
  byId = new Map(prompts.map((p) => [p.id, p]));
  return prompts;
}

export function promptById(id) { allPrompts(); return byId.get(id) || null; }

export function attribution(p) {
  return {
    author: p.original_author || null,
    author_url: p.original_author_url || null,
    license: p.license,
    license_url: p.license_url || null,
    source_repo: p.source_repo,
    source_url: p.source_url,
    original_post_url: p.original_post_url || null,
    changes: p.changes || null,
    third_party_author: !!p.third_party_author,
  };
}

export function attributionText(p) {
  const who = p.original_author ? `原作者 ${p.original_author}` : '原作者见上游';
  const post = p.original_post_url ? `，原帖 ${p.original_post_url}` : '';
  return `提示词 ${who}，来源 ${p.source_repo}（${p.license}）${post}；本仓库仅做格式规范化，未改文字。`;
}

/** link-only and taken-down entries never return prompt text. */
export function publicPrompt(p, { includeVariants = false } = {}) {
  const linkOnly = p.access === 'link-only' || !String(p.prompt || '').trim();
  const out = {
    id: p.id, title: p.title, title_en: p.title_en || null, medium: p.medium, direction: p.direction || null,
    genre: p.genre, art_style: p.art_style || null, language: p.language, model: p.model || null,
    access: linkOnly ? 'link-only' : (p.access || 'full'),
    prompt: linkOnly ? null : p.prompt,
    read_at: linkOnly ? (p.original_post_url || p.source_url) : null,
    audit_reason: p.audit_reason || null,
    output_status: p.output_status || null,
    verification: p.verification || null,
    duration_s:p.duration_s??null,aspect:p.aspect??null,generation_mode:p.generation_mode??null,upstream_output_status:p.upstream_output_status??null,
    path: p.path,
    attribution: attribution(p),
    attribution_text: attributionText(p),
  };
  if (includeVariants && !linkOnly) out.variants = p.variants || [];
  if (linkOnly) out.note = '仅链接：不返回提示词正文。请到 read_at 阅读原文。';
  return out;
}

export function searchPrompts(q) {
  const result = rankPromptRecords(allPrompts(), q);
  return {hits: result.rows.map(({p,score,matched,link})=>({
    id:p.id,title:p.title,medium:p.medium,direction:p.direction||null,genre:p.genre,art_style:p.art_style||null,
    model:p.model||null,language:p.language,access:link?'link-only':(p.access||'full'),
    snippet:link?null:String(p.prompt||'').slice(0,200),relevance:score,matched_terms:matched,
    source_sync:p.source_sync||null,output_status:p.output_status||null,upstream_output_status:p.upstream_output_status||null,duration_s:p.duration_s??null,aspect:p.aspect??null,generation_mode:p.generation_mode??null,
    attribution:{license:p.license,source_repo:p.source_repo,original_author:p.original_author||null},
  })),total:result.total,next_cursor:result.next_cursor};
}
export function agentRegistry(args={}) { return listRegistry(readAgentRegistry(ROOT),args); }
export function chooseStyle(args={}) {
  const p=args.prompt_id?promptById(args.prompt_id):null;
  if(args.prompt_id&&!p)return {error:'prompt not found',id:args.prompt_id};
  const safeText=p?`${p.title||''} ${p.genre||''} ${p.art_style||''} ${p.access==='link-only'?'':p.prompt||''}`:'';
  return styleChoices(readAgentRegistry(ROOT),{...args,medium:args.medium||p?.medium,content:`${args.content||''} ${safeText}`});
}
export function agentVideoPlan(args={}) {
  const p=args.prompt_id?promptById(args.prompt_id):null;
  if(args.prompt_id&&!p)return {error:'prompt not found',id:args.prompt_id};
  const topic=(args.content||p?.title||'').trim();if(!topic)return {error:'provide content or prompt_id'};
  const medium=args.medium||p?.medium;
  // Existing router owns production constraints and remains read-only. Models are references, not capability/price verification.
  const plan=pipeline({...args,topic,medium,style:args.preferred_style||args.style,budget:args.budget||'free-cpu'});
  const styles=chooseStyle({...args,content:plan.motion3d&&!args.preferred_style?`${topic} Three.js 三维动画 WebGL`:topic,medium,route:plan.route.primary});
  const registry=readAgentRegistry(ROOT);const preferred=args.preferred_model||p?.model;
  const models=[...new Set(styles.choices.flatMap(s=>s.model_families))];
  const lower=topic.normalize('NFKC').toLowerCase();
  const matchingSources=registry.sources.filter(s=>['pulled','verified-dependency'].includes(s.availability)).map(s=>{
    const modelHits=(s.models||[]).filter(m=>preferred?m.toLowerCase().includes(preferred.toLowerCase())||preferred.toLowerCase().includes(m.toLowerCase()):models.some(x=>m.toLowerCase().includes(x.toLowerCase())));
    const tagHits=(s.tags||[]).filter(t=>t.length>1&&(lower.includes(t.toLowerCase())||styles.choices.some(c=>c.aliases.some(a=>a.toLowerCase()===t.toLowerCase()))));
    const score=modelHits.length*3+tagHits.length*5+(s.kind==='agent-skill'&&tagHits.length?2:0);
    return {...s,match_score:score,matched_models:modelHits,matched_tags:tagHits};
  }).filter(s=>s.match_score>0).sort((a,b)=>b.match_score-a.match_score||a.repo.localeCompare(b.repo)).slice(0,8);
  const refs=searchPrompts({query:topic,medium,model:args.preferred_model,limit:Math.max(1,Math.min(10,args.limit||5)),include_link_only:!!args.include_link_only});
  return {read_only:true,topic,source_prompt_id:p?.id||null,route:plan.route,inputs:plan.inputs,styles,...(plan.motion3d?{motion3d:plan.motion3d}:{}),model_candidates:plan.motion3d||args.budget==='free-cpu'||!args.budget?[]:preferred?[preferred,...models.filter(m=>m!==preferred)]:models,model_note:plan.motion3d?'三维模板本地代码渲染，不需要生成模型；仍需 WebGL 与许可核验。':'参考候选，不表示 API 可用、价格已验证或已获生成授权。free-cpu 不推荐付费生成模型；可通过明确预算改选。',prompt_matches:refs,router_prompt_matches:plan.prompts,templates:plan.templates,source_candidates:matchingSources,steps:plan.steps,warnings:[...plan.warnings,...(!args.budget?['未指定预算，采用 free-cpu 保守方案']:[])],compliance:plan.compliance};
}

export function templates() {
  return readJSONL(path.join(ROOT, 'data/templates.jsonl'));
}

export function searchTemplates(q) {
  const limit = Math.min(q.limit ?? 10, 50);
  const query = (q.query || '').toLowerCase();
  let rows = templates().filter((t) => (!q.language || t.language === q.language) && (!q.kind || t.kind === q.kind || !q.kind));
  if (query) rows = rows.filter((t) => `${t.title} ${t.prompt || ''}`.toLowerCase().includes(query));
  return rows.slice(0, limit).map((t) => ({
    id: t.id, title: t.title, language: t.language, source_repo: t.source_repo, license: t.license,
    attribution: attribution(t),
  }));
}

export function templateById(id) {
  const t = templates().find((x) => x.id === id);
  if (!t) return null;
  return { ...t, prompt: t.prompt, attribution: attribution(t), attribution_text: attributionText(t) };
}

export function projects(q) {
  const reg = loadData({ prompts: false }).registry;
  const query = (q.query || '').toLowerCase();
  const limit = Math.min(q.limit ?? 20, 50);
  let es = reg.entries.filter((e) => (q.include_stale || e.status !== 'stale')
    && (!q.category || e.category === q.category)
    && (!q.route || (e.routes || []).includes(q.route))
    && (!q.cost || (e.cost || []).includes(q.cost))
    && (!q.zh || e.zh === q.zh)
    && (!q.license_class || e.license_class === q.license_class)
    && !(q.commercial && (['noncommercial', 'none'].includes(e.license_class) || e.commercial_block)));
  if (query) es = es.filter((e) => `${e.repo} ${e.intro_zh} ${e.plugs_into} ${(e.best_for || []).join(' ')} ${e.strengths || ''} ${(e.use_for || []).join(' ')}`.toLowerCase().includes(query));
  const warn = (e) => (e.warning || e.commercial_block ? 1 : 0);
  es.sort((a, b) => (a.status === 'stale') - (b.status === 'stale') || warn(a) - warn(b) || b.stars - a.stars);
  return es.slice(0, limit).map((e) => ({
    repo: e.repo, url: e.url, intro_zh: e.intro_zh, stars: e.stars, pushed: e.pushed, status: e.status || 'active', stale_reason: e.stale_reason || null,
    best_for: e.best_for || [], strengths: e.strengths || '', how_to_use: e.how_to_use || e.plugs_into, absorbed: e.absorbed || null,
    license: e.license, license_class: e.license_class, license_source: e.license_source || null,
    routes: e.routes, cost: e.cost, zh: e.zh, maturity: e.maturity,
    warning: e.warning || null, commercial_block: !!e.commercial_block,
    verified_at: e.verified_at || reg.checked_at, checked_at: reg.checked_at,
  }));
}

/** The six production modes and when an agent should pick each (static knowledge + scenario defaults). */
const MODE_INFO = {
  A: { no: '①', best_for: ['知识口播', '仓库推荐（天机风）', '绘本', '诗词', '拆书', '治愈小故事'], not_for: ['写实真人画面', '大场面特效'], cost: 'free-cpu', entry: 'node animator/src/cli.mjs make 台词.txt --out out.mp4' },
  B: { no: '②', best_for: ['漫剧', '真人短剧', '产品带货', 'vlog 空镜', 'MV'], not_for: ['需要精确文字/公式的讲解'], cost: 'api-key | gpu | web-manual', entry: 'node videogen/cli.mjs plan 分镜.md --out shots.json' },
  C: { no: '③', best_for: ['数据可视化', '连续几何 / 函数动画（Manim）', '高度定制动效', 'Three.js 真实三维场景', '花字字幕包装'], not_for: ['不想写代码的用户'], cost: 'free-cpu（Remotion 大公司需授权）', entry: 'get_motion3d_plan / node motion3d/cli.mjs render；或按 recommend 给出的 Remotion / HyperFrames / Manim 命令' },
  D: { no: '④', best_for: ['本仓库没有覆盖的能力：数字人、剪辑切条、专业平台'], not_for: ['未核验许可证就商用'], cost: '视项目而定', entry: 'search_projects / get_project 查 how_to_use' },
  S: { no: '⑤', best_for: ['只有图片（ChatGPT 出图）', '没有视频订阅', '氛围短片 / 空镜'], not_for: ['角色要做复杂表演'], cost: 'free-cpu（可选本地 GPU / 云 key）', entry: 'node stills2video/cli.mjs make --images stills --script 台词.txt --out final.mp4' },
  P: { no: '⑥', best_for: ['科普', '课件 / 微课', '知识讲解', '公式 / 数理推导', 'PPT 转视频', '论文讲解'], not_for: ['剧情表演', '真人画面', '连续运镜'], cost: 'free-cpu（无 API key）', entry: 'node slides2video/cli.mjs make deck.md --images stills --out final.mp4' },
};

export function listModes() {
  return {
    modes: Object.values(ROUTES).map((r) => ({ id: r.id, number: MODE_INFO[r.id]?.no, key: r.key, name: r.name, summary: r.short, ...MODE_INFO[r.id],
      default_for_scenarios: SCENARIOS.filter((s) => s.route === r.id).map((s) => ({ id: s.id, name: s.name })),
      alternative_for_scenarios: SCENARIOS.filter((s) => s.alt.includes(r.id)).map((s) => s.id) })),
    how_to_choose: '先 get_intake_questions 问清题材/预算/素材，再 recommend_video_pipeline；讲解类且以文字、公式、图表为主 → ⑥；要手绘温度 → ①；只有图片 → ⑤；要表演/写实 → ②。',
  };
}

/** Read-only slides2video plan: parse/lint a deck.md (no rendering, no TTS) or draft a skeleton deck for a topic. */
export async function slidesPlan(args) {
  const aspect = args.aspect || (/课件|微课|ppt|论文|汇报/i.test(args.topic || '') ? '16:9' : '9:16');
  const theme = args.theme || 'tianji';
  let src = args.deck_md;
  let drafted = false;
  if (!src) {
    drafted = true;
    const t = (args.topic || '这个问题').replace(/[：:].*$/, '').trim();
    src = [`---`, `title: ${JSON.stringify(t)}`, `aspect: "${aspect}"`, `theme: ${theme}`, `transition: fade`, `---`, `layout: image-full`, `image: 01.png`, `---`, '',
      `# ${t} {build: zoom}`, `### 一句话先抛出问题 {at: 答案}`, '', `> say: 【钩子】${t}？答案可能和你想的不一样。`, '',
      `---`, '', `# 先打个比方 {id: q}`, '', `- 【生活里的类比】 {at: 就像}`, `- 【对应到原理】 {at: 其实, mark: "underline:原理"}`, '', `> say: 这件事就像【一个生活画面】，`, `> say: 其实背后的原理是【关键词】。`, '',
      `---`, `layout: formula`, `transition: morph`, `---`, '', `# 关键公式 {id: q}`, '', `$$ y = \\term{k}\\,x $$ {terms: ["系数"]}`, '', `> say: 用一个公式表示：结果和【系数】成正比。`, '',
      `---`, `layout: chart`, `---`, '', `# 数据说话`, '', '```chart', 'type: bar', 'bars:', '  - {label: "A", value: 1, at: 第一}', '  - {label: "B", value: 3, at: 第二}', '```', '', `> say: 第一组是一，第二组是三倍。`, '',
      `---`, `layout: end`, `---`, '', `# 一句话记住`, '', `- 【可复述的结论】 {at: 记住}`, '', `> say: 记住一句话：【结论】。`, ''].join('\n');
  }
  let parseDeck, buildTimeline, lintDeck, pagePrompts;
  try {
    ({ parseDeck } = await import('../../slides2video/lib/parse.mjs'));
    ({ buildTimeline } = await import('../../slides2video/lib/timeline.mjs'));
    ({ lintDeck } = await import('../../slides2video/lib/lint.mjs'));
    ({ pagePrompts } = await import('../../slides2video/lib/prompts.mjs'));
  } catch (e) { return { error: 'slides2video 依赖未安装：cd slides2video && npm install', detail: String(e.message || e) }; }
  let deck, tl, timelineError = null;
  try { deck = parseDeck(src); } catch (e) { return { error: 'deck.md 解析失败', detail: String(e.message || e) }; }
  if (args.aspect) deck.meta.aspect = args.aspect;
  try { tl = buildTimeline(deck, null); } catch (e) { timelineError = String(e.message || e); }
  const issues = [...deck.warnings.map((w) => ({ level: 'error', page: null, msg: w })), ...(timelineError ? [{ level: 'error', page: null, msg: timelineError }] : []), ...lintDeck(deck, tl || null)];
  return {
    drafted, aspect: deck.meta.aspect, theme: deck.meta.theme,
    pages: deck.pages.map((p) => ({ index: p.index, layout: p.layout, transition: p.meta.transition || deck.meta.transition, say: p.say.map((x) => x.text),
      elements: p.elements.map((e) => ({ kind: e.kind, text: e.text || e.tex || e.src?.slice(0, 40) || null, at: e.at ?? null, build: e.build || null, mark: e.mark || null, id: e.id || null })),
      ...(tl ? { start_s: +tl.pages[p.index - 1].start.toFixed(2), end_s: +tl.pages[p.index - 1].end.toFixed(2) } : {}) })),
    estimated_duration_s: tl ? +tl.duration.toFixed(1) : null,
    lint: issues,
    image_prompts: pagePrompts(deck),
    ...(drafted ? { deck_md: src, note: '这是按科普脚本方法（钩子 → 比喻 → 原理/公式 → 数据 → 一句话总结）起的骨架，【】里替换成真实内容；时长为按字数估计。' } : { note: '只读：没有渲染、没有调用 TTS；时长按字数估计（真实配音以 plan --voice 为准）。' }),
    commands: ['cd slides2video && npm install && cd ..', 'node slides2video/cli.mjs doctor', 'node slides2video/cli.mjs prompts deck.md --out 出图提示词.md', 'node slides2video/cli.mjs plan deck.md --voice', 'node slides2video/cli.mjs lint deck.md --qa', 'node slides2video/cli.mjs make deck.md --images stills --out final.mp4 --sheet --preview'],
    syntax: { layouts: 'cover default image-right image-left image-top image-full two-cols compare big-number quote formula code chart diagram timeline section end', themes: 'tianji paper chalk clean', builds: 'fade up left right zoom pop wipe type draw none', marks: 'circle underline highlight box strike（circle:词）', at: '"词" | "c2:词#2.end" | 1.5 | after+0.4 | page.end-1', transitions: 'fade slide up zoom morph huashu:<name> none' },
  };
}

export function projectByRepo(repo) {
  const reg = loadData({ prompts: false }).registry;
  const e = reg.entries.find((x) => x.repo === repo || x.id === repo);
  if (!e) return null;
  return { ...e, checked_at: reg.checked_at, note: '只返回链接与本仓库自写简介，不包含第三方 README 或代码。' };
}

export function stylePresets(q) {
  const styles = loadData({ prompts: false }).styles.styles;
  const query = (q.query || '').toLowerCase();
  let rows = styles;
  if (q.id) rows = rows.filter((s) => s.id === q.id);
  if (q.featured) rows = rows.filter((s) => s.featured);
  if (query) rows = rows.filter((s) => `${s.id} ${s.name_zh} ${s.name_en} ${s.summary}`.toLowerCase().includes(query));
  return rows.slice(0, Math.min(q.limit ?? 20, 50)).map((s) => ({
    id: s.id, name_zh: s.name_zh, name_en: s.name_en, category: s.category, featured: !!s.featured,
    summary: s.summary, best_for: s.best_for || [], color_hint: s.color_hint || null, avoid: s.avoid || null,
    attribution: { origin: s.origin || null, license: 'MIT', note: '画风配方文字来自上游 MIT 预设，见 animator/presets 的 _provenance' },
  }));
}

export function taxonomy() {
  const tree = {};
  const art = {};
  for (const p of allPrompts()) {
    const med = p.medium || '其他';
    const dir = p.direction || '';
    ((tree[med] ??= {})[dir] ??= {});
    tree[med][dir][p.genre] = (tree[med][dir][p.genre] || 0) + 1;
    if (med === '漫剧') art[p.art_style || '未注明'] = (art[p.art_style || '未注明'] || 0) + 1;
  }
  return { tree, art_styles: art };
}

export function intake(lang) {
  return { questions: INTAKE, lang: lang || 'zh' };
}

export function pipeline(args) {
  const data = loadData();
  const opts = {
    medium: args.medium, direction: args.direction, budget: args.budget || 'free-cpu',
    duration: args.duration_s, aspect: args.aspect,
    assets: Array.isArray(args.assets) ? args.assets.join(',') : args.assets,
    style: args.style, commercial: !!args.commercial, lang: args.lang, vram: args.vram_gb, include_stale: !!args.include_stale,
  };
  return recommend(data, args.topic, opts);
}

/** stills2video plan without touching disk or hardware: images are just names, VRAM is what the caller says. */
export function i2vPlan(args) {
  const names = (args.image_names?.length ? args.image_names : Array.from({ length: Math.max(1, Math.min(60, args.n_images || 5)) }, (_, i) => `${String(i + 1).padStart(2, '0')}.png`)).slice(0, 60);
  const ordered = names.every((n) => indexOf(n) != null) ? [...names].sort((a, b) => indexOf(a) - indexOf(b)) : names;
  const sb = buildStoryboard({ images: ordered.map((n) => `/stills/${n}`), baseDir: '/stills', script: args.script || null, aspect: args.aspect || '9:16' });
  const vram = args.vram_gb ?? 0;
  const tier = tierOf(vram);
  const keys = args.cloud_provider ? { [args.cloud_provider]: true } : {};
  const sel = selectBackend({ prefer: args.backend, hw: { tier, vramGB: vram, comfyuiUrl: 'http://127.0.0.1:8188' }, keys, comfyReachable: !!args.comfyui_running });
  const R = loadRecipes();
  const shots = sb.shots.map((s, i) => {
    const p = resolveShot(s, sb, i, { backend: sel.backend });
    const r = p.recipe ? findRecipe(p.recipe) : null;
    return { id: s.id, image: s.image, lines: s.lines.map((l) => (l.speaker ? `${l.speaker}：${l.text}` : l.text)), duration_s: s.duration, recipe: r ? r.name : null,
      motion: p.motion.preset, overlays: p.overlays.map((o) => o.type), fx: p.fx.map((f) => f.particles || f.overlay).filter(Boolean), transition_out: p.transition,
      image_prompt_zh: r ? `${r.image_prompt.replaceAll('{主体}', args.subject || '【主体】')}。${R.image_prompt_suffix}` : null, i2v_prompt_zh: p.prompt };
  });
  const W = '项目目录';
  return {
    tier, tier_label: TIERS[tier].label, backend: sel.backend, provider: sel.provider, reason: sel.reason, suggest: sel.suggest || null,
    local_options: TIERS[tier].local, notes: TIERS[tier].notes, aspect: sb.aspect, shots,
    commands: [`node stills2video/cli.mjs doctor`, `node stills2video/cli.mjs make --images ${W}/stills${args.script ? ` --script ${W}/台词.txt` : ''} --aspect ${sb.aspect} --out ${W}/final.mp4 --backend ${sel.provider ? `${sel.backend}:${sel.provider}` : sel.backend}${sel.backend === 'cpu' ? '' : ' --dry-run'}`],
    note: '只读规划：没有读取图片、没有探测硬件、没有调用任何生成接口。图片按文件名编号排序（S01_shot03 / 镜头3 / 03_xxx），没有编号时按给出的顺序。',
  };
}

const CAMERA = /运镜|推镜|拉镜|摇镜|移镜|跟拍|dolly|pan\b|tilt|tracking|handheld|手持|镜头运动|camera move|crane|推近|拉远/i;
const LIGHT = /光|lighting|光线|霓虹|sunlight|逆光|侧光|柔光|体积光/i;
const SOUND = /声音|音效|台词|对白|旁白|audio|sfx|音乐|配乐|\{[^}]{1,40}\}/i;
const REF = /角色|@图片|参考图|同一人|character|consistency|一致性/i;
const NEG = /负面|禁止|negative|不要|避免/i;

export function lintStoryboard(text, target) {
  const parsed = parseStoryboard(text || '', {});
  const shotList = parsed.shots || [];
  const present = [];
  const missing = [];
  const checks = [
    ['shots', shotList.length > 0, '镜头分段', '用「镜头1」或「0–3秒」把提示词拆开'],
    ['duration', shotList.some((s) => s.duration) || /\d+\s*(?:s|秒)/.test(text || ''), '时长', '写明每镜秒数或总时长'],
    ['camera', CAMERA.test(text), '运镜', '写推拉摇移或机位'],
    ['light', LIGHT.test(text), '光线', '写主光、时间或色温'],
    ['sound', SOUND.test(text), '声音/台词', '写音效、对白或明确静音'],
    ['reference', REF.test(text), '角色一致性/参考图', '写角色设定或 @图片 参考'],
    ['negative', NEG.test(text), '负面约束', '写不要出现的内容'],
  ];
  for (const [id, ok, element, why] of checks) (ok ? present : missing).push(ok ? element : { element, why });
  const warnings = [];
  if ((text || '').length > 4000) warnings.push('文本超过 4000 字，多数视频模型会截断');
  if (target === 'seedance' && (text || '').length > 2000) warnings.push('Seedance 类提示词过长时后半段容易被忽略');
  // Deterministic gates absorbed from eternityspring/shuohao-skills (segment-cap / cut-length / prompt-no-names / …)
  const names = (parsed.characters || []).map((c) => c.name).filter(Boolean);
  const gated = lintTextGates(text || '', { target, names });
  for (const w of gated.warnings) warnings.push(`[${w.id}] ${w.why}`);
  for (const iss of gated.issues) missing.push({ element: iss.element, why: iss.why, gate: iss.id });
  const gatePenalty = gated.issues.length * (100 / (checks.length + 3));
  return {
    score: Math.max(0, Math.round((present.length / checks.length) * 100 - gatePenalty)),
    present, missing,
    shots: shotList.slice(0, 40).map((s) => ({ id: s.id, duration: s.duration, text: String(s.shot_text || '').slice(0, 180) })),
    warnings,
    gates: { issues: gated.issues, warnings: gated.warnings },
    note: '启发式检查 + shuohao 质量门子集；不能代替 scripts/audit.py 的版权/安全审核。投产包：node tools/shuohao-export/cli.mjs export <shots.json> --protocol h3|seedance',
  };
}

const AI_LABEL = '若公开发布 AI 生成视频，请按《人工智能生成合成内容标识办法》及平台规则做显著标识；本工具不代替法律意见。';

export function compliance(args) {
  const blockers = [];
  const obligations = [];
  const lines = [];
  for (const id of args.prompt_ids || []) {
    const p = promptById(id);
    if (!p) { blockers.push(`未找到提示词 ${id}`); continue; }
    if (p.access === 'link-only') blockers.push(`${id} 是仅链接条目，不能把正文当作可再分发的全文`);
    lines.push(`- ${attributionText(p)} 文件：${p.path || id}`);
    if (p.license?.includes('CC-BY') || p.license?.includes('CC BY')) obligations.push(`${id}：CC BY 需要保留原作者、来源链接和许可`);
    if (p.third_party_author) obligations.push(`${id}：权利在原作者，上游 MIT/CC BY 不自动覆盖这条提示词本身`);
  }
  for (const id of args.template_ids || []) {
    const t = templateById(id);
    if (!t) { blockers.push(`未找到模板 ${id}`); continue; }
    lines.push(`- 模板 ${t.title}（${t.source_repo}，${t.license}）${t.source_url || ''}`);
  }
  const reg = loadData({ prompts: false }).registry;
  for (const repo of args.project_repos || []) {
    const e = reg.entries.find((x) => x.repo === repo);
    if (!e) { blockers.push(`目录中没有 ${repo}`); continue; }
    lines.push(`- 外部项目 ${e.repo}（${e.license}）${e.url}。${e.license_note || e.intro_zh}`);
    if (args.commercial && (['noncommercial', 'none'].includes(e.license_class) || e.commercial_block)) {
      blockers.push(`${repo}：商用场景已排除（${e.license_class}${e.commercial_block ? '，另有商用限制' : ''}）`);
    }
    if (e.license_class === 'none') obligations.push(`${repo}：无许可证，只可参考链接，不要复制代码或文档`);
    if (e.license?.includes('Remotion')) obligations.push(`${repo}：Remotion 公司许可有人数/收入门槛`);
  }
  if (args.uses_real_person) blockers.push('使用真实人物肖像或声音需要本人授权，本库不提供该授权');
  if (args.voice_clone) blockers.push('声音克隆需要可证明的授权，不要用未授权的名人音色');
  obligations.push(AI_LABEL);
  return {
    ok: blockers.length === 0,
    blockers, obligations,
    attribution_block: ['## 素材署名', ...lines, '', AI_LABEL].join('\n'),
    ai_label_reminder: AI_LABEL,
  };
}
