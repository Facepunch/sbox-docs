---
title: "Tonemapping"
icon: "☀️"
created: 2025-06-10
updated: 2026-12-15
---

# Tonemapping

Tonemapping converts high dynamic range (HDR) scene colours into a range your display can show. Run a post-processing effect before tonemapping if it needs the full brightness range, or afterwards to work with the result.

Add **Tone Mapping** to the GameObject with your camera. Choose a **Mode** to change how highlights and shadows appear.

## Properties

* **Mode** selects a built-in curve. The default is **Hable Filmic**.
* **Exposure Method** selects RGB or luminance for Hable Filmic.
* **Curve Material** lets a custom material map HDR colours to display-linear colours in place of the built-in curve.
* **Auto Exposure**
  * **Auto Exposure Enabled**: toggles automatic exposure adaptation.
  * **Minimum Exposure**: lower bound for exposure when auto exposure is active.
  * **Maximum Exposure**: upper bound for exposure when auto exposure is active.
  * **Exposure Compensation**: offset applied on top of the calculated exposure.
  * **Rate**: speed at which exposure adapts to scene brightness changes.

## Modes

### Hable Filmic

![Hable Filmic on Construct with default exposure settings](./images/hable-filmic-on-construct-with-default-exposure-settings.png)

Preserves detail in shadows and gives bright areas a softer appearance than ACES.

### ACES

![ACES on Construct with default exposure settings](./images/aces-on-construct-with-default-exposure-settings.png)

Filmic, very punchy, and has very high levels of contrast.

### Reinhard-Jodie

![Reinhard-Jodie on Construct with default exposure settings](./images/reinhard-jodie-on-construct-with-default-exposure-settings.png)

Low contrast, but good for most environments.

### Linear

![Linear on Construct with default exposure settings](./images/linear-on-construct-with-default-exposure-settings.png)

Unbiased and only applies exposure.

### AgX

![AgX on Construct with default exposure settings](./images/agx-on-construct-with-default-exposure-settings.png)

The same tonemapper used by Blender. Similar saturation and detail to ACES, but lifts darker areas slightly more. Great for outdoor areas.
