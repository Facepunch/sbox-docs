---
title: "Parameters and Attributes"
icon: "📥"
created: 2024-12-07
updated: 2026-12-15
---

# Parameters and Attributes

A painted wall and a painted door can share a material. Store the paint's roughness on the material. If only the door should flash when selected, pass the flash strength on the door's renderer.

## Material parameters

Declare fields inside your `ISurface` struct. The initializer sets the default. Numeric fields start at zero if you omit it. Use literals such as `0.5`, `true` or `float3( 1, 0.5, 0 )`. Do calculations in `Evaluate`.

```slang
[Group( "Paint" ), Color] float3 Tint = 1;
[Group( "Paint" ), Range( 0, 1 )] float Roughness = 0.4;
[Group( "Detail" ), Feature] bool UseDetail;
[Group( "Detail" ), ShowIf( UseDetail )] float DetailScale = 2;
```

| Attribute | Effect |
| --- | --- |
| `[Group( "Paint" )]` | Shows a value in the **Paint** group in the Inspector. A value without a group stays hidden. |
| `[Group( "Paint", 10, 20 )]` | Orders the group, then the item within it. |
| `[Color]` | Shows a color picker for a `float3`. |
| `[Range( min, max )]` | Sets the control's range. Clamp calculations in the shader if they can exceed it. |
| `[Feature]` | Exposes a boolean or integer material feature. `UseDetail` is saved as `F_USE_DETAIL`. |
| `[ShowIf( UseDetail )]` | Shows a control only when the feature is enabled. |
| `[When( UseDetail )]` | Includes a texture and its source inputs only when enabled. |
| `[ParameterKey( "Tint" )]` | Keeps the saved key for `Tint` if you rename the field. |

A surface can branch on a feature like any other field. Add `[Specialize]` to a boolean or integer when the compiler should optimize for each value. Reserve this for a few switches that remove substantial work. Each additional combination can require another pipeline.

## Set a material from C#

The editor generates a class for each project surface in the `Surfaces` namespace under your project's root namespace. The struct name determines the class name. Each material parameter becomes a property.

With the [Paint shader](/rendering/shaders/getting-started.md) and a project namespace of `Sandbox`, you can create a material and assign it to a `ModelRenderer`. Here `texture` is a `Texture` you've loaded.

```csharp
var paint = new Sandbox.Surfaces.Paint
{
    Color = texture,
    Tint = new Vector3( 1, 0.4f, 0.1f ),
    Roughness = 0.2f
};

renderer.MaterialOverride = paint;
```

The wrapper converts to `Material`. You can also wrap an existing material with `new Sandbox.Surfaces.Paint( material )`. Both of these lines change the same value, so any renderer sharing the material sees the change.

```csharp
paint.Roughness = 0.8f;
paint.Material.Set( "Roughness", 0.8f );
```

## Set a value per renderer

Bind a render attribute by name. Here `Flash` defaults to zero when a draw doesn't supply it. It stays out of the saved material.

```slang
import sbox.surface.v1;

[Attribute( "Flash" )] float Flash = 0;

public struct HighlightPaint : ISurface
{
    [Group( "Paint" ), Color] float3 Tint = 1;

    public void Evaluate( SurfaceInput i, inout SurfaceOutput o )
    {
        o.Albedo = Tint * i.VertexTint.rgb;
        o.Emission = float3( 1, 0.3, 0 ) * Flash;
    }
}
```

On a renderer using this shader, set the matching name from C#. Set it back to zero to turn the highlight off.

```csharp
renderer.Attributes.Set( "Flash", 1.0f );
```

Renderer attributes are runtime values. Set them again when you recreate the renderer. For a [compute dispatch](/rendering/shaders/compute.md) or [post-process effect](/rendering/post-processing/creating-postprocesses.md), use the attributes on that dispatch or effect.
