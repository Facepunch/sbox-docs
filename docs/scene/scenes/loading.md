---
title: "Loading"
icon: "⏳"
created: 2026-04-11
updated: 2026-12-09
---

# Loading Scenes

There are a few different ways to load scenes. This is the same whether you're changing between scenes within your project, or if your game supports custom maps - these are usually just scenes.

:::info
"Map" can also mean Valve's Hammer maps (a `.vmap` compiled to `.vpk`). These are loaded into s&box scenes through a `MapInstance` component - see [Legacy Maps](#legacy-maps).
:::

A load takes a **target**, which can be any of:

| Target | Example |
|--------|---------|
| A scene | `"scenes/minimal.scene"` |
| A legacy map | `"maps/world.vpk"` (or `.vmap`) |
| A mounted scene | `"mount://gmod/maps/gm_construct.bsp.scene"` |
| A Workshop map | `"workshop://3848843448"` |

:::warning
The old way of working relied on games providing a `MapStartupScene`, which was expected to interpret `LaunchArguments.Map`, such as with a `MapInstance` configured to `UseMapFromLaunch`. This will be removed in the future.

Going forward, the engine loads all scene and map types directly into the scene in the same way. Games should use a [System Scene](/scene/scenes/system-scenes.md) (a scene additively loaded into every scene) for level-agnostic gameplay logic.
:::


# Changing Scene in Game

`Game.ChangeScene` is the way to change map in a game.

On the host it loads the map and brings every connected client along with it. Only the host can call it.

```csharp
// This is a blocking call, provided for legacy cases.
// You probably don't want to use this.
Game.ChangeScene( "scenes/level2.scene" );

// An awaitable version.
// This covers the whole load, from start to finish, and returns whether it was successful.
await Game.ChangeSceneAsync( "workshop://3848843448" );
```

Clients start loading the new map straight away, in parallel with the host, including downloading any Workshop content or mounting any required games. If a load fails, on the host or a client, they will be disconnected.

This is the same behaviour as changing map by `map {target}` in the console.

# Scene.Load

You can directly load into a `Scene` too. These only perform the load locally and don't affect other clients.

```csharp
// A synchronous load. Blocks until the scene is built. Components' OnLoad may still be running.
// (you probably don't want to use this in player-facing cases)
Scene.Load( "scenes/minimal.scene" );

// Start a load without waiting for it to complete.
// Use this when you want to smoothly load a different scene, with a nice loading screen throughout.
Scene.BeginLoad( options );

// or use the awaitable version.
// This covers the whole load, from start to finish, and returns whether it was successful.
bool loaded = await Scene.LoadAsync( "maps/world.vpk" );
```

Starting a new load takes over from one that's still running.
The interrupted `LoadAsync` throws `OperationCanceledException`, and `Load` returns false.

# SceneLoadOptions

Use `SceneLoadOptions` for anything beyond a plain target.

```csharp
var options = new SceneLoadOptions();
options.SetScene( "scenes/engine.scene" );  // a path, or "workshop://{id}"
options.SetScene( 3312345678 );            // or a Workshop ID
options.SetScene( mySceneFile );           // or a SceneFile
options.IsAdditive = true;                 // load on top of the current scene
options.ShowLoadingScreen = false;

Scene.Load( options );
```

| Property | Description |
|----------|-------------|
| `IsAdditive` | Load on top of the current scene instead of replacing it. |
| `ShowLoadingScreen` | Show the loading screen while loading. Always on for `Game.ChangeScene`. |
| `DeleteEverything` | Also delete objects marked `DontDelete`. |
| `Target` | What's being loaded. |

The load isn't complete until every component's [OnLoad](/scene/components/component-methods.md#onload-async) task completes, and a component can fail it.

# Legacy Maps

A `MapInstance` component loads a legacy map into the scene: geometry, physics and [map entities](/scene/maps/map-entities.md). Loading a `.vpk` target via the above methods creates one for you, but you can also add it to a GameObject yourself and set its map in the inspector, or by package ident or Workshop ID:

```csharp
var mapInstance = GetComponent<MapInstance>();
mapInstance.MapName = "facepunch.flatgrass";
```

Changing `MapName` at runtime unloads the current map and loads the new one. Disabling the component unloads it and cancels any load in progress. `UnloadMap()` alone leaves the component enabled, so it loads again on the next update.

```csharp
mapInstance.OnMapLoaded += () => Log.Info( $"Map bounds: {mapInstance.Bounds}" );
mapInstance.OnMapUnloaded += () => Log.Info( "Map was unloaded" );
```