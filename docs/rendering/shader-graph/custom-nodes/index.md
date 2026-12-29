---
title: "Groups and Custom Nodes"
icon: "🧩"
created: 2025-08-20
updated: 2026-12-29
---

# Groups and Custom Nodes

To **save selected nodes for another graph**, right-click the selection, choose **Extract Selection to Function** and save a `.shdrfunc`. Drag the file into the other graph.

| I want to… | Use |
|---|---|
| Move nodes together and keep them visible | [Comment frame](/rendering/shader-graph/editing.md#add-a-comment-or-group) |
| Hide the wiring behind a single card in this graph | [Group](/rendering/shader-graph/custom-nodes/groups.md) |
| Share a node across graphs with named sockets and its own menu entry | [Function](/rendering/shader-graph/custom-nodes/creating-a-subgraph.md) |
| Write a small shader calculation inside a graph | [Custom Slang](/rendering/shader-graph/custom-nodes/slang.md) |
| Add a reusable operation with typed inputs and controls from editor code | [C# shader node](/rendering/shader-graph/custom-nodes/c-shader-nodes.md) |

A good test for a reusable node is whether someone can use it from the outside. Give it a short name, describe the result and expose only the values someone needs to change.
