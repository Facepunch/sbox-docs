---
title: "Getting Started"
icon: "🌱"
created: 2025-08-20
updated: 2026-12-29
---

# Getting Started

Make a checkerboard you can recolor and resize on each material. Start with a black-and-white pattern, then use it to choose between two colors.

## Create a surface graph

1. Open **Tools > ShaderGraph** and choose **New Surface Graph**.
2. Save it as `Checker.shdrgrph` in your project's `Assets/materials` folder.
3. Click empty canvas space. In **Properties**, choose **Unlit** so lighting won't change the colors.

![Start screen with the four document types on the left and editable templates on the right.](./images/start.png)

The **canvas** is where you build the graph. **Preview** shows what it draws. **Properties** follows your selection. If you close a panel, reopen it from **View**.

## Make the pattern

Press **Shift+A** over the canvas, type a name and press **Enter** to add a node. Drag from a socket on the right of a node to an input on the left of another.

1. Add **Checker 2D**. Connect its **Result** to **Albedo** on **Surface Output**.
2. Add **UV0** and connect it to **UV** on Checker 2D. This tells the pattern where it is on the mesh.
3. Add **Float**, set its value to `8` and connect it to **Scale** on Checker 2D. Try `4` to make the squares larger.

You should see a black-and-white checkerboard. The pattern is a **mask**. Each point is either 0 or 1.

![The first three nodes drive Albedo directly. Check for eight black and white squares along one UV axis.](./images/checkmask.png)

## Give the squares two colors

Add **Lerp** and two **Color** nodes. Choose orange and dark blue. Drag the top output of each Color node to pass the whole color.

| Connect this output | To this input |
|---|---|
| Orange color | Lerp → A |
| Blue color | Lerp → B |
| Checker 2D → Result | Lerp → Fraction |
| Lerp → Result | Surface Output → Albedo, replacing the old wire |

![UV0 and Tiles feed Checker 2D. Its mask selects between orange and blue on the preview sphere.](./images/checker.png)

**Lerp** chooses A at 0 and B at 1. A gray mask would blend the two. Double-click **Checker 2D → Result** to see the mask again. Choose **Graph output** in Preview to return to the full material.

## Use it on a model

1. Select the Float. In **Properties**, set **Name** to `Tiles` and press **Enter**. Set a slider range of `1` to `32` if you want a bounded control.
2. Set the scale back to `8`. Name the two colors `Warm Color` and `Cool Color`. Open **View > Blackboard** to see all three controls. You can use **F2** to give the cards shorter titles.
3. Press **Ctrl+S**. The editor writes `Checker.shader` beside the graph.
4. Choose **File > Create Material** and save `Checker.vmat`. Select it in the Asset Browser and change **Tiles** in the Inspector.
5. Assign the material to a model in your scene. Create another material from the same graph to try a second palette.

![Checker material in the Inspector. Tiles is set to 8, with controls for both colors.](./images/parameters.png)

The **graph** defines the pattern. Each **material** stores its own choices. [Learn how to share parameters](/rendering/shader-graph/variables.md) or [replace the pattern with an image](/rendering/shader-graph/textures.md).
