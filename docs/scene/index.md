---
title: "Scene"
icon: "🪑"
created: 2023-11-14
updated: 2026-12-15
---

# Scene

A scene describes a game world. Place GameObjects in it and add components to give them behaviour. The editor saves the hierarchy and component settings as JSON in a `.scene` file.

## [Scenes](/scene/scenes/index.md)

Find the current scene, look up objects by ID and switch levels at runtime.

## [GameObjects](/scene/gameobject.md)

A scene contains GameObjects: world objects with a position, rotation, and scale. They can be arranged in a hierarchy so children move relative to their parents.

## [Components](/scene/components/index.md)

Add built-in components such as `ModelRenderer` and `BoxCollider`, or write your own in C#.

## [GameObjectSystem](/scene/gameobjectsystem.md)

Systems that operate on GameObjects across an entire scene, useful for game managers and global logic.

## [Prefabs](/scene/prefabs/index.md)

Reusable GameObject templates that can be instantiated at runtime or placed in scenes. Supports instance overrides and nested prefabs.
