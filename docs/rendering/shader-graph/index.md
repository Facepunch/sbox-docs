---
title: "Shader Graph"
icon: "📈"
created: 2025-08-20
updated: 2026-12-16
---

# Shader Graph

Build a material or a camera effect by connecting nodes. Open **Tools > ShaderGraph** in the editor, or double-click a graph in the Asset Browser.

![Weathering controls a patina mask and copper finish. The preview shows the resulting metal surface.](./images/shader-graph-editor.png)

**[Make your first material](/rendering/shader-graph/getting-started.md)** takes you from an empty graph to a two-color pattern you can apply to a model.

## What do you want to make?

| Start with | Use it for | What you save |
|---|---|---|
| [Surface graph](/rendering/shader-graph/properties.md) | Paint, glass, foliage or any other material on a mesh | A `.shdrgrph` and its generated `.shader`. Create a `.vmat` to apply it. |
| [Post-process graph](/rendering/shader-graph/post-processing.md) | An effect on the camera image, such as a color tint or an outline | A `.shdrgrph` and a full-screen `.shader` to use in a post-process component |
| [Function](/rendering/shader-graph/custom-nodes/creating-a-subgraph.md) | A node you can share between graphs | A `.shdrfunc` with named inputs and outputs |

## Find your way around

- **Build a graph.** [Navigate, wire and organize nodes](/rendering/shader-graph/editing.md), [sample textures](/rendering/shader-graph/textures.md) or [expose settings to materials and code](/rendering/shader-graph/variables.md).
- **See what each step does.** [Preview an output, compare two looks or bake a texture](/rendering/shader-graph/preview.md).
- **Reuse work.** [Group a selection, make a reusable node or extend the editor with Slang or C#](/rendering/shader-graph/custom-nodes/index.md).
- **Find an operation.** Browse the [node reference](/rendering/shader-graph/nodes/index.md) or try a [recipe](/rendering/shader-graph/recipes.md).
- **Resolve a problem.** [Find a broken wire or check shader cost](/rendering/shader-graph/troubleshooting.md). See [saving and upgrading](/rendering/shader-graph/saving.md) for older assets and unsaved work.
- **Automate graph edits.** [Use the Shader Graph MCP tools](/rendering/shader-graph/automation.md) to inspect, build and render graphs.

If you prefer to write an entire shader by hand, see [Shaders](/rendering/shaders/index.md).
