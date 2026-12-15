---
title: "Naming Conventions"
icon: "📝"
created: 2026-04-08
updated: 2026-12-15
---

# Naming Conventions

## Texture Naming

The editor can automatically assign the textures in a Material as long as they follow the naming conventions below.

| **Texture Type**               | **Suffix** |
| ------------------------------ | ---------- |
| Base Color / Albedo / Diffuse  | _color     |
| Normal Map                     | _normal    |
| Roughness                      | _rough     |
| Metallic                       | _metal     |
| Ambient Occlusion              | _ao        |
| Opacity / Alpha / Transparency | _trans     |
| Emissive / Self Illumination   | _selfillum |
| Tint Mask                      | _mask      |
| Blend Mask                     | _blend     |
| Height                         | _height    |

For example:
`sand_color.png`, `sand_normal.png`, `sand_rough.png`

:::info
These suffixes are defined by the shader. Custom shaders may use different naming conventions.
:::

Right-click a texture in the Asset Browser and select **Create Material**. Any textures with a matching base name (e.g. `sand`) will be assigned automatically.

For an existing material, select it in the Inspector and assign one image. Open the **⋮** menu at the end of that row and choose **Fill … From Images Beside It**. The number tells you how many matching inputs the editor found. It skips slots that already have images.

![The Color texture menu offers to fill three matching inputs](./images/auto-fill.png)
