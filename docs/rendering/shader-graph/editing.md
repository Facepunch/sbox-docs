---
title: "Editing a Graph"
icon: "✏️"
created: 2026-12-16
updated: 2026-12-29
---

# Editing a Graph

**Middle-drag** to pan and scroll to zoom. Press **F** to frame the selection, or click empty space and press **F** to see the whole graph.

## Add a node

Press **Shift+A** at the pointer. Type part of a name or description and press **Enter**, or choose **Folders** to browse by category. Right-clicking empty space also works when nothing is selected. With a selection, right-click opens actions for it.

![The Add Node picker in Folders mode, with the search box above the categories.](./images/menu.png)

- **Start from a wire.** Drag an input into empty space to see compatible sources. Try it from **Roughness** and choose **Float**. The editor connects the new node for you.
- **Keep a favorite.** Right-click a node and choose **Add to Favourites**. Look under **All nodes** with an empty search.
- **Use the number keys.** Press **1** through **4** for Float through Float 4, **5** for Color, **6** for Texture Sampler, **7** for Multiply, **8** for Add or **9** for Lerp. Change a slot with **Assign Shortcut** on a node. Reset it under **Edit > Quick Add**.

Click an unwired input to edit its default. Drag a number horizontally, click to type or use its step arrows. Some cards have a checkbox or an operation menu. For more settings select the card and look in **Properties**.

## Connect and change wires

Drag between an output and an input. Hover a socket to trace its connections. The status bar explains why a wire won't connect. A folded section still has its wires. Hold a wire over the heading to expand it.

| Action | Gesture |
|---|---|
| See what flows through a wire | Double-click an output or a connected input. Return to **Graph output** in Preview. |
| Disconnect one input | **Alt+click** the input. |
| Move a connection | **Ctrl+drag** the connected input to another input. |
| Move all uses of a value | **Ctrl+drag** its output to another output. |
| Insert a node | Drop a disconnected operation on a wire. |
| Add a bend | Right-click a wire and choose **Insert Reroute**. Drag the reroute to position it. |
| Reroute several wires | Hold **Shift** and right-drag across them. |
| Cut several wires | Hold **Ctrl** and right-drag across them. |
| Cancel a drag | Press **Esc** before releasing the mouse. |

To try a different calculation, right-click a card and choose **Replace Node**. Check the reconnected inputs. Press **M** to bypass a compatible node and **M** again to restore it. Muting affects the saved shader. **Shift+X** dissolves a selection, keeping connections where possible. **Delete** removes the nodes and their wires.

## Keep a large graph readable

Drag a box to select several nodes. In **Properties**, **Mixed** means the values differ. Edit one component to change just that component across the selection. Wired values keep their connections.

- **F2** renames a card. Clear the title to restore the automatic name. A parameter's **Name** has a separate job. It sets the [binding](/rendering/shader-graph/variables.md).
- **Edit > Arrange Selection** can lay out, align or distribute cards. **Straighten Wires** lines up connected sockets.
- Under **View**, choose **Dot Grid**, **Snap Nodes to Grid** or **Grid-Aligned Wires**. Drag a straight wire segment to move a bend. Double-click to reset it.
- Turn on **Simplify Nodes When Zoomed Out** if you prefer an overview of large graphs. Leave it off to keep card details visible.

## Add a comment or group

Press **Shift+C** to frame selected nodes. Give the frame a title with **F2** and edit the description and color in Properties. Drag the frame to move its contents. **Shift+drag** inside it to box-select.

**Shrink** fits the frame to its contents. Turn it off to resize using the bottom-right corner. To leave a node in place when moving the frame, select it and press **Alt+P** (**Remove from Comment**). Drag it out and back in to reattach it.

To collapse several operations into one card, press **Ctrl+G**. [Learn how group inputs and outputs work](/rendering/shader-graph/custom-nodes/groups.md).

## Work across tabs

| Shortcut | Action |
|---|---|
| Ctrl+F | Find a node by title, type, group path or parameter key. Tab switches to parameters. |
| Ctrl+C / Ctrl+X / Ctrl+V | Copy, cut or paste near the pointer, including across tabs. |
| Ctrl+D | Duplicate the selection. [Groups](/rendering/shader-graph/custom-nodes/groups.md) and [parameters](/rendering/shader-graph/variables.md) have special sharing rules. |
| Ctrl+Z / Ctrl+Y | Undo or redo. A continuous value drag is one edit. Ctrl+Shift+Z also redoes. |
| Ctrl+O / Ctrl+P | Open a file or find an open tab. |
| Ctrl+Tab / Ctrl+Shift+Tab | Switch to the next or previous tab. |
| Ctrl+S / Ctrl+Shift+S | Save or Save As. An asterisk marks unsaved changes. |
| Ctrl+W | Close the active tab. |

Use **View > Restore Default Layout** to bring back the original docks.
