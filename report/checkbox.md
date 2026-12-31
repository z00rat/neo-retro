---
name: checkbox
title: Checkbox
type: ui
category: forms
import: '#lib/components/ui/checkbox/index.js'
source: src/lib/registry/ui/checkbox/
underlying: [bits-ui@2.24.4 Checkbox]
---

# Checkbox

## Overview

A square toggle for one independent yes/no option, or a tri-state "some selected" parent control via `indeterminate`. Use it in forms for consent, feature flags, and bulk-select headers.

Use `Switch` for an option that takes effect immediately (on/off setting). Use `RadioGroup` when only one of several options can be chosen. Use `Toggle` for a pressed-button look in a toolbar.

## Install

`bun x shadcn-svelte@latest add checkbox`

No registry dependencies. Bits UI provides the behavior.

## Quick start

```svelte
<script lang="ts">
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import { Label } from '#lib/components/ui/label/index.js';

  let accepted = $state(false);
</script>

<div class="gap-2 flex items-center">
  <Checkbox id="terms" color="cyan" bind:checked={accepted} name="terms" />
  <Label for="terms">Accept the terms</Label>
</div>
```

Required: `color` (`Color`). Pair with a `Label` (`for` = the checkbox `id`); the checkbox has no text of its own.

## Anatomy

```
Checkbox.Root   (button role="checkbox", data-slot="checkbox", data-state)
├─ div[data-slot="checkbox-indicator"]   (wrapper-rendered)
│  └─ div.h-1.w-2 (only when indeterminate)
└─ <input type="checkbox">               (only when name is set; visually hidden, aria-hidden, tabindex -1)
```

| part | export names       | renders                                | required? |
| ---- | ------------------ | -------------------------------------- | --------- |
| Root | `Root`, `Checkbox` | `button type="button" role="checkbox"` | `color`   |

The index exports `Root` and `Checkbox` only. There is no checkbox group component.

## Neo-Retro API

### Checkbox.Root

| prop                    | type                               | default            | required | bindable | what it does                                                                                                    |
| ----------------------- | ---------------------------------- | ------------------ | -------- | -------- | --------------------------------------------------------------------------------------------------------------- |
| `color`                 | `Color`                            | none               | yes      | no       | Checked fill color. Also `data-color`, including while indeterminate.                                           |
| `checked`               | `boolean`                          | `false`            | no       | yes      | Checked state. Bound with `bind:checked`.                                                                       |
| `indeterminate`         | `boolean`                          | `false`            | no       | yes      | Mixed state. Shows a bar. Clicking an indeterminate checkbox sets `checked = true` and `indeterminate = false`. |
| `onCheckedChange`       | `(checked: boolean) => void`       | `undefined`        | no       | no       | Fired when `checked` changes.                                                                                   |
| `onIndeterminateChange` | `(indeterminate: boolean) => void` | `undefined`        | no       | no       | Fired when `indeterminate` changes.                                                                             |
| `disabled`              | `boolean`                          | `false`            | no       | no       | Disables interaction.                                                                                           |
| `required`              | `boolean`                          | `false`            | no       | no       | Form required. Also `aria-required`.                                                                            |
| `readonly`              | `boolean`                          | `false`            | no       | no       | Focusable, not changeable. `aria-readonly`.                                                                     |
| `name`                  | `string`                           | `undefined`        | no       | no       | Form name. Renders a hidden input when set.                                                                     |
| `form`                  | `string`                           | `undefined`        | no       | no       | Form id for the hidden input and button.                                                                        |
| `value`                 | `string`                           | `"on"` (bits code) | no       | no       | Value submitted by the hidden input.                                                                            |
| `id`                    | `string`                           | generated          | no       | no       | Target for `<Label for>`.                                                                                       |
| `ref`                   | `HTMLButtonElement \| null`        | `null`             | no       | yes      | Element reference.                                                                                              |
| `type`                  | `'button' \| 'submit' \| 'reset'`  | `'button'`         | no       | no       | Button type. Use `submit` only if you want the click to submit the form.                                        |

The wrapper type removes `children` and `child` (`WithoutChildrenOrChild`). The wrapper always renders its own indicator:

