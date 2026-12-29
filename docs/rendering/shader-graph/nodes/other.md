---
title: "Post Processing and Utility"
icon: "🧩"
created: 2026-12-16
updated: 2026-12-29
---

# Post Processing and Utility

Use [Scene Color](/rendering/shader-graph/nodes/inputs.md#camera-and-screen) for the camera image. Try mixing it with a solid color using **Scene Edges** as a mask. See [Post Processing](/rendering/shader-graph/post-processing.md) to apply the result to a camera.

## Post processing

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Chromatic Aberration** | Separate red and blue away from the screen center. Shift is measured in pixels at the left and right edges. *Post processing only.* | Coords, Shift, Center → Result |
| **Scene Blur** | Filter the scene with a weighted 3 by 3 kernel. Radius is the distance in pixels between samples. *Post processing only.* | Coords, Radius → Result |
| **Scene Edges** | Detect edges in scene luminance with a Sobel filter. Radius is measured in pixels. Use Strength to control the mask contrast. *Post processing only.* | Coords, Radius, Strength → Result |
| **Scene Sharpen** | Boost fine detail by subtracting the four neighboring pixels from the center. Zero amount leaves the scene unchanged. *Post processing only.* | Coords, Amount → Result |

## Utility

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Comment** | Add a note or frame. Use Shift+C to frame selected nodes and move them together. | — |
| **Custom Slang** | Write a function in Properties. The listed sockets change with its arguments and return type. | UV, Scale → Result |
| **Reroute** | Guide a wire around other cards. Use Shift+X to remove the reroute and keep the signal. | Input → Result |
