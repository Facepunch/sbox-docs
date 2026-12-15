---
title: "Custom Lighting"
icon: "💡"
created: 2024-12-08
updated: 2026-12-15
---

# Custom Lighting

Most surfaces only need [Evaluate](/rendering/shaders/material.md). If you want to change how light interacts with a surface, choose a hook based on when your code should run.

## Add light through a thin surface

Use `Light` to add a contribution for each light. This two-sided sheet gets a warm glow when a light shines through its back. The engine still computes the usual lighting on the front.

```slang
import sbox.surface.v1;

[TwoSided]
public struct Paper : ISurface
{
    [Group( "Paper" ), Range( 0, 1 )] float Glow = 0.4;

    public void Evaluate( SurfaceInput i, inout SurfaceOutput o )
    {
        o.Albedo = float3( 0.9, 0.7, 0.4 );
    }

    public float3 Light( SurfaceOutput o, SurfaceInput i, LightSample light )
    {
        float back = saturate( -dot( o.Normal, light.Direction ) );
        return o.Albedo * light.Color * (Glow * back * light.Attenuation * light.Visibility);
    }
}
```

`light.Direction` points towards the light. `Attenuation` accounts for distance and cone falloff, and `Visibility` is 1 when the light is unshadowed. Multiply by both to avoid adding light outside its reach or through a shadow.

For an effect driven only by the sun, use the same signature with the name `SunLight`. Choose one of `Light` and `SunLight` since `Light` already includes the sun.

## Work with the lit pixel

Use `public float4 Composite( float4 shaded, SurfaceOutput o, SurfaceInput i )` to change the lit color in forward passes. Return a `float4` with the final alpha. For example, mix `shaded.rgb` with a scene sample for refraction. Depth passes skip this hook.

## Control the full result

`Shade` replaces the usual forward shading. Call `Evaluate` to get the same material properties used in depth passes. Apply decals, ask the engine for lighting, combine the result and apply fog. This example adds a narrow environment reflection over a rough base.

```slang
import sbox.surface.v1;

public struct Varnish : ISurface
{
    [Group( "Coat" ), Range( 0, 1 )] float Strength = 0.04;

    public void Evaluate( SurfaceInput i, inout SurfaceOutput o )
    {
        o.Albedo = float3( 0.3, 0.08, 0.03 );
        o.Roughness = 0.6;
    }

    public float4 Shade<L : ISurfaceLighting>( SurfaceInput i, L lighting, inout SurfaceOutput o )
    {
        Evaluate( i, o );
        o = lighting.ApplyDecals( o );
        SurfaceLight light = lighting.LightMaterial( o );
        float3 color = light.Color( o ) + Strength * lighting.Environment( o.Normal, 0.02 );

        if ( lighting.FogEnabled() )
            color = lighting.VolumetricFog( lighting.Fog( color ) );

        return float4( color, o.Opacity );
    }
}
```

For a material with independently lit layers, `ShadeLayers<L : ILayerLighting>` returns a `float3` and leaves fog to the engine. Each call to `lighting.Light( layer )` runs the light loop again.

Use either `Shade` or `ShadeLayers` on a surface. Both take over the work of `Light`, `SunLight` and `Composite`, so you can't combine them with those hooks. If you declare [custom varyings](/rendering/shaders/vertex-hooks.md), use `SurfaceInput<Varyings>` in the pixel hooks too.
