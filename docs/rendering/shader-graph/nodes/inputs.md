---
title: "Inputs and Camera"
icon: "🧩"
created: 2026-12-16
updated: 2026-12-29
---

# Inputs and Camera

Use **Float** for a number, **Float 2** for UVs and [Color](/rendering/shader-graph/nodes/color.md) for a swatch. Give a value a [parameter name](/rendering/shader-graph/variables.md) to expose it. To make a light pulse, connect **Time** to **Sine Wave → Phase** and use the result to scale Emission.

## Values and time

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Float** | Set a number. Give it a name to expose it as a parameter. | → Result |
| **Float 2** | Set two numbers, such as a UV scale or an offset. | → Result, X, Y |
| **Float 3** | Set three components for a position, direction or RGB value. | → Result, X, Y, Z |
| **Float 4** | Set four components, such as RGBA or two pairs of coordinates. | → Result, R, G, B, A |
| **Time** | Elapsed shader time in seconds. Multiply by a rate to control animation speed. | → Result |
| **Tint** | Read the model tint, including alpha. Multiply it into the surface color to apply the tint. *Surface only. Pixel only.* | → RGBA |

## Mesh and view

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Fresnel** | Create a rim mask that grows stronger at grazing angles. Increase Power for a narrower rim. *Surface only.* | Normal, Direction, Power → Result |
| **Is Front Face** | Return 1 for a front-facing triangle and 0 for a back-facing triangle. *Surface only. Pixel only.* | → Result |
| **Layer Weight** | Mask grazing angles on either side of a surface. Facing is zero head-on and one at the silhouette. Adjust Blend to change the falloff. *Surface only.* | Blend, Normal, View → Facing |
| **Object Position** | Get the surface position relative to the model's origin, before the world transform. *Surface only.* | → Result |
| **Object Space Normal** | Read the surface normal in the model's local coordinate system. *Surface only.* | → Result |
| **Tangent View Vector** | Express the direction from the camera to the surface in tangent space. *Surface only.* | WorldPosition, WorldNormal, TangentUWs, TangentVWs → Result |
| **Texture Coord** | Choose a UV set and scale its texture coordinates with Tiling. | → Result |
| **UV0** | Read the first set of texture coordinates without applying tiling. | → Result |
| **Vertex Color** | Read the mesh's painted vertex colors and alpha, interpolated across each triangle. *Surface only.* | → RGB, Alpha |
| **View Direction** | Get the unit direction from the surface toward the camera in world space. *Surface only.* | → Result |
| **World Normal** | Read the surface normal in world space. Use it to mask surfaces by slope. *Surface only.* | → Result |
| **World Position** | Get the world-space position at this point. Use it to align a pattern across objects. | → Result |
| **World Tangent** | Get the world-space directions of increasing U and V on the surface. *Surface only.* | → U, V |

## Lighting and sky

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Ambient Light Color** | Read the view's ambient light from Color Ambient Light and the Sun's legacy Sky Color. | → Color, Blend |
| **Light Info** | Read the current light in the Per Light branch of an Advanced surface. *Surface only. Pixel only.* | → Direction, Color, Attenuation, Visibility, Sun |
| **Shaded Color** | Read the lit surface in Composite Lighting, including any extra Per Light contribution. *Surface only. Pixel only.* | → RGBA, RGB, Alpha |
| **Sky Direction** | Unit direction from the camera into the sky. Z is 1 overhead and 0 at the horizon. *Sky only.* | → Result |
| **Sun** | Read the direction and color of the scene's directional light. *Pixel only.* | → Direction, Color |

## Camera and screen

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Camera** | Read the camera position and direction in world space and the distances to its near and far planes. *Pixel only for Direction, Near Plane and Far Plane.* | → World Position, Direction, Near Plane, Far Plane |
| **Depth** | Sample scene depth as raw depth, eye distance or linear depth from 0 to 1. *Pixel only.* | Pixel Position → Out |
| **Linear Depth** | Read scene depth along the camera's forward axis in world units. *Pixel only.* | Pixel Position → Out |
| **Scene Color** | Sample the scene behind a translucent surface or the input to a post-process effect. *Translucent surfaces and post processing. Pixel only.* | Coords → Result |
| **Screen Coordinate** | Get viewport UVs, coordinates relative to the center, square tiles or pixel coordinates. *Pixel only.* | → Result |
| **Screen Position** | Read the pixel position and depth. Use Screen Coordinate for centered or tiled UVs. *Pixel only.* | → XYZ, XY, Z, W, Raw |
| **Viewport** | Read the viewport size, inverse size, pixel offset and depth range. Use inverse size for one-pixel UV steps. *Pixel only.* | → Size, Inverse Size, Offset, Min Z, Max Z |
