---
title: "Game Project"
icon: "🕹️"
created: 2024-10-03
updated: 2026-12-09
---

# Game Project

A game project is the base level of project. It contains a game.

# Startup

The game project generally defines a startup scene in its project settings. This scene is usually loaded first - before any other scene. 

Depending on the game you're making, you might want an intro or menu scene. You can set the startup scene to your menu scene, and have your menu load your main game scene after the user chooses to play.

It's totally valid to not have a menu or intro scene though, and just jump straight into the game.


# Maps

If your game is capable of loading maps then that map is loaded instead of your startup scene. None of your game stuff is in that map, so you need your UI and game managers to come with it.

Put them in a [System Scene](/scene/scenes/system-scenes.md). It's loaded into every scene, so your game works on any map. Code-only logic can also go in a [GameObjectSystem](/scene/gameobjectsystem.md), which every scene has. See [Loading Maps](/scene/scenes/loading.md) for how maps are loaded.
