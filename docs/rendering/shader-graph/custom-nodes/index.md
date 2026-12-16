---
title: "Groups and Custom Nodes"
icon: "🧩"
created: 2025-08-20
updated: 2026-12-16
---

# Groups and Custom Nodes

To save a selection as a reusable node, **right-click a selected node and choose Extract Selection to Function**. Save the new `.shdrfunc`. Shader Graph replaces the selection with a connected function call. Use **Edit > Add Function** in another graph to place it there too.

| I want to… | Use |
|---|---|
| Fold a section of this graph into one card I can enter | [Group](/rendering/shader-graph/custom-nodes/groups.md) |
| Share one editable node across materials | [Reusable function](/rendering/shader-graph/custom-nodes/creating-a-subgraph.md) |
| Write a calculation directly in the graph | [Custom Slang](/rendering/shader-graph/custom-nodes/slang.md) |
| Add a new operation to the picker with its own defaults, tooltips and settings | [C# shader node](/rendering/shader-graph/custom-nodes/c-shader-nodes.md) |

For a one-off copy, **Ctrl+C** and **Ctrl+V** work across tabs. Copies are independent. Calls to a function share the same implementation.

## Decide what to expose

Imagine a patch of green patina on copper. Keep the noise and mixing operations together. Feed the cluster **UV** and **Weathering**, then return a single **Patina** mask. A different cluster can use that mask to change color, metalness and roughness together.

Start with a group so you can try different connections. When the inputs and outputs make sense, extract the group to a function. This keeps the socket names and order you chose.
