---
title: "Vectors and Channels"
icon: "🧩"
created: 2026-12-16
updated: 2026-12-29
---

# Vectors and Channels

X, Y, Z and W correspond to R, G, B and A for colors. Use **Component Mask** to keep channels in order, **Swizzle Vector** to rearrange them or **Split Vector** to wire each channel independently.

## Channels

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Append Vector** | Join the components of A followed by B, up to four components in total. | A, B → Output |
| **Combine RGBA** | Combine individual red, green, blue and alpha channels into one color. | R, G, B, A → Color |
| **Combine Vector** | Build a vector from individual numbers. Choose XY, XYZ or XYZW to set its length. | X, Y, Z, W → XYZW, XYZ, XY |
| **Component Mask** | Keep selected components in their original order. XZW produces a Float 3. Missing channels give zero. | Input → Result |
| **Separate RGBA** | Read red, green, blue and alpha separately. A three-component input has a zero fourth component. | Color → Result, R, G, B, A |
| **Split Vector** | Separate a vector into individual components. Missing components return 0. | Input → X, Y, Z, W |
| **Swizzle Vector** | Reorder or repeat input components to build a four-component vector. | Input → Output |
| **Vector Component** | Select one channel with a numeric index. Indices 0 to 3 read X through W. A fractional index rounds down. | Vector, Index → Result |

## Vectors

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Cross Product** | Get a vector perpendicular to A and B. Swap the inputs to reverse its direction. | A, B → Result |
| **Distance Squared** | Squared distance between two points. Compare against a squared radius to avoid a square root. | A, B → Result |
| **Dot Product** | Sum the products of matching components. For unit vectors this gives 1 when aligned, 0 when perpendicular and -1 when opposed. | InputA, InputB → Result |
| **Face Forward** | Flip Normal when Incident lies on the positive side of Reference. Use the ray direction toward the surface. | Normal, Incident, Reference → Result |
| **Face Normal** | Calculate a unit normal from three triangle positions. Swap B and C to reverse the winding. Degenerate triangles return zero. | A, B, C → Result |
| **Limit Length** | Limit the length of a vector while preserving its direction. Shorter vectors remain unchanged. | Vector, Maximum → Result |
| **Project On Plane** | Project onto a plane by removing the component parallel to its normal. | Vector, Normal → Result |
| **Project Vector** | Project a vector onto a direction of any length. A zero direction yields zero. | Vector, Direction → Result |
| **Reflection** | Reflect an incident vector across a unit normal. | Incident, Normal → Result |
| **Refraction** | Refract a unit incident direction through a unit normal. Ratio is the incident IOR divided by the transmitted IOR. | Incident, Normal, Ratio → Result |
| **Safe Normalize** | Return a unit direction or the supplied fallback if the input has negligible length. | Vector, Fallback → Result |
| **Vector Angle** | Measure the smaller angle between two vectors in degrees. A zero-length vector returns zero. | A, B → Result |
| **Vector Curve** | Apply a separate cubic Bezier curve to each component. Input components are clamped between zero and one. | Input, Start, Low, High, End → Result |
| **Vector Rotate** | Rotate a vector about a center using a right-handed angle in degrees. A zero axis leaves the vector in place. | Vector, Center, Axis, Degrees → Result |
