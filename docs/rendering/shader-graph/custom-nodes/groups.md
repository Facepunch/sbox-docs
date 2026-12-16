---
title: "Groups"
icon: "📂"
created: 2026-12-16
updated: 2026-12-16
---

# Groups

A group folds nodes into a single card in the current graph. Double-click it to edit what's inside. Use a [function](/rendering/shader-graph/custom-nodes/creating-a-subgraph.md) if several graphs should share future changes.

## Make a group from existing wires

In the [checker example](/rendering/shader-graph/getting-started.md), select **Checker 2D** and **Lerp**, leaving the UV, Float, colors and Surface Output outside. Press **Ctrl+G**. Press **F2**, type `Tile Pattern` and press **Enter**.

Every wire that crossed the selection boundary now passes through a socket on the group. The colors, UV and scale enter on the left. The mixed color leaves on the right. If several nodes used the same outside value, they share one input.

Double-click the group or select it and press **Alt+Down**. Read the graph from left to right.

![Inside Copper Finish, one Patina input feeds three nodes. Group Output returns Base Color, Roughness and Metalness.](../images/group.png)

- **Group Input** supplies values from the parent. Its sockets face right because the nodes inside read from them.
- **Group Output** collects the results. Its sockets face left because the nodes inside feed them.

Press **Alt+Up** or click the parent in the toolbar to leave. Each level remembers its own view and selection while you work.

## Change the sockets

Select the group from outside, or click empty space inside it. **Properties** lists the inputs and outputs.

| Task | How |
|---|---|
| Give a socket a useful name | Edit its name in Properties. For example, name a vector's W component **Coverage** if that's what it means. Clear the name to restore the automatic label. |
| Expose a value | Inside the group, drag **Add Input** to an unwired input on a node. You can also use **Add Input** in Properties. |
| Feed several nodes from one input | Drag an existing Group Input socket to another free input. Alt+click a destination to remove just that branch. |
| Return another result | Drag a node output to **Add Output** on Group Output, or use Properties. |
| Change the source of a result | Drag the existing Group Output socket to a different node output. Use the swap button in Properties to replace a socket. |
| Remove a socket | Disconnect its outside wires first, then remove the pin in Properties. |

To check a mask in isolation, double-click its socket on **Group Output**. Choose **Graph output** in Preview to see the final material again.

## Unpack a group

Select the group and press **Ctrl+Shift+G**. The contents return to the parent level. To leave the nodes visible and simply explain them, select them and press **Shift+C** to add a comment frame.
