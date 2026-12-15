---
title: "Getting Started"
icon: "🆕"
created: 2026-01-13
updated: 2026-12-15
---

# Getting Started

Make a painted surface with a texture, a tint and a roughness slider. You can reuse the same shader for glossy and matte paint by saving two materials with different settings.

![Three blue paint samples with progressively broader highlights](./images/paint-roughness.png)

From left to right, these spheres use the same color texture and tint with roughness set to 0.16, 0.4 and 0.85.

## Create the shader

In the Asset Browser, open or create the `shaders` folder under your project's `Assets`. Right-click and choose **Shader → Standard Material Shader**. Name it `paint.shader` and replace its contents with the following code.

```slang
import sbox.surface.v1;

public struct Paint : ISurface
{
    [Group( "Paint" ), Opacity] Texture2D Color;
    [Group( "Paint" ), Color] float3 Tint = 1;
    [Group( "Paint" ), Range( 0, 1 )] float Roughness = 0.4;

    public void Evaluate( SurfaceInput i, inout SurfaceOutput o )
    {
        float4 texel = i.Sample( Color, i.Uv );
        o.Albedo = texel.rgb * Tint * i.VertexTint.rgb;
        o.Roughness = Roughness;
        o.Opacity = texel.a;
    }
}
```

`Paint` implements `ISurface`. Its fields are the material's settings. For each pixel, `Evaluate` samples the color texture at the mesh UVs, multiplies it by the material and object tints, then writes the result to `o`. The engine supplies defaults for everything you leave alone.

## Try it on a model

1. Save the shader. The editor compiles it and writes `paint.shader_c` beside the source. Edit the `.shader` file for subsequent changes.
2. Right-click `paint.shader` in the Asset Browser and choose **Create Material**. Save it as `blue_paint.vmat`.
3. Select the material to open it in the **Inspector**. Under **Properties**, the shader picker at the top should show `shaders/paint.shader`. You can also use this picker to change the shader on an existing material.
4. Expand **Paint**. Drop a texture into **Color**, pick a **Tint** and save with **Ctrl+S**.

![Paint properties in the Inspector with a blue tint and roughness set to 0.4](./images/paint-properties.png)

Drop the material onto a model in a lit scene. With the material selected, slide **Roughness** towards 0 for a sharper highlight or towards 1 for a broader one. Edits appear on every object that uses the material. Save when you're happy with the result.

To see just the tinted texture, add `o.Unlit = true;` inside `Evaluate` and save. The editor recompiles the shader when the source or a dependency changes. Remove that line to restore the lighting.

This material is opaque. To cut holes or blend the paint over the background, choose a [render state](/rendering/shaders/render-states.md) that uses `o.Opacity`.

## Editing in VS Code

Open the project folder in VS Code and install the recommended [Slang extension](https://marketplace.visualstudio.com/items?itemName=shader-slang.slang-language-extension). s&box configures the `.shader` file association and the engine and project shader search paths. If the editor opens the file as ShaderLab, switch the language mode to **Slang**.

## Upgrading an existing shader

Right-click an older shader in the Asset Browser and choose **Upgrade to Slang**. The editor keeps the asset path, saves the original as `.shader.legacy` and checks that the converted shader compiles. If compilation fails, it restores the original.

The converter preserves the existing stages where it can. Check the upgrade report and any `// compat:` notes for dropped functionality, including geometry or tessellation stages. To use the surface API shown here, start from a material template and move the surface calculations into `Evaluate`.
