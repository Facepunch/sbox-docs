---
title: "Node Reference"
icon: "🧩"
created: 2026-12-16
updated: 2026-12-29
---

# Node Reference

These pages cover the 225 built-in operations available across all graph types. Start with **Inputs and Camera** to find a value or **Math** to change it.

Press **Shift+A** on the canvas to search for an operation. Drag a wire into empty space to narrow the list to compatible nodes. The picker also considers your graph type, blend mode and whether the result is needed for a vertex or a pixel.

| Category | What you can do |
|---|---|
| [Inputs and Camera](/rendering/shader-graph/nodes/inputs.md) | Read values from a mesh, the camera, the scene or the clock. |
| [Color](/rendering/shader-graph/nodes/color.md) | Mix, grade and convert colors. |
| [Textures and UVs](/rendering/shader-graph/nodes/textures.md) | Sample an image, generate a pattern or move the coordinates before sampling. |
| [Masks and Noise](/rendering/shader-graph/nodes/masks.md) | Build masks for blends and cutouts. |
| [Materials and Transforms](/rendering/shader-graph/nodes/material.md) | Combine surface channels, work with normal maps and convert directions between coordinate spaces. |
| [Math](/rendering/shader-graph/nodes/math.md) | Calculate values and shape gradients. |
| [Logic](/rendering/shader-graph/nodes/logic.md) | Compare values and choose a result. |
| [Vectors and Channels](/rendering/shader-graph/nodes/vectors.md) | Build and split vectors. |
| [Post Processing and Utility](/rendering/shader-graph/nodes/other.md) | Sample the camera image or organize and extend a graph. |

## Which node do I need?

| I want to… | Try |
|---|---|
| Blend two values with a mask | [Lerp](/rendering/shader-graph/nodes/math.md#ranges-and-blending) for numbers, [Mix Color](/rendering/shader-graph/nodes/color.md#create-and-mix) for colors or [Blend Material Layers](/rendering/shader-graph/nodes/material.md#materials) for a whole surface |
| Scroll an image | [Pan UV](/rendering/shader-graph/nodes/textures.md#move-and-reshape-coordinates) into Texture Sampler |
| Pick channels from a packed texture | [Component Mask or Split Vector](/rendering/shader-graph/nodes/vectors.md#channels) |
| Fade toward the edge of a model | [Fresnel](/rendering/shader-graph/nodes/inputs.md#mesh-and-view) into a Color Ramp |
| Add a material dropdown | [Multi Switch](/rendering/shader-graph/variables.md#offer-a-dropdown-with-multi-switch) |
| Change the final lighting | [Shaded Color](/rendering/shader-graph/properties.md#customize-lighting) into Composite Lighting |

## Reading the tables

The tables list the built-in operations in the picker. Read the sockets from left to right. For example, **A, B → Result** takes two inputs and gives one output. **→ Result** has no wired inputs. A node can also have settings in Properties. Some sockets depend on your settings, code or choice of function.

**Pixel only** means the operation needs data available while shading a pixel. You cannot use that result to move vertices with **Position Offset**. For a multi-output node the restriction may apply to only one socket.

## Nodes created by the editor

- [Surface Output](/rendering/shader-graph/properties.md), [Sky Output](/rendering/shader-graph/sky.md) and [post-process output](/rendering/shader-graph/post-processing.md) belong to the graph. Change the shading model to see the available surface inputs.
- [Group Input and Group Output](/rendering/shader-graph/custom-nodes/groups.md) connect the inside of a group to its parent.
- [Function Input, Function Output and function calls](/rendering/shader-graph/custom-nodes/creating-a-subgraph.md) use the interface you define on a function asset.
- [Parameter references](/rendering/shader-graph/variables.md) come from the Blackboard. Each refers to an existing declaration.

Project-specific [C# nodes](/rendering/shader-graph/custom-nodes/c-shader-nodes.md) can extend this list. Use [MCP discovery](/rendering/shader-graph/automation.md) for the exact saved keys in a running project.
