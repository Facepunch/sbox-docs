---
title: "System Scene"
icon: "⚙️"
created: 2026-12-09
updated: 2026-12-09
---

# System Scene

A System Scene is a scene that's additively loaded into every scene your game loads. This is the place for level-agnostic logic, such as a game manager, the camera, HUD, or networking setup.

By separating your gameplay logic from the level, you can ensure your game works on any scene, including scenes and maps from the Steam Workshop and from supported mountable games.

Configure the System Scene in **Project Settings → Game Setup → System Scene**.

## How it works

The System Scene is automatically loaded into every scene change (a non-additive load), including when entering play mode in the editor.

A scene can opt out by unchecking **Wants System Scene** in its inspector.
Use this for scenes that shouldn't have gameplay in them.

Only the System Scene's GameObjects are loaded. Its GameObjectSystem settings, navmesh, lightmaps, etc. are ignored.

## System Scene or GameObjectSystem?

A [GameObjectSystem](/scene/gameobjectsystem.md) is another place for level-agnostic logic. They differ in what they are and where they exist, and are better suited to different things:

| | System Scene | GameObjectSystem |
|---|---|---|
| What it is | GameObjects and components, built in the editor | A C# class, no GameObjects |
| Where it exists | Scenes your game loads, unless they opt out | Every scene, including editor and menu scenes |
| Good for | Things with a presence - HUD, camera, player spawner, prefabs | Logic that runs over the scene - managers, rules, per-frame work |