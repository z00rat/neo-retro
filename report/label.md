---
name: label
title: Label
type: ui
category: forms
import: '#lib/components/ui/label/index.js'
source: src/lib/registry/ui/label/
underlying: [bits-ui@2.24.4 Label]
---

# Label

## Overview

`Label` is a styled `<label>` built on the Bits UI `Label.Root` primitive. It associates text with a
form control through `for`, and adds a `cursor-pointer` cue when the label is clickable.

Use it next to `Input`, `Textarea`, `InputOTP`, checkboxes and radios. Use `FieldLabel` when the label
belongs to a `Field` layout (it wraps this component). Use plain text when there is no control to
label.

## Install

`bun x shadcn-svelte@latest add label`

Registry dependencies: none.
npm dependencies: `bits-ui` (`^2.24.4`).

## Quick start

```svelte
<script lang="ts">
  import { Input } from '#lib/components/ui/input/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
</script>

<Label for="username">Username</Label>
<Input id="username" color="green" />
```

No props are required.

## Anatomy

```
Label.Root -> <label> (from Bits UI Label.Root)
  children (text or controls)
```

| part         | export names            | renders                         | required? |
| ------------ | ----------------------- | ------------------------------- | --------- |
| `Label.Root` | `Root`, `Label` (alias) | `<label>` via Bits `Label.Root` | yes       |

## Neo-Retro API

Exports: `Root`, `Label` (alias). No types, variants or functions are exported. The props type is the Bits UI `LabelRootProps` (see Underlying API).

### Label.Root

Props type: `LabelPrimitive.RootProps` (Bits UI), with `ref` bindable.

