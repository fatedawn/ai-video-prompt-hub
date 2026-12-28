# Three.js 真实 3D 程序动画（路线③ C-code-motion）

MCP 只读选择 → 严格 JSON 参数 → Three.js / React Three Fiber / `@remotion/three` 的 `ThreeCanvas` → Remotion 按帧编码 H.264 MP4。场景全部由原创代码创建；不是录屏、不是 AI 视频模型、不是静态 PPT。无需 API key。输出静音，配音/字幕/后期可在现有工具链单独处理。

## 快速开始

Node.js 22.17+ / 24 / 26+（锁定 Chromium 包的兼容范围）。

```sh
cd motion3d && npm ci && cd ..
mkdir -p .work/three
node motion3d/cli.mjs list
node motion3d/cli.mjs plan 'three.js 星球轨道粒子' --duration 8 --aspect 16:9 --spec .work/three/scene.json
node motion3d/cli.mjs render --spec .work/three/scene.json --out .work/three/scene.mp4
```

- `orbital-core`：球体、环轨、粒子、动态光照、空间摄影机运动。
- `product-reveal`：原创几何香水瓶、展示台、环绕光影；真实商品需自行提供授权模型并新增场景组件，模板不会自动重构任意商品。
- `duration_s` 2–30（长片拆镜头），9:16 / 16:9 / 1:1，30fps，`palette` cyan/amber/violet，`seed` 整数；同输入确定性逐帧动画。
- `--scale 0.5` 快速预览，`--chrome /path/to/chrome` 指定兼容浏览器，`--chrome bundled` 在支持的 Linux 云机上使用锁定的 Chromium + SwiftShader 软件 WebGL 后端（亦可手动指定 `--gl swangle`）。不能保证任意云机支持 WebGL。没有兼容渲染环境时 CLI 明确报错，不会静默返回假视频。
- CLI 只读 `list`/`plan` 输出 JSON；`--spec` 则显式写新文件；`render` 仅接受严格 schema、自带场景，不运行外部任意 JS，且拒绝覆盖 MP4。

## Agent / MCP

1. `list_motion3d_templates` 获取可执行模板与许可证约束。
2. `get_motion3d_plan({ content: "Three.js 星球轨道粒子", duration_s: 8, aspect: "16:9" })` 返回 `spec` 与 `render_command`；Agent 把 spec 保存成 JSON，明确执行 CLI。这两个 MCP 工具本身不渲染、不联网、不生成付费内容。
3. `select_agent_video_plan` / `recommend_video_pipeline` 对三维语义自动选择路线 C，输出 `motion3d`。原有 PPT/手绘/图片模式保持。
4. 用户明确要其他风格时，尊重风格偏好；不匹配的内容应转常规路线或新建原创场景。真实模型、GPU、版权与商业许可须另行确认。

## 上游

- [Three.js](https://github.com/mrdoob/three.js) (MIT)：3D 内核。
- [React Three Fiber](https://github.com/pmndrs/react-three-fiber) (MIT)：React 场景。
- [Drei](https://github.com/pmndrs/drei) (MIT)：已锁定的可选组件生态，现有两模板未直接调用其组件。
- [Remotion Three](https://www.remotion.dev/docs/three)（Remotion License）：视频与 3D 官方集成。商业使用前独立审核 [Remotion 许可](https://www.remotion.dev/license)，不将其标记为 MIT。原始依赖版本见 package-lock.json；上游 HEAD 核验信息见 data/agent_registry.json，不等于复制了其工作树。

```sh
node --test motion3d/test/*.test.mjs
cd mcp && npm ci && npm test
```
