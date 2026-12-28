# ATTRIBUTION · 署名与改动说明

本文件列出每个上游的标题、作者、来源链接、许可、取用版本、取用范围，以及本仓库做过的改动，满足 CC BY 4.0 第 3(a) 条和 MIT 的署名要求。
- 每条提示词的 front matter 中另有逐条署名：`source_repo`、`source_url`（固定 commit 的行级链接）、`original_author`、`original_post_url`、`license`。
- 下表数字为 2026-10-08 提取时的结果，最新统计以 README 为准。

**本仓库对所有第三方内容的改动**：
- 只做提取，以及空白和 Markdown 代码块的格式规范化；
- 提示词文字一字未改，包括错别字；
- 由本仓库自动生成的部分：标题（只在上游没有标题时使用上游的小标题）、分类字段（medium / direction / genre / art_style）和索引；
- 没有收录任何第三方图片或视频。

---

## 1. YouMind-OpenLab / awesome-seedance-2-prompts

| 项目 | 内容 |
|---|---|
| 标题 | awesome-seedance-2-prompts |
| 作者 | YouMind OpenLab（单条提示词：各原作者，见每个文件） |
| 链接 | https://github.com/YouMind-OpenLab/awesome-seedance-2-prompts |
| 许可 | CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/ （Copyright (c) 2025 YouMind OpenLab） |
| 版本 | commit `c6b6773dc006309c96becc2f12584ec7249bc4ca`（2026-10-08 06:22 JST），以及它之前的全部 README 历史版本（1,329 个，自 2026-02-11 起） |
| 取用 | `README.md`、`README_zh.md`、`README_ja-JP.md` 中的提示词，按 id 对齐。上游 README 由 CMS 每天自动重写数次、每次只展示 100 条（另 6 条精选），**每个提交的版本都在仓库 CC BY 4.0 许可下发布**；因此遍历 README 的全部历史版本，每个 id 取最近一次出现的版本，`source_url` 固定到该提交。主版本取上游语言徽章标注的原始语言，其他语言作为「上游提供的其他语言版本」附后。youmind.com 网站本身（图库、视频预览、搜索）不在仓库许可范围内，未抓取 |
| 结果 | 历史版本中共出现 6,489 个不同 id（上游网站标称 6,509 条），其中 106 条在固定提交的当前 README 中、6,383 条来自更早的 README 版本。去重后归属 YouMind 6,474 条；除 1 条外均标注第三方原作者与 X 原帖；164 条与 LearnPrompt 重复，合并在 YouMind 条目下（LearnPrompt 的出处记入 `also_in`） |
| 上游声明 | 提示词收集自社区，仅供学习，原作者可提 issue 要求删除 |

## 2. LearnPrompt / awesome-seedance

| 项目 | 内容 |
|---|---|
| 标题 | awesome-seedance |
| 作者 | LearnPrompt；整理内容署名 *awesome-seedance / goodcase.ai*（单条提示词：各原作者） |
| 链接 | https://github.com/LearnPrompt/awesome-seedance |
| 许可 | 代码 MIT（Copyright (c) 2026 LearnPrompt）；整理内容 CC BY 4.0；**提示词与媒体版权归原作者** |
| 版本 | commit `487c166e2f09487016452b90fec5e19a470af883` |
| 取用 | `data/cases.json` 中 795 个案例的提示词，含标题、摘要、原作者 `creator`、原帖 `sourceUrl`、goodcase 页面链接；`docs/templates/{zh,en}/*.md` 中 54 个「直接复制」模板 |
| 结果 | 去重后归属 LearnPrompt 631 条，原帖分布：X 627、微信公众号 3、comfy.org 1；另有 164 条与 YouMind 重复，归在 YouMind 条目下并在 `also_in` 中保留 LearnPrompt 出处。模板 54 个 |

## 3. ZeroLu / awesome-seedance

| 项目 | 内容 |
|---|---|
| 标题 | awesome-seedance |
| 作者 | ZeroLu（单条提示词：各原作者） |
| 链接 | https://github.com/ZeroLu/awesome-seedance |
| 许可 | MIT（Copyright (c) 2026 ZeroLu），全文见 `LICENSES/ZeroLu_awesome-seedance-MIT.txt` |
| 版本 | commit `fd0d8000702ae3a8ae5240d3e4717b2546186970` |
| 取用 | `README-zh.md`、`README.md`、`prompts/commercial-use-cases.md` 中的提示词，不含帖子文案和要点 |
| 结果 | 提取 70 段，中英按原帖链接配对合并后 45 条；原帖分布：X 19、Replicate Blog 18、公众号「卡尔的AI沃茨」8。有 15 条上游没说明中英哪个是原文，已标 `upstream_does_not_say_which_language_is_original` |

## 4. Emily2040 / seedance-2.0

