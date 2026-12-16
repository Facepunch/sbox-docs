---
title: "Getting Started"
icon: "🌱"
created: 2025-08-20
updated: 2026-12-16
---

# Getting Started

Make a checkerboard with two adjustable colors. You can finish this example without importing any textures.

## Create a surface graph

1. Open **Tools > ShaderGraph**.
2. Choose **New Surface Graph**. If you already have a document open, use **File > New Surface Graph**.
3. Save it as `checker.shdrgrph` in your project's `Assets/materials` folder.

![The start screen offers blank graphs, functions and four templates.](./images/start.png)

The large area on the left is the **canvas**. The **Surface Output** node tells the renderer what to draw. **Preview** shows the result. **Properties** changes with your selection. Click empty space to see the surface settings again.

Choose **Unlit** in **Properties** so you can see the exact pattern without reflections or shadows.

## Build the pattern

Press **Shift+A** over the canvas, type a node's name and press **Enter**. Add **UV0**, **Float**, **Checker 2D**, two **Color** nodes and **Lerp**. You can also right-click empty space to open the picker.

Click the number on **Float** and enter `8`. Click the color swatches and choose contrasting colors. Try orange and dark blue. Press **F2** on each color node to give it a title like **Orange** or **Blue**.

Drag from an output on the right of one node to an input on the left of another. Use the main output of each Color node to pass the whole color.

| From | To | Why |
|---|---|---|
| UV0 | Checker 2D → UV | Use the mesh's texture coordinates. |
| Float | Checker 2D → Scale | Control the number of repeats. |
| First Color | Lerp → A | Set the color where the pattern is 0. |
| Second Color | Lerp → B | Set the color where the pattern is 1. |
| Checker 2D → Result | Lerp → Fraction | Use the pattern to pick between the colors. |
| Lerp → Result | Surface Output → Albedo | Draw the mixed color. |

![The completed checker graph and its two-color pattern in Preview.](./images/checker.png)

Double-click the **Checker 2D** output to see the black-and-white mask. Choose **Graph output** in Preview to return to the colored result. Change the Float to `4`. The squares should get larger.

## Make a material

1. Select the Float node. In **Properties**, set **Name** to `Tiles` and press **Enter**. This lets each material choose its own scale.
2. Press **Ctrl+S**. Shader Graph writes `checker.shader` next to `checker.shdrgrph`.
3. Choose **File > Create Material** and save `checker.vmat`.
4. Select the material in the Asset Browser to change **Tiles** in the Inspector. Apply the material to a model in your scene.

The graph defines the effect. The material stores a particular set of values. Create a second material from the same graph to use a different tile size without duplicating the graph.

## Try a template

Choose **File > New From Template**. Each template creates an editable graph.

| Template | Try this |
|---|---|
| Textured Surface | Assign an image to **BaseColor** and adjust **Roughness**. |
| Rim Light | Change **Tint** and orbit the model to see the bright edge. |
| Weathered Metal | Change the noise scale and inspect the mask that blends the two finishes. |
| Screen Tint | Change the tint of the camera image. [Use the effect in a scene](/rendering/shader-graph/post-processing.md). |
