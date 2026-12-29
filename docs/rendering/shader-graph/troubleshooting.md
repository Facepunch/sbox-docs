---
title: "Troubleshooting"
icon: "🩺"
created: 2026-12-16
updated: 2026-12-29
---

# Troubleshooting

Click **Check graph** in the status bar, or press **Ctrl+Shift+M** for **View > Graph Problems**. This checks the graph and the functions it uses, including unsaved edits. A visible preview can be the last working version.

Click a problem to jump to its node and socket, even inside a group. Hover over a message for details or copy the full report. Properties offers repairs for damaged connections and settings. Click **Invalid** or **Reset** to restore a default. Undo lets you inspect the original value again.

## Common problems

| Symptom | What to check |
|---|---|
| A node is missing from the picker | Try opening the picker on empty canvas. Dragging from a socket limits the results to compatible operations. Some nodes require a mesh or access to the scene image. |
| A function is missing from Add Node | Save the function under Assets. Press Shift+A on empty canvas. A search started from a wire filters the choices. Check the function’s Name and Menu Category. |
| A function call lost its asset | Right-click the node and choose **Relocate Function**. Check its inputs and outputs before saving. |
| A folded input seems to have disappeared | Expand the heading or hold the wire over it. Existing wires connect to the heading while folded. |
| A wire won't connect | Read the status bar. Check the direction and type. **Texture** carries an image and **Result** carries sampled values. Check for a loop back into the same operation. |
| Light Info or Shaded Color fails | Choose Advanced and preview Graph output. Keep [Per Light and Composite Lighting](/rendering/shader-graph/properties.md#customize-lighting) separate, including inside functions. |
| Position Offset rejects a branch | Trace every upstream node. Screen derivatives and other pixel-only operations cannot run for vertices. |
| The preview stopped changing | Select **Graph output**, stop comparing, check **Auto compile** and press **Refresh**. Then open Graph Problems. |
| The result is black or uniform | Double-click outputs starting at the source. Check texture paths, UV scale, multiplication by zero and whether you're inspecting a single channel. |
| Glass looks solid | Choose Translucent, then wire alpha into **Opacity**. Albedo alone supplies color. |
| Lighting looks wrong | Check for a linear normal texture, one decode step and a tangent-space normal. Test with Normal Strength at zero. |
| Two parameters collide | Check binding keys in the Blackboard. Spaces and punctuation can disappear when the shader name is formed. |
| A function ignores a changed default | Check for a wire or a local override on the call. Both take precedence. |
| Extraction is unavailable | Keep graph outputs, public inputs, parameter declarations and their references outside the selection. Select an operation with an output. |
| The material Inspector says Missing Shader | Check the shader path and save the graph again. If both files are directly under Assets, try **Save As** in `Assets/materials` and create a material there. |
| The generated shader is out of date | Save the function and graph together. Check the log for externally modified shaders before resaving. |
| A dock has disappeared | Choose **View > Restore Default Layout**. |

## Check shader cost

Open **View > Shader Statistics** or click the chart in the status bar. A function reports its preview. Use the same graph output when comparing versions.

- **Image samples** counts sampling sites in emitted function bodies. It excludes scene buffers. Sampling one image at two different UVs can still require two reads.
- **Switch combinations** is the upper bound for independent static switches per pixel pass. Try Dynamic for choices that don't justify an extra pipeline.
- Source counts come before GPU optimization. The Borealis timer includes queueing and cache lookup. Use a GPU profiler to measure drawing time.

Use **File > Copy Shader Source** to inspect a change before saving. If you're sharing a bug report, include the affected graph and function assets, the steps to reproduce it and the copied problem text.
