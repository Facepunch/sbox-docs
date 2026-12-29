---
title: "Materials and Transforms"
icon: "🧩"
created: 2026-12-16
updated: 2026-12-29
---

# Materials and Transforms

For a [normal map](/rendering/shader-graph/textures.md#read-a-normal-map), sample in Linear and decode once. Match the output space to the destination. [Surface Output](/rendering/shader-graph/properties.md) expects a tangent-space normal and a world-space position offset.

## Materials

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Blend Material Layers** | Use one mask to blend two sets of surface channels. Open Layer A and Layer B for their inputs. | Mask, A Albedo, B Albedo, A Opacity, B Opacity, A Emission, B Emission, A Roughness, B Roughness, A Metalness, B Metalness, A Ambient Occlusion, B Ambient Occlusion, A Normal, B Normal → Albedo, Opacity, Emission, Roughness, Metalness, Ambient Occlusion, Normal |
| **Bump** | Generate a tangent-space normal from height. Connect the same UVs used to sample the height map. Negative strength inverts the relief. *Surface only. Pixel only.* | Height, Coords, Strength → Normal |
| **Direction Mask** | Pick upward-facing surfaces for snow, moss or dust. Direction controls the side that collects material. *Surface only.* | Normal, Direction, Threshold, Softness → Result |
| **Displacement** | Move vertices along the normal. Height equal to Midlevel gives no motion. Connect Offset to Position Offset. *Surface only.* | Height, Midlevel, Scale, Normal → Offset |
| **Emission** | Scale a linear color for the Emission input. Strength above one produces HDR values. | Color, Strength → Result |
| **Fresnel (IOR)** | Estimate reflection at an air-to-dielectric boundary using Schlick's approximation. Glass has an index of refraction near 1.5. *Surface only.* | IOR, Normal, View → Result |
| **Height Mask** | Blend two height fields into a transition mask. Use the result as the factor in Blend Material Layers. | Height A, Height B, Factor, Softness → Result |
| **Light Falloff** | Attenuate a light over distance. Power 2 gives inverse-square falloff. Radius prevents a singularity near the source. | Distance, Strength, Radius, Power → Result |
| **Normal Edges** | Highlight abrupt changes in the world normal. Strength controls the sensitivity to small changes across neighboring pixels. *Surface only. Pixel only.* | Normal, Strength → Result |
| **Vector Displacement** | Decode a world-space vector displacement texture. Neutral gray produces zero offset. Connect to Position Offset. *Surface only.* | Vector, Midlevel, Scale → Offset |

## Transforms and normal maps

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Apply TRS** | Apply translation, then pitch/yaw/roll in degrees, then component-wise scale. | Vector, Translation, Rotation, Scale → Result |
| **Decode Normal** | Unpack a normal map in its own coordinate space. Use this for screen effects such as lens distortion. | Input → Result |
| **Encode Normal** | Map a direction from signed components to a display color. Use this to store normals in a linear texture. | Normal → Result, R, G, B |
| **Normal Blend** | Combine tangent-space normals. Reoriented blending rotates the detail normal into the base normal's frame. | A, B → Result |
| **Normal Strength** | Adjust the relief of a decoded tangent-space normal. Zero flattens the surface, one keeps the original and larger values deepen the detail. | Normal, Strength → Result |
| **Reconstruct Normal Z** | Recover positive Z from the red and green channels of a two-channel normal texture. | RG → Result |
| **Transform Direction** | Rotate a direction or offset between object, tangent and world space. Use Object to World to move vertices along the model's local axes. *Surface only.* | Direction → Result |
| **Transform Normal** | Convert a normal to tangent or world space. Enable decoding for an encoded normal map. *Surface only.* | Input → Result |
