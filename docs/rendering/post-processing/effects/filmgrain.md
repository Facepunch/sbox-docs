---
title: "FilmGrain"
icon: "📽️"
created: 2025-10-02
updated: 2026-12-15
---

# FilmGrain

The **FilmGrain** component adds a fine, animated noise pattern to the camera image. Add it to a camera or a [post-process volume](/rendering/post-processing/postprocessvolume.md).

![Film grain applied to the camera image](./images/filmgrain.png)

| Property | Default | Effect |
| --- | --- | --- |
| **Intensity** | `0.1` | Controls how much grain is visible. Set it to 0 to turn the effect off. |
| **Response** | `0.5` | Controls how brightness affects the grain. At 0, grain affects the whole image equally. Increase it to keep grain in the shadows and reduce it in bright areas. |

To write your own screen effect, see [Creating a Post-Processing Effect](/rendering/post-processing/creating-postprocesses.md).
