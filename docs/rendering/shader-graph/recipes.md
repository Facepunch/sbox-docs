---
title: "Recipes"
icon: "🎨"
created: 2026-12-16
updated: 2026-12-29
---

# Recipes

Start with a surface graph unless the recipe specifies a post-process graph. Double-click any output to see that step in Preview.

## Paint a gradient with Color Ramp

1. Add **UV0**, **Split Vector** and **Color Ramp**. Send the UVs into Split Vector and **X** into **Factor**. This gives you a horizontal gradient on a plane.
2. Select Color Ramp and click the gradient in Properties. Set the left stop to deep blue and the right to yellow. Add an orange stop near the middle and drag it to change where the transition happens.
3. Connect the color to **Albedo**. Choose **Unlit** to see the colors without lighting.
4. Switch the ramp from **Linear** to **Stepped** for bands of solid color. To use transparency, edit the alpha stops and route the alpha channel to **Opacity** on a Translucent surface.

![A color ramp remaps a single input value into a gradient.](./images/ramp.png)

Factor runs from 0 to 1. A vector supplies its first component. Swap X for **Value Noise** to make patches, or use a height mask to distribute colors across a landscape. Saving embeds the ramp stops in the shader.

## Pulse a light

Connect **Time** to **Sine Wave → Phase**. Leave **Signed** off and set **Frequency** to `2` for two pulses per second. Multiply the wave by a bright Color and connect it to **Emission** on a Lit surface. Pause and scrub the [preview](/rendering/shader-graph/preview.md) to check both extremes.

## Make weathered metal

Open **File > New From Template > Weathered Metal**. This graph uses noise to mix two sets of surface values. To turn it into copper with a green patina, try these starting values.

| Channel | Bare copper | Patina |
|---|---|---|
| Base color | Warm orange | Muted blue-green |
| Roughness | 0.2 | 0.8 |
| Metalness | 1 | 0 |

Inspect the noise output. Mix in a second noise at a higher scale to break up the edges. Use **Smooth Step** to narrow the transition, then feed the mask into **Blend Material Layers**. Keep the same mask for all channels so the dull areas line up with the green patches.

Select the operations that build the mask and [group them](/rendering/shader-graph/custom-nodes/groups.md). Name the group **Patina Mask**. Return one value called **Patina**. Now you can change how the metal ages without touching the finish.

## Add a glowing rim

Choose **File > New From Template > Rim Light**. Follow **Fresnel** into **Multiply**, then **Emission**. Change **Tint** to set the glow color. Multiply the result by a named Float for an intensity control. Orbit the model to see the rim follow its silhouette.

## Animate a sprite sheet

1. Add **Flipbook** and set **Columns** and **Rows** to match the image.
2. Multiply **Time** by a Float set to the playback rate in frames per second. Connect it to **Frame**.
3. Connect the Flipbook result to the sampler's coordinates. For a cutout sprite, use the image alpha as Opacity and choose Masked.
4. Pause Preview and scrub **Time (s)** to inspect the loop. Frame zero is at the top left. Negative frame numbers wrap backwards.

## Add relief with Parallax UV

Read a height map at the original UVs. Connect its red channel to **Parallax UV → Height**. Connect the adjusted coordinates to both the base color and normal samplers. Keep the original coordinates on the height sampler to avoid a dependency loop.

**Pivot** is the height that stays in place, initially mid-gray. **Scale** sets the depth in UV units. Start small and orbit the model to check for sliding at shallow angles.

## Tint a sky at the horizon

Start with a [sky graph](/rendering/shader-graph/sky.md). Set a warm Horizon and cool Zenith on **Sky Gradient**. Lower Power for a narrower band at the horizon. Connect named colors to make dawn and dusk materials from the same graph.

## Outline a camera image

In a [post-process graph](/rendering/shader-graph/post-processing.md), use **Scene Color** as input A of **Mix Color** and choose an outline color for B. Connect **Scene Edges** to **Factor**. Send the mixed result to the output's **Color** socket. Preview the edge mask by itself before adjusting the colors.
