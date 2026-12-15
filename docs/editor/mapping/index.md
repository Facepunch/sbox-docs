---
title: "Mapping"
icon: "🔨"
created: 2026-02-16
updated: 2026-12-15
---

# Mapping

Mapping is where you build, shape, and texture playable spaces in the editor. This section covers the mapping workflow, toolset, and setup needed to start creating levels quickly.

:::info
This section covers **Scene Mapping** in the s&box editor. It is not a guide for creating Hammer maps.
:::

## Entering mapping mode

In the top-left of the scene view is a mode dropdown. Click it and select **Mapping**, or simply press **M**.

![](./images/tools-01.png)

## Tools overview

The toolbar is the hub for all mapping functions. From here you can create meshes, edit their geometry, texture surfaces and paint vertex colours. Everything you need to go from a blank scene to a finished level is accessible directly from this toolbar.

:::info
Many [mapping shortcuts](/editor/mapping/shortcuts.md) match Hammer's key bindings.

:::

![](./images/tools-02.png)

### Tool modes

Each tool in the toolbar serves a specific purpose in the mapping workflow. The tools below are listed in the order they appear in the toolbar, top to bottom.

| Tool | Shortcut | Description |
|------|----------|-------------|
| Primitive Tool | Shift + B | Creates different types of primitives (box, sphere, cylinder, etc.) |
| Object Mode | 4 | Select and transform objects |
| Vertex Tool | 1 | Select and edit vertices |
| Edge Tool | 2 | Select and edit edges |
| Face Tool | 3 | Select and edit faces |
| Vertex Paint | 5 | Paint colour or blends directly onto mesh vertices |
| Displacement | | Sculpt and displace vertices to create organic shapes |

### Move modes

Once you have a selection, move modes control how you transform it. They are available across all mesh editing tools and switch the active gizmo to the corresponding transform. The modes below are listed in the order they appear in the toolbar, left to right.

| Mode | Shortcut | Description |
|------|----------|-------------|
| Position | W | Move the selection along one or more axes |
| Rotate | E | Rotate the selection around a pivot point |
| Scale | R | Scale the selection uniformly or per-axis |
| Resize | Y | Resize the selection by pushing faces outward from a centre point |
| Pivot | T | Reposition the pivot point used by other move modes |
| Shear | | Shear the selection, skewing it along an axis |

## Next steps

- [Choose a project template](/getting-started/project-types/index.md) for your map.
- [Publish an addon](/getting-started/project-types/addon-project.md#publishing) for an existing game.
- Look up [mapping shortcuts](/editor/mapping/shortcuts.md) or browse [mapping tutorials](https://sbox.game/learn?topic=mapping).
