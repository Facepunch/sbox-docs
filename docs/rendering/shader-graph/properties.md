---
title: "Surface Output"
icon: "🔧"
created: 2025-08-20
updated: 2026-12-16
---

# Surface Output

A surface graph describes the material on a mesh. Click empty canvas space or select **Surface Output** to see **Shading Model** and **Blend Mode** in Properties. These choices apply to the whole graph. Each material using it can have its own [parameter values](/rendering/shader-graph/variables.md).

## Choose a shading model

- **Lit** responds to the lights and environment. Start here for paint, wood, plastic and metal.
- **Unlit** draws the color independently of scene lighting. It exposes Albedo, Opacity and Position Offset. Use it for a display or to inspect a pattern.
- **Advanced** adds optional lighting inputs to Lit. Connect just the features the material needs.

## Connect the surface

| Input | What to supply |
|---|---|
| Albedo | Base RGB color. For a painted object, use the paint color without baked highlights. |
| Emission | Light emitted by the surface. Multiply a color by a number above 1 for a bright sign. |
| Opacity | A mask or alpha channel. Choose Masked or Translucent to see it. |
| Normal | A tangent-space direction. [Decode your normal map](/rendering/shader-graph/textures.md) first. |
| Roughness | 0 gives sharp reflections. At 1 the highlights spread out. |
| Metalness | Use 1 for bare metal and 0 for coatings, rust, wood or plastic. |
| Ambient Occlusion | Use 1 for an exposed surface. Lower it in crevices to reduce indirect light. |
| Position Offset | A world-space displacement for each vertex. Pixel-only operations cannot drive it. |

For a worn painted surface, use the same scratch mask to reveal metal in **Albedo**, increase **Metalness** and change **Roughness**. **Blend Material Layers** lets one mask control several channels.

## Choose how the material blends

| Mode | When to use it | Material setting |
|---|---|---|
| Opaque | Solid objects. Opacity has no visible effect. | The default for solid surfaces |
| Masked | Hard cutouts, such as leaves or a chain-link fence | **Alpha Test Reference** sets the cutoff, initially 0.5 |
| Translucent | Partial transparency, such as tinted glass or a particle | Enable **Additive Blend** for light that adds to the background |

To use a color's transparency, connect its main output to **Albedo** and its **A** output to **Opacity**. For a two-sided surface enable **Render Backfaces** on the material. The preview has its own independent backface toggle.

## Advanced inputs

**Subsurface** takes a 0–1 mask for wrapped diffuse lighting. **Transmission** takes the linear RGB color of transmitted light. **Bent Normal** gives a tangent-space direction for indirect lighting.

Use **Second Specular** to allocate a fraction of the reflected light to a second highlight. **Second Roughness** multiplies the main roughness for that highlight. Try a rough base with a smaller multiplier for a sharper second reflection.

## Move the mesh

**Position Offset** moves existing vertices. A plane with only four corners cannot show a detailed wave. Try a subdivided mesh. To move along a local axis, pass the displacement through **Transform Direction** from **Object** to **World**. Choose **Tangent** as the source for motion along the UV axes or surface normal. The displacement length is in world units.
