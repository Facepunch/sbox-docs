---
title: "Preview and Baking"
icon: "🔍"
created: 2026-12-16
updated: 2026-12-29
---

# Preview and Baking

Double-click an output or a connected input to see just that value. The menu at the top of **Preview** shows what you're looking at. Choose **Graph output** to return to the finished shader.

![Patina coverage shown as a black-and-white mask inside the copper graph.](./images/mask.png)

For a blend, black picks the first layer and white picks the second. Double-click each earlier output until you find where the mask changes unexpectedly. To keep a result visible while you work, right-click the node and choose **Show Node Preview**.

## Check the shape and lighting

Drag to orbit, scroll to zoom and double-click to frame the model. **Ctrl+drag** horizontally to rotate the model under the lights. **Reset model rotation** keeps the current camera view.

- Use a plane to check UVs and a sphere to check highlights. The model menu also offers a cube, cylinder, capsule and torus. Pick **Custom Model** or drop a model on Preview to use its real geometry and UVs. The graph remembers the model.
- Open **Preview settings** for ground, skybox, shadows, sun and ambient color. Hide the skybox to see the background color. **Backfaces** only affects this view. Set [Render Face](/rendering/shader-graph/properties.md#control-transparency-and-sides) for the actual material.
- Change **Model tint** to test a **Tint** node. Scrub **Time (s)** to pause an animation at a specific point. Playback speed only affects previews.
- For [sky graphs](/rendering/shader-graph/sky.md), drag to look around and scroll to change the field of view.

## Compare a change

Open the output menu and choose **Compare with Current Frame**. The left side freezes. Keep the camera still, change a value and drag the divider to compare. Choose **Stop Comparing** when done.

**Preview Material** loads a saved `.vmat` that uses this surface shader, including overrides and static switches. You can also drop it on the preview. Return to **Graph output** to see live edits.

**Inspect Pixels** shows linear RGBA at the point you click, including values above 1. The normal is the mesh triangle's world-space normal. A normal map can change the shading independently.

## Bake a PNG

Double-click the output to bake, then choose **Bake Texture** in the output menu. Pick a square size from 256 to 4096 and save a new PNG in an existing folder under Assets. If the option is disabled, leave the saved material preview first.

- A surface bakes the selected value over one UV tile. **Graph output** bakes Albedo without lighting or the model silhouette.
- A post-process graph captures the scene with the effect applied.
- The file stores eight-bit linear values. Check the range before baking HDR values. Sample the baked image as **Linear**.

## Control when Preview updates

Numbers, colors and ramp stops update live. Wiring or shader features can require compilation. The last working preview stays visible while the new shader builds or if compilation fails.

For several wiring changes, turn off **Auto compile** and press **Refresh** when ready. Use [Check graph](/rendering/shader-graph/troubleshooting.md) to verify the final shader.
