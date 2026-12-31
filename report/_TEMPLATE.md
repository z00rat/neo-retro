# <Component Title>

This file is the writing contract for every doc in `report/`. Each doc is `report/<registry-name>.md`
and follows these sections, in this order, with these exact headings. Write "None." rather than
dropping a section.

---

```markdown
---
name: <registry-name>
title: <Component Title>
type: ui | block | hook
category: actions | forms | layout | navigation | overlays | menus | data | feedback | media | theming | utility
import: '#lib/components/ui/<name>/index.js' # blocks: "#lib/components/<name>.svelte"
source: src/lib/registry/ui/<name>/
underlying: [bits-ui@2.24.4 Dialog] # [] when it is plain HTML
---

# <Title>

## Overview

What it is, when to use it, when to use something else (name the other component).

## Install

`bun x shadcn-svelte@latest add <name>` plus registry/npm dependencies from registry.json.

## Quick start

One minimal, correct Svelte 5 example with imports and all required props.

## Anatomy

Tree of parts, and a table: part | export names | renders (element / primitive) | required?

## Neo-Retro API

One `###` per part. Table: prop | type | default | required | bindable | what it does / why you would use it.
Include snippets (children, child, etc.), data-* attributes set, and which color prop is inherited by which child.
Include non-component exports (functions, variants, types, stores) with signatures.

## Underlying API (<library> <version>)

Every primitive the wrapper uses: all props, bindable props, events/callbacks, snippet props,
data attributes, CSS variables, methods. Say for each whether this wrapper passes it through,
fixes it, or hides it. Delete nothing just because the wrapper does not mention it.
Write "None." for plain HTML wrappers (then name the native attributes that matter).

## Recipes

"Want X -> do Y" examples: controlled state, forms, async, responsive, composition, every notable feature.

## Styling and theming

Color props, shadows, sizes, what `class` may be used for (layout only), CSS variables, animations.

## Accessibility and keyboard

Keys, focus behavior, ARIA, what the user of the component must supply.

## Pitfalls

Usage mistakes, constraints and differences from shadcn-svelte that a consumer must know.

## Playground spec

Exactly one fenced `json` block, strict JSON (no comments, no trailing commas):

{
"component": "<name>",
"parts": [
{
"part": "Dialog.Content",
"props": [
{
"name": "color",
"type": "Color",
"control": "color",
"options": "$colors",
"default": null,
"required": true,
"bindable": false,
"description": "Surface color."
}
]
}
],
"slots": [{ "name": "children", "part": "Dialog.Content", "sample": "Hello" }],
"events": [{ "name": "onOpenChange", "part": "Dialog.Root", "signature": "(open: boolean) => void" }],
"presets": [{ "name": "default", "props": { "Dialog.Content": { "color": "white" } } }]
}

`control` is one of: color, select, boolean, number, text, date, json, none.
`select` needs `options` (array). `number` takes `min`, `max`, `step`.
`options: "$colors"` means the 16 names in `_shared.md`. `default: null` means no default.
`none` is for functions, snippets and refs that a form control cannot edit.
List every prop worth tuning, the underlying library ones included.
```
