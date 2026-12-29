---
title: "Working with MCP"
icon: "🤖"
created: 2026-12-16
updated: 2026-12-29
---

# Working with MCP

Connect an agent to the project's [editor MCP server](/editor/mcp-server.md). Shader Graph tools can create and edit assets without opening a graph window or editing asset files by hand. They can also work on the draft you're editing.

## Try a request

> Create a surface graph called materials/copper.shdrgrph from Weathered Metal. Make the bare layer orange and metallic, and the weathered layer rough and green. Give me a slider for the amount of wear. Compile the result and show me a render. Leave my existing materials alone.

Ask the agent to search for `shadergraph_` tools. To inspect a graph without changing it, start with `shadergraph_inspect`. Paths are relative to the project's Assets folder.

## Build a graph in one edit

> Create a new surface graph at materials/paint.shdrgrph. Connect a blue Color parameter called Paint to Albedo. Add a Finish slider from 0 to 1, set it to 0.35 and connect it to Roughness. Add and wire both controls in one undo step. Compile and show me the result.

The agent can create the graph with `shadergraph_create` and make the changes together with `shadergraph_build_nodes`. If any field is invalid or two parameter names collide, the batch fails together.

> Create skies/dusk.shdrgrph in the Sky domain. Use the existing Sky Gradient, set the horizon to orange and the zenith to dark blue, then validate it and create a sky material.

## Modify an existing graph

> Inspect the graph I have open at materials/paint.shdrgrph. Show me where Finish is used. Keep its name and connections, change the slider default to 0.6, and render the updated material. Leave the tab unsaved for review.

## Save a reusable node

> In materials/copper.shdrgrph, find the Patina Mask group. Tell me which inputs and outputs it exposes. Extract it as functions/patina.shdrfunc, keeping the existing wires. Compile the calling graph and compare its render with the original.

## Edit safely

1. Read `shadergraph_inspect`. Request just the revision and graph output if you already know the node IDs. Pass the latest revision to each edit. If someone edits the graph concurrently, inspect it again before retrying.
2. Use `shadergraph_node_types` with the path and a filter to find the saved type and socket keys. To find compatible operations, add a node ID and exactly one input or output. Use `connectingPort` for the suggested connection.
3. Use `shadergraph_validate` for generation and texture paths. Run `shadergraph_compile` to check image dimensions and compile the shader. Check the compile result and any warnings. Supply a node ID and output to check one intermediate result.
4. Request `shadergraph_render` for an image or `shadergraph_bake` for a new PNG in Assets. Choose a time for animations. Ask for a flat tile to inspect a repeating pattern. These operations leave the active preview alone.
5. An open tab shares undo history with the agent. Edits stay in the draft until `shadergraph_save`. **Edits to closed files write to disk**, including the generated shader. Use `shadergraph_save_as` to work on a separate copy.

For a batch of related changes, use `shadergraph_build_nodes` to add, update and connect nodes in one undo step. Inspect the graph again after the edit. Labels can differ from the keys used by tools. For example, **Sky Output → Color** uses the input key `Albedo`.

## Tool directory

Every name below uses the `shadergraph_` prefix. For example, `add_reference` means `shadergraph_add_reference`.

| Task | Tools |
|---|---|
| Create and save | `create`, `create_from_template`, `create_material`, `save`, `save_as`, `generate`, `export_shader` |
| Discover | `inspect`, `inspect_node`, `inspect_nodes`, `node_types`, `list_parameters` |
| Edit | `build_nodes`, `add_node`, `connect`, `duplicate_nodes`, `remove_nodes`, `move_nodes`, `replace_node`, `insert_on_wire`, `mute`, `undo`, `redo` |
| Organize | `set_title`, `set_comment`, `insert_reroute`, `set_reroute_comment`, `dissolve_reroute`, `set_wire_bend`, `find_unused`, `remove_unused` |
| Set values | `set_surface`, `set_value`, `set_input`, `set_input_components`, `reset_input`, `set_choice`, `set_toggle`, `set_color_ramp`, `set_slang`, `set_derivative_precision` |
| Expose controls | `set_material_parameter`, `set_material_group`, `set_parameter_control`, `set_parameter_step`, `add_reference` |
| Edit textures | `set_image`, `set_texture_name`, `set_texture_default`, `set_texture_suffix` |
| Group | `group`, `ungroup`, `rename_group`, `inspect_group`, `set_group_pin`, `link_group_input`, `replace_group_pin` |
| Share functions | `create_function`, `extract_function`, `add_function`, `replace_function`, `find_usages` |
| Define function inputs | `add_function_input`, `rename_function_input`, `set_function_input_width`, `set_function_input_section` |
| Define function outputs | `add_function_output`, `rename_function_output`, `remove_function_output`, `set_function_output_width`, `set_function_preview_channel` |
| Repair | `restore_output`, `repair_material_settings`, `repair_function_outputs`, `repair_function_overrides` |
| Check and render | `validate`, `compile`, `render`, `bake` |
