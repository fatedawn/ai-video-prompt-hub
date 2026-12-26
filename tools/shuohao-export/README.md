# shuohao-export — H3 / Seedance 投产包

从本仓库的 `videogen` **shots.json**（或上游 shuohao **storyboard.json**）导出 MiniMax H3 / 即梦 Seedance 投产文件夹。

吸收自 [eternityspring/shuohao-skills](https://github.com/eternityspring/shuohao-skills)（Apache-2.0，Copyright 2026 烁皓）的 `novel-storyboard` 导出与部分质量门；署名见仓库根 `NOTICE` / `ATTRIBUTION.md` / `LICENSES/eternityspring_shuohao-skills-Apache-2.0.txt`。

## 怎么用

```bash
# 1) 先用 videogen 把 Markdown 分镜拆成 shots.json（本仓库主路径，不变）
node videogen/cli.mjs plan 分镜.md --out work/shots.json

# 2) 导出 H3 或 Seedance 包（每段一个文件夹 + manifest）
node tools/shuohao-export/cli.mjs export work/shots.json --protocol h3 --out work/h3-pack
node tools/shuohao-export/cli.mjs export work/shots.json --protocol seedance --out work/sd-pack

# 3) 确定性质量门（段上限 / 切长 / H3 结构 / Seedance 正文 / 禁人名）
node tools/shuohao-export/cli.mjs validate work/shots.json --names 沈晚,林柔
node videogen/cli.mjs validate work/shots.json   # 同门，挂在 videogen 上

# 可选：只看桥接后的段/切 JSON
node tools/shuohao-export/cli.mjs board work/shots.json --out work/board.json
```

也可直接喂上游 `*-storyboard.json`（带 `episodes[].segments[].cuts` / `h3Prompt`）。

## 参考文档

| 文件 | 内容 |
|---|---|
| `references/h3-prompt.md` | MiniMax H3 提示词结构 |
| `references/seedance-prompt.md` | Seedance 程序拼装结构 |
| `references/shot-writing.md` | 镜头正文写法 |

## 与本仓库其它路径的关系

- **不替换** Markdown → `videogen plan` 主路径；本工具是 plan 之后的可选投产桥。
- 角色真出参考图：`skills/character-refs/`（同来源，BYO 出图后端）。
- 小说改编大纲：`skills/novel-outline/`。
- 方法论摘要（角色三档、空景无人、冷开场前 3 拍）：`catalog/methodology.md`。

## 演示

| 路径 | 内容 |
|---|---|
| [`examples/banquet-twist/`](examples/banquet-twist/) | 短 Markdown 分镜 + 预置 `shots.json` + `run_demo.sh`（plan→validate→H3/Seedance） |
| [`../../demos/shuohao-absorb/`](../../demos/shuohao-absorb/README.md) | 全部吸收能力的中文索引 |

```bash
bash tools/shuohao-export/examples/banquet-twist/run_demo.sh /tmp/shuohao-demo
```


## 按模型的单次生成上限分包（v0.3.0）

例如目标设置是每次最多 8 秒、每切 2–5 秒：先生成项目清单，再校验和导出。时长是你填写的项目预算，不代表平台当前提供某一档位。

```sh
node videogen/cli.mjs plan 分镜.md --max-segment 8 --min-cut 2 --max-cut 5 --out work/shots.json
node videogen/cli.mjs validate work/shots.json
node tools/shuohao-export/cli.mjs export work/shots.json --protocol h3 --out work/h3
```

同一原始段里的连续镜头在超出单段上限前自动换包，保留顺序和镜头编号。预算和镜头时长以 0.01 秒为最小单位，清单保留该精度。单个镜头太长时不会替你切素材、缩短或静默丢弃；应修改分镜。H3 和 Seedance 导出在写任何文件之前检查时长。推荐导出到新的目录，失败不删除旧包。未指定参数时仍按 15 秒分段；原生烁皓 storyboard 按已有分段校验，不自动重排。此功能不调用模型、不生成画面。

参考：[烁皓 2.3.0 的生成时长参数](https://github.com/eternityspring/shuohao-skills/commit/c383e7883)；按本仓 shots.json 和投产入口独立实现。
