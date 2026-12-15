---
title: "Compute Shaders"
icon: "⚙️"
created: 2026-12-15
updated: 2026-12-15
---

# Compute Shaders

A compute shader runs work on the GPU without drawing triangles. You choose how many threads to run and bind the textures or buffers they read and write.

## Write a texture

Create a **Compute Shader** at `Assets/shaders/gradient.shader`. Each thread writes one texel. The red channel increases across the image and the green channel increases down it.

```slang
import sbox.compute.v1;

RWTexture2D<float4> Result;

[numthreads( 8, 8, 1 )]
[shader( "compute" )]
void MainCs( uint3 id : SV_DispatchThreadID )
{
    uint width, height;
    Result.GetDimensions( width, height );
    if ( id.x >= width || id.y >= height )
        return;

    float2 uv = (float2( id.xy ) + 0.5) / float2( width, height );
    Result[id.xy] = float4( uv, 0, 1 );
}
```

`[numthreads( 8, 8, 1 )]` groups threads into 8 × 8 tiles. `SV_DispatchThreadID` gives the thread's coordinates across the whole dispatch.

## Dispatch from C#

Create a writable texture with `WithUAVBinding()`. Bind it to the shader's `Result` global by name and dispatch once on the main thread.

```csharp
const int width = 250;
const int height = 150;

var result = Texture.Create( width, height, ImageFormat.RGBA8888 )
    .WithUAVBinding()
    .Finish();

var gradient = new ComputeShader( "shaders/gradient.shader" );
gradient.Attributes.Set( "Result", result );
gradient.Dispatch( width, height, 1 );
```

`Dispatch` takes **thread counts**. The engine rounds up to whole groups. For 250 × 150 pixels, it launches 32 × 19 groups covering 256 × 152 threads. The bounds check prevents the extra threads from writing outside the texture. Pass 1 for Z so only one thread writes each pixel.

You can now assign `result` to a material texture, for example `paint.Color = result;` on the [generated Paint class](/rendering/shaders/attributes-and-variables.md). Reuse the texture and shader for subsequent dispatches.

## Indirect dispatch

If the GPU determines how much work to run, use `DispatchIndirect`. Supply a buffer created with `GpuBuffer.UsageFlags.IndirectDrawArguments` containing `GpuBuffer.IndirectDispatchArguments`. Its three counts are **group counts**. The optional offset selects an element in the buffer.
