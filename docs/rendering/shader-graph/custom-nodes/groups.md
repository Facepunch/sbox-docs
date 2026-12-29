---
title: "Groups"
icon: "📂"
created: 2026-12-16
updated: 2026-12-29
---

# Groups

A group looks like one node. Double-click it to edit the graph inside. The **Group Input** and **Group Output** cards are the two sides of the node you see from outside.

![Inside Copper Finish. Patina feeds three inputs. Base Color, Roughness and Metalness return to the parent graph.](../images/group.png)

## Make a group

1. Select a few connected nodes and press **Ctrl+G**. Leave the graph output outside.
2. Press **F2** to name the group. Use **Description** in Properties to explain what it does.
3. Double-click the group or press **Alt+Down**. Wires that crossed the selection boundary have become sockets.
4. Press **Alt+Up** to return. In nested groups, click a name in the toolbar to jump directly to that level.

For example, select just **Checker 2D** and **Lerp** in the [checker graph](/rendering/shader-graph/getting-started.md). The UV, scale and colors come in from the left. The mixed color comes out on the right.

## Choose the inputs and outputs

Inside the group, click empty space for its Properties. You can also select the group from outside.

| Task | How |
|---|---|
| Expose a control | Drag **Add Input** on Group Input to an unwired input on a child node. Or choose **Add Input** in Properties. |
| Drive several values together | Drag an existing Group Input socket to another free input. In Copper Finish, one mask changes three channels. Alt+click a child input to disconnect just that branch. |
| Return a value | Drag a child output to **Add Output** on Group Output. Double-click the new socket to preview it. |
| Rename a socket | Edit its label in Properties. Give a channel like W a useful name such as **Coverage**. Clear the label to restore the suggested name. |
| Reorder sockets | Drag the grip beside a socket. Its wires follow. |
| Replace the source | Drag a Group Output pin to another output, or use the swap button in Properties. |
| Remove a socket | Disconnect its outside wires first, then remove it in Properties. |

## Reuse or unpack

Copies of a group in the same document share their internal nodes and interface. Edit one and the others update. Each copy keeps its own outside wires. Pasting into a different graph makes a separate copy.

Press **Ctrl+Shift+G** to unpack the selected group. To share future changes across graphs, [extract a function](/rendering/shader-graph/custom-nodes/creating-a-subgraph.md).
