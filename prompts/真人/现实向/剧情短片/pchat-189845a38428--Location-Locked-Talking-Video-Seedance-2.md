---
id: "pchat-189845a38428"
title: "Location-Locked Talking Video: Seedance 2.5 JSON Prompt That Uses a Top-Down Map to Keep Every Shot on the Same Set (30s, 8 Shots)"
title_en: null
model: "Seedance 2.5"
language: "en"
medium: "真人"
direction: "现实向"
genre: "剧情短片"
art_style: null
tags: ["prompts.chat", "CC0"]
source_repo: "f/prompts.chat"
source_url: "https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv"
license: "CC0-1.0"
license_url: "https://creativecommons.org/publicdomain/zero/1.0/"
original_author: "f"
original_author_url: null
original_post_url: null
published: null
third_party_author: true
flags: ["no_traceable_original_post"]
also_in: []
source_page: "https://prompts.chat"
classification: "auto"
changes: "整理分类与索引；仅链接记录未转载正文；CC0 正文保留原文。"
output_status: "output_unverified"
verification: "source_commit_and_license_checked"
source_sync: "2026-12-28"
---


# Location-Locked Talking Video: Seedance 2.5 JSON Prompt That Uses a Top-Down Map to Keep Every Shot on the Same Set (30s, 8 Shots)

## 提示词（English）

```text
{
  "refs": {
    " @/img1 ": "LOCATION MAP. 90 degree top-down view, north is up. Treat it as a floor plan; every element keeps its position in all shots.",
    " @/img2 ": "CHARACTER. Match face, freckles, hair and outfit exactly."
  },
  "set_layout": "Round teal pond with lily pads at center. Wooden jetty on the WEST shore. Bench with a red scarf just SOUTH of the pond, slightly west. Dirt path enters from the SOUTH and curves past the bench to the jetty. White heron in the shallows on the SOUTH-EAST shore. Reeds on the NW, NE, E and S shores. Birches and bushes ring the meadow.",
  "character": "Young woman, long platinum blonde hair, freckles, blue eyes, white tee, grey denim overalls, white sneakers, gold necklaces.",
  "performance": "Sassy, relaxed, talks like a friend spilling a secret. Natural pauses, breaths, a half laugh. Accurate lip sync. Eyebrow raises, eye rolls, smirks, glances off camera. Loose expressive hands matching the words.",
  "look": "Photoreal cinematic, 35mm anamorphic, golden morning sun from the east, soft haze, natural skin texture, 16:9, 30s",
  "shots": [
    {
      "t": "0-4s",
      "cam": "Low wide from the south end of the path looking north, slow push in",
      "act": "Walks up the path, tucks hair behind her ear, rolls her eyes on 'total mess', flicks her hand",
      "line": "Okay so... AI video and keeping a location consistent? Total mess. Until now."
    },
    {
      "t": "4-8s",
      "cam": "Wide from the east shore looking west across the pond, slow lateral track",
      "act": "Strolls the path, holds up one finger, draws a flat square in the air",
      "line": "One top-down shot of your set. Straight down, ninety degrees."
    },
    {
      "t": "8-11s",
      "cam": "Wide from the north shore looking south, reeds in foreground",
      "act": "Reaches the bench, heron at frame left, points in four quick directions, tilts her head",
      "line": "North, east, south, west. The model reads it like a map."
    },
    {
      "t": "11-16s",
      "cam": "Over the shoulder from behind the bench looking north at the pond",
      "act": "Sits, flicks the red scarf over her shoulder, gestures left to the jetty, right to the heron",
      "line": "Jetty stays west. Bench stays south. And that heron? Hasn't moved. Not once."
    },
    {
      "t": "16-20s",
      "cam": "Medium close up from the pond edge looking south at her on the bench",
      "act": "Leans back, slow smirk, small laugh, points at camera",
      "line": "Cut from anywhere you want. Same pond. Same set. I'm kind of obsessed."
    },
    {
      "t": "20-24s",
      "cam": "Extreme low angle from far at the north-east meadow edge, lens in the grass looking south-west, blurred wildflowers in front, towering birches, jetty right, heron left, she small on the bench",
      "act": "Spreads both arms along the bench backrest, then raises one finger high",
      "line": "And no, I didn't build a 3D scene. One image. That's the whole trick."
    },
    {
      "t": "24-27s",
      "cam": "Wide profile from the end of the jetty looking east",
      "act": "Crosses her legs, shrugs with open palms, mock humble face",
      "line": "Location consistency, darling. It's not that deep."
    },
    {
      "t": "27-30s",
      "cam": "Smooth crane rising to a 90 degree overhead view matching image_1",
      "act": "Looks up, waves, blows a playful kiss",
      "line": "You're welcome."
    }
  ],
  "audio": "Diegetic only: her voice (distant in the far shot), footsteps on dirt, birdsong, water lapping, reeds rustling, bench creak",
  "continuity": "Pond, jetty, bench, heron and birches stay where image_1 places them. Same outfit and light throughout."
}
```

## 出处与许可

- 原作者：f · 原帖：上游未提供
- 版权说明：上游仓库声明单条提示词的权利归原作者所有，本仓库仅为学习/索引目的转录并保留署名；原作者如需删除请提 issue。
- 收录来源：[f/prompts.chat](https://github.com/f/prompts.chat)，[原文位置](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv)
- 上游许可：CC0-1.0（[许可说明](https://creativecommons.org/publicdomain/zero/1.0/)；全文见本仓库 `LICENSES/`）
- 效果预览（外部链接，本仓库不收录图片/视频）：<https://prompts.chat>
- 本仓库所做改动：仅做提取与空白/Markdown 代码块格式规范化，提示词文字未做任何改动（含错别字）；未收录任何图片/视频。
- ⚠️ 标记：no_traceable_original_post
