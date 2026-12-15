---
title: "Creating a Post-Processing Effect"
icon: "🔧"
created: 2024-05-08
updated: 2026-12-15
---

# Creating a Post-Processing Effect

A custom post-processing effect has two parts. A Slang shader computes the color of each pixel. A C# component supplies settings and schedules the draw on a camera.

## Write the shader

Create a **Post Process Shader** at `Assets/shaders/postprocess/brightness.shader`. The engine supplies the full-screen geometry and calls `Shade` once per pixel.

```slang
import sbox.post.v1;

public struct Brightness : IPostProcess
{
    float Gain = 1;

    public float4 Shade( PostInput i )
    {
        float4 scene = i.Scene( i.Uv );
        return float4( scene.rgb * Gain, scene.a );
    }
}
```

`Gain` is a draw attribute. A value of 1 leaves the image alone, 0.5 halves the RGB values and 2 doubles them. The shader preserves the scene's alpha.

| `PostInput` member | What you get |
| --- | --- |
| `i.Uv` | Coordinates across the full-screen quad, from 0 to 1. |
| `i.Position.xy` | Position in pixels in the render target. |
| `i.Scene( uv )` | Scene color and alpha at the given UV. |
| `i.SceneColor( uv )` | Scene RGB with bilinear filtering and clamped edges. |
| `i.Depth( uv )` | View depth in world units. |
| `i.WorldPosition( uv )` | World position reconstructed from the depth buffer. |

## Add a component

Create `BrightnessEffect.cs` in your project's `Code` folder.

```csharp
using Sandbox;
using Sandbox.Rendering;

public sealed class BrightnessEffect : BasePostProcess<BrightnessEffect>
{
    [Property, Range( -1, 1 )]
    public float Brightness { get; set; }

    private static readonly Material Effect =
        Material.FromShader( "shaders/postprocess/brightness.shader" );

    public override void Render()
    {
        float brightness = GetWeighted( x => x.Brightness );
        if ( brightness.AlmostEqual( 0.0f ) ) return;

        Attributes.Set( "Gain", 1.0f + brightness );
        var pass = BlitMode.WithBackbuffer( Effect, Stage.AfterPostProcess, 200 );
        Blit( pass, "Brightness" );
    }
}
```

Add **Brightness Effect** to a camera with post-processing enabled. Set **Brightness** to `-0.5` and the image should darken. At zero, the component skips the draw and the frame copy.

`GetWeighted` blends settings from the camera and active [post-process volumes](/rendering/post-processing/postprocessvolume.md). Set the shader's fields each time `Render` runs, since the component clears its attributes before building the effect.

`WithBackbuffer` copies the current image into `ColorBuffer` for `Scene` and `SceneColor`. The stage determines when the draw runs. Within a stage, lower order values run first. For an effect that doesn't sample the camera image, use `BlitMode.Simple` to skip the copy.
