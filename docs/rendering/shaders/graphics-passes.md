---
title: "Graphics Passes"
icon: "🖌️"
created: 2026-12-15
updated: 2026-12-15
---

# Graphics Passes

Choose **Graphics Pass Shader** when you want to write the vertex and pixel stages yourself. For an ordinary lit or unlit material, a [surface](/rendering/shaders/material.md) handles more of the work for you.

## Draw a UV checkerboard

This pass creates a checkerboard from the mesh's first texture coordinates. Use it on a model to spot stretched or uneven UVs. Turn on **Show UV** in the material to see U in red and V in green.

```slang
import sbox.pass.v1;

[Feature] bool ShowUv;
[Group( "Grid" ), Range( 1, 64 )] float Tiles = 8;
[Group( "Grid" ), Color] float3 Tint = 1;

[shader( "vertex" )]
PixelInput MainVs( VertexInput i )
{
    PixelInput o = ProcessVertex( i );
    return FinalizeVertex( o );
}

[TwoSided]
[shader( "pixel" )]
float4 MainPs( PixelInput i ) : SV_Target0
{
    float2 uv = i.vTextureCoords.xy;
    if ( ShowUv )
        return float4( frac( uv ), 0, 1 );

    float2 cell = floor( uv * Tiles );
    float checker = frac( (cell.x + cell.y) * 0.5 ) * 2;
    return float4( Tint * lerp( 0.15, 1.0, checker ), 1 );
}
```

`ProcessVertex` sets up the standard mesh interpolants. Make any changes before calling `FinalizeVertex`. The rasterizer interpolates the result across each triangle. `MainPs` writes its color to the first render target.

To pass extra data between the stages, extend `PixelInput` at module scope. Assign the new field in `MainVs` before finalizing and read it in `MainPs`.

```slang
extension PixelInput
{
    float3 GridPosition : TEXCOORD8;
}
```

## Choose how a value is set

- `[Feature]` on a boolean or ranged integer creates a compiled variant per value. Here each variant can omit the unused branch.
- `[Group]` on a value such as `Tiles` exposes a material setting.
- Other globals bind to draw attributes by name. Use `[Attribute( "GridScale" )] float Scale = 1;` to bind a different name.

Set [render states](/rendering/shaders/render-states.md) on the pixel entry point. The engine adds a depth pass for opaque mesh passes that write depth. Blended passes draw in the forward pass.

For a UI pass, take `UiInput` in `MainPs` and omit `MainVs`. For a full-screen effect that reads the camera image, use a [post-process shader](/rendering/post-processing/creating-postprocesses.md).
