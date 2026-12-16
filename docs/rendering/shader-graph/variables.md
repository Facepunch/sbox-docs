---
title: "Parameters and the Blackboard"
icon: "🎛️"
created: 2025-08-20
updated: 2026-12-16
---

# Parameters and the Blackboard

Expose a value once, then use it in several places. For example, name the Float in the [checker graph](/rendering/shader-graph/getting-started.md) **Tiles** and the two colors **Warm Color** and **Cool Color**. All three now appear in the Blackboard.

![In the checker graph, the Blackboard lists Cool Color, Tiles and Warm Color.](./images/blackboard.png)

## Expose a material setting

1. Add a **Float**, set it to `0.5` and connect it to **Roughness** on a Lit surface.
2. In Properties enter `Finish` in **Name** and press **Enter**. Leave **Render attribute** off.
3. Choose **File > Create Material**. Change **Finish** on the material. A second material using the same graph can have a different finish.

You can also name colors, vectors, textures, booleans and branches. Clear the parameter name to remove the binding. **F2** only changes the card's title. Use distinct names even after removing spaces and punctuation. For example, `Edge Tint` and `EdgeTint` can resolve to the same binding.

Use the material group and priority to organize related controls in the material inspector. Grouping parameters here is separate from [grouping nodes on the canvas](/rendering/shader-graph/custom-nodes/groups.md).

## Reuse a parameter

Open **View > Blackboard** or click the sliders beside Find. Filter by name, binding key or group. The Blackboard includes declarations inside nested groups.

- **Add** creates a declaration at the current level. In a function, create public inputs at the root.
- Click a parameter to locate and edit it. Drag its name onto the canvas or click the link button to place a reference. Double-click the reference to jump back.
- Rename the declaration and its references follow. Duplicate the declaration to make an independent parameter. Duplicate it together with its references to redirect the copies.
- To delete a declaration, delete its references first or select them together.

A [texture reference](/rendering/shader-graph/textures.md) shares the image but has its own sampling settings. A function input already has a socket you can wire to several destinations.

## Choose a switch

Use **Boolean** for a checkbox. Connect it to **Select** to choose between two values. Zero chooses the false input. A named **Branch** exposes a switch in place of its comparison. Clear the name to use the comparison again.

On a surface graph, a named Boolean or Branch with **Render attribute** off offers **Switch Mode**.

| Mode | Use it when |
|---|---|
| Dynamic | The choice changes often. The shader receives the value at runtime. |
| Static | Materials choose between expensive alternatives that rarely change. The renderer can specialize the pixel pipeline for each choice. |

Each independent static switch can double the number of combinations. Three switches can produce eight combinations per pixel pass. Check **View > Shader Statistics** before adding more. The editing preview uses a live switch in both cases.

## Supply a value from code

Enable **Render attribute** when game code should supply the value. Match the binding name and type. For example, expose a Float as `Weathering` and set it on a model renderer from your component.

```csharp
[Property] public ModelRenderer Renderer { get; set; }

protected override void OnStart()
{
    Renderer.Attributes.Set( "Weathering", 0.75f );
}
```

Assign the renderer in the Inspector and give it a material using the shader. For values that only vary between materials, leave **Render attribute** off and edit the material directly.
