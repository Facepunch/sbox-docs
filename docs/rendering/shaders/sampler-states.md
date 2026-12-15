---
title: "Textures and Samplers"
icon: "🎨"
created: 2024-03-26
updated: 2026-12-15
---

# Textures and Samplers

A material can combine several source images into a single texture. The fields on your surface determine which inputs appear in the Inspector and how the shader reads the result.

## Use the standard texture inputs

```slang
import sbox.surface.v1;

public struct Ceramic : ISurface
{
    [Group( "Surface" ), Opacity] Texture2D Color;
    [Group( "Surface" )] Texture2D Normal;
    [Group( "Surface" )] Rma Rma;
    [Group( "Surface" ), Color] float3 Tint = 1;

    public void Evaluate( SurfaceInput i, inout SurfaceOutput o )
    {
        o = SurfaceOutput.FromCommonInputs( i, Color, Normal, Rma, Tint );
    }
}
```

The conventional names select the inputs. `FromCommonInputs` samples them at `i.Uv`, applies the tint and decodes the normal.

| Texture | Channels |
| --- | --- |
| `Color` | RGB for base color, alpha for opacity. The color input uses sRGB decoding. |
| `Normal` | RGB for the tangent-space normal, alpha for the tint mask. |
| `Rma` | Red for roughness, green for metalness and blue for ambient occlusion. The helper writes alpha to `Transmission`. |

Select the material and open **Textures** in the Inspector. Each heading shows the compiled texture's format, size, mip count and memory usage. The rows below show which images feed each channel. Click a thumbnail to inspect individual channels.

![The Textures tab showing Color, Normal and Rma packed from the source images](./images/packed-textures.png)

Click the button to the left of a texture slot to switch between **Image**, **Colour** and **Value**. A constant value is useful for a material with the same roughness everywhere. To fill several inputs from one folder, use [matching texture suffixes](/assets/naming-conventions.md).

When reading a normal map yourself, use `o.Normal = i.NormalFromMap( i.Sample( Normal, i.Uv ).rgb );`. If you already have a decoded tangent-space vector, use `i.ToWorld( normal )`.

## Pack your own channels

For a material that only needs roughness and metalness, add this field to the surface. The material compiler packs both source images into one two-channel texture.

```slang
[Group( "Finish" ), Pack( TextureFormat.BC5 ),
    Channel( Mask.R, Inputs.Roughness ),
    Channel( Mask.G, Inputs.Metalness )]
Texture2D Finish;
```

Read both values with one sample in `Evaluate`.

```slang
float2 finish = i.Sample( Finish, i.Uv ).rg;
o.Roughness = finish.r;
o.Metalness = finish.g;
```

The first input determines the default color space. Use `[Srgb]` to decode color on read or `[Srgb( false )]` to read stored values directly, for example when sampling a mask.

## Choose a sampler

`i.Sample( texture, uv )` uses the default anisotropic material sampler. To change how a surface filters a texture, declare a `SamplerState` and pass it as the last argument. This example keeps pixels sharp and repeats the image four times along each axis.

```slang
import sbox.surface.v1;

public struct PixelTile : ISurface
{
    [Group( "Tile" )] Texture2D Color;
    [Sampler( Filter.Point, Address.Wrap )] SamplerState Nearest;

    public void Evaluate( SurfaceInput i, inout SurfaceOutput o )
    {
        float2 uv = i.Uv * 4;
        o.Albedo = i.SampleGrad( Color, uv, i.UvDdx * 4, i.UvDdy * 4, Nearest ).rgb;
    }
}
```

- **Filtering** controls how texels blend. `Point` picks a texel, `Bilinear` blends neighbors, `Trilinear` also blends mip levels, and `Anisotropic` improves detail at grazing angles. For anisotropic filtering you can supply a limit from 1 to 16, as in `[Sampler( Filter.Anisotropic, Address.Clamp, 8 )]`.
- **Addressing** controls UVs outside 0–1. `Wrap` repeats, `Mirror` flips alternate tiles, `Clamp` extends the edge and `Border` samples the border color.

## Pick the mip level

Use `i.Sample` for ordinary UVs. Where hardware derivatives are unavailable, it falls back to the gradients of the original UVs. If you scale the coordinates, scale both gradients by the same amount and pass them to `i.SampleGrad` as above. This keeps the mip selection correct in those passes.

Use `i.SampleLevel( Color, uv, 0 )` to read the highest-resolution mip explicitly. For a `TextureCube`, pass a `float3` direction in place of the UV.
