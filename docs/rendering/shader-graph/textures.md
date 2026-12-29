---
title: "Textures and UVs"
icon: "🖼️"
created: 2026-12-16
updated: 2026-12-29
---

# Textures and UVs

Drag an image from the Asset Browser onto the canvas. Shader Graph creates a sampler and detects cubemaps automatically. Drop several images together to add them in one undo step.

## Put an image on a mesh

1. Start with **File > New From Template > Textured Surface**. Select the **BaseColor** texture.
2. Click **Image** in Properties to browse project or package textures. You can also paste a path. A mounted game texture (`mount://`) cannot be compiled into a material. Right-click the field to copy its path or clear it. The image takes precedence over **Default color**.
3. Follow the top output (**Result**) to **Albedo**. This is the sampled color. The **Texture** output passes the image itself to a compatible socket.
4. For tiling, multiply **UV0** by a Float set to `4`. Wire the product into the sampler's coordinates and use wrapping on both axes. One UV tile should now contain four repeats in each direction.

![BaseColor samples a baked checker texture. Its node preview shows the tile and the main preview shows it on a lit sphere.](./images/texture.png)

To recreate this example, [bake the checker pattern](/rendering/shader-graph/preview.md#bake-a-png) from Getting Started, then select the PNG for **BaseColor**. Choose **Linear** for this baked image and right-click the sampler to enable **Show Node Preview**.

Give the image a **Name** to let a material choose another image. Drag that entry from the [Blackboard](/rendering/shader-graph/variables.md) to sample it again with a different scale or filter. Both reads share one binding.

## Choose the sampling settings

| Setting | What it changes |
|---|---|
| Color Space | Use **sRGB** for color images. Choose **Linear** for numeric data such as roughness, masks and encoded normals. |
| Filter | Controls interpolation between texels and at a distance. Try point filtering for pixel art or anisotropic filtering for a floor seen at an angle. |
| Address U / V | Controls sampling outside 0–1. Wrap repeats, clamp extends the edge and mirror reverses each repeat. Volumes also have a W axis. |
| Image Format | Affects built texture storage. Choose compression with the detail and alpha requirements of the image in mind. |
| Processor | Applies processing when the texture is built. Leave it on Automatic unless your source data needs a specific conversion. |

## Read a packed texture

If one image stores occlusion in red, roughness in green and metalness in blue, set **Color Space** to **Linear**. Connect **R** to Ambient Occlusion, **G** to Roughness and **B** to Metalness. Double-click a channel to check it. The packing order depends on the image.

For several channels together, connect **Result** to **Component Mask** and choose **XY** for red and green. Use **Swizzle Vector** to change the order.

## Read a normal map

Sample the normal map as linear data. Connect its RGB value to **Transform Normal** and enable decoding. Choose tangent space for a tangent-space map and tangent-space output for the surface. Feed the result through **Normal Strength** into **Surface Output → Normal**.

A strength of `0` flattens the relief, `1` keeps it and higher values exaggerate it. Check the result under lighting. For a screen effect without a mesh, use **Decode Normal** to unpack an RGB sample.

## Pass a texture to a function

Inside a [function](/rendering/shader-graph/custom-nodes/creating-a-subgraph.md), name a 2D texture or cubemap and choose **Texture Source**.

| Source | How the function finds its image |
|---|---|
| Local | Keeps the image private to the function. |
| Input | Adds a socket to each call. Connect the matching sampler's **Texture** output in the calling graph. Leave the socket empty to use the local image. |
| Caller | Looks up a texture of the same dimension and binding name on the top-level material. All calls share it. Update both names if you rename the binding. |

The function controls the coordinates and sampler settings. Its local image also supplies the standalone preview and the fallback for a missing caller binding.

## Arrays and volumes

**Texture Array** samples a 2D array with UVs and a zero-based **Slice**. References can choose different slices. **Volume Texture** takes UVW coordinates. By default it uses the mesh UVs halfway through the volume. Supply the actual array or volume as a named render attribute from game code. A preview image or color can stand in for it while editing.

See [Recipes](/rendering/shader-graph/recipes.md) for flipbooks, parallax and animated coordinates.
