---
title: "Parameters and the Blackboard"
icon: "🎛️"
created: 2025-08-20
updated: 2026-12-29
---

# Parameters and the Blackboard

A named value lets you change the look of a material without editing the graph. In the [checker example](/rendering/shader-graph/getting-started.md), **Tiles** controls the scale while **Warm Color** and **Cool Color** control the palette.

![The checker graph with all three parameters in the Blackboard, beside the Properties tab.](./images/blackboard.png)

## Expose a control

1. Add a **Float** set to `0.5` and connect it to **Roughness** on a Lit surface.
2. In Properties enter `Finish` in **Name**, press **Enter** and leave **Render attribute** off. Choose a slider and set its range to 0–1.
3. Choose **File > Create Material**. Select the material in the Asset Browser and adjust **Finish** in the Inspector.

The graph value is the default. A material can override it. **F2** changes a card title only. For distinct parameters, choose names that stay different after removing spaces and punctuation.

## Organize and reuse parameters

Open **View > Blackboard**. Filter by name, binding key or group. Click a row to find its node, even inside a group.

- **Add** creates a parameter. Set **Group** in Properties to put related controls together in the material inspector.
- Drag rows to reorder controls or move them between groups. Drag a group heading to reorder whole sections. These are material settings, separate from [groups on the canvas](/rendering/shader-graph/custom-nodes/groups.md).
- Drag a name onto the canvas or click its link button for another use of the same value. Double-click that reference to find the original. Renames follow through.
- Copy and paste a declaration in the same graph to share it. Use **Ctrl+D** for a separate parameter. Duplicate the declaration together with its references to redirect the copies.
- To remove a parameter, delete its references first or select them together.

A [texture reference](/rendering/shader-graph/textures.md) shares the image and can use different UVs and sampling settings.

## Offer two choices

Connect a **Boolean** to **Select** for a checkbox. Zero chooses the false input. A named **Branch** exposes a switch in place of its comparison. Clear the name to use the comparison again.

For a named Boolean or Branch on a surface, leave **Render attribute** off to choose **Switch Mode**. Use **Dynamic** for a value that changes often. Use **Static** for expensive alternatives that rarely change. The renderer can optimize away the unused branch, but three independent static choices can require eight pixel pipelines. Check **View > Shader Statistics**.

## Offer a dropdown with Multi Switch

Start a fresh Lit surface for a material with Gloss, Satin and Matte finishes.

1. Add **Multi Switch**. In Properties enter `Finish` as its parameter name. Rename inputs A, B and C to `Gloss`, `Satin` and `Matte`.
2. Connect three Floats set to `0.13`, `0.48` and `0.92`. Connect **Result** to Roughness.
3. Pick the default on the node. Save and choose a finish on the material.

![Gloss, Satin and Matte select different roughness values. The default is Gloss.](./images/switch.png)

Use 2 to 16 uniquely named inputs. Drag the handles to reorder rows without rewiring. **Graph Default** follows later default changes. A specific material choice stays fixed. Leave the node unnamed to choose the value in the graph alone.

## Supply a value from code

Enable **Render attribute** for a per-object value. For example, expose a Float as `Weathering`. Assign a model renderer using the material to this component's **Renderer** property.

```csharp
[Property] public ModelRenderer Renderer { get; set; }

protected override void OnStart()
{
    Renderer.Attributes.Set( "Weathering", 0.75f );
}
```

Match the name and value type exactly. For camera effects, set attributes on the [post-process pass](/rendering/shader-graph/post-processing.md).
