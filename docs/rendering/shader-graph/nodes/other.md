---
title: "Post Processing and Utility"
icon: "🧩"
created: 2026-12-16
updated: 2026-12-16
---

# Post Processing and Utility

Sample the camera image or organize and extend a graph. For depth and coordinates see [Inputs and Camera](/rendering/shader-graph/nodes/inputs.md).

## Post Process

| Node | What it does | Inputs | Outputs |
|---|---|---|---|
| **Chromatic Aberration** | Separate red and blue away from the screen center. Shift is measured in pixels at the left and right edges. *Post processing only.* | Coords, Shift, Center | Result |
| **Scene Blur** | Filter the scene with a weighted 3 by 3 kernel. Radius is the distance in pixels between samples. *Post processing only.* | Coords, Radius | Result |
| **Scene Edges** | Detect edges in scene luminance with a Sobel filter. Radius is measured in pixels. Use Strength to control the mask contrast. *Post processing only.* | Coords, Radius, Strength | Result |
| **Scene Sharpen** | Boost fine detail by subtracting the four neighboring pixels from the center. Zero amount leaves the scene unchanged. *Post processing only.* | Coords, Amount | Result |

## Utility

| Node | What it does | Inputs | Outputs |
|---|---|---|---|
| **Comment** | Add a note to explain part of the graph. Comments have no effect on the shader. | — | — |
| **Custom Slang** | Edit a typed Slang function in Properties. A float2 UV input defaults to mesh UVs. | UV, Scale | Result |
| **Reroute** | Route a wire through another point without changing its value. | Input | Result |
