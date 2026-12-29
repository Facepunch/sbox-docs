---
title: "Masks and Noise"
icon: "🧩"
created: 2026-12-16
updated: 2026-12-29
---

# Masks and Noise

A mask weights an effect. For patches of paint, feed **Value Noise** through **Smooth Step** into **Mix Color → Factor**. Bring the two thresholds closer together for a sharper edge. Double-click the mask output to check its coverage.

## Shapes and edges

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Dissolve Edge** | Mark the surviving edge of a dissolve. Connect the same noise and threshold to Step for opacity. Use this band to drive emission. | Noise, Threshold, Width → Result |
| **Distance Field Mask** | Convert a signed distance into a filled mask. Negative values are inside. Offset expands the shape. | Distance, Offset, Feather → Result |
| **Dither** | Convert fractional opacity into a 4 by 4 Bayer pattern for masked surfaces. For one cell per pixel connect Screen Position XY to Coords and set Cells to 1. | Opacity, Coords, Cells → Mask |
| **Ellipse** | Draw an ellipse in UV space. Radius sets the horizontal and vertical half sizes. Feather softens the boundary. | Coords, Center, Radius, Feather → Result |
| **Grid** | Repeat a line grid. Width is a fraction of a cell. Disable either axis by setting its count to zero. | Coords, Cells, Width → Result |
| **Line Segment** | Draw a line between two points with rounded ends. Width and feather are measured in UV units. | Coords, Start, End, Width, Feather → Result |
| **Polygon** | Draw a regular polygon with three or more sides. Radius measures to a vertex. Rotation is in degrees. | Coords, Center, Sides, Radius, Degrees, Feather → Result |
| **Rectangle** | Draw a rectangle in UV space. Size is the full width and height. Radius rounds all four corners. | Coords, Center, Size, Radius, Feather → Result |
| **Ring** | Draw a circular outline. Radius measures to the center of the stroke and Thickness is its full width. | Coords, Center, Radius, Thickness, Feather → Result |
| **Sun Disk** | Draw a circular disc around a direction on the sky. Radius and Feather are angles in degrees. Use the mask for a sun, moon or spotlight. | Direction, Axis, Radius, Feather → Result |
| **Vignette** | Fade toward the corners. Inner and Outer set the radii of the clear center and fully dark edge. | Coords, Center, Inner, Outer → Result |

## Noise

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Fractal Noise 2D** | Layer up to eight additional octaves of 2D simplex noise. Roughness controls the weight of each finer octave. | Coords, Scale, Detail, Roughness → Result |
| **Fuzzy Noise** | Hash each coordinate into a scalar for a TV static pattern. | Coords, Scale → Result |
| **Gabor Noise** | Combine randomly placed Gaussian waves into directional noise. Frequency counts waves per cell. Spread varies their orientation in degrees. | Coords, Scale, Frequency, Degrees, Spread → Result |
| **Simplex Noise** | Signed, continuous gradient noise on a triangular grid. | Coords, Scale → Result |
| **Value Noise** | Smoothly interpolate random values on a square grid. | Coords, Scale → Result |
| **Value Noise 3D** | Smooth 3D value noise. Connect world or object position to wrap a pattern across UV seams. | Vector, Scale → Result |
| **Voronoi Edges** | Trace borders between nearby Voronoi cells. Width is measured in cell units and Jitter scatters their centers. | Coords, Scale, Width, Jitter → Result |
| **Voronoi Noise** | Distance to the nearest cell point. Worley inverts the distance for bright cell centers. | Coords, Angle Offset, Cell Density → Result |
| **White Noise** | Hash all three components independently of time. Feed in floored coordinates for a constant random value per tile. | Vector, Seed → Result |
