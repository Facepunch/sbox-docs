---
title: "Preview and Baking"
icon: "🔍"
created: 2026-12-16
updated: 2026-12-16
---

# Preview and Baking

The Preview dock can show the whole graph, one socket or a saved material. The menu at the left of its toolbar tells you which result you're looking at.

## Trace a value

Double-click an output on the canvas. For example, view the single-channel mask that controls a blend. Black selects the first layer, white the second and gray values mix them. Select **Graph output** to return to the material. You can also right-click a wire to preview its source.

![The isolated mask in Preview shows the parts of the copper surface that receive patina.](./images/mask.png)

For a smaller view alongside the wires, right-click a node and choose **Show Node Preview**. The card displays its first output. **Hide Node Preview** removes it.

## Change the scene

Drag to orbit, scroll to zoom and double-click the model to frame it. Use the model menu to switch between sphere, cube, plane, cylinder, capsule and torus. A plane makes seams easy to see. A curved surface makes highlights easier to judge.

Choose **Custom Model** or drop a model onto Preview to check its actual UVs. The graph remembers the model path. Changing the model is undoable. **Preview settings** opens scene controls inside the dock. The backface setting only affects this view.

Use **Time (s)** to examine animation at an exact time. Scrubbing pauses playback. Change the speed or resume playback to check the motion. Visible node previews use the same clock. The shader uses game time when you run it.

## Compare two versions

1. In the output menu choose **Compare with Current Frame**. The left side freezes.
2. Edit a value such as roughness. Keep the camera still so both halves line up.
3. Drag across Preview to move the divider. Choose **Stop Comparing** when done.

Choose **Preview Material** or drop a saved `.vmat` onto the model to see its overrides and static switch choices. The material must use this graph's shader. Switch back to **Graph output** before judging live edits.

**Inspect Pixels** shows the clicked pixel's linear RGBA value, including values above 1. The second row gives the mesh triangle's world-space normal. A normal map can change the rendered shading independently of that direction.

## Bake a PNG

Select the output you want, then choose **Bake Texture** in the output menu. Pick a square size from 256, 512, 1024, 2048 or 4096 and save a new PNG in an existing folder under Assets.

- A surface graph bakes the selected output, or Albedo for the whole graph, over one UV tile. Lighting and the model silhouette aren't part of that tile.
- A post-process graph captures the scene with the effect applied.
- The PNG stores eight-bit linear values. Check the range before baking an HDR effect. Reimport masks as linear data.

## Control when Preview updates

Values such as colors, numbers and ramp stops update live. Changes to wiring or shader features can require compilation. The previous working result stays visible while the new one builds or if it fails.

Turn off **Auto compile** to make several wiring changes, then press **Refresh**. Values already connected to the displayed shader remain live. Use [Check graph](/rendering/shader-graph/troubleshooting.md) to verify the final shader.