| 项目 | 内容 |
|---|---|
| 标题 | seedance-2.0 |
| 作者 | Iamemily2050 (@iamemily2050) |
| 链接 | https://github.com/Emily2040/seedance-2.0 |
| 许可 | MIT（Copyright (c) 2026 Iamemily2050 (@iamemily2050)） |
| 版本 | commit `4668457e560eee06e95d7fcfdf441c8c0bba802e` |
| 取用 | `data/front-page-clips.json`；`references/` 下各示例文件中的行内示例、```text 卡片、golden prompts 和 clip prompts。少于 40 字的片段不收 |
| 结果 | 提取 112 条，内部去重后 104 条，均为作者原创示例 |

## 5. lixiaoxiao9888-create / manju-laoli-skill（漫剧老李）

| 项目 | 内容 |
|---|---|
| 标题 | manju-laoli-skill（Short-Drama Director Suite） |
| 作者 | Short-Drama Director Suite contributors |
| 链接 | https://github.com/lixiaoxiao9888-create/manju-laoli-skill |
| 许可 | MIT（Copyright (c) 2026 Short-Drama Director Suite contributors） |
| 版本 | commit `079df685f7cf2f0de635362bd359c233db38f9fe` |
| 取用 | 人工挑选的 7 条示范提示词，以及 13 个模板（七段式竖屏 / 横屏、大招三段式、资产图、站位声明等） |

## 6. HBAI-Ltd / Toonflow-app

| 项目 | 内容 |
|---|---|
| 标题 | Toonflow-app |
| 作者 | HBAI-Ltd（北京爱阿科技有限公司） |
| 链接 | https://github.com/HBAI-Ltd/Toonflow-app |
| 许可 | MIT（Copyright (c) 2026 HBAI-Ltd）。早期版本曾用 AGPL / Apache，本仓库只取当前 MIT 版本 |
| 版本 | commit `72a895c26aab3f54c5a914517615362208fa6008` |
| 取用 | `packages/skills/workflow/SKILL.md` 的「A9.1 Seedance 2.0 分段提示词模板」「A9.2 Seedance 2.5 分段提示词模板」，共 2 个模板 |

---


## 6b. 2026-10-09 增补（许可证均于当天用 GitHub API 重读 LICENSE 原文）

以下条目的 `verification` 为 `attribution_checked`，`output_status` 为 `output_unverified`：核对了仓库许可证和每条的作者/来源字段，**没有逐条打开原帖**。内容审核（`scripts/audit.py`）命中的改为仅链接；涉及未成年人性化的不收录。

### renoise-ai / awesome-seedance-prompts

| 项目 | 内容 |
|---|---|
| 许可 | CC BY 4.0（`LICENSE` 为 CC BY 4.0 法律文本）。文本见 `LICENSES/renoise-ai_awesome-seedance-prompts-CC-BY-4.0.txt` |
| 版本 | commit `904b6caffa21c2b114bb93e1bd0e37ba80b3dd10` |
| 取用 | `data/prompts/*.json` 的 `content` 与 `translations`。不收录 thumbnail / videoUrl |
| 去重 | 按 X 帖 id 去掉已在库中的 1,932 条；再按规范化正文去掉与现有提示词相同的文本 |
| 结果 | 新写入 3,940 条（其中仅链接 571）。社区收集，`third_party_author: true`，保留 author 与 sourceLink |

### YouMind-OpenLab / awesome-grok-imagine-prompts

| 项目 | 内容 |
|---|---|
| 许可 | CC BY 4.0，Copyright (c) 2026 YouMind（GitHub SPDX 显示 NOASSERTION，以 LICENSE 原文为准） |
| 版本 | commit `26f21c011757ebacda29516bcbef65dcf5053f23`，并遍历 README / README_zh / README_ja-JP 的历史版本 |
| 取用 | 与 Seedance 库相同的 README 历史抽取。不抓 youmind.com，不收录视频 |
| 结果 | 历史版本中 2,433 个 id（README 徽章写 3,027，差额没有出现在这三份 README 的已提交版本里，未从网站补）。新写入 2,432 条（仅链接 127）。model 为 Grok Imagine |

### hanshs474 / seedance-prompts-mcp（Emaki）

| 项目 | 内容 |
|---|---|
| 许可 | MIT，Copyright (c) 2026 Emaki。作者声明这些提示词可复用 |
| 版本 | commit `05917c359eeeefd3bfbc37fe9b18c56018d22ebc` |
| 取用 | `src/prompts.json` 的英文/日文正文。示例视频留在上游，不收录 |
| 结果 | 150 条中与现有正文重复的已跳过，新写入 118 条（仅链接 5） |

### f / awesome-chatgpt-prompts（prompts.chat）

| 项目 | 内容 |
|---|---|
| 许可 | 提示词 CC0 1.0；代码 MIT。见 `LICENSES/f_awesome-chatgpt-prompts-CC0-NOTE.md` |
| 版本 | commit `7d3f248962d1dca209d59e033524bcb86c2b26b8` |
| 取用 | 只收「正文本身就是视频生成提示」的 10 条，不收「你是一个视频分析师」这类对话角色 |
| 结果 | 10 条，均全文。贡献者名记在 `original_author` |

### liu-kaining / Awesome-Veo3-Prompts

| 项目 | 内容 |
|---|---|
| 许可 | MIT，Copyright (c) 2025 liu-kaining。抽查为仓库作者自写的 Veo 3 场景，不是转载帖 |
| 版本 | commit `366773db63827e07a09386a86fd0bbc9fd08eb39` |
| 结果 | 31 个文件中新写入 30 条（仅链接 1，品牌/角色审核）。model 为 Veo 3 |

未收录（许可证未能按「作者自写 + 允许全文」重新确认，或上游明确排除第三方正文）：BeatAPI 的第三方提示词、Semonxue（无 LICENSE）、lanshu 引文、nyuuzyou/klingai、CC BY-NC 数据集、ishandutta2007/veo_prompts（自述为 curated / 已并入其他目录）、hr98w 与 SoraEase（CC0 但看不出是仓库作者自写，且夹杂联盟营销）、VoidLight00 的生成模板（未在本次确认作者性）。这些若出现在 catalog，也只是链接。


## eternityspring / shuohao-skills（烁皓）

| 字段 | 值 |
|---|---|
| 标题 | shuohao-skills |
| 作者 | 烁皓（eternityspring） |
| 链接 | https://github.com/eternityspring/shuohao-skills |
| 许可 | Apache-2.0，全文见 `LICENSES/eternityspring_shuohao-skills-Apache-2.0.txt` |
| 取用 | **代码/文档吸收（非仅链接）**：`tools/shuohao-export/`（H3/Seedance 导出、`references/h3-prompt.md` · `seedance-prompt.md` · `shot-writing.md`、质量门子集）；`videogen/lib/gates.mjs` + `videogen validate` + MCP `lint_storyboard_prompt` 增强；`skills/character-refs/` 全量；`skills/novel-outline/` 全量；`catalog/methodology.md` §11（角色三档、空景无人、冷开场前 3 拍）。未吸收：install.sh Claude softlink、ReelBench 宣传、强制 ComfyUI、整包 novel-characters（与漫剧 4-view 模板重叠处只在方法论合并）。 |
| 本仓库适配 | hub `shots.json` ↔ 段/切桥接、videogen/MCP 挂载为原创包装（Apache-2.0，© 2026 天机） |

## 暂缓收录：dexhunter / seedance2-skill

- 仓库：https://github.com/dexhunter/seedance2-skill
- 许可：MIT，Copyright (c) 2026 Dex (i@dex.moe)
- 版本：commit `516284d5bab58361bfdfed3cc96cee3e837d4c44`
- 暂缓原因：该仓库 README 写明内容基于字节跳动官方《即梦 Seedance 2.0 使用手册》（参数说明与示例提示词），28 条示例可能是官方示例的转录或译写，MIT 不一定能覆盖。所以默认不收，只在 `data/extraction_report.json` 的 `held_back` 中记录元数据。
- 确认没问题后，可运行 `python3 scripts/extract_sources.py --include-dexhunter` 收入，同时补上 `LICENSES/dexhunter_seedance2-skill-MIT.txt`。

---

## animator/（手绘动画渲染器）的来源

`animator/` 自己的代码由本仓库原创实现。下面第 7 节（画风提示词数据）和第 10 节（huashu-art-motion 的 MIT 代码，放在 `animator/vendor/`）是**复制了内容**的上游；第 8、9、11、12 节**只借鉴了思路**，没有复制代码、数据或素材，列在这里是为了说明出处。所有许可都已按各仓库在所列 commit 的 LICENSE 文件和 README 核对（2026-10-08）。

## 7. gnipbao / story-to-handdrawn-video（复制：画风提示词数据）

| 项目 | 内容 |
|---|---|
| 标题 | story-to-handdrawn-video |
| 作者 | gnipbao；条目原作者见下 |
| 链接 | https://github.com/gnipbao/story-to-handdrawn-video |
| 许可 | MIT（Copyright (c) 2026 gnipbao），全文见 `LICENSES/gnipbao_story-to-handdrawn-video-MIT.txt` |
| 版本 | commit `198aefa9b298af3a20d3bd757c93433623d38ccd` |
| 取用 | `references/handdrawn-style-library.json`（sha256 `f37a5103441bf38a2acbf482c8dce2174f3519477a733f2fa9f89f4a1e800ffb`）→ `animator/presets/handdrawn-styles.json`，297 种画风 + 30 套配色 |
| 改动 | 只保留文字字段（id、名称、别名、分组、分类、精选、适用、摘要、prompt_blocks、caption_prompt、color_hint、avoid、origin、配色 prompt）；删除指向示例图片 / 参考图的字段（example_image、reference_images、example_origin、profile_file、contact_sheet）；提示词文字未改；新增 `_provenance` 字段记录来源 |
| 用途 | 仅作可选的画风提示词预设（`styles` 命令、工程的 `stylePreset` 字段）。渲染器本身不依赖它，可以整个删除 |

条目的原始出处（据该文件的 `origin` 字段与上游许可文件）：

| 条目 | 原作者 / 仓库 | 许可 | 许可文本 |
|---|---|---|---|
| 277 条 | **yang0** / [yang0/handraw-style](https://github.com/yang0/handraw-style)（gnipbao 收录时对应 commit `ebfeaa54953dee0fe3be01e28e6c591f30530242`） | 收录时为 MIT（Copyright (c) 2026 yang0）。上游自 commit `9a3a751` 起改为「MIT License (with Attribution Requirement)」，要求在文档中显著署名原作者 yang0 和仓库链接。本仓库**自愿遵守该署名要求**（见本节、NOTICE.md、animator/README.md） | `LICENSES/yang0_handraw-style-MIT.txt`（两个版本都收录了） |
| 14 条 | liulei / [threerocks/hand-drawn-styles](https://github.com/threerocks/hand-drawn-styles)（commit `7388c55d2a135e91eb62f5b6b2fc5300a5b0f40d`） | MIT（Copyright (c) 2026 liulei） | `LICENSES/threerocks_hand-drawn-styles-MIT.txt` |
| 6 条 | gnipbao 自行整理 | MIT（gnipbao） | 同上 gnipbao |

## 8. geeklee / srt-whiteboard-animation（仅思路）

| 项目 | 内容 |
|---|---|
| 链接 | https://github.com/geeklee/srt-whiteboard-animation |
| 许可 | MIT（Copyright (c) 2026 江哥是老登啊） |
| 版本 | commit `696a7243c0e6ffb6827676e539c2ca5ebae2bf6b` |
| 借鉴的思路 | 画面元素绑定到 SRT 字幕时间戳；笔画连续画出，笔尖跟着画笔 |
| 本仓库实现 | `animator/src/project.mjs`（时间引用语法，细化到句内某个词）、`animator/src/runtime/engine.js`（逐笔绘制、铅笔光标）。未复制代码 |

## 9. alexgreensh / anidoodle（仅思路）

| 项目 | 内容 |
|---|---|
| 链接 | https://github.com/alexgreensh/anidoodle |
| 许可 | Apache-2.0（Copyright 2026 Alex Greenshpun，仓库带 NOTICE 文件） |
| 版本 | commit `f649db6eb823562ae41608119beb53f04d9d7c05` |
| 借鉴的思路 | 用真实手绘媒介（蜡笔、彩铅、水彩等）的质感逐笔画出 |
| 本仓库实现 | `animator/src/runtime/media.js`、`geometry.js`、`sprite.js`。**未复制任何代码、素材或音色包**，因此不涉及 Apache-2.0 第 4(d) 条的 NOTICE 转载义务 |

## 10. alchaincyf / huashu-art-motion（复制：MIT 代码移植）

| 项目 | 内容 |
|---|---|
| 标题 | huashu-art-motion |
| 作者 | alchaincyf（花叔 · 花生） |
| 链接 | https://github.com/alchaincyf/huashu-art-motion |
| 许可 | 代码和文档 MIT（Copyright (c) 2026 alchaincyf (花叔 · 花生)），全文见 `LICENSES/alchaincyf_huashu-art-motion-MIT.txt` 与 `animator/vendor/huashu-art-motion/LICENSE`。上游 README 列明的例外（不属于 MIT）：Arphic 笔顺数据 `reference_films/spacex/spacex_wb/assets/strokes.js`（Arphic Public License）、`scripts/engine/lib/fonts/` 字体（SIL OFL）、花叔卡通形象与角色帧（`scripts/engine/demos/_shared/hero/`、`demos/long_scroll/frames/`、`assets/角色/`，以及含该形象的总览图和示范视频，仅限上游示范） |
| 版本 | commit `f178bd7754a71d6d399473af1501634548efa6cb`（2026-10-08；此前仅借鉴思路时核对的是 `26dba25`） |
| 取用（逐字节拷贝，90 个文件，保留原注释） | `LICENSE`；`scripts/engine/lib/{util,motion,paint,brush,render,post,kit,camera,typo,ui,diagram,collage,chart,rig}.js`；`scripts/engine/transitions.js`（50 种转场）；`scripts/engine/eras_gallery.js`；`scripts/engine/scenes/` 的 35 个风格配方 `01_cave` `02_egypt` `03_greek` `04_roman` `05_gothic` `06_renaissance` `08_impressionism` `09_postimp` `10_nouveau` `11_cubism` `12_bauhaus` `13_pop` `14_8bit` `15_raytrace` `16_2026` `17_ink` `18_klimt` `19_munch` `20_dunhuang` `21_kusama` `22_constructivism` `23_dali` `24_hopper` `25_ghibli` `26_vaporwave` `27_kirby` `28_monet` `29_seurat` `30_matisse` `31_haring` `32_rembrandt` `33_rubberhose` `34_shadowpuppet` `35_shinkai` `36_picasso_blue`；`references/风格配方/` 的 35 张配方卡与 `INDEX.md`、`_转场_迁移测试.md`、`_音轨_艺术史速通.md` → `animator/vendor/huashu-art-motion/`（同名相对路径） |
| 改动 | 磁盘上无改动。运行时改动由本仓库适配层完成：舞台类脚本（paint / brush / render / post / kit / transitions）加载时把 `const W = 1920, H = 1080` 在内存中替换为可变舞台尺寸（竖屏 1080×1920）；配方在独立的 1920×1080 iframe 中绘制后作为背景铺入；可选隐藏上游代码绘制的少女 / 猫（`hideCast`，默认开）；对 `post.gateWeave` 与 `pointillism` 的调用参数做了适配 |
| 未取用 | 字体与 `fonts.js`；`reference_films/**`（Arphic 数据、手部图片）；`rig_huashu.js`、`toon.js`（豆子花叔）、`clips/**`；`demos/**`、`assets/**`、`examples/**` 的全部图片；`engine.js`、`eras.js`、`index.html`、Python 脚本、测试、`SKILL.md`、`references/动画语法` 等文档 |
| 本仓库实现（Apache-2.0） | 适配层 `animator/src/runtime/fx/huashu.js`、目录 `animator/src/fxcatalog.mjs`、`engine.js` / `project.mjs` / `browser.mjs` 中的接入代码、`tools/fx_gallery.mjs`；我们自己新增的粒子、素描上色、水墨开场、运镜、转场与叠加层在 `animator/src/runtime/fx/effects.js`，与上游无关 |
| 许可范围 | `animator/vendor/huashu-art-motion/` 下的文件**仍是 MIT，版权归原作者**；Apache-2.0 只覆盖本仓库的改动和适配代码 |
| 更早借鉴的思路 | Canvas 逐帧渲染 → 浏览器自动化 → ffmpeg 编码；JSON 镜头脚本 + cue；每个镜头必须有一个主动作（`browser.mjs`、`engine.js`，本仓库自行实现） |

## 11. HKUDS / ViMax（仅思路）

| 项目 | 内容 |
|---|---|
| 链接 | https://github.com/HKUDS/ViMax |
| 许可 | MIT |
| 版本 | 核对时 HEAD 为 `fd4b72e7731be6e5f88486206d25ea59849b0285` |
| 借鉴的思路 | 角色只设定一次（角色设定图），跨镜头保持一致 |
| 本仓库实现 | 工程级 `characters` 声明、`characters/*/character.json`、`sheet` 命令 |

## 12. HBAI-Ltd / Toonflow-app（仅思路，animator 部分）

同第 6 节的上游（MIT，commit `72a895c26aab3f54c5a914517615362208fa6008`）。animator 只借鉴了「角色资产在多个分镜间复用」的思路，没有复制任何代码。

## animator 原创内容

- 渲染器全部代码、JSON Schema、示例工程、示例字幕；
- 默认角色「天机」（`animator/characters/tianji/`）与示例角色「豆豆」（`animator/characters/doudou/doudou.svg`），由本仓库原创绘制，不基于任何第三方角色；
- 本地 TTS 封装（`animator/tts/`）、自动分镜（`autoscript.mjs`）、对齐检查（`synccheck.mjs`）；
- 内置道具 SVG（`animator/src/runtime/shapes.js`）。

以上内容的版权人为「天机」，按 Apache-2.0 发布（见根目录 `LICENSE`、`NOTICE` 与 NOTICE.md 第 1 节）。

## animator/tts：下载使用、不随仓库分发的模型与库

| 组件 | 上游 | 许可 | 用法 |
|---|---|---|---|
| Kokoro-82M v1.1-zh（sherpa-onnx 打包 `kokoro-multi-lang-v1_1`） | [hexgrad/Kokoro-82M-v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh)；[k2-fsa/sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) releases | Apache-2.0 | 默认配音；`fetch_models.py` 按 sha256 下载 |
| MeloTTS 中英（`vits-melo-tts-zh_en`） | [myshell-ai/MeloTTS](https://github.com/myshell-ai/MeloTTS)，sherpa-onnx 转换 | MIT | 备选音色 |
| VITS AISHELL-3（`vits-zh-aishell3`） | sherpa-onnx releases | 压缩包内无许可证文件 | 仅备选，默认不下载 |
| faster-whisper small | [Systran/faster-whisper-small](https://huggingface.co/Systran/faster-whisper-small)（固定 revision `536b066`） | MIT | 字级对齐 |
| sherpa-onnx、faster-whisper、pypinyin（pip 依赖） | k2-fsa、SYSTRAN、mozillazg | Apache-2.0 / MIT / MIT | 运行时依赖 |

`animator/tts/kokoro_v1_1_speakers.json` 是音色编号与名称的对照表（事实性列表，取自 sherpa-onnx 文档）。

## videogen/（视频生成层）

- 全部代码为本仓库原创；各云 API 适配器按各家**公开文档**实现（2026-10 核对，链接见 `videogen/README.md`），没有复制任何官方 SDK 代码。
- `videogen/workflows/wan22_ti2v_5b_*.json` 为本仓库自写的 ComfyUI API 格式工作流（只引用 ComfyUI 内置节点名，模型 Wan2.2-TI2V-5B 为 Apache-2.0，权重不随仓库分发）。ComfyUI 官方模板 [Comfy-Org/workflow_templates](https://github.com/Comfy-Org/workflow_templates)（MIT）在 videogen 里只链接、未复制（stills2video 的两个 14B 工作流改写自它，见下节）；`comfyanonymous/ComfyUI_examples` 无明确许可证，未复制。
- 路线 C 演示的分镜 `videogen/examples/route-c/storyboard.md` 取自本仓库自写的 `docs/skill/SKILL.md` 例 2；替身片段由 animator 渲染；BGM 由 ffmpeg 合成，不含任何第三方音乐。

- 2026-10-09 起：`videogen/providers/comfyui.mjs` 支持按节点标题 `$名字.输入` 绑定参数（思路来自 ATH-MaaS/Pixelle-Video，Apache-2.0，代码自写）和首尾帧两张图上传；`videogen/lib/assemble.mjs` 支持镜头间转场（ffmpeg xfade 或 animator 的 huashu 转场），均为本仓库原创代码。

## stills2video/（静图成片）

调研时把下列项目浅克隆到本地读了源码（commit 为当时的 HEAD），取舍细节见 [`docs/i2v-对比.md`](docs/i2v-对比.md)。

| 项目 | commit | 许可（读 LICENSE 原文） | 本仓库怎么用 |
|---|---|---|---|
| [Comfy-Org/workflow_templates](https://github.com/Comfy-Org/workflow_templates) | `8be1f8c` | MIT | **改写复制**：两个 Wan2.2 14B 工作流（见 `stills2video/workflows/VENDOR.md`、`LICENSES/Comfy-Org_workflow_templates-MIT.txt`） |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | `6007797` | MIT | 仅思路：亚像素缩放、整段缩放、EXIF / CMYK 清洗 |
| [mifi/editly](https://github.com/mifi/editly) | `dc46674` | MIT | 仅思路：缓动曲线、zoomDirection / zoomAmount |
| [remko/kburns](https://github.com/remko/kburns) | `a3a4bf2` | MIT | 仅思路：先放大再裁切防抖 |
| [ATH-MaaS/Pixelle-Video](https://github.com/ATH-MaaS/Pixelle-Video) | `848b054` | Apache-2.0 | 仅思路：ComfyUI 节点标题绑定参数 |
| [lllyasviel/FramePack](https://github.com/lllyasviel/FramePack) | `97fe5db` | Apache-2.0 | 仅思路：按空闲显存选模式；网页手动后端支持导出给它 |
| [DepthAnything/Depth-Anything-V2](https://github.com/DepthAnything/Depth-Anything-V2) | `a561b84` | Apache-2.0（Small 权重 Apache-2.0；Base/Large CC-BY-NC） | 预处理参数；运行时下载 Small ONNX（onnx-community） |
| [ModelTC/LightX2V](https://github.com/ModelTC/LightX2V) | `217947d` | Apache-2.0 | 外部程序：生成 `python -m lightx2v.infer` 命令 |
| [Wan-Video/Wan2.2](https://github.com/Wan-Video/Wan2.2) | `1ea34ff` | Apache-2.0 | 模型（权重不分发）；读了 I2V / FLF2V 的帧数、帧率约定 |
| [kijai/ComfyUI-WanVideoWrapper](https://github.com/kijai/ComfyUI-WanVideoWrapper) | `088128b` | Apache-2.0 | 只在文档里作为 16GB 档的可选节点 |
| [FlashML-org/FreeVideo](https://github.com/FlashML-org/FreeVideo)、[Lightricks/LTX-Desktop](https://github.com/Lightricks/LTX-Desktop) | `ebc94ec`、`68cd86c` | Apache-2.0（模型另有许可） | 网页手动后端的导出目标 |
| [hzwer/Practical-RIFE](https://github.com/hzwer/Practical-RIFE)、[nihui/rife-ncnn-vulkan](https://github.com/nihui/rife-ncnn-vulkan) | `bbfd2ea`、`a7532fc` | MIT | 外部程序：检测到二进制就调用补帧 |
| [xinntao/Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) | `a4abfb2` | BSD-3-Clause | 外部程序：检测到 ncnn 二进制就调用超分 |
| [vt-vl-lab/3d-photo-inpainting](https://github.com/vt-vl-lab/3d-photo-inpainting) | `de04467` | MIT | 读过；没有采用（依赖重、CUDA），我们用「边缘拉伸」近似遮挡补全 |
| [artokun/comfyui-mcp](https://github.com/artokun/comfyui-mcp) | `6ad6fc0` | MIT | 读过；只在文档里推荐给想让 Agent 直接操作 ComfyUI 的用户 |
| [BrokenSource/DepthFlow](https://github.com/BrokenSource/DepthFlow) | `bb85e20` | **AGPL-3.0** | 仅思路，完全重写：视差参数概念与预设命名思路 |
| [calesthio/OpenMontage](https://github.com/calesthio/OpenMontage) | `9327439` | **AGPL-3.0** | 仅思路，完全重写：出片前「防幻灯片」检查 |
| [deepbeepmeep/Wan2GP](https://github.com/deepbeepmeep/Wan2GP) | `6479db3` | **WanGP Community License 2.0** | 仅思路 + 接口：按显存档位预设；只写 `wgp.py --process` 用的 settings JSON |

ComfyUI 本体（GPL-3.0）只作为外部程序通过 HTTP API 调用。非商用、无许可证、自定义限制的项目只链接，清单见 NOTICE.md 第 2.2 节。

## slides2video/（PPT 式科普，路线⑥）

全部原创代码（Apache-2.0，© 2026 天机），**没有复制任何第三方代码**。下列项目于 2026-10-09 读过 README / 文档或源码，许可证读 LICENSE 原文；最近推送时间见 `catalog/registry.json`。

| 项目 | 许可 | 本仓库怎么用 |
|---|---|---|
| [slidevjs/slidev](https://github.com/slidevjs/slidev) | MIT | 仅思路：`---` 分页 + 每页 frontmatter 的 Markdown 语法、`v-click` 逐条出现 → 我们的 `{at: 词}` / `build:` |
| [hakimel/reveal.js](https://github.com/hakimel/reveal.js) | MIT | 仅思路：Auto-Animate（相邻页同 id 元素插值）→ `transition: morph` |
| [rough-stuff/rough-notation](https://github.com/rough-stuff/rough-notation) | MIT | 仅思路：手绘圈注 / 下划线 / 荧光笔的笔画抖动 → `mark:`（自写 SVG 路径） |
| [shikijs/shiki-magic-move](https://github.com/shikijs/shiki-magic-move) | MIT | 仅思路：按 token 匹配做代码变形 |
| [ai-nuts/pptx2video](https://github.com/ai-nuts/pptx2video) | MIT | 仅思路 + 兼容：演讲者备注 `## [handle]` 对应形状替代文字、`[[Spotlight] …]`、按动画窗格顺序出现；我们的 pptx 读取器自写 |
| [tungs/timecut](https://github.com/tungs/timecut) | BSD-3-Clause | 仅思路：虚拟时间、逐帧截图再交给 ffmpeg |
| [vincentsch/explainroo](https://github.com/vincentsch/explainroo) | MIT | 仅思路：渲染前在浏览器里做版式检查（溢出 / 重叠）→ `lint --qa` |
| [lewislulu/html-ppt-skill](https://github.com/lewislulu/html-ppt-skill) | MIT | 仅思路：HTML 幻灯片作为 Agent 产物的组织方式、版式清单 |
| [showlab/Paper2Video](https://github.com/showlab/Paper2Video) | MIT | 仅思路：论文 → 幻灯片 + 讲稿 + 光标提示的流程 → 聚光灯 `spot:` |
| [Agents365-ai/video-podcast-maker](https://github.com/Agents365-ai/video-podcast-maker) | MIT | 仅思路：脚本验收（语速、段落时长）→ `lint` 的语速检查与 methods.md |
| [Anionex/banana-slides](https://github.com/Anionex/banana-slides) | **AGPL-3.0** | **仅思路**：「每页一张 AI 生成示意图」的工作流 → `prompts` 命令；未读入或改写其代码 |
| [KaTeX/KaTeX](https://github.com/KaTeX/KaTeX) | MIT（字体 SIL OFL 1.1） | npm 依赖，不入库；字体渲染时从 `node_modules/katex/dist/fonts` 加载 |
| [shikijs/shiki](https://github.com/shikijs/shiki) | MIT | npm 依赖，不入库 |
| [mermaid-js/mermaid](https://github.com/mermaid-js/mermaid) | MIT | npm 依赖，不入库 |
| [eemeli/yaml](https://github.com/eemeli/yaml) | ISC | npm 依赖，不入库 |
| [alchaincyf/huashu-art-motion](https://github.com/alchaincyf/huashu-art-motion) | MIT | 复用 `animator/vendor/` 里已移植的转场（第 10 节），运行时加载，未再复制；不使用其 Arphic 笔画数据、字体或花叔形象 / 画作 |

注：rough-notation、shiki-magic-move、timecut 在 `catalog/` 里已归入「历史 / 不再推荐」（2026 年无推送或已归档），这里只是记录思路出处，不向用户推荐。

## catalog/ 与 router/（外部项目目录、AI 导演路由器）

- **取用范围**：只用了公开元数据：仓库名、★、最后推送日期、archived 状态和 LICENSE 文件。这些数据于 2026-10-08 通过 GitHub REST API 读取，脚本是 `catalog/tools/refresh_registry.py`。**没有复制任何第三方代码、提示词、模板或文档文字。**
- **活跃度与用途**：2026-10-09 重新读取全部条目的 `pushed_at` / archived；只推荐 `freshness.cutoff`（2026-01-01）之后仍有推送的项目，其余标 `status: stale` 并写明原因。`best_for`、`strengths`、`absorbed`、`how_to_use` 和 `docs/项目用途地图.md` 都是本仓库自写（Apache-2.0），由 `catalog/tools/usefor.py` 维护。
- **简介与标签**：每个条目的中文简介、路线、画风、输入输出、成本、中文支持、成熟度和「怎么接入本仓库」都由本仓库自写，按 Apache-2.0 提供。
- **方法论**：`catalog/methodology.md` 用本仓库自己的话归纳公开方法，每条附出处链接。主要出处有：
  - eternityspring/shuohao-skills（Apache-2.0）— **已吸收**，见上文专节与 `absorbed.type=port`
  - zenstory-ai/drama-skills（MIT）
  - 0xsline/short-drama（MIT）
  - lixiaoxiao9888-create/short-drama-factory（MIT）
  - senmanx/novel-to-manju（CC0）
  - zyz254009-crypto/script-to-shootable-storyboard（MIT）
  - liyue-aigc/seedance-2-5-video-director（MIT）
  - woodfantasy/Seedance-ShotDesign-Skills（MIT-0）
  - phileiny/h3-storyboard-skill（MIT）
  - A-cat-with-carrots/OnlyShot（MIT）
  - CY-CHENYUE/martial-arts-director-cy（Apache-2.0）
  - kaomei/hand-drawn-video-prompts（MIT）
  - geeklee/srt-whiteboard-animation（MIT）
  - geeklee/whiteboard-mask-animation（MIT）
  - nutllwhy/whiteboard-book-video-skill（MIT）
  - alchaincyf/huashu-art-motion（MIT）
  - hi-nikola/hand-drawn-explainer-video-nikola（Apache-2.0）
  - cafermutluozkan/stick-motion（MIT）
  - Vincentwei1021/video-shotcraft（Apache-2.0）
  - HKUSTDial/DataMagic（MIT）
  - echris6/motion-video-kit（MIT）
  - erduo1998-cell/erduo-broll-loop-engineering（MIT）
  - JuneYaooo/self-media-compliance-review（MIT）
  - snailzsh/ad-script-master（MIT）
  - kangarooking/promo-creator-skills（MIT）
  - xianyu110/ecommerce-video-skills（MIT）
  - aaronyi97/image-story-video-wizard（MIT）
  - runesleo/claude-video-kit（MIT）
  - neopen/story-shot-agent（MIT）
  - HVision-NKU/StoryDiffusion（Apache-2.0）
- **只给链接、只用自己的话概述思路的出处**：下列项目没有许可证或是非商用许可，没有引用其任何文字。
  - liangdabiao/smy-seedance-storyboard（无许可证）
  - liyue-aigc/xianxia-cinematic-video-director（无许可证）
  - lixiaoxiao9888-create/xuanhuan-combat-director（无许可证）
  - Vincentwei1021/video-talkcraft（PolyForm Noncommercial）
  - feitangyuan/onetake（PolyForm Noncommercial）
- **router 用到的本仓库数据**：
  - `data/index.csv` 和 `data/prompts/*.jsonl`：只读取标题、分类和正文，用于匹配，输出时只给出 id 和路径。第三方条目的许可与署名仍在各条目的 front matter 里。
  - `data/templates.jsonl`
  - `animator/presets/handdrawn-styles.json`：上游 MIT，见第 7 节
- **命令示例里提到的外部工具**：Remotion、HyperFrames、Manim、remotion-dev/skills 等。router 只生成官方安装命令（如 `npx skills add …`、`npx create-video@latest`），不随仓库分发这些工具。

## tools/flat2svg/（扁平定妆 → VTracer → 核对 SVG）

全部原创包装代码（Apache-2.0，© 2026 天机），**没有把 vtracer 源码拷进仓库**。

| 项目 | 许可 | 本仓库怎么用 |
|---|---|---|
| [visioncortex/vtracer](https://github.com/visioncortex/vtracer) | MIT | **外部工具**：文档写明 `cargo install vtracer`；CLI 通过 `spawn` 调用。不入库、不改名分发二进制 |
| librsvg `rsvg-convert` / [cairosvg](https://github.com/Kozea/CairoSVG) | LGPL-2.1+（librsvg）/ MIT（cairosvg） | 可选 `--check` 渲染预览；由用户自行安装 |
| 示例 `examples/xiaowen-dad/` | Apache-2.0，© 2026 天机 | 演示用扁平源图与已转 SVG；非第三方素材 |

工作流说明（扁平定妆 → VTracer → 核对）见 [`tools/flat2svg/README.md`](tools/flat2svg/README.md)。


## 2026-12-28 增量同步与 Agent 注册

旧条目和旧版权声明全部保留。本次新增提示词全文仅来自明确覆盖提示词数据的 prompts.chat CC0、UniqAI CC BY 4.0，以及 Flaq AI 标注原创并采用 MIT 的 H3 / Wan 示例。三方许可证原文见 `LICENSES/`，每条 Markdown 保留提交固定链接及署名。漫剧老李 V9 与 Toonflow 当前版本的四个明确模板继续使用其原 MIT 许可；旧版本不删除。

- UniqAI：UniqAI, https://github.com/uniqaiapp/awesome-ai-video-prompts · `e6871a3c36c517a539809c2258d76b96bd8e728a`，CC BY 4.0 适用于 prompts/data。
- Flaq AI：`flaqai/awesome-minimax-h3-video-prompts` · `9fed21c196ffa5495b8f6d8de29cc77ba71eb66d`，MIT；`flaqai/awesome_wan-3-0-prompts` · `bf264109c3d714a6f1e5e164eff89fe8b2ced6ab`，MIT。媒体和原帖内容没有复制。
- AtlasCloud、BeatAPI、Muse、YouMind、LearnPrompt 社区来源的新候选仅保留标题、署名、出处和状态，未核实单条创作者的正文再分发权则不转载正文；BeatAPI 的 CC BY 仅适用自写文档。
- 所有新外部项目仅注册引用入口，未安装/执行上游脚本或调用 API。详情与准确快照见 `data/agent_registry.json`、`data/upstream_refresh_2026_12_28.json`。
