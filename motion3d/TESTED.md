# Cloud acceptance (2026-12-28 UTC)

Base GitHub main: `f195ab2c5860201e575857a38900342981c28448`.

- Public upstream repository HEAD and LICENSE files checked: Three.js, React Three Fiber, Drei, Remotion; implementation uses pinned npm versions separately. No upstream source/prompt contents copied.
- Router + motion3d tests: 24 total. MCP real stdio tests: 7 total. Catalog: 336 entries. Prompt index unchanged: 17,003 records, 73 templates.
- First `angle` attempt failed on the GPU-less cloud machine with WebGL context creation error. `swangle` with the pinned Chromium SwiftShader libraries succeeded. Explicit `--chrome bundled` entry smoke tested: 60 frames, 2 seconds, 960×540 H.264.
- OrbitalCore demonstration: 180 frames, 6 s, 1920×1080, 30 fps, H.264, 7,427,157 bytes. Central scene pixel difference (grayscale 160×150 ROI) mean 12.954/255; 0 identical adjacent scene frames. Multi-time contact sheet inspected. This clip predates changing the corner frame counter to a fixed label; same 3D animation.
- ProductReveal demonstration: 180 frames, 6 s, 1920×1080, 30 fps, H.264, 994,733 bytes. Central scene pixel difference mean 0.483/255; 0 identical adjacent scene frames. Multi-time contact sheet inspected. Rendering uses an original procedural design, not a real product model.
- Both demonstrations are silent. No paid services, API keys, external creative assets or music were used. Full custom modeling, character animation rigs, imported glTF, physics, scene editing and arbitrary story generation are not implemented by these two initial templates.
- Generated MP4s delivered separately; not stored in Git. Runtime can vary by WebGL renderer/GPU and graphics driver.
