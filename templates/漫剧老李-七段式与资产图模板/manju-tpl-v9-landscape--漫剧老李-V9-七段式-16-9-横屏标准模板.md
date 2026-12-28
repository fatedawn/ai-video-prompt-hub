---
id: "manju-tpl-v9-landscape"
title: "漫剧老李 V9 七段式 16:9 横屏标准模板"
model: "Seedance 2.6 / 2.5 / 2.0"
language: "zh"
source_repo: "lixiaoxiao9888-create/manju-laoli-skill"
source_url: "https://github.com/lixiaoxiao9888-create/manju-laoli-skill/blob/0c4aa4628118c86e84fedc093d98287cbf8513bf/short-drama-director/references/seedance-render-engine.md#L97"
license: "MIT"
license_url: "https://opensource.org/license/mit"
original_author: "漫剧老李 / Short-Drama Director Suite contributors"
original_author_url: null
changes: "上游明确标注的模板/示例，原文保留；新增版本，旧模板不删除。"
kind: "template"
---

# 漫剧老李 V9 七段式 16:9 横屏标准模板

## 模板（中文）

```text
【画幅风格】
16:9 横屏, 电影级真实影视质感 / 3D 国漫写实 PBR 渲染, 冷灰主色+属性色辅光、细密胶片颗粒; 场景纵深构图, 镜头稳定, 人物微动作自然。
model=seedance-2.5
【场景资产】
@SCN-主场景
（参考图1）
@PRP-关键道具名
（外观以道具参考图锁定；状态：〔初始〕→〔终态〕——**本段无关键道具则整行省略**）
【核心人物】
- @CHR-角色A（外观以人物参考图锁定）
- @CHR-角色B（外观以人物参考图锁定）
【站位声明】
@CHR-角色A（画面左 · 背靠空间锚点A · 侧身45°朝右 · 持械姿态）、@CHR-角色B（画面右 · 依托空间锚点B · 正面朝左 · 持械姿态）；轴线锁定：左A右B，全段禁越轴；位移仅限本镜声明路径（A: 锚点A→中央对决区；B: 锚点B→中央对决区）
【时间轴分镜】
00:00-00:04 [镜头1] 中景 · 45°斜拍平视 · 快速平摇。动作描述与接触受力。声音：破空呼啸+兵刃交击脆响。台词：角色A（暴喝·破音）："破！"
00:04-00:08 [镜头2] 近景 · 侧面45°平视 · 跟拍跟镜 · 双臂交错。近景机枪对招，接触受力事实（Hit-Stop 三件套）。声音：兵刃硬撞爆响。台词：无。
00:08-00:12 [镜头3] 特写 · 正面30°微仰 · 急速推镜 · 推进至命中点。情绪拐点与破防（面部肌肉受力形变）。声音：骨肉受创闷响。台词：无。
00:12-00:15 [镜头4] 全景 · 30°斜侧仰视 · 急速拉镜→定格。终结技绝杀命中高潮定格；第 13.5 秒起镜头运动收束、人物停止大幅动作，末 0.5s 全体人物保持姿态与站位、动作完全稳停定格（12 帧无运动模糊）（供末帧截图）。声音：剑气撕裂+气浪扩散。台词：无。
【音效】
破空呼啸、兵刃交击、剑气撕裂与气浪扩散（2.5 可走官方 <> 音效字符；2.0 以文字描述写入镜行 `声音：` 栏、默认由模型生成）
【强制禁止项】
严禁人物面部崩坏变形、严禁多手指或肢体穿模、严禁越轴跳位、严禁画风漂移、严禁出现文字水印与多余路人。
画面：禁字幕、禁水印（含 Logo）；
音频：禁背景音乐、禁旁白。
```

## 出处与许可

- 作者：漫剧老李 / Short-Drama Director Suite contributors（上游仓库作者 / 贡献者）
- 收录来源：[lixiaoxiao9888-create/manju-laoli-skill](https://github.com/lixiaoxiao9888-create/manju-laoli-skill)，[原文位置](https://github.com/lixiaoxiao9888-create/manju-laoli-skill/blob/0c4aa4628118c86e84fedc093d98287cbf8513bf/short-drama-director/references/seedance-render-engine.md#L97)
- 上游许可：MIT（[许可说明](https://opensource.org/license/mit)；全文见本仓库 `LICENSES/`）
- 本仓库所做改动：仅做提取与空白/Markdown 代码块格式规范化，提示词文字未做任何改动（含错别字）；未收录任何图片/视频。
