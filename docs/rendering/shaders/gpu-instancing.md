---
title: "GPU Instancing"
icon: "⚡"
created: 2024-12-05
updated: 2026-12-15
---

# GPU Instancing

Instancing draws many copies of a model in one draw. For normal scene objects, the renderer can batch compatible draws automatically. A surface using the standard vertex stage already receives each instance's transform and tint.

## Supply transforms from C#

In a rendering callback, pass a span of transforms to `Graphics.DrawModelInstanced`. You can also record the same draw on a [command list](/rendering/shaders/command-lists.md) with `commands.DrawModelInstanced( model, transforms )`.

```csharp
Transform[] transforms =
[
    new Transform( new Vector3( 0, 0, 0 ) ),
    new Transform( new Vector3( 64, 0, 0 ) ),
    new Transform( new Vector3( 128, 0, 0 ) )
];

Graphics.DrawModelInstanced( model, transforms );
```

## Place instances in the shader

If you call `Graphics.DrawModelInstanced( model, 8 )`, you supply only a count. Use `s.InstanceId` in `BuildVertex` to place each copy. The first instance is 0. This unlit surface puts the copies 64 units apart along world X and alternates their colors.

```slang
import sbox.surface.v1;

public struct RowVertex
{
    float3 Position : POSITION;
}

public struct RowData
{
    public float Odd;
}

public struct Row : ISurface
{
    typealias VertexInput = RowVertex;
    typealias Varyings = RowData;

    public SurfaceVertex BuildVertex( VertexInput v, VertexStageInput s, out Varyings values )
    {
        SurfaceVertex o = {};
        o.Position = mul( s.ObjectToWorld, float4( v.Position, 1 ) );
        o.Position.x += 64.0 * s.InstanceId;
        values.Odd = float( s.InstanceId & 1 );
        return o;
    }

    public void Evaluate( SurfaceInput<Varyings> i, inout SurfaceOutput o )
    {
        o.Unlit = true;
        o.Albedo = lerp( float3( 0, 0.5, 1 ), float3( 1, 0.4, 0 ), i.Varyings.Odd );
    }
}
```

`s.InstanceId` is the index within the draw. `s.Instance` is the transform slot. Use the former for indexing your own per-instance data. For a lit surface, also provide the world normal and tangent frame that your material needs.

## Draw indirectly

Use `Graphics.DrawModelInstancedIndirect` when the GPU supplies the draw arguments. Create the argument buffer with `GpuBuffer.UsageFlags.IndirectDrawArguments`.

- `Graphics.DrawModelInstancedIndirect( model, args )` leaves placement to the shader, like the count overload above.
- `Graphics.DrawModelInstancedIndirect( model, transformBuffer, args )` supplies transforms to the standard vertex stage. Store one `Sandbox.Rendering.GpuInstanceTransform` per instance in `transformBuffer`. You can build each entry with `GpuInstanceTransform.From( transform )`.
