---
title: "Post Processing"
icon: "📷"
created: 2026-12-16
updated: 2026-12-29
---

# Post Processing

A post-process graph changes the picture rendered by the camera. Start with **File > New Post-Process Graph** for a blank effect, or follow this example to tint the scene.

## Make a screen tint

1. Choose **File > New From Template > Screen Tint** and save as `Assets/shaders/screen_tint.shdrgrph`.
2. Follow **Scene Color** into **Multiply**. The other input is a named Color called **Tint**. The result goes to **Color** on the graph output.
3. Set Tint to white for an unchanged image, then lower the red and green components for a cool blue cast. Click empty space to inspect **Color** and **Alpha**. **Show source** finds the node connected to each.
4. Press **Ctrl+S**. The component below loads the generated `shaders/screen_tint.shader`.

![Screen Tint multiplies the camera color by Tint and previews the effect on a scene.](./images/screen-tint.png)

Double-click **Scene Color** to see the original image. Switch back to **Graph output** to inspect the tint. Use **Compare with Current Frame** in the preview menu to judge a subtle change.

## Run it on a camera

The generated shader needs a camera pass to run in a scene. Create `Code/ScreenTint.cs` in your project. If you saved the graph elsewhere, change the shader path below.

```csharp
using Sandbox;
using Sandbox.Rendering;

public sealed class ScreenTint : BasePostProcess<ScreenTint>
{
    [Property] public Color Tint { get; set; } = new Color( 0.4f, 0.7f, 1.0f );

    private static readonly Material Effect =
        Material.FromShader( "shaders/screen_tint.shader" );

    public override void Render()
    {
        Attributes.Set( "Tint", Tint );
        var pass = BlitMode.WithBackbuffer( Effect, Stage.AfterPostProcess, 200 );
        Blit( pass, "Screen Tint" );
    }
}
```

Add **Screen Tint** to a camera with post-processing enabled. Change Tint on the component. Named post-process values become shader attributes. Set them each time **Render** runs. **WithBackbuffer** supplies the camera image used by Scene Color.

For effect order and blending settings across volumes, see [Creating Post Processes](/rendering/post-processing/creating-postprocesses.md).

## Sample a different part of the screen

Connect a coordinate operation such as **Twirl**, **Lens Distortion** or **Pixelate** to **Scene Color → Coords**. Distort the coordinates before reading the image. **Scene Blur**, **Scene Sharpen**, **Scene Edges** and **Chromatic Aberration** each sample the original scene.

| Screen Coordinate mode | Meaning |
|---|---|
| UV | Top left is (0, 0) and bottom right is (1, 1). |
| Center | Each axis goes from −1 to 1 with the origin in the center. |
| Tiled | Repeating squares keep their proportions as the view changes shape. |
| Pixel | Positions are measured in render-target pixels. |

For a projective **Screen Position → Raw** value, divide XY by its own W to recover viewport UVs.

## Read depth

Leave **Depth → Pixel Position** empty for the current pixel. To sample next door, add a pixel offset to **Screen Coordinate** in Pixel mode. **Raw** reads the depth buffer directly. **Eye** measures distance along the camera's forward axis in world units. **Linear 0–1** normalizes that distance by the far plane.
