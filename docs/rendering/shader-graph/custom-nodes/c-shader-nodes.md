---
title: "C# Shader Nodes"
icon: "💻"
created: 2025-08-20
updated: 2026-12-29
---

# C# Shader Nodes

Use an editor-side C# factory to add an operation to the node picker. C# declares the sockets and settings. Slang performs the calculation on the GPU. For a calculation local to one graph, [Custom Slang](/rendering/shader-graph/custom-nodes/slang.md) takes less setup.

## Add a node

Create `Editor/MaskNodes.cs` in your project. Put the factory in the editor assembly so Shader Graph can discover it through the editor type library.

```csharp
using Editor.ShaderGraph;
using Sandbox;

public static class MaskNodes
{
    /// <summary>Blend a mask toward its inverse.</summary>
    [ShaderNode( IsPure = true ), Title( "Invert by Amount" ), Category( "Masks" )]
    public static ShaderFunction InvertByAmount() => new( 1,
        [
            new ShaderInput( "Mask", 1 ) { Description = "A mask from 0 to 1." },
            new ShaderInput( "Amount", 1, "1" )
        ],
        "return lerp( Mask, 1.0 - Mask, saturate( Amount ) );" );
}
```

After hotload, press **Shift+A** and search for **Invert by Amount**. Set Mask to `0.25`. With Amount at `1`, the result should be `0.75`. With Amount at `0` it should be `0.25`. Connect a checker pattern to Mask and double-click the result to inspect it.

The factory must be public, static and parameterless. The first argument to `ShaderFunction` is the output width. Each `ShaderInput` specifies a key, width and optional default. The body receives the inputs in declaration order. Mark a factory `IsPure` only when identical inputs always give the same result without side effects.

The example appears in **Masks**. Choose **All nodes** to search by title or open the folder to find it alongside other operations in the same category.

## Wrap an intrinsic

For a Slang intrinsic with one to three numeric operands, return `ShaderIntrinsic`. The operand width normally follows the wires.

```csharp
[ShaderNode( IsPure = true ), Title( "My Absolute Value" ), Category( "Masks" )]
public static ShaderIntrinsic MyAbsoluteValue() =>
    new( "abs", [new ShaderInput( "Value", 1 )] );
```

Set `OperandWidth` to require a particular width or `ScalarResult` for an operation that always returns one component.

## Describe the controls

| Declaration | Effect |
|---|---|
| `ShaderInput.Uv()` | Defaults to primary UVs |
| `ShaderInput.Rgb( "Tint", "1" )` | White RGB input with an HDR color picker |
| `new ShaderInput( "Axis", [0, 0, 1] )` | Editable three-component vector facing along Z |
| `Section = "Detail"` on related inputs | Groups their sockets under a collapsible heading |
| `DragStep = 1` on an input | Scrub by whole steps. Typed and wired values keep their precision. |
| `Channels = "RGB"` on a function | Adds individual outputs alongside the vector result |
| `Choice = new ShaderChoice<WavePattern>( "Pattern" )` | Uses your enum for a dropdown. The Slang function receives the option index after the socket arguments. |
| `UsesScreenDerivatives = true` | Declare this for `ddx`, `ddy` or `fwidth` so the picker excludes vertex-only destinations. |
| `[ShaderNode( Domain = NodeDomain.Surface )]` | Restricts an operation that requires a mesh to surface graphs |

Use the XML summary for searchable help, `ShaderInput.Description` for units and ranges, and `OutputDescriptions` for individual results. The canvas and [MCP tools](/rendering/shader-graph/automation.md) read the same declaration.

## Keep saved graphs working

The method name is the saved type key unless you specify one. Use `[ShaderNode( "MyOldNode" )]` to preserve a previous key. Keep socket keys stable and change their displayed names with `ShaderInput.Label` or the node's title with `Title`.

When porting an old `ShaderNode` or `BaseNode` subclass, replace the `GraphCompiler` callback with a factory. Check the old graph before saving. Verify the defaults, connect every output you expose, run **Check graph** and inspect **File > Copy Shader Source**.
