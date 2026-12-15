---
title: "Your First Project"
icon: "🚀"
created: 2026-04-09
updated: 2026-12-15
---

# Your First Project

Make a cube jump when you press a button. You'll use a physics object from the starter scene and add one C# component.

## Create a game

Open the [s&box editor](/getting-started/installation.md), choose **New Project** and select **Game - Empty**. Give your game a title, choose a location and click **Create**.

![Game - Empty selected in the project window](./images/creating-a-project.png)

Open `scenes/minimal.scene` in the Asset Browser if it isn't already open. Select **Cube** in the Hierarchy and look at its components in the Inspector.

- **Model Renderer** draws the cube.
- **Collider - Box** gives it a collision shape.
- **Rigid Body** lets gravity act on it.

## Make the cube jump

Create `JumpingCube.cs` in your project's `Code` folder and save the following code.

```csharp
using Sandbox;

public sealed class JumpingCube : Component
{
    protected override void OnUpdate()
    {
        if ( !Input.Pressed( "Jump" ) )
            return;

        var body = GameObject.GetComponent<Rigidbody>();
        if ( body.IsValid() )
            body.ApplyImpulse( Vector3.Up * body.Mass * 250f );
    }
}
```

Select **Cube** again, click **Add Component** and search for **Jumping Cube**. Add it and save the scene.

## Try it

Press **Play**, click inside the game view and press **Jump** (Space by default). The cube should pop up and fall back onto the plane. Each press gives it another push, even in midair.

`OnUpdate` runs every frame. [Input.Pressed](/gameplay/input/index.md) returns true once per press. Multiplying the impulse by the body's mass gives heavy and light cubes the same change in speed.

While the game is running, change `250f` to `350f` and save the file. Let the cube land, then press Jump again. It should go higher. That's [hotloading](/code/advanced-topics/hotloading.md).

Next, [explore the scene](/getting-started/explore-engine.md) and try the component on another object.
