---
title: "Reusable Functions"
icon: "🧩"
created: 2025-08-20
updated: 2026-12-16
---

# Reusable Functions

A function is a graph saved as a `.shdrfunc` asset. Add it to another graph and it behaves like a node. Each call can have different input values. Editing the function changes every call.

## Turn a selection into a reusable node

1. Wire the nodes together in a working graph. Leave the values you want to supply from outside the selection.
2. Select the operations or an existing group. Leave the graph output, public inputs, named parameters and parameter references outside the selection.
3. Right-click a selected card and choose **Extract Selection to Function**, or use the same command under **Edit**.
4. Save the function in your project's Assets folder. The graph now contains a call with the outside wires reconnected.
5. In a different graph, choose **Edit > Add Function** and pick the file. Right-click a call and choose **Open Function** to edit it.

For example, select just **Checker 2D** and **Lerp** in the [first material](/rendering/shader-graph/getting-started.md). Keep the two colors, UV and scale outside so every call can provide its own pattern settings. [Grouping first](/rendering/shader-graph/custom-nodes/groups.md) lets you name the sockets before extracting.

If extraction asks you to connect an input, supply it explicitly. A shared input needs a single numeric default. An implicit UV or two destinations with different defaults cannot be represented by one such value.

## Start with a blank function

Choose **File > New Function**. For a simple mask control, make a function called `Invert Mask`. Connect its input to **One Minus** and the result to **Function Output**. Rename the input `Mask` and the output `Inverted`. Try a default of `0.25`. The preview should give you `0.75`.

![A reusable mask function with an input, an operation and the function result.](../images/function.png)

| To change | In the function |
|---|---|
| Inputs | At the top level press **Shift+A** and choose **Function Input**. Or drag from an empty input on an operation into space and choose **Function Input** to match its width. |
| Name, type or default | Select the input and edit Properties. Use one component for a mask, two for UVs, three for RGB and four for RGBA. |
| Outputs | Drag an output into space and choose **Function Output**. Select **Function Output** or clear the selection to edit, resize or remove outputs. |
| Preview | Map a result to a surface channel such as Albedo or Roughness. If nothing connected is mapped, the first connected result in priority order supplies Albedo. |

Renaming an input or output keeps existing wires. A changed default affects calls that inherit it. A connected wire or an explicit override wins. For images, see [passing textures to functions](/rendering/shader-graph/textures.md#pass-a-texture-to-a-function).

## Check the impact of a change

**View > Find Function Usages** lists saved assets that use this function, including calls through other functions. Open a result to inspect it. Open previews follow unsaved changes across tabs.

Saving a function regenerates affected shaders from the saved calling graphs. Unsaved edits in those tabs stay in place. Choose **File > Save All Open Graphs** to save the functions and then their callers together. Check the log if an externally edited shader was skipped.

Undoing extraction restores the original nodes in the caller. The function file remains available for other graphs.