| prop              | type                            | default   | required | bindable | what it does / why you would use it                                                                                                                       |
| ----------------- | ------------------------------- | --------- | -------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ref`             | `HTMLElement \| null`           | `null`    | no       | yes      | The `<label>` element.                                                                                                                                    |
| `class`           | `string`                        | none      | no       | no       | Merged with the base classes via `cn`. Layout and sizing only.                                                                                            |
| `for`             | `string`                        | none      | no       | no       | The `id` of the control. Setting it also adds `cursor-pointer`.                                                                                           |
| `id`              | `string`                        | generated | no       | no       | Bits generates it (`createId`). Override only to reference it elsewhere.                                                                                  |
| `children`        | `Snippet`                       | none      | no       | no       | Label text or content.                                                                                                                                    |
| `child`           | `Snippet<[{ props }]>`          | none      | no       | no       | Render delegation: replaces the `<label>` with your element and passes the merged props. Bits renders the `child` snippet instead of the default element. |
| `onclick`         | `MouseEventHandler`             | none      | no       | no       | Setting it also adds `cursor-pointer`.                                                                                                                    |
| (all other props) | every `HTMLLabelAttributes` key | native    | no       | no       | Forwarded to Bits and then to `<label>`: `form`, `for`, `aria-*`, `data-*`, `style`, `on*`.                                                               |

Data attributes set on the element: `data-slot="label"` (set by the wrapper), `data-label-root` (set by
Bits, value `""`).

Classes applied: `text-sm font-medium peer-disabled:neoretro-disable leading-none`, plus
`cursor-pointer` when `for` or `onclick` is set.

Color inheritance: none. The label takes text color from its parent; it has no `color` prop.

## Underlying API (bits-ui 2.24.4 Label)

Bits component: `Label.Root`. Its props type is
`LabelRootProps = WithChild & Without<BitsPrimitiveLabelAttributes, WithChild>`.

| prop       | type                                                  | default                 | bindable | wrapper behavior                                                     |
| ---------- | ----------------------------------------------------- | ----------------------- | -------- | -------------------------------------------------------------------- |
| `ref`      | `HTMLElement \| null`                                 | `null`                  | yes      | Passed through with `bind:ref`.                                      |
| `id`       | `string`                                              | generated by `createId` | no       | Passed through.                                                      |
| `for`      | `string`                                              | `undefined`             | no       | Passed through (`for` is destructured by Bits and set on `<label>`). |
| `child`    | `Snippet<[{ props }]>`                                | `undefined`             | no       | Passed through.                                                      |
| `children` | `Snippet`                                             | `undefined`             | no       | Passed through.                                                      |
| `style`    | `StyleProperties \| string \| null`                   | `undefined`             | no       | Passed through.                                                      |
| (HTML)     | `HTMLLabelAttributes` minus `children`, `style`, `id` | native                  | no       | Passed through via `{...restProps}`.                                 |

Bits adds `data-label-root` and an `onmousedown` handler that calls `preventDefault()` when
`e.detail > 1` (a double click on the label does not select text). Bits merges these with user
props using `mergeProps`. A consumer `onmousedown` is chained, not replaced: `mergeProps` composes event
handlers, the consumer's runs first, and Bits' runs unless the consumer called `preventDefault()`.

Events and callbacks: none documented or implemented by Bits beyond the native `on*` handlers.
CSS variables: none. Methods: none.

The wrapper passes every prop through. It fixes `data-slot="label"` and the class list. It does not
hide anything.

## Recipes

**Label a text input**

```svelte
<Label for="email">Email</Label>
<Input id="email" type="email" />
```

**Label that toggles a checkbox**

```svelte
<Label for="terms">Accept terms</Label>
```

**Render your own element with `child`**

```svelte
<Label>
  {#snippet child({ props })}
    <span {...props} class="text-sm font-medium">Custom</span>
  {/snippet}
</Label>
```

With `child`, the `props` object contains the merged props from Bits (`id`, `data-label-root`,
`onmousedown`, the ref attachment, and `for`) plus the wrapper's `class` and `data-slot`, because the
wrapper passes those to `LabelPrimitive.Root` before Bits picks the `child` branch.

**Implicit association (wrap the control)**

```svelte
<Label>
  Email
  <Input type="email" color="blue" />
</Label>
```

A `<label>` that wraps the control labels it without `for` or `id`. MDN notes that a few assistive
technologies do not support implicit association, so the explicit `for` and `id` pair (above) is the
safer default. The `peer-disabled` styling does not apply here, because the control is inside the label.

**Disabled look** (the label does not read disabled state; the base class `peer-disabled:neoretro-disable`
only applies when a preceding sibling with the `peer` class is disabled)

```svelte
<Input id="name" disabled />
<Label for="name">Name</Label>
```

## Styling and theming

- No color prop. Text uses the inherited foreground color.
- Typography: `text-sm font-medium leading-none`.
- Cursor: `cursor-pointer` only when `for` or `onclick` is set. Otherwise the default cursor.
- Disabled: `peer-disabled:neoretro-disable` (line-through, `cursor-not-allowed`, `contrast-75`, `saturate-75`). This class applies when a sibling control with the `peer` class is disabled.
- `class` is for layout only (`flex`, `w-fit`, margins). Do not use it for color or borders.
- No CSS variables, no animations.

## Accessibility and keyboard

- A `<label>` with `for` (or wrapping a control) gives the control its accessible name. Keep `for` equal to the control's `id`.
- Clicking the label focuses the control when `for` matches.
- Double-clicking the label does not select text (Bits `onmousedown`).
- MDN: do not put other interactive elements (links, buttons) inside a `<label>` besides its labeled control. Screen readers may read the label text with the control's name, and a nested link becomes part of the label.
- Keyboard: none of its own. Focus stays on the control.

## Pitfalls

- `for` is typed as `string`. A mismatched `id` silently breaks the association.
- `peer-disabled:neoretro-disable` is a Tailwind peer selector: it applies only when a `peer` element that comes before the label is disabled. `Input` and `Textarea` already include `peer` in their base classes, so a label placed after them dims/strikes when they are disabled. Other controls must carry `peer` themselves, and the control must come before the label in DOM order.
- The `for` and `onclick` cursor rule is based on the presence of the prop, not on whether the label is clickable.
- MDN: a `<label>` may contain only one labelable element (its labeled control). Do not nest a second `Input` in the same label.

## Playground spec

```json
{
  "component": "label",
  "events": [
    {
      "name": "onclick",
      "part": "Label.Root",
      "signature": "(event: MouseEvent & { currentTarget: EventTarget & HTMLLabelElement }) => void"
    }
  ],
  "parts": [
    {
      "part": "Label.Root",
      "props": [
        {
          "name": "for",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Id of the labelled control. Adds cursor-pointer when set."
        },
        {
          "name": "id",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Label element id. Generated when unset."
        },
        {
          "name": "form",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Native form attribute on <label>."
        },
        {
          "name": "ref",
          "type": "HTMLElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Bound <label> element."
        },
        {
          "name": "child",
          "type": "Snippet",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Render delegation snippet; replaces the <label> element."
        }
      ]
    }
  ],
  "presets": [{ "name": "default", "props": { "Label.Root": { "for": "email" } } }],
  "slots": [{ "name": "children", "part": "Label.Root", "sample": "Email" }]
}
```
