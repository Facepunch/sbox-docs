---
title: "Creating Terrain"
icon: "📄"
created: 2024-07-18
updated: 2026-12-15
---

# Creating Terrain

To add Terrain to your Scene, right click in the Hierarchy and select 3D Object → Terrain from the menu.
The Terrain inspector creates a blank Terrain asset for you, which you can edit straight away or swap for an existing Terrain asset.


![](./images/creating-terrain.png)

## Create New Terrain

Once you've created a Terrain GameObject it comes with a blank Terrain asset which stores all the height maps, control maps, materials, etc. It is embedded in the scene by default, but a saved `.terrain` asset can be reused across multiple scenes.

In the inspector window with the Terrain GameObject selected you can set how large you want your terrain to be under the **Settings** tab.

| Setting | What it controls |
| --- | --- |
| **Resolution** | The heightmap dimensions, from 256 × 256 to 8192 × 8192. The default is 512 × 512. Changing the resolution resamples the existing terrain. |
| **Terrain Size** | The width and length in inches. The default is 20,000. A larger terrain at the same resolution spreads the samples farther apart. |
| **Terrain Height** | The maximum height in inches. The default is 10,000. A larger range gives you less precision for small height changes. |

Doubling the resolution in both directions uses four times as much memory. The heightmap and control map together take about 24 MiB at 2048 × 2048, 96 MiB at 4096 × 4096 and 384 MiB at 8192 × 8192.

![Create New Terrain - Terrain Inspector](./images/create-new-terrain-terrain-inspector.png)

## Link Existing Terrain

If you already have a terrain created in one scene that you want to reuse you can either drag the terrain asset in to automatically create the object, or assign the existing Terrain asset to the **Storage** property of the Terrain component.
