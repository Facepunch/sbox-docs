---
title: "Scenes"
icon: "🌍"
created: 2023-10-26
updated: 2026-12-09
---

# Scenes

A scene is a collection of [GameObjects](/scene/gameobject.md).

# Getting the Current Scene

To get the current scene you can use the `Scene` accessor on any GameObject, Component, or Panel. You can also access it via the static `Game.ActiveScene`.

To load or change scene, see [Loading Maps](/scene/scenes/loading.md).

# Directory

All scenes have a GameObject Directory. This holds all the GameObjects in the scene indexed by guid, and enforces that every object's guid is unique.

This also allows fast object lookups if you know the guid of the object.

```csharp
var obj = Scene.Directory.FindByGuid( guid );
```

# GetAll / Get

The scene also holds a fast lookup index of every component. This allows you to quickly get every component of a certain type without having to keep your own lists, or iterate the entire scene.

```csharp
// Tint all models a random colour
foreach ( var model in Scene.GetAll<ModelRenderer>() )
{
	model.Tint = Color.Random;
}

// Grab your singleton
var game = Scene.Get<GameManager>();
```
