---
title: "Color"
icon: "🧩"
created: 2026-12-16
updated: 2026-12-29
---

# Color

Use **Mix Color** to interpolate between colors. Use **Color Ramp** when a mask should pass through several colors. [Make a gradient](/rendering/shader-graph/recipes.md#paint-a-gradient-with-color-ramp) or [split a color into channels](/rendering/shader-graph/nodes/vectors.md#channels).

## Create and mix

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Blackbody** | Approximate the tint of a glowing object up to 40000 kelvin. White is balanced at 6500 K. Below 1000 K the glow fades to black. | Kelvin → Result |
| **Blend** | Blend B over A with the selected operation. Fraction controls the strength of the effect. | A, B, Fraction → Result |
| **Color** | Pick an HDR color with alpha. Give it a name to expose it as a parameter. | → Result, R, G, B, A |
| **Color Mask** | Select pixels by their distance from a key color. Softness feathers the edge outside the tolerance. | Color, Key, Tolerance, Softness → Result |
| **Color Ramp** | Look up a color and alpha along a gradient. Factor runs from 0 on the left to 1 on the right. | Factor → Result |
| **Mix Color** | Interpolate two linear RGB colors. Factor zero selects A and one selects B. | A, B, Factor → Result, R, G, B |
| **Wavelength** | Convert a wavelength in nanometers to an approximate linear RGB spectral color. Visible wavelengths are roughly 380 to 780 nm. | Nanometers → Result |

## Adjust a color

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Brightness / Contrast** | Offset brightness and adjust contrast around a pivot. Both adjustments are neutral at zero. | Color, Brightness, Contrast, Pivot → Result |
| **Exposure** | Scale linear light in photographic stops. Each positive stop doubles brightness. | Color, Stops → Result |
| **Gamma** | Raise each positive channel to a power. Values above 1 darken midtones. Negative values pass through. | Color, Exponent → Result |
| **Grayscale** | Convert color to grayscale using 29.9% red, 58.7% green and 11.4% blue. | Input → Result |
| **Hue/<wbr>Saturation/<wbr>Value** | Rotate hue in turns around the neutral value of 0.5, then scale saturation and brightness. | Color, Hue, Saturation, Value, Factor → Result |
| **Invert** | Blend toward the photographic negative. Factor 1 inverts every color channel. | Color, Factor → Result |
| **Levels** | Remap the input black and white points and adjust midtones. Invert by swapping Black and White. | Color, Black, White, Midtones → Result |
| **Luminance** | Measure relative luminance in linear RGB using Rec. 709 weights. | Color → Result |
| **Posterize** | Quantize each color channel into evenly spaced levels from black to white. | Color, Levels → Result |
| **RGB Curves** | Remap each linear RGB channel independently with a cubic Bezier curve. Start and End set the black and white points. | Input, Start, Low, High, End → Result |
| **Vibrance** | Boost muted colors more than vivid ones. Negative values reduce saturation. | Color, Amount → Result |

## Color space and alpha

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **HSV to RGB** | Convert hue, saturation and value to red, green and blue. | In → Out |
| **Linear to sRGB** | Encode a linear color for a destination that expects sRGB. | In → Out |
| **Premultiply Alpha** | Multiply RGB by alpha before filtering or compositing. Alpha passes through unchanged. | Color → Result, R, G, B, A |
| **RGB to HSV** | Convert red, green and blue to hue, saturation and value for color adjustments. | In → Out |
| **sRGB to Linear** | Decode sRGB colors to linear values before lighting or blending. | In → Out |
| **Unpremultiply Alpha** | Recover straight RGB from a premultiplied color. Transparent pixels return black. | Color → Result, R, G, B, A |
