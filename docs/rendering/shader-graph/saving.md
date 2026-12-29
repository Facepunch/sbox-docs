---
title: "Saving and Upgrading"
icon: "💾"
created: 2026-12-16
updated: 2026-12-29
---

# Saving and Upgrading

Press **Ctrl+S** to save. A surface, sky or post-process graph produces a `.shdrgrph` and a sibling `.shader` with the same base name. A reusable function saves as `.shdrfunc`. Keep the sources, generated shaders and referenced assets together in version control.

| Action | Result |
|---|---|
| **File > Save As** (Ctrl+Shift+S) | Save under another path. Check references that still point to the old file. |
| **File > Save All Open Graphs** | Save functions first, then graphs that use them. |
| **File > Create Material** | Save a surface or sky graph and create a new `.vmat` from its defaults. Existing materials keep their overrides. |
| **File > Save and Open Shader** | Save and open the generated source in the system's default application for shader files. This uses saved functions. |
| **File > Copy Shader Source** | Inspect generated code including unsaved function edits without writing files. |

The graph owns its generated shader. A save restores a missing shader and can replace hand edits. Put custom calculations in [Custom Slang](/rendering/shader-graph/custom-nodes/slang.md) or [a node factory](/rendering/shader-graph/custom-nodes/c-shader-nodes.md).

## Move or replace a file

Move a function in the Asset Browser so calls can follow its asset ID. If a call loses its file, right-click it and choose **Relocate Function**. Use **View > Find Function Usages** before changing a shared interface.

New, Save As and Extract Selection to Function can replace an existing file after confirmation. Save or discard unsaved edits in the destination tab first. Pick another name if a separate shader already uses that path.

## Open an older graph

1. Keep a copy of the original files or start with a clean version-control checkout. Open the graph or function normally. Conversion of built-in nodes happens in memory.
2. If your project supplied C# nodes, [port those factories](/rendering/shader-graph/custom-nodes/c-shader-nodes.md#keep-saved-graphs-working) before resaving. Older functions that used named constants as inputs retain their defaults. You may see **Split Vector** nodes for individual channels.
3. Run **Check graph** and preview a material you already use. Save when you're happy with the result. The saved graph now uses the new format.
4. Check any code that uses generated surface types. Existing material parameter keys stay the same, but generated C# names can change.

For example, `Surfaces.Rock` can become `Surfaces.Graph_Rock_<hash>` and a vector field called `Tint` can become `g_vTint`. Read the generated shader's public struct and fields for the exact names. The hash depends on the project-relative path, so moving the graph can also change the type.

## Resolve an external change

If the graph or its shader changed on disk while the tab was open, saving stops to protect that change. Use **Save As** to keep your version under a different name. Compare the files before reopening the original. Reopening accepts the current shader as the version a later save can replace.

Saving a function can regenerate shaders for closed graphs that use it. If the previous generated shader was modified externally, check the log for skipped updates.

## Recover work

After an interruption, open **File > Recover Unsaved Graph** and choose a local copy. The newest appears first. Verify the graph and pick a location on its first save. The original recovery file stays available.

The editor checks for completed, unsaved edits every five seconds and stores local copies under `.sbox/ShaderGraph/Recovery` in the project. This preserves nodes, groups and wires. Undo history belongs to the editing session. Saving, undoing back to the saved state or explicitly discarding edits clears the current checkpoint.
