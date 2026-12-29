---
title: "Textures and UVs"
icon: "🧩"
created: 2026-12-16
updated: 2026-12-29
---

# Textures and UVs

Start with [Texture Sampler](/rendering/shader-graph/textures.md) for a 2D image. Pass **Result** for the sampled value or **Texture** for the image itself. To animate a texture, put **Pan UV** before its sampler.

## Sample images

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Texture Array** | Sample a slice of a 2D array. Supply the array by render attribute at runtime. | Coords, Slice → Result, R, G, B, A, Texture |
| **Texture Cube** | Sample a cubemap with a 3D direction. | Coords → Result, R, G, B, A, Texture |
| **Texture Sampler** | Sample a 2D texture at UV coordinates. Use the individual channels for masks. | Coords → Result, R, G, B, A, Texture |
| **Triplanar Normal Map** | Project a normal map along three axes and blend the normals across projection seams. *Surface only.* | Coords, Normal → Result |
| **Triplanar Texture** | Project a texture along three axes and blend by surface orientation. Useful for meshes without UVs. *Surface only.* | Coords, Normal → Result, R, G, B, A |
| **Volume Texture** | Sample a 3D texture at UVW. Choose a volume for preview and set the named render attribute on the draw. | Coords → Result, R, G, B, A, Texture |

## Move and reshape coordinates

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Distort UV** | Offset UVs with a two-channel flow map. A mid-gray pixel leaves the coordinate unchanged. | Coords, Flow, Strength → Result |
| **Flipbook** | Pick a frame from a sprite sheet. Connect the result to a texture's UVs and drive Frame with Time multiplied by frames per second. | UV, Columns, Rows, Frame → Result |
| **Lens Distortion** | Distort UVs radially. Positive strength pushes samples outward, negative strength pulls them inward. | Coords, Center, Strength → Result |
| **Mapping** | Scale, rotate in degrees about Center, then translate coordinates. Connect the output to a texture sampler. | Coords, Scale, Degrees, Offset, Center → Result |
| **Mirror UV** | Repeat tiles with every other row and column reflected. Negative UVs mirror as well. | Coords, Tiling → Result |
| **Pan UV** | Scroll a texture at a rate in tiles per second. Connect Time to Seconds. Use a wrapping sampler for seamless repeats. | Coords, Speed, Seconds → Result |
| **Parallax UV** | Shift UVs using a single height sample. Sample the height map with the original UVs, then feed these coordinates to the material textures. *Surface only.* | UV, Height, Scale, Pivot, View → Result |
| **Pixelate** | Sample the center of each grid cell. Cells gives the horizontal and vertical resolution. | Coords, Cells → Result |
| **Polar Coordinates** | Convert UVs around a center to a scaled radius and angle in turns. | Coords, Center, Radial Scale, Length Scale → Result, X, Y |
| **Radial Tiling** | Repeat a wedge around the center. Mirror folds each wedge in half for a kaleidoscope pattern. | Coords, Center, Segments, Degrees → Result |
| **Spherical UV** | Convert a direction to latitude and longitude UVs for a panoramic texture. Positive Z is up. | Direction → Result |
| **Tile And Offset** | Scale UV coordinates by Tile, then shift them by Offset. Enable wrapping to repeat the pattern. | Coords, Tile, Offset → Result |
| **Twirl** | Twist coordinates inside Radius. Degrees sets the rotation at the center and fades to zero at the boundary. | Coords, Center, Radius, Degrees → Result |

## Generate patterns

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Brick Texture** | Generate a brick mask. Mortar is measured in fractions of a brick and Offset staggers alternate rows. | Coords, Count, Mortar, Offset, Feather → Mask |
| **Checker 2D** | Alternating square cells. Scale is the number of cells per UV unit. | UV, Scale → Result |
| **Gradient Texture** | Generate a zero-to-one factor for masks or color ramps. Coordinates default to the mesh UVs in the XY plane. | Vector → Factor |
| **Magic Texture** | Build a colorful interference pattern. Depth controls the number of distortions, up to eight. | Vector, Scale, Distortion, Depth → Result, R, G, B |
| **Sky Gradient** | Blend ground, horizon and zenith colors along a sky direction. Positive Z is up. Lower Power narrows the horizon band. | Direction, Zenith, Horizon, Ground, Power → Result |
| **Sphere Mask** | Mask points within Radius of Center. Hardness one gives a sharp edge. The mask is repeated in all four channels. | Coords, Center, Radius, Hardness → Out |
| **Wave Texture** | Generate smooth bands along U or rings around the UV origin. Scale sets cycles per UV unit and Phase shifts the wave in turns. | UV, Scale, Phase → Result |
