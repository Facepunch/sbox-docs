---
title: "Math"
icon: "🧩"
created: 2026-12-16
updated: 2026-12-29
---

# Math

Use **Lerp** to mix A and B. For example, a mask of 0.25 takes you a quarter of the way from A to B. Put **Saturate** before Fraction to stay between the endpoints.

## Arithmetic

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Abs** | Make negative components positive without changing their magnitude. | Input → Result |
| **Add** | Add A and B component by component. | A, B → Result |
| **Divide** | Divide A by B component by component. Keep the divisor away from zero. | A, B → Result |
| **Inverse Square Root** | Return one divided by the square root. Nonpositive inputs return zero. | Input → Result |
| **Max** | Choose the larger value of each pair of components. | InputA, InputB → Result |
| **Min** | Choose the smaller value of each pair of components. | InputA, InputB → Result |
| **Multiply** | Multiply matching components. Use a single number to scale a vector or color. | A, B → Result |
| **Multiply Add** | Multiply Value by Scale and add Offset. For example, use 0.5 for both to map −1…1 to 0…1. | Value, Scale, Offset → Result |
| **One Minus** | Subtract each component from 1. Use this to invert a mask. | In → Out |
| **Power** | Raise A to the power B. Use a positive base for fractional exponents. | A, B → Result |
| **Reciprocal** | Return one divided by the input. A zero input returns zero. | Input → Result |
| **Safe Divide** | Divide two numbers. Use Fallback when the denominator approaches zero. | A, B, Fallback, Epsilon → Result |
| **Sign** | Return -1, 0 or 1 for each negative, zero or positive component. | Input → Result |
| **Sqrt** | Take the square root of each component. Use nonnegative inputs. | Input → Result |
| **Subtract** | Subtract B from A. For positions, the result points from B to A. | A, B → Result |

## Ranges and blending

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Clamp** | Limit the input to the range between Min and Max. | Input, Min, Max → Result |
| **Float Curve** | Remap a value from zero to one with a cubic Bezier curve. Raise Low or High to brighten the corresponding part of the range. | Input, Start, Low, High, End → Result |
| **Inverse Lerp** | Find the fraction between A and B. Values outside the interval extrapolate. Equal endpoints return zero. | A, B, Value → Result |
| **Lerp** | Interpolate from A at fraction 0 to B at 1. Values outside this range extrapolate. | A, B, Fraction → Result |
| **Map Range** | Map a value from one range to another. Enable Clamp to keep it within the destination range. | Value, From Min, From Max, To Min, To Max → Result |
| **Saturate** | Clamp each component to the range 0 to 1. | Input → Result |
| **Smooth Maximum** | Round the intersection of two signed distance fields within the given distance. | A, B, Distance → Result |
| **Smooth Minimum** | Round the union of two signed distance fields within the given distance. | A, B, Distance → Result |
| **Smooth Step** | Fade smoothly from 0 at Edge 1 to 1 at Edge 2. Keep Edge 2 above Edge 1. | Edge1, Edge2, Input → Result |
| **Smoother Step** | Ease smoothly from zero to one, with zero first and second derivatives at the endpoints. | From, To, Value → Result |
| **Step** | Return 0 below Edge and 1 at or above it. Use this for a sharp cutoff. | Edge, Input → Result |

## Rounding and repetition

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Ceil** | Round each component up to the next integer. Whole numbers stay unchanged. | Input → Result |
| **Floor** | Round each component down to an integer. For example, -0.2 becomes -1. | Input → Result |
| **Floored Modulo** | Repeat a value with the sign of the divisor. With B set to 1, -0.25 wraps to 0.75. | A, B → Result |
| **Frac** | Subtract the floor to repeat a value from 0 up to, but excluding, 1. | Input → Result |
| **Mod** | Return the remainder after dividing A by B. Use a nonzero divisor. | A, B → Result |
| **Ping Pong** | Reflect a repeating value between zero and the magnitude of Scale. A zero scale returns zero. | Value, Scale → Result |
| **Pulse** | Repeat a pulse every cycle. Duty sets the fraction of the cycle spent on. Connect Time to Phase to animate. | Phase, Frequency, Duty → Result |
| **Round** | Round each component to the nearest integer. | Input → Result |
| **Sawtooth** | Generate a repeating ramp from zero to one. Frequency is cycles per unit of Phase. | Phase, Frequency → Result |
| **Sine Wave** | Oscillate from 0 to 1, or −1 to 1 with Signed enabled. Connect Time to Phase for cycles per second. | Phase, Frequency → Result |
| **Snap** | Quantize a value in steps of Increment using floor rounding. A zero increment returns zero. | Value, Increment → Result |
| **Truncate** | Discard the fractional part of each component, rounding toward zero. | Input → Result |
| **Wrap** | Repeat a value between Min (inclusive) and Max (exclusive). An empty range returns Min. | Value, Min, Max → Result |

## Angles and trigonometry

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Arccos** | Get the angle in radians whose cosine is the input. Use values from -1 to 1. | Input → Result |
| **Arcsin** | Get the angle in radians whose sine is the input. Use values from -1 to 1. | Input → Result |
| **Arctan** | Convert a slope to its angle in radians. Use Arctan 2 to preserve the quadrant. | Input → Result |
| **Arctan 2** | Angle in radians from the positive X axis to the vector (X, Y). | Y, X → Result |
| **Cosh** | Hyperbolic cosine. Use it for hanging cable shapes. | Input → Result |
| **Cosine** | Get the cosine of an angle in radians. One full cycle is 2 pi. | Input → Result |
| **Degrees to Radians** | Convert degrees to radians. A half turn is 180 degrees or pi radians. | Degrees → Result |
| **Radians to Degrees** | Convert radians to degrees. A full turn is 2 pi radians or 360 degrees. | Radians → Result |
| **Sine** | Get the sine of an angle in radians. One full cycle is 2 pi. | Input → Result |
| **Sinh** | Hyperbolic sine. Useful for exponential curves symmetric around the origin. | Input → Result |
| **Tan** | Get the tangent of an angle in radians. Avoid odd multiples of pi over 2. | Input → Result |
| **Tanh** | Hyperbolic tangent. Softly limit signed values to the range from -1 to 1. | Input → Result |

## Exponents and logarithms

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **BaseLog** | Find the exponent that produces the input in the selected base. Use positive inputs. | Input → Result |
| **Exponential** | Raise e or 2 to the input power. | Input → Result |
| **Logarithm (Custom Base)** | Find the exponent that raises Base to Value. Invalid bases or nonpositive values return zero. | Value, Base → Result |

## Distance and direction

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Distance** | Measure the straight-line distance between A and B. | A, B → Result |
| **Length** | Measure the length of a vector or the absolute value of a number. | Input → Result |
| **Normalize** | Scale a nonzero vector to length 1 while keeping its direction. | Input → Result |

## Pixel derivatives

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Antialiased Step** | Turn a scalar field into a mask with a one-pixel transition around the threshold. *Pixel only.* | Value, Threshold → Result |
| **DDX** | Estimate how much the input changes across neighboring pixels horizontally. *Pixel only.* | Input → Result |
| **DDXY** | Add the absolute horizontal and vertical derivatives. Use this width to soften procedural edges. *Pixel only.* | Input → Result |
| **DDY** | Estimate how much the input changes across neighboring pixels vertically. *Pixel only.* | Input → Result |
