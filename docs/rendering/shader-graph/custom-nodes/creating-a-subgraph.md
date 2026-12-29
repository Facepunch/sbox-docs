---
title: "Reusable Functions"
icon: "🧩"
created: 2025-08-20
updated: 2026-12-29
---

# Reusable Functions

A function is a `.shdrfunc` asset that appears as a node. Each use has its own inputs. Editing the function updates the calculation everywhere it's used.

## Turn a selection into a reusable node

1. Select the operations or a group in a working graph. Leave named parameters, their references, public inputs and the graph output outside.
2. Right-click a selected node and choose **Extract Selection to Function**, or use the same command under **Edit**.
3. Save the function under Assets. A new function node takes the selection's place and keeps its outside connections.
4. In another graph, drag the `.shdrfunc` from the Asset Browser onto the canvas, search with **Shift+A**, or use **Edit > Add Function**.

[Group the nodes first](/rendering/shader-graph/custom-nodes/groups.md) to choose names and order for the sockets. If extraction asks for a connection, wire the input explicitly. An implicit UV or two different defaults can't be represented by one shared numeric input.

To replace an existing function, save or discard edits to its tab, select the file and confirm. Undoing extraction restores the caller's nodes. The function file stays on disk.

## Build a function from scratch

Choose **File > New Function**. Save `Invert Mask.shdrfunc`. Connect the input to **One Minus** and the result to **Function Output**. Call the input `Mask` and the output `Inverted`. With a default of `0.25` the result is `0.75`.

![Mask passes through One Minus to the Inverted output. The function settings are in Properties.](../images/function.png)

Click empty space at the root to edit **Name**, **Description** and **Menu Category**. For example, put Invert Mask under `Masks`. A blank name uses the filename. A blank category uses the asset folder, or **Functions** at the project root.

## Design the sockets

| Change | How |
|---|---|
| Add an input | At the root, drag from a free input into space and choose **Function Input** to match its width. Or use **Shift+A**. |
| Set a default | Select the input. Use one component for a mask, two for UVs, three for RGB and four for RGBA. Wires and explicit overrides take priority. |
| Fold related controls | Give inputs the same **Section** name. The calling node shows them under a collapsible heading. |
| Pass an image | Set [Texture Source](/rendering/shader-graph/textures.md#pass-a-texture-to-a-function) to **Input**. |
| Return another result | Drag a node output into space and choose **Function Output**. Select Function Output to edit or remove results. |
| Preview a result | Assign a surface channel such as Albedo or Roughness. Otherwise the first connected result in priority order supplies Albedo. |

For custom lighting, keep **Light Info** and **Shaded Color** on separate returns. Connect them to [Per Light and Composite Lighting](/rendering/shader-graph/properties.md#customize-lighting) respectively.

## Update a shared function

Right-click a call and choose **Open Function**. Use **View > Find Function Usages** to see which saved assets depend on it, including through other functions.

Open previews follow unsaved changes. Saving the function rebuilds shaders from saved callers, including closed graphs. **File > Save All Open Graphs** saves functions before callers. To repair a missing file, right-click its call and choose **Relocate Function**.
