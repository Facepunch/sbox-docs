---
title: "Node Reference"
icon: "🧩"
created: 2026-12-16
updated: 2026-12-16
---

# Node Reference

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

## Reading the tables

The tables list the built-in operations in the picker. An em dash means there is no fixed socket on that side. A node can also have settings in Properties. Some sockets depend on your settings, code or choice of function.

**Pixel only** means the operation needs data available while shading a pixel. You cannot use that result to move vertices with **Position Offset**. For a multi-output node the restriction may apply to only one socket.

## Nodes created by the editor

- [Surface Output](/rendering/shader-graph/properties.md) and [post-process output](/rendering/shader-graph/post-processing.md) belong to the graph. Change the shading model to see the available surface inputs.
- [Group Input and Group Output](/rendering/shader-graph/custom-nodes/groups.md) connect the inside of a group to its parent.
- [Function Input, Function Output and function calls](/rendering/shader-graph/custom-nodes/creating-a-subgraph.md) use the interface you define on a function asset.
- [Parameter references](/rendering/shader-graph/variables.md) come from the Blackboard. Each refers to an existing declaration.

Project-specific [C# nodes](/rendering/shader-graph/custom-nodes/c-shader-nodes.md) can extend this list. Use [MCP discovery](/rendering/shader-graph/automation.md) for the exact saved keys in a running project.
