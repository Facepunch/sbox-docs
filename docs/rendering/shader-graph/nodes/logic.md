---
title: "Logic"
icon: "🧩"
created: 2026-12-16
updated: 2026-12-29
---

# Logic

Use **Compare** to build a mask, **Select** to pick between two values or **Multi Switch** for a [material dropdown](/rendering/shader-graph/variables.md#offer-a-dropdown-with-multi-switch). A zero input is false. Any nonzero value is true.

## Compare and choose

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **Approximately** | Return 1 when A and B differ by at most the supplied tolerance. Useful for selecting material IDs. | A, B, Tolerance → Result |
| **Boolean** | A true or false value. Give it a name to expose a material checkbox. | → Result |
| **Branch** | Compare A and B to choose the True or False value. Name the switch to control it from a material. | True, False, A, B → Result |
| **Compare** | Return 1 when the comparison is true and 0 otherwise. Use the result as a mask. | A, B → Result |
| **In Range** | Return 1 inside an inclusive interval. Endpoints can be in either order. | Value, A, B → Result |
| **Multi Switch** | Pick one of 2–16 values. Name the node parameter to offer the choices on a material. *Surface only.* | A, B, C → Result |
| **Select** | Choose True or False using a Boolean or a scalar mask. Zero means false. | True, False, Condition → Result |

## Combine conditions

| Node | What it does | Inputs → Outputs |
|---|---|---|
| **AND** | Return 1 when both inputs are nonzero. | A, B → Result |
| **Implication** | Return 1 if A is zero or B is nonzero. Use this when A requires B. | A, B → Result |
| **NAND** | Return 1 when at least one input is zero. | A, B → Result |
| **NOR** | Return 1 when both inputs are zero. | A, B → Result |
| **NOT** | Return 1 for zero and 0 for any nonzero input. | Input → Result |
| **Not Implication** | Keep mask A only where B is zero. | A, B → Result |
| **OR** | Return 1 when either input or both are nonzero. | A, B → Result |
| **XNOR** | Return 1 when both inputs have the same truth value. | A, B → Result |
| **XOR** | Return 1 when exactly one input is nonzero. | A, B → Result |