- `data-slot="checkbox-indicator"` div, `flex size-full items-center justify-center`.
- When `indeterminate`, a child `div.h-1.w-2.bg-on-clr` (the dash).
- No check glyph is rendered when `checked`. The checked state is shown only by the fill.

Attributes: `data-slot="checkbox"`, `data-color` (always `color`, also when indeterminate). Bits adds `aria-checked` (`true`/`false`/`mixed`), `data-state` (`checked`/`indeterminate`/`unchecked`), `data-disabled`, `data-readonly`, `data-checkbox-root`.

Classes: `peer relative after:absolute after:-inset-x-3 after:-inset-y-1 size-4 rounded neoretro-border focus-visible:neoretro-focus disabled:neoretro-disable disabled:border-current aria-invalid:border-red flex shrink-0 cursor-pointer items-center justify-center transition-none`, plus `bg-clr` when checked or indeterminate, otherwise `bg-transparent` for `white`/`black` and `bg-background` for the rest. Caller `class` is merged last.

Non-component exports: none.

## Underlying API (bits-ui 2.24.4 Checkbox)

### Checkbox.Root

| prop                             | type                              | default     | bindable | wrapper                                                                              |
| -------------------------------- | --------------------------------- | ----------- | -------- | ------------------------------------------------------------------------------------ |
| `checked`                        | `boolean`                         | `false`     | yes      | Bound with `bind:checked`.                                                           |
| `onCheckedChange`                | `(checked) => void`               | none        | no       | Wrapped through the `checked` setter.                                                |
| `indeterminate`                  | `boolean`                         | `false`     | yes      | Bound.                                                                               |
| `onIndeterminateChange`          | `(v) => void`                     | none        | no       | Wrapped through the setter.                                                          |
| `disabled`                       | `boolean \| null`                 | `false`     | no       | Passed.                                                                              |
| `required`                       | `boolean`                         | `false`     | no       | Passed.                                                                              |
| `readonly`                       | `boolean \| null`                 | `false`     | no       | Passed.                                                                              |
| `name`                           | `any`                             | `undefined` | no       | Passed. Hidden input when set.                                                       |
| `form`                           | `string`                          | `undefined` | no       | Passed.                                                                              |
| `value`                          | `string`                          | `"on"`      | no       | Passed (the wrapper uses `value` only as bits does).                                 |
| `type`                           | `'button' \| 'submit' \| 'reset'` | `'button'`  | no       | Passed.                                                                              |
| `id`, `ref`, `child`, `children` |                                   |             |          | `child` and `children` removed from the wrapper type; the wrapper's snippet is used. |

Snippet props (`children` and `child`): `{ checked: boolean, indeterminate: boolean }`. `child` also receives `props`. The wrapper uses its own `children` snippet, so the public type does not allow either.

HTML button attributes not listed above (for example `style`, `onfocus`, `onblur`, `aria-*`) are not destructured by the wrapper, so they reach bits through `restProps` and are merged into the button.

Bits behavior: `onclick` ignores clicks when disabled or readonly. With `type="submit"` it toggles without `preventDefault`; otherwise it calls `preventDefault` and toggles. Toggling while indeterminate sets `checked = true` and clears `indeterminate`.

Attributes (`props`): `id`, `role="checkbox"`, `type`, `form`, `disabled`, `aria-checked`, `aria-required`, `aria-readonly`, `data-state`, `data-disabled`, `data-readonly`, `data-checkbox-root`, handlers `onclick` and `onkeydown` (see Accessibility).

Hidden input (`CheckboxInput`): rendered only when `name` is set. Props: `type="checkbox"`, `checked`, `disabled`, `required`, `name`, `form`, `value`, `readonly`, `onfocus`.

Group: bits provides `Checkbox.Group` and `Checkbox.GroupLabel` (with `value: string[]`, `onValueChange`, `disabled`, `required`, `name`, `readonly`). The registry does not export them, so using them requires adding them yourself.

## Recipes

**Bind and react**

```svelte
<Checkbox color="green" bind:checked onCheckedChange={(c) => console.log(c)} />
```

**Indeterminate parent**

```svelte
<script lang="ts">
  let items = $state([true, false, true]);
  const all = $derived(items.every(Boolean));
  const some = $derived(items.some(Boolean) && !all);
</script>

<Checkbox color="red" checked={all} indeterminate={some} onCheckedChange={(c) => (items = items.map(() => c))} />
```

