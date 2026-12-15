---
title: "Material Surfaces"
icon: "🎨"
created: 2024-12-05
updated: 2026-12-15
---

# Material Surfaces

A surface shader has one public struct implementing `ISurface`. Its only required method is `Evaluate`. The engine calls it with a `SurfaceInput` and an initialized `SurfaceOutput`. Write the properties you need to the `inout` parameter so the other defaults survive.

## Reading the surface

| Input | Meaning |
| --- | --- |
| `i.Uv`, `i.Uv2` | First and second texture coordinates. The second set is zero when the vertex layout doesn't supply it. |
| `i.Position`, `i.Normal` | World position and interpolated geometric normal. On back faces the normal faces the viewer. |
| `i.FaceNormal`, `i.FrontFace` | The triangle's flat normal and whether you're looking at its front. |
| `i.TangentU`, `i.TangentV` | World-space tangent axes for the normal map. |
| `i.VertexTint` | The draw's tint and fade. To read painted mesh colors, use a [vertex stream](/rendering/shaders/vertex-hooks.md). |
| `i.Camera`, `i.View`, `i.ViewDistance` | Camera position, direction from the pixel towards the camera, and distance to the main camera. |
| `i.ScreenPosition`, `i.ScreenUv` | Position in the render target and normalized coordinates across the view. |
| `i.Time` | View time in seconds. |

## Describing the material

| Output | Default | What to write |
| --- | --- | --- |
| `Albedo` | White | Base color in linear RGB, before lighting. |
| `Normal` | `i.Normal` | A unit vector in world space. Use `i.NormalFromMap` for a sampled normal map. |
| `Roughness` | `1` | From smooth (`0`) to rough (`1`). |
| `Metalness` | `0` | Use `0` for paint, wood or stone and `1` for exposed metal. |
| `AmbientOcclusion` | `1` | Use lower values to darken occluded areas such as creases. |
| `Emission` | Black | Color added independently of illumination. |
| `Opacity` | `1` | Alpha for [cutouts or blending](/rendering/shaders/render-states.md). |
| `Unlit` | `false` | Set to `true` to skip lighting for the whole surface. |
| `Fog`, `Specular`, `ScreenReflections` | `true` | Turn off fog, specular lighting or screen-space reflections individually. |

## Add a pulsing glow

For a lit object with glowing edges, keep the surface lit and write just the glow to `Emission`. The dot product approaches zero where the surface turns away from the camera.

```slang
import sbox.surface.v1;

public struct Pulse : ISurface
{
    [Group( "Glow" ), Color] float3 GlowColor = float3( 0.1, 0.6, 1 );
    [Group( "Glow" ), Range( 0, 5 )] float Strength = 2;

    public void Evaluate( SurfaceInput i, inout SurfaceOutput o )
    {
        float rim = 1 - saturate( dot( i.Normal, i.View ) );
        float pulse = 0.5 + 0.5 * sin( i.Time * 3 );
        o.Albedo = float3( 0.04, 0.04, 0.04 );
        o.Emission = GlowColor * Strength * rim * rim * pulse;
    }
}
```

## Share code between surfaces

To reuse the pulse in other surfaces, create `Assets/shaders/glow.slang` next to `pulse.shader`. Make the function public so other modules can call it.

```slang
public float PulseAmount( float time, float speed )
{
    return 0.5 + 0.5 * sin( time * speed );
}
```

Add `import glow;` below `import sbox.surface.v1;` in the surface shader. Replace the line that calculates `pulse` with `float pulse = PulseAmount( i.Time, 3 );`. You can now change the pulse curve in one place for every surface that imports it.

## Blend two surfaces

Start each layer with `SurfaceOutput.For( i )` to get the current normal and alpha cutoff. Use `SurfaceOutput.LerpBase( a, b, amount )` to blend their base properties, including the normal, roughness and emission. Other settings, such as `Unlit`, come from `a`.

To change how the engine lights those properties, see [Custom Lighting](/rendering/shaders/shading-model.md).
