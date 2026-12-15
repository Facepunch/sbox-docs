---
title: "Command Lists"
icon: "📋"
created: 2024-12-08
updated: 2026-12-15
---

# Command Lists

A `Sandbox.Rendering.CommandList` records commands for the renderer to replay in order. Attach it to a camera to run those commands each frame at a chosen `Stage`.

## Draw a full-screen effect

This component uses the [brightness shader](/rendering/post-processing/creating-postprocesses.md) directly. Put it on the same GameObject as a camera. The list captures the current frame, sets `Gain` and draws the result at half brightness.

```csharp
using Sandbox;
using Sandbox.Rendering;

public sealed class DimCamera : Component
{
    [RequireComponent] public CameraComponent Camera { get; set; }
    private CommandList commands;

    protected override void OnEnabled()
    {
        var effect = Material.FromShader( "shaders/postprocess/brightness.shader" );
        commands = new CommandList( "Dim Camera" );
        commands.Attributes.GrabFrameTexture( "ColorBuffer" );
        commands.Attributes.Set( "Gain", 0.5f );
        commands.Blit( effect );

        Camera.AddCommandList( commands, Stage.AfterPostProcess );
    }

    protected override void OnDisabled()
    {
        Camera.RemoveCommandList( commands );
        commands = null;
    }
}
```

The frame copy happens when the list runs, so the shader sees the latest image. The value `0.5f` was recorded when you built the list. To change recorded commands, call `Reset()` on the list and record the new commands. Remove the list when you're finished to stop it running.

## Choose a stage

| Stage | When to use it |
| --- | --- |
| `AfterDepthPrepass` | Work that needs the scene depth early. |
| `AfterOpaque`, `AfterSkybox`, `AfterTransparent`, `AfterViewmodel` | Draw after a particular part of the scene. |
| `BeforePostProcess` | Include your draw in the camera's post-processing. |
| `Tonemapping` | Run a tonemapping pass. |
| `EarlyUI` | Draw screen UI that should receive effects scheduled at `AfterPostProcess`. |
| `AfterPostProcess` | Draw over the processed scene before regular UI. |
| `UI`, `AfterUI` | Draw with the screen UI or over it. |

Pass an optional third argument to `AddCommandList` to order lists within the same stage. Lower numbers run first. Equal values keep registration order.

## Profile part of a list

The list name appears in the GPU profiler. For a more detailed breakdown, create a `ProfilingSampler` once and wrap the commands you want to measure in `using ( commands.ProfileScope( sampler ) )`. You can nest scopes.
