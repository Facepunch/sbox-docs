---
title: "Shaders"
icon: "🎨"
created: 2023-11-13
updated: 2026-12-15
---

# Shaders

s&box shaders are written in [Slang](https://shader-slang.org/slang/user-guide/) and saved as `.shader` assets. The first import tells the engine what you're making. The `v1` in the name selects a version of the shader API.

For a model or map surface, start with [your first material shader](/rendering/shaders/getting-started.md). You describe the surface and the engine handles lighting, depth and shadows.

## Choose a template

| In the Asset Browser | Import | What you write |
| --- | --- | --- |
| [Standard Material Shader](/rendering/shaders/material.md) | `sbox.surface.v1` | Set the color, normal and other properties in `Evaluate`. |
| [Unlit Material Shader](/rendering/shaders/material.md) | `sbox.surface.v1` | Set `o.Unlit = true` to display the surface without lighting. |
| [Graphics Pass Shader](/rendering/shaders/graphics-passes.md) | `sbox.pass.v1` | Write vertex and pixel entry points for a draw. |
| [Post Process Shader](/rendering/post-processing/creating-postprocesses.md) | `sbox.post.v1` | Read the scene and return a color for each screen pixel in `Shade`. |
| [Compute Shader](/rendering/shaders/compute.md) | `sbox.compute.v1` | Run `MainCs` across a grid of threads to process a texture or buffer. |

If you prefer a visual editor, build a material in [Shader Graph](/rendering/shader-graph/index.md).

## Work with surfaces

- [Parameters and attributes](/rendering/shaders/attributes-and-variables.md) expose controls in the Inspector and let C# change a material or a single draw.
- [Textures and samplers](/rendering/shaders/sampler-states.md) cover channel packing, normal maps, filtering and mip levels.
- [Render states](/rendering/shaders/render-states.md) control cutouts, blending, back faces and depth.
- [Vertex hooks](/rendering/shaders/vertex-hooks.md) move vertices and pass data to pixels. [Terrain](/rendering/shaders/terrain.md) uses a custom vertex stage to build a surface from a heightmap.
- [Custom lighting](/rendering/shaders/shading-model.md) adds a contribution per light or takes over the final shading.

## Draw from C#

Use [command lists](/rendering/shaders/command-lists.md) to schedule work on a camera and [GPU instancing](/rendering/shaders/gpu-instancing.md) to draw many copies of a model.