Clicking the parent while it is indeterminate sets `checked` to `true`. The `onCheckedChange` callback fans that change out to the children.

**Form submission**

```svelte
<Checkbox color="cyan" name="newsletter" value="yes" required />
```

`name` makes bits render the hidden input; without `name`, nothing is submitted.

**Disabled and readonly**

```svelte
<Checkbox color="blue" disabled />
<Checkbox color="blue" readonly checked />
```

**Invalid state**

```svelte
<Checkbox color="red" aria-invalid={!accepted} bind:checked={accepted} />
```

`aria-invalid` on the button switches the border to `border-red`.

## Styling and theming

- `color` drives the checked fill via `bg-clr` (from the `[data-color]` rules). Indeterminate uses the same `bg-clr` fill as checked, and the bar is `bg-on-clr`.
- Unchecked fill: `bg-background` (or transparent for `white`/`black`).
- Border `neoretro-border`, focus `neoretro-focus`, disabled `disabled:neoretro-disable disabled:border-current` (the outline takes the surrounding text color), invalid `aria-invalid:border-red`.
- No shadow. The checkbox is flat (`transition-none`).
- `class` is for layout only (margin, `size-*` changes size). Do not override fill or border with `class`.

## Accessibility and keyboard

- Role `checkbox` on a `button`, with `aria-checked` (`true`/`false`/`mixed`) and `aria-required`/`aria-readonly`.
- Keys (`onkeydown`): Space toggles. Enter calls `preventDefault`, so it does not toggle; with `type="submit"` it calls `requestSubmit()` on the form, otherwise it does nothing.
- Focus: the button is focusable; disabled removes it from interaction.
- Consumer must supply: a label (`<Label for>` pointing at `id`) or `aria-label`, and an error message linked with `aria-describedby` when invalid.

## Pitfalls

- No check glyph: a checked box is just a filled square. If your design needs a tick, the wrapper does not provide one, and `children` is not allowed in the public type.
- `indeterminate` and `checked` together: bits clears `indeterminate` on the next click but the wrapper still shows the dash until then. Set one or the other.
- `data-color` stays equal to `color` while indeterminate.
- Indeterminate fill vs checked fill: both use `bg-clr` (the `color` value). Only the dash differs.
- `name` controls the hidden input. No `name` means no form submission.
- `value` default `"on"` only matters when `name` is set.
- Group components from bits are not exported. See Underlying API.
- Differences from shadcn-svelte: adds required `color`, uses neo-retro borders and focus rings, and renders a dash indicator for indeterminate (shadcn uses an icon for checked).

## Playground spec

```json
{
  "component": "checkbox",
  "events": [
    { "name": "onCheckedChange", "part": "Checkbox.Root", "signature": "(checked: boolean) => void" },
    { "name": "onIndeterminateChange", "part": "Checkbox.Root", "signature": "(indeterminate: boolean) => void" }
  ],
  "parts": [
    {
      "part": "Checkbox.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Checked fill color."
        },
        {
          "name": "checked",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": true,
          "description": "Checked state."
        },
        {
          "name": "indeterminate",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": true,
          "description": "Mixed state."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable interaction."
        },
        {
          "name": "required",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Required for form submission."
        },
        {
          "name": "readonly",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Focusable, not changeable."
        },
        {
          "name": "name",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Form name; renders a hidden input."
        },
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": "on",
          "required": false,
          "bindable": false,
          "description": "Submitted value when name is set."
        },
        {
          "name": "form",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Id of the form the hidden input and button attach to."
        },
        {
          "name": "type",
          "type": "'button' | 'submit' | 'reset'",
          "control": "select",
          "options": ["button", "submit", "reset"],
          "default": "button",
          "required": false,
          "bindable": false,
          "description": "Button type."
        },
        {
          "name": "onCheckedChange",
          "type": "(checked: boolean) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Fired on checked change."
        },
        {
          "name": "onIndeterminateChange",
          "type": "(indeterminate: boolean) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Fired on indeterminate change."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "Checkbox.Root": { "color": "cyan", "checked": false } } },
    { "name": "indeterminate", "props": { "Checkbox.Root": { "color": "red", "indeterminate": true } } }
  ],
  "slots": []
}
```
