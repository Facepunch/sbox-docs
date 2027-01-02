---
title: "Custom Slang"
icon: "💻"
created: 2026-12-16
updated: 2027-01-01
---

# Custom Slang

Use **Custom Slang** for a calculation that's easier to write than wire. The function's arguments become inputs. Edit the function in Properties and click outside the field to apply it.

## Draw stripes

Press **Shift+A**, add **Custom Slang** and replace its example with this function.

```hlsl
float Stripes( float2 UV, int Count )
{
    return step( 0.5, frac( UV.x * Count ) );
}
```

Set **Count** to `8`. An unwired `float2 UV` uses the mesh's primary UVs. Connect the result to **Albedo** on an Unlit surface and choose the preview plane. Each repeat turns white halfway across.

![The Stripes function creates UV and Count inputs. The plane shows eight black and white repeats.](../images/stripes.png)

To color the stripes, use the result as **Factor** on **Mix Color**. To control their number per material, connect a named Float to Count.

## Choose inputs and outputs

- Use `int`, `int2`, `int3`, `float`, `float2`, `float3`, `float4` or `bool` as inputs. For a texture, use `Texture2D`, `Texture3D`, `TextureCube` or `Texture2DArray` and connect the matching **Texture** socket.
- For one result, return `int` through `int3`, `float` through `float4` or `bool`. For named outputs, return `void` and write each `out` value. Disconnect a wire before removing its argument.

For example, this version gives you the mask and its inverse.

```hlsl
void StripeMasks( float2 UV, int Count, out float Light, out float Dark )
{
    Light = step( 0.5, frac( UV.x * Count ) );
    Dark = 1.0 - Light;
}
```

## Share code

Keep one function per node. You can overload a name with different argument types. If two nodes have the same name and argument types, keep their definitions identical or rename one. Changing just the return type won't distinguish them.

In surface and sky graphs, put shared helpers in a header. Place `#include "includes/patterns.slangh"` above the function. Use a path relative to Assets with forward slashes. Other preprocessor directives aren't supported in the node.

Use **Check graph** to catch errors. To share the wiring as well, [extract a function](/rendering/shader-graph/custom-nodes/creating-a-subgraph.md). To add a project-wide operation in code, [declare a C# node](/rendering/shader-graph/custom-nodes/c-shader-nodes.md).
