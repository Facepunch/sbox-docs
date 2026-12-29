---
title: "Surface Output"
icon: "🔧"
created: 2025-08-20
updated: 2026-12-29
---

# Surface Output

Click empty space or select **Surface Output**. **Properties** shows the settings for the whole shader. Start with **Lit** for a surface that reacts to lights, **Unlit** for a display or flat pattern, or **Advanced** for extra lighting controls.

## Connect the surface

| Input | What to supply |
|---|---|
| Albedo | Base color without shadows or highlights. |
| Emission | Light the surface appears to give off. Multiply a color by a value above 1 for a bright sign. |
| Opacity | A mask or alpha channel. Select Masked or Translucent to use it. |
| Normal | A tangent-space direction. [Decode your normal map](/rendering/shader-graph/textures.md#read-a-normal-map) first. |
| Roughness | 0 for a sharp reflection, 1 for a broad highlight. |
| Metalness | 1 for bare metal, 0 for paint, rust, wood or plastic. |
| Ambient Occlusion | 1 for an exposed surface. Lower values reduce indirect light in crevices. |
| Position Offset | A world-space displacement for each vertex. |

Try a scratch mask on painted steel. Use it to reveal metal in Albedo, raise Metalness and reduce Roughness in the same places. **Blend Material Layers** takes a full set of inputs for each finish and one mask to mix them.

## Control transparency and sides

| Blend Mode | Use it for | How it works |
|---|---|---|
| Opaque | Solid surfaces | Ignores opacity. |
| Masked | Leaves, stencils and chain-link fences | **Alpha Test Reference** sets the cutoff. Start at 0.5. |
| Translucent | Glass and particles | Opacity controls partial transparency. Use **Additive Blend** on the material for light that adds to the background. |

For a cutout, connect **Texture Sampler → Result** to Albedo and **A** to Opacity. Choose **Masked**. If the leaf disappears from behind, change **Render Face** to **Both**. **Front** draws only the front. **Dynamic** lets each material choose using **Render Backfaces**.

## Advanced inputs

Expand the headings on Surface Output to connect these inputs. Collapsing a heading keeps its wires.

- **Subsurface** uses a mask for wrapped diffuse lighting. **Transmission** sets the color of light passing through the surface.
- **Bent Normal** points indirect lighting toward the open side of a crevice. Supply a tangent-space normal.
- **Second Specular** sets how much reflection goes to a second highlight. **Second Roughness** multiplies the main roughness for that highlight. A low multiplier adds a sharp sheen over a rough base.

## Customize lighting

Use **Graph output** in Preview to see the result. Choose the input based on when you want your calculation to run.

**Composite Lighting** replaces the final lit color. To tint it, connect **Shaded Color → RGBA** to **Multiply → A** and a Color with alpha 1 to **B**. Connect the product to **Composite Lighting**. Try white first, then reduce red. An RGB result keeps the shaded alpha. An RGBA result supplies its own.

![The Lighting section expanded on an Advanced surface. Shaded Color and a blue tint feed Multiply, then Composite Lighting.](./images/lighting.png)

**Per Light** adds RGB for each light. Try multiplying **Light Info → Color** by **Attenuation** and **Visibility** to include falloff and shadows. Scale it down to keep the extra contribution subtle. **Direction** is in world space. **Sun** distinguishes the directional light from local lights.

Keep this branch small. Work connected here runs for each light, even if the same node feeds Albedo. Screen derivatives and samples that require them can't run here. In a [function](/rendering/shader-graph/custom-nodes/creating-a-subgraph.md), use separate outputs for Light Info and Shaded Color.

## Move the mesh

**Position Offset** moves existing vertices. Use a subdivided plane for waves. A plane with only four corners can only move those corners. For motion along a local axis, use **Transform Direction** from Object to World. Pixel-only values such as screen derivatives can't drive vertex motion.
