---
title: "Render States"
icon: "🎨"
created: 2025-08-11
updated: 2026-12-15
---

# Render States

Render states determine which pixels draw and how they combine with the scene. On a surface, put the attributes above the `ISurface` struct. On a [graphics pass](/rendering/shaders/graphics-passes.md), put them on `MainPs`.

## Cut holes in a surface

For leaves or a chain-link fence, use `[AlphaTest]`. Pixels below the cutoff disappear. The remaining pixels write depth and can cast shadows in the shape of the texture.

```slang
import sbox.surface.v1;

[TwoSided, AlphaTest]
public struct Leaf : ISurface
{
    [Group( "Leaf" ), Opacity] Texture2D Color;
    [Group( "Leaf" ), Range( 0, 1 )] float Cutoff = 0.5;

    public void Evaluate( SurfaceInput i, inout SurfaceOutput o )
    {
        float4 leaf = i.Sample( Color, i.Uv );
        o.Albedo = leaf.rgb;
        o.Opacity = leaf.a;
        o.AlphaTestReference = Cutoff;
    }
}
```

`[Opacity]` identifies the texture used to compensate for mip levels during alpha testing. You still supply `o.Opacity`. With multisampling, alpha to coverage smooths the cut edge. `[TwoSided]` draws both sides of the leaf.

## Blend with the background

For a soft edge or a partially transparent panel, use `[Blend( BlendMode.Alpha )]` on the struct. Set `o.Opacity` to the desired fraction of the surface color. Multiply by `i.VertexTint.a` if the object's fade should also affect it.

| `BlendMode` | Result |
| --- | --- |
| `Opaque` | Replaces the background. This is the default. |
| `Alpha` | Blends the surface over the background by opacity. |
| `Premultiplied` | Expects the source color to already include opacity. |
| `Additive` | Adds the surface color scaled by opacity. |
| `Multiply` | Multiplies the background by the surface color. |
| `Mod2x` | Multiplies the background by twice the surface color. |
| `ModulateAdd` | Adds the multiplied result to the background. |

For a glowing particle, combine `[Blend( BlendMode.Additive )]` with `o.Unlit = true` and `o.Additive = true`. The blend state adds the color to the frame. The output flag tells fog to attenuate the added light.

## Depth and draw order

Opaque surfaces test and write depth by default. Blending moves a surface to the translucent layer and disables depth writes. Depth testing still hides it behind nearer opaque objects.

- `[NoDepthWrite]` or `[DepthWrite]` overrides the default depth write behavior.
- `[NoDepthTest]` allows drawing over nearer geometry.
- `[Translucent]` schedules the draw in the translucent layer even with opaque blending. This is useful when the shader already combines its color with a copy of the scene.

For a translucent surface that needs dithered depth and shadows, implement `public float ShadowOpacity( SurfaceInput i )` and return the desired coverage from 0 to 1.

## Let the material choose

A state on the struct applies to every material using it. Put a state on a boolean field to let each material change it. For example, add these fields inside a surface to expose two switches.

```slang
[Group( "Rendering" ), Feature, TwoSided] bool DrawBothSides;
[Group( "Rendering" ), Feature, Blend( BlendMode.Alpha )] bool Fade;
```

The engine applies fields in declaration order over the struct's defaults.
