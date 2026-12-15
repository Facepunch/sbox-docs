---
title: "Cloud Assets"
icon: "☁️"
created: 2024-12-17
updated: 2026-12-15
---

# Cloud Assets

You can reference an individual model, material or sound from sbox.game in the editor or from C#. For an editable folder of source files, use the [Asset Workshop](/assets/asset-workshop.md).

## In the editor

Drag a model or material from the Cloud Browser into your scene. The editor downloads and caches the files it needs.

![Dragging models and materials from the Cloud Browser into a scene](./images/using-the-cloud-browser-to-add-different-models-materials-to.mp4)

Expose a property on a component or GameResource to choose a local or cloud asset in the Inspector.

```csharp
[Property] public Model MyModel { get; set; }
```

## Include an asset at compile time

If you know the asset's identifier when writing the code, pass a string literal to `Cloud.Model`.

```csharp
var model = Cloud.Model( "facepunch.box" );
```

The compiler downloads the asset and your package ships with that copy. If the creator updates the model, you'll need to rebuild and republish to ship the change.

## Load an asset at runtime

If a player chooses a model at runtime, pass its package identifier to `Cloud.Load<Model>` in an async method. This downloads and mounts the package and loads its primary asset.

```csharp
var model = await Cloud.Load<Model>( packageIdent );
if ( model is null )
    return;

renderer.Model = model;
```

Here `renderer` is a `ModelRenderer`. The load can return `null` if the package is unavailable or doesn't contain a model.
