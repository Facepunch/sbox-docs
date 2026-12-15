---
title: "Explore the Engine"
icon: "🔍"
created: 2026-04-09
updated: 2026-12-15
---

# Explore the Engine

Open the project from [Your First Project](/getting-started/first-project.md). Its starting level, `scenes/minimal.scene`, is a [scene](/scene/scenes/index.md). The scene stores the objects in the level and the settings you give them in the editor.

## GameObjects

The camera, sun, ground plane and cubes in the Hierarchy are all [GameObjects](/scene/gameobject.md). Each has a position, rotation and scale. Move a cube with the editor's transform tools and watch its position change in the Inspector.

You can also drag one GameObject onto another in the Hierarchy to make it a child. Move the parent in the editor and its children move with it.

## Components

[Components](/scene/components/index.md) give each GameObject its behaviour. Select **Cube** and change the **Tint** on its **Model Renderer**. The cube changes colour, but its collision shape stays the same. The **Collider - Box** component controls that separately.

Try adding your **Jumping Cube** component to **Cube (1)**. Press **Play** and press **Jump**. Both cubes now respond to the same input. Each copy of the component finds the Rigidbody on its own GameObject.

## Try another project

The **Game - Player Controller** template includes examples of first-person, third-person and top-down controls. Create a separate project with that template and inspect the [Player Controller](/scene/components/reference/player-controller.md) to see how movement and camera settings fit together.

## Next steps

- [Scene Mapping](/editor/mapping/index.md) covers building a level in the scene editor.
- [Prefabs](/scene/prefabs/index.md) let you reuse a configured GameObject across scenes.
- [Loading scenes](/scene/scenes/loading.md) explains how to switch levels or load a Workshop map.
