---
title: "Editing a Graph"
icon: "✏️"
created: 2026-12-16
updated: 2026-12-16
---

# Editing a Graph

Press **F** if you lose your place. It frames the selected nodes, or the whole graph if nothing is selected. Scroll to zoom. Zoom far enough out and the canvas switches to an overview. Double-click a card there to zoom back in.

## Add and connect nodes

Right-click the canvas or press **Shift+A** to open the picker at the pointer. **Add Node** in the toolbar places the node near the center instead. Type a name or a word from the description, use the arrow keys and press **Enter**. Right-click a node and choose **Add to Favourites** to put it beside recently used types in the empty search.

Drag a wire into empty space to search for a compatible node and connect it in one step. For example, drag from **Roughness** and choose **Float**. Hover over a socket for help. Check the status bar if a connection won't stick.

| To do this | On the canvas |
|---|---|
| Remove one connection | Alt+click the destination input. Other uses of the source stay connected. |
| Change a value | Click an unwired input. Drag the number horizontally or click and type. Drag an axis label to change just that component. |
| See a result | Double-click an output to send it to [Preview](/rendering/shader-graph/preview.md). Right-click a node and choose **Show Node Preview** for a thumbnail. |
| Insert an operation | Drop a disconnected operation onto an existing wire. |
| Try a different operation | Right-click and choose **Replace Node**. Matching socket names take priority, then socket order. Check the wires afterwards. |
| Bypass an operation | Press **M** on a compatible single-output node. Its first connected input passes through. Press **M** again to restore it. Muting affects the saved shader. |
| Cancel a drag | Press **Escape** before releasing the mouse. |

## Edit a selection

Drag a box around several cards. In **Properties**, **Mixed** means the selected nodes have different values. Change a single vector component to update just that component across the selection. Wired inputs keep their connections.

**F2** or a double-click on the title in Properties renames a node. Press **Enter** to accept, **Escape** to cancel or clear the title to restore its automatic name. A badge identifies the operation behind a custom title. Use **Name** to change a [material parameter](/rendering/shader-graph/variables.md).

| Shortcut | Action |
|---|---|
| Ctrl+A | Select everything at the current group level |
| Ctrl+C / Ctrl+X / Ctrl+V | Copy, cut or paste near the pointer, including across tabs and groups |
| Ctrl+D | Duplicate the selection with its internal wires |
| Delete | Remove the selection. The graph output stays in place. |
| Ctrl+Z / Ctrl+Y or Ctrl+Shift+Z | Undo / redo in this tab. A continuous drag counts as one edit. |
| Ctrl+G / Ctrl+Shift+G | [Group or ungroup](/rendering/shader-graph/custom-nodes/groups.md) |
| Alt+Down / Alt+Up | Enter the selected group or return to its parent |

## Make wires easy to follow

- **View > Snap Nodes to Grid** aligns cards as you add or move them. **Edit > Arrange Selection** can lay out, align or distribute several cards together. **Straighten Wires** lines up sockets on incoming connections.
- **View > Grid-Aligned Wires** switches between curves and right angles across all tabs. Drag a straight middle segment to move a bend. Double-click it to reset. Returning wires also have adjustable ends.
- Right-click a wire and choose **Insert Reroute** for a point you can move, name and annotate. **Dissolve Reroute** preserves the connections. **Delete** removes them.
- Press **Shift+C** to frame a selection with a comment. Set its color and description in Properties. Drag the header to move the frame or the bottom-right corner to resize it. The nodes remain independent. Use a group to turn them into one card.

## Find a node or document

**Ctrl+F** searches titles, types, group paths and parameter keys. **Tab** switches between nodes and parameters. Choose a result with the arrow keys and press **Enter**. Click a breadcrumb in the toolbar to return to an ancestor.

Open another file with **Ctrl+O**, **File > Recent Files** or by dropping graph or function assets onto the canvas. **Ctrl+P** finds an open tab by filename or folder. **Ctrl+Tab** and **Ctrl+Shift+Tab** cycle through tabs. **Ctrl+W** closes the active one. An asterisk marks unsaved changes.

To clean up, start with **Edit > Select Unused on This Level**. **Remove Unused in Document** also searches inside groups. It keeps declarations, function inputs, comments and groups. Undo restores the removed nodes together.
