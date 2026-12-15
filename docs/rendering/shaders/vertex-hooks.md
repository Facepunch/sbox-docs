---
title: "Vertex Hooks"
icon: "🌊"
created: 2026-12-15
updated: 2026-12-15
---

# Vertex Hooks

Use a vertex hook when you want geometry to move in every pass. A waving flag needs the same silhouette in the color pass and in its shadow. The surface's vertex hooks run for both.

## Move vertices in object space

Add `Displace` inside an `ISurface` struct. It runs before skinning and the object transform. Return the new object-space position. This example inflates a mesh along its normals.

```slang
public float3 Displace( VertexSurfaceInput v )
{
    float amount = 1 + sin( v.Time * 2 );
    return v.Position + v.Normal * amount;
}
```

`v.MeshColor` gives you the mesh's painted vertex color. For example, multiply `amount` by `v.MeshColor.r` to keep vertices with no red paint fixed.

## Pass a value to each pixel

`Vertex` runs after the engine transforms the mesh into world space. You can change the position, normal and tangent axes here. You can also calculate a value once per vertex and let the GPU interpolate it across the triangle.

Apply this shader to a subdivided plane. Each vertex moves along its normal and sends the wave height to `Evaluate`. The crests turn light blue.

```slang
import sbox.surface.v1;

public struct WaveData
{
    public float Crest;
}

public struct Wave : ISurface
{
    typealias Varyings = WaveData;
    [Group( "Waves" ), Range( 0, 8 )] float Height = 2;

    public void Vertex( inout WorldVertexInput v, inout Varyings values )
    {
        float wave = sin( v.Position.x * 0.1 + v.Time * 2 );
        v.Position += v.Normal * wave * Height;
        values.Crest = wave * 0.5 + 0.5;
    }

    public void Evaluate( SurfaceInput<Varyings> i, inout SurfaceOutput o )
    {
        float3 trough = float3( 0.02, 0.08, 0.2 );
        float3 crest = float3( 0.3, 0.8, 1 );
        o.Albedo = lerp( trough, crest, i.Varyings.Crest );
        o.Roughness = 0.3;
    }
}
```

The wave uses world X, so neighboring meshes line up. Use `v.ObjectPosition.x` for a pattern that moves with each object. The example keeps the plane's original lighting normals. For a steep wave, update `v.Normal` and the tangent frame to follow the slope.

### Read mesh streams

Fields without semantics, like `Crest`, start at zero. A field with a semantic such as `public float4 Paint : COLOR0;` reads the corresponding mesh stream. Add it to `WaveData` and read `i.Varyings.Paint` in `Evaluate`. The mesh needs that stream to supply painted values.

For texture coordinates you pass this way, use `i.VaryingsDdx` and `i.VaryingsDdy` with [SampleGrad](/rendering/shaders/sampler-states.md).

## Replace the vertex stage

`Displace` and `Vertex` can run together, in that order. If you need your own vertex layout or instance placement, use `BuildVertex` instead. Declare `typealias VertexInput` and `typealias Varyings` inside the surface. The hook takes your mesh input, a `VertexStageInput` and an `out Varyings` parameter.

Return a `SurfaceVertex` with a world-space position. The engine projects it for each pass. See [GPU Instancing](/rendering/shaders/gpu-instancing.md) for a complete example and [Terrain](/rendering/shaders/terrain.md) for clipping. A surface with `BuildVertex` can't also define `Displace`, `Vertex` or `ShadowOpacity`.
