---
title: "Variables"
icon: "💾"
created: 2025-08-20
updated: 2026-12-15
---

# Variables

Use a named constant to let each material set its own value. Enable **Is Attribute** when you want to set that value from C# for a single draw.

## Constants

Add a node from **Constants**. If you leave **Name** empty, the compiler uses the value from the graph wherever the node is connected.

![The Constants menu in Shader Graph](./images/constants.png)

## Expose a material setting

Give a **Float** node a name such as `Intensity`. Connect it to the part of the graph you want to control. In this example, the graph multiplies the texture coordinates by `Intensity` to change the tiling.

![A Float named Intensity connected to a Multiply node](./images/giving-a-float-constant-the-name-intensity.png)

You can also choose where the control appears. Set **UI → Group → Name** to `Glow` on a Float that controls emission, then save the graph. Select a material using that shader and expand **Glow** on the Inspector's **Properties** tab.

![The Intensity slider in the Glow group of a material using the generated shader](./images/how-the-variable-appears-in-the-material-editor.png)

## Set a value from code

Enable **Is Attribute** on the named node. The value now comes from [render attributes](/rendering/shaders/attributes-and-variables.md) and the material control disappears. For a `ModelRenderer` using the graph, set the value by name.

```csharp
renderer.Attributes.Set( "Intensity", 0.75f );
```
