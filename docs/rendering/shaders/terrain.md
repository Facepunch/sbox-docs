---
title: "Terrain"
icon: "⛰️"
created: 2026-09-17
updated: 2026-12-15
---

# Terrain

The built-in terrain surface is an example of a shader that builds its own vertices. Open `core/shaders/terrain_surface.shader` in your s&box installation to follow along. The terrain renderer supplies the heightmap, control map and layer settings as draw attributes.

## From a grid to a landscape

`TerrainVertex` contains a grid position and level of detail. The surface's [BuildVertex hook](/rendering/shaders/vertex-hooks.md) uses `s.InstanceId` to find the patch of terrain being drawn. It samples the heightmap, scales the height and transforms the local position into world space.

The surface declares `[ClipDistances( 1 )]` and writes a signed value to `o.ClipDistance.x`. Negative values cut away geometry outside the heightmap and in painted holes. Because the vertex hook runs in each pass, the same cuts apply to depth and shadows.

## Blend the painted layers

The vertex stage passes the terrain-local position through `TerrainVaryings`. In `Evaluate`, the surface converts that position to map UVs and gathers four neighboring control samples. Their layer indices and weights determine which materials to blend.

The shader passes `i.VaryingsDdx.LocalPosition.xy` and `i.VaryingsDdy.LocalPosition.xy` into the layer sampling code. These gradients keep [texture filtering](/rendering/shaders/sampler-states.md) consistent as the terrain recedes from the camera.

Finally, `Evaluate` writes the blended albedo, roughness, metalness and occlusion to `SurfaceOutput`. It transforms the layer normal into world space using the terrain's tangent frame. The engine lights the result like any other surface.

The terrain helpers in `terrain/terrain_surface_layers.slang` depend on resources supplied by the terrain renderer. For a regular model with painted layers, pass mesh colors through [varyings](/rendering/shaders/vertex-hooks.md) and use them to blend [surface properties](/rendering/shaders/material.md).
