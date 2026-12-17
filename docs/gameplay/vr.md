---
title: "VR"
icon: "🥽"
created: 2024-01-29
updated: 2026-03-16
---

# VR

# Enabling VR

**Editor:** Launch the editor with the launch parameter `-vr`.

**Game:** Launch the game with the launch parameter `-vr`.

# Components

![](./images/components.png)

* **VR Anchor**: locks the player's playspace to a GameObject's transform
* **VR Tracked Object**: moves a GameObject's transform to a tracked device, e.g. a controller or headset
* **VR Hand**: matches the animgraph for a hand model with SteamVR's skeletal inputs

# Example Setup

An example setup is available on [sbox-scenestaging](https://github.com/Facepunch/sbox-scenestaging) under the `test.vr` scene.

Here's a basic explanation of the different parts you'll come across.

## Anchor

The anchor represents the center of the player's playspace.

If you want your player to be able to move around, add the "VR Anchor" component to the same GameObject that you're using for your player. This will move the virtual playspace along with it.

## Camera

### Rendering

The Target Eye represents the eye(s) that the camera can render to. A basic VR setup should have both Left and Right eye targets in order to display properly inside the headset.

![Click on this dropdown and check LeftEye and RightEye](./images/click-on-this-dropdown-and-check-lefteye-and-righteye.png)

### Tracking

A basic VR setup should also have a VR Tracked Object component on the camera, set up with the Head pose source, in order for the camera to follow the player's head movements.

![](./images/tracking.png)

## Input

### Tracking

On any object you want to track the player's controllers, add a VR Tracked Object component for the object you want to track.

For example, this component will make the GameObject it's attached to follow the player's left controller:

![](./images/tracking-1.png)

# API

Here's a basic overview of the VR C# API:

## Input

Get controller values

```csharp
// Get left hand controller grip
var grip = Input.VR.LeftHand.Grip.Value;

// Check if the player is pulling the trigger a bit
if ( Input.VR.LeftHand.Trigger.Value > 0.5f )
{
  Log.Trace( "Shoot!" );
  
  // Vibrate the controller
  Input.VR.LeftHand.TriggerHapticVibration( duration: 0.5f, frequency: 10, amplitude: 1.0f );
}
```

## Check if the player is running in VR

```csharp
if ( Game.IsRunningInVR )
{
   Log.Info( "I am running the game in VR!" );
}
```
