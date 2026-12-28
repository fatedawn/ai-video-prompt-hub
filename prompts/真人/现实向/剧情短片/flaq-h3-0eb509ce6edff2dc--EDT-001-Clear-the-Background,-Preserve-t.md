---
id: "flaq-h3-0eb509ce6edff2dc"
title: "EDT-001 Clear the Background, Preserve the Lead"
title_en: null
model: "MiniMax H3"
language: "en"
medium: "真人"
direction: "现实向"
genre: "剧情短片"
art_style: null
tags: ["19-editing-continuation-localization"]
source_repo: "flaqai/awesome-minimax-h3-video-prompts"
source_url: "https://github.com/flaqai/awesome-minimax-h3-video-prompts/blob/9fed21c196ffa5495b8f6d8de29cc77ba71eb66d/prompts/19-editing-continuation-localization.md#L14"
license: "MIT"
license_url: "https://opensource.org/license/mit"
original_author: "Flaq AI"
original_author_url: null
original_post_url: null
published: null
third_party_author: false
flags: []
also_in: []
source_page: null
classification: "auto"
changes: "原格式索引、分类和署名；全文仅收录明确授权范围内文本。"
output_status: "output_unverified"
verification: "source_commit_and_license_checked"
source_sync: "2026-12-28"
upstream_output_status: "not_independently_regenerated"
---

# EDT-001 Clear the Background, Preserve the Lead

> **Use it for:** Removing distracting background people from an otherwise approved performance take without changing the lead or camera. **Mode:** Source video + optional clean location plate + lead identity reference   **Format:** Preserve source aspect ratio, duration, frame rate, and audio sync   **Reference map:** Video 1 = immutable lead performance, timing, framing, and camera path; Image 1 = clean empty location geometry; Image 2 = consenting adult lead identity and wardrobe.

## 提示词（English）

```text
Edit Video 1 by removing only the five background pedestrians who cross behind the lead performer. Reconstruct the newly exposed pavement, tiled wall, closed kiosk, and reflections from Image 1. Preserve the lead performer pixel-consistently in position, identity, face, hair, wardrobe, body shape, gestures, walking cadence, gaze, lip movement, contact shadows, and occlusions. Preserve the original camera path, focal behavior, motion blur, exposure, crop, duration, edit points, and every foreground prop.

The lead walks from screen left to screen right and pauses beside the blue bench exactly as in Video 1. Do not retime or regenerate this action. When a removed pedestrian briefly overlaps the lead's coat edge, restore the coat from adjacent source frames and Image 2; keep the original fabric motion and edge softness. Rebuild only the vacated background region with temporally stable texture and matching parallax.

Audio scope: keep the original lead dialogue, footsteps, music, and room tone. Attenuate only identifiable background speech associated with the removed pedestrians, then fill the gap with matched ambient tone. Avoid changing the lead voice, inventing words, freezing background texture, duplicating passersby, warping the bench, shifting shadows, adding signs, beautifying the face, or introducing a watermark.
```

## 出处与许可

- 作者：Flaq AI（上游仓库作者 / 贡献者）
- 收录来源：[flaqai/awesome-minimax-h3-video-prompts](https://github.com/flaqai/awesome-minimax-h3-video-prompts)，[原文位置](https://github.com/flaqai/awesome-minimax-h3-video-prompts/blob/9fed21c196ffa5495b8f6d8de29cc77ba71eb66d/prompts/19-editing-continuation-localization.md#L14)
- 上游许可：MIT（[许可说明](https://opensource.org/license/mit)；全文见本仓库 `LICENSES/`）
- 本仓库所做改动：仅做提取与空白/Markdown 代码块格式规范化，提示词文字未做任何改动（含错别字）；未收录任何图片/视频。
