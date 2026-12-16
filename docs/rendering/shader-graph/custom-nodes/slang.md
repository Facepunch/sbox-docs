---
title: "Custom Slang"
icon: "💻"
created: 2026-12-16
updated: 2026-12-16
---

# Custom Slang

Add **Custom Slang** when a small calculation is easier to express in code. The function signature defines the sockets. You can keep using regular nodes for textures, parameters and the rest of the material.

## Draw stripes

1. Press **Shift+A**, search for **Custom Slang** and add it.
2. Select the node. In Properties, replace the source with this function. Click outside the field to apply it.

```hlsl
float Stripes( float2 UV, float Count )
{
    return step( 0.5, frac( UV.x * Count ) );
}
```

3. Set **Count** to `8`. Leave **UV** disconnected to use the mesh coordinates.
4. Connect the result to **Albedo** on an Unlit surface. The function repeats the horizontal coordinate eight times and switches from black to white halfway through each repeat.

![The Stripes node, its Slang source and eight repeats on the preview plane.](../images/stripes.png)

For colored stripes, use the result as **Factor** on **Mix Color**. Set A and B to the two colors. Connect a named Float to **Count** to control the number of stripes in each material.

## Change the interface

Supply one function without preprocessor directives. Each argument becomes an input. The return value becomes the output. Use `float`, `float2`, `float3` or `float4` for each argument and the return type. Disconnect a wired input before removing it. **Check graph** in the status bar reports compilation problems.

To reuse the code and its surrounding nodes, [extract a function](/rendering/shader-graph/custom-nodes/creating-a-subgraph.md). If you want a permanent entry in the node picker, [declare a node in C#](/rendering/shader-graph/custom-nodes/c-shader-nodes.md).
