---
title: "Inputs and Camera"
icon: "🧩"
created: 2026-12-16
updated: 2026-12-16
---

# Inputs and Camera

Read values from a mesh, the camera, the scene or the clock. Use a Float for a single value, Float 2 for UVs and Color for an editable swatch.

## Input

| Node | What it does | Inputs | Outputs |
|---|---|---|---|
| **Float** | Set a number. Give it a name to expose it as a parameter. | — | Result |
| **Float 2** | Set a 2-component vector. Give it a name to expose it as a parameter. | — | Result, X, Y |
| **Float 3** | Set a 3-component vector. Give it a name to expose it as a parameter. | — | Result, X, Y, Z |
| **Float 4** | Set a 4-component vector. Give it a name to expose it as a parameter. | — | Result, R, G, B, A |
| **Fresnel** | Create a rim mask that grows stronger at grazing angles. Increase Power for a narrower rim. *Surface only.* | Normal, Direction, Power | Result |
| **Is Front Face** | Return 1 for a front-facing triangle and 0 for a back-facing triangle. *Surface only. Pixel only.* | — | Result |
| **Layer Weight** | Mask grazing angles on either side of a surface. Facing is zero head-on and one at the silhouette. Adjust Blend to change the falloff. *Surface only.* | Blend, Normal, View | Facing |
| **Object Position** | Get the surface position relative to the model's origin, before the world transform. *Surface only.* | — | Result |
| **Object Space Normal** | Read the surface normal in the model's local coordinate system. *Surface only.* | — | Result |
| **Scene Color** | Sample the scene behind a translucent surface or the input to a post-process effect. *Translucent surfaces and post processing. Pixel only.* | Coords | Result |
| **Screen Coordinate** | Get viewport UVs, coordinates relative to the center, square tiles or pixel coordinates. *Pixel only.* | — | Result |
| **Sun** | Read the direction and color of the scene's directional light. *Pixel only.* | — | Direction, Color |
| **Tangent View Vector** | Express the direction from the camera to the surface in tangent space. *Surface only.* | WorldPosition, WorldNormal, TangentUWs, TangentVWs | Result |
| **Texture Coord** | Choose a UV set and scale its texture coordinates with Tiling. | — | Result |
| **Time** | Elapsed shader time in seconds. Multiply by a rate to control animation speed. | — | Result |
| **Tint** | Read the model tint, including alpha. Multiply it into the surface color to apply the tint. *Surface only. Pixel only.* | — | RGBA |
| **UV0** | Read the first set of texture coordinates without applying tiling. | — | Result |
| **Vertex Color** | Read the mesh's painted vertex colors and alpha, interpolated across each triangle. *Surface only.* | — | RGB, Alpha |
| **View Direction** | Get the unit direction from the surface toward the camera in world space. *Surface only.* | — | Result |
| **Viewport** | Read the viewport size, inverse size, pixel offset and depth range. Use inverse size for one-pixel UV steps. *Pixel only.* | — | Size, Inverse Size, Offset, Min Z, Max Z |
| **World Normal** | Read the surface normal in world space. Use it to mask surfaces by slope. *Surface only.* | — | Result |
| **World Position** | Get the world-space position at this point. Use it to align a pattern across objects. | — | Result |
| **World Tangent** | Get the world-space directions of increasing U and V on the surface. *Surface only.* | — | U, V |

## Camera

| Node | What it does | Inputs | Outputs |
|---|---|---|---|
| **Camera** | Read the camera position and direction in world space and the distances to its near and far planes. *Pixel only for Direction, Near Plane, Far Plane.* | — | World Position, Direction, Near Plane, Far Plane |
| **Depth** | Sample scene depth as raw depth, eye distance or linear depth from 0 to 1. *Pixel only.* | Pixel Position | Out |
| **Linear Depth** | Read scene depth along the camera's forward axis in world units. *Pixel only.* | Pixel Position | Out |
| **Screen Position** | Read the pixel position and depth. Use Screen Coordinate for centered or tiled UVs. *Pixel only.* | — | XYZ, XY, Z, W, Raw |
