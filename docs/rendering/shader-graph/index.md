---
title: "Shader Graph"
icon: "📈"
created: 2025-08-20
updated: 2026-12-29
---

# Shader Graph

Build a shader by connecting nodes. Each wire carries a value, such as a color, a surface normal or a mask. Follow the wires into the **output** on the right to see what controls the result.

![Weathered Copper in ShaderGraph. One Weathering slider controls the patina on a copper sphere.](./images/weathered-copper.png)

**[Make your first material](/rendering/shader-graph/getting-started.md)** walks you through a two-color checkerboard, from an empty graph to a material you can put on a model. You won't need any textures.

## Choose a starting point

Open **Tools > ShaderGraph** or double-click a graph in the Asset Browser. Use **File** if you already have a graph open.

| I want to… | Choose |
|---|---|
| Give an object a finish, animate a mesh or cut holes in a fence | [New Surface Graph](/rendering/shader-graph/properties.md) |
| Make a sky for a scene | [New Sky Graph](/rendering/shader-graph/sky.md) |
| Change the image from a camera | [New Post-Process Graph](/rendering/shader-graph/post-processing.md) |
| Build a node to use across multiple graphs | [New Function](/rendering/shader-graph/custom-nodes/creating-a-subgraph.md) |

Prefer to start with a working example? **New From Template** offers Textured Surface, Rim Light, Weathered Metal and Screen Tint. Each gives you a graph you can edit.

## Learn by changing a material

In the example above, **Patina Mask** decides where the copper has weathered. **Copper Finish** uses that same mask three times. The green areas get rougher and lose their metallic reflections.

- [Look inside a group](/rendering/shader-graph/custom-nodes/groups.md) to see how one value drives several inputs.
- [Preview a wire](/rendering/shader-graph/preview.md) to check just the mask.
- [Expose a parameter](/rendering/shader-graph/variables.md) to let each material choose a different amount of weathering.

## Keep handy

[Canvas controls and shortcuts](/rendering/shader-graph/editing.md) · [Textures and UVs](/rendering/shader-graph/textures.md) · [Recipes](/rendering/shader-graph/recipes.md) · [Node reference](/rendering/shader-graph/nodes/index.md)

[Saving and upgrading](/rendering/shader-graph/saving.md) · [Troubleshooting](/rendering/shader-graph/troubleshooting.md) · [Custom nodes](/rendering/shader-graph/custom-nodes/index.md) · [MCP tools](/rendering/shader-graph/automation.md)

To write a complete shader in Slang, see [Shaders](/rendering/shaders/index.md).
