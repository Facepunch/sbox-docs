---
title: 'Sky Graphs'
icon: '🌅'
created: 2026-12-29
updated: 2026-12-29
---

# Sky Graphs

Use a sky graph to paint the background in every direction. The preview puts you inside the sky. Drag to look around.

## Make an evening sky

1. Choose **File > New Sky Graph** and save `Evening.shdrgrph` under `Assets/materials`.
2. Follow the existing wire from **Sky Direction** to **Sky Gradient**. The gradient's result already feeds **Sky Output → Color**.
3. Set **Zenith** to deep blue, **Horizon** to orange and **Ground** to dark purple. Try **Power** at `0.42`.

![Evening sky with a narrow orange horizon fading to violet. The three starter nodes are already connected.](./images/evening.png)

**Sky Direction** gives a unit vector from the camera into the sky. Its Z component is 1 overhead, 0 on the horizon and −1 below you. **Power** controls the transition. Increase it to spread the horizon color farther across the sky.

## Add a sun

Connect **Sky Direction** to **Sun Disk → Direction** as well. Set **Axis** to `(1, 0, 0.2)`, **Radius** to `3` and **Feather** to `0.5`. The last two values are in degrees.

Use **Mix Color** with the sky gradient in **A**, a bright warm color in **B** and the disk mask in **Factor**. Connect the result to **Sky Output → Color**. Look toward positive X, just above the horizon. The disk draws the sun. A directional light controls the shadows in your scene.

![Sky Direction also feeds Sun Disk. The disk selects warm yellow in Mix Color and appears just above the horizon.](./images/sun.png)

## Put it in your scene

Press **Ctrl+S**, then **File > Create Material**. Select the scene's **2D Skybox** component or add one. Assign the new `.vmat` to **Sky Material**. If you want several skies with the same design, connect named Color nodes to the gradient and change their values on each material.
