---
name: switch
title: Switch
type: ui
category: forms
import: '#lib/components/ui/switch/index.js'
source: src/lib/registry/ui/switch/
underlying: [bits-ui@2.24.4 Switch]
---

# Switch

## Overview

A two-state control shaped like a track with a sliding thumb. Use it for a setting that takes effect right away or is saved on submit (notifications on, dark mode, sharing enabled).

Use `Checkbox` for an option that is picked in a form with other choices, or that can be indeterminate. Use `Toggle` when the on/off state should look like a pressed button in a toolbar.

## Install

`bun x shadcn-svelte@latest add switch`

`registry.json` entry `switch`: `"registryDependencies": []`. Bits-ui provides the behavior.

## Quick start

```svelte
<script lang="ts">
  import { Label } from '#lib/components/ui/label/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';

  let notify = $state(true);
</script>

<div class="gap-2 flex items-center">
  <Switch id="notify" color="green" bind:checked={notify} name="notify" />
  <Label for="notify">Email notifications</Label>
</div>
```

Required: `color` (`Color`). Pair with a `Label` via `id`/`for`.

## Anatomy

```
Switch.Root    (button role="switch", data-slot="switch", data-pressable, data-state)
├─ span[data-slot="switch-thumb"]   (wrapper-rendered thumb, slides with data-state)
└─ <input type="checkbox">           (only when name is set; visually hidden via sr-only styles, aria-hidden, tabindex -1)
```

| part | export names     | renders                              | required? |
| ---- | ---------------- | ------------------------------------ | --------- |
| Root | `Root`, `Switch` | `button type="button" role="switch"` | `color`   |

`index.ts` exports `Root` and `Switch` only. Bits' `Thumb` is not exported; the thumb is fixed inside the wrapper.

## Neo-Retro API

### Switch.Root

| prop              | type                         | default            | required | bindable | what it does                                                                      |
| ----------------- | ---------------------------- | ------------------ | -------- | -------- | --------------------------------------------------------------------------------- |
| `color`           | `Color`                      | none               | yes      | no       | Checked track color. Becomes `data-color`; `data-[state=checked]:bg-clr` uses it. |
| `checked`         | `boolean`                    | `false`            | no       | yes      | Checked state. Bound with `bind:checked`.                                         |
| `onCheckedChange` | `(checked: boolean) => void` | `undefined`        | no       | no       | Fired on change.                                                                  |
| `disabled`        | `boolean \| null`            | `false`            | no       | no       | Disables interaction.                                                             |
| `required`        | `boolean`                    | `false`            | no       | no       | Form required. Sets `data-required` and `aria-required`.                          |
| `name`            | `string`                     | `undefined`        | no       | no       | Form name. Renders a hidden checkbox input when set.                              |
| `value`           | `any`                        | `"on"` (bits code) | no       | no       | Value submitted by the hidden input.                                              |
| `id`              | `string`                     | generated          | no       | no       | Target for `<Label for>`.                                                         |
| `ref`             | `HTMLButtonElement \| null`  | `null`             | no       | yes      | Element reference.                                                                |

The wrapper type removes `children` and `child` (`WithoutChildrenOrChild`). The thumb is always rendered inside the root. Bits passes `type = "button"` by default; the wrapper does not change it.

There is no `size` prop, and no `sm` size variant.

Attributes: `data-slot="switch"`, `data-pressable`, `data-color`. Bits adds `role="switch"`, `aria-checked` (`true`/`false`/`mixed`), `aria-required`, `data-state` (`checked`/`unchecked`), `data-disabled`, `data-required`, `data-switch-root`.

Classes: `peer relative after:absolute after:-inset-x-3 after:-inset-y-1 h-6 w-12 neoretro-shadow rounded neoretro-border bg-background text-foreground focus-visible:neoretro-focus data-[state=checked]:bg-clr data-[state=checked]:text-on-clr data-[state=checked]:selection:bg-on-clr data-[state=checked]:selection:text-clr disabled:neoretro-disable aria-invalid:border-red inline-flex shrink-0 cursor-pointer items-center transition-colors`, plus caller `class`.

### Thumb (fixed inside Root, not exported)

`SwitchPrimitive.Thumb` with `data-slot="switch-thumb"` and classes `rounded neoretro-border bg-foreground data-[state=checked]:translate-x-6 data-[state=unchecked]:translate-x-1 size-4 pointer-events-none block ring-0 transition-transform`. The thumb slides from `translate-x-1` to `translate-x-6` (4px to 24px) on the 48px track.

Non-component exports: none.

## Underlying API (bits-ui 2.24.4 Switch)

### Switch.Root

| prop                             | type                | default     | bindable | wrapper                                           |
| -------------------------------- | ------------------- | ----------- | -------- | ------------------------------------------------- |
| `checked`                        | `boolean`           | `false`     | yes      | Bound.                                            |
| `onCheckedChange`                | `(checked) => void` | `noop`      | no       | Called from the `checked` setter.                 |
| `disabled`                       | `boolean \| null`   | `false`     | no       | Passed.                                           |
| `required`                       | `boolean`           | `false`     | no       | Passed.                                           |
| `name`                           | `string`            | `undefined` | no       | Passed. Hidden input when set.                    |
| `value`                          | `any`               | `"on"`      | no       | Passed.                                           |
| `type`                           | `'button' \| ...`   | `'button'`  | no       | Passed (through `mergeProps`).                    |
| `id`, `ref`, `child`, `children` |                     |             |          | `child`/`children` removed from the wrapper type. |

Snippet props for `children` and `child`: `{ checked: boolean }`. `child` also receives `props`. The wrapper uses its own children, so the public type does not allow either.

HTML button attributes not listed above (for example `style`, `onfocus`, `aria-*`) are not destructured by the wrapper, so they reach bits through `restProps`.

Bits behavior: `onclick` returns early when disabled; otherwise toggles. Keyboard: Enter and Space toggle; other keys are ignored.

Attributes: `id`, `role="switch"`, `disabled`, `aria-checked`, `aria-required`, `data-state`, `data-disabled`, `data-required`, `data-switch-root`. Handlers: `onclick`, `onkeydown`.

Hidden input (`SwitchInput`): rendered only when `name` is defined. Props: `type="checkbox"`, `name`, `value`, `checked`, `disabled`, `required`.

### Switch.Thumb (not exported by the registry)

Props: `ref`, `child`, `children` (snippet args `{ checked }`). Attributes: `id`, `data-state`, `data-disabled`, `data-required`, `data-switch-thumb`. The wrapper renders its own thumb with the classes above. Its `style` and any other thumb-level prop are not reachable from the wrapper, so the thumb cannot be restyled or given a `child` from outside.

## Recipes

**Bind**

```svelte
<Switch color="cyan" bind:checked />
```

**React to change**

```svelte
<Switch color="magenta" onCheckedChange={(c) => save(c)} />
```

**Form submission**

```svelte
<Switch color="green" name="marketing" value="yes" required />
```

**Disabled**

```svelte
<Switch color="blue" disabled />
```

**Invalid state**

```svelte
<Switch color="red" aria-invalid={!ok} bind:checked={ok} />
```

The `aria-invalid` attribute switches the border to `border-red`.

**Layout with label**

```svelte
<div class="flex items-center justify-between">
  <Label for="s">Dark mode</Label>
  <Switch id="s" color="yellow" />
</div>
```

## Styling and theming

- The checked track uses `bg-clr` (the `color` value through `[data-color]` in `tailwind.css`). The unchecked track is `bg-background`.
- Border `neoretro-border`, shadow `neoretro-shadow` (presses in on `active:` through `data-pressable`).
- Thumb: `bg-foreground`, `neoretro-border`, `rounded`.
- Fixed size: `h-6 w-12`. There is no `size` variant and you should not add one with `class`.
- Transition: `transition-colors` on the track, `transition-transform` on the thumb.
- `class` is for layout only (margin, width changes will change the thumb travel distance, which is hardcoded for `w-12`).

## Accessibility and keyboard

- Role `switch` on a `button`, with `aria-checked` (`true`/`false`) and `aria-required`.
- Keys: Enter and Space both toggle (each calls `preventDefault`). Other keys are ignored. Disabled switches ignore both.
- Focus: `focus-visible:neoretro-focus`.
- Consumer must supply: a label (`<Label for>` pointing at `id`) or `aria-label`; an error message linked by `aria-describedby` when invalid.

## Pitfalls

- Thumb travel is fixed: `translate-x-1` and `translate-x-6` assume `w-12` and `size-4`. Changing the width with `class` misaligns the thumb.
- There is no `size` prop.
- `value` default `"on"` only matters when `name` is set.
- Bits' `Thumb` is not exported by the registry; you cannot restyle the thumb from outside.
- Children are not allowed in the public type. Use a `Label` next to the switch.
- Differences from shadcn-svelte: adds required `color`, neo-retro borders and shadow, and no size variants (`sm`).

## Playground spec

```json
{
  "component": "switch",
  "events": [{ "name": "onCheckedChange", "part": "Switch.Root", "signature": "(checked: boolean) => void" }],
  "parts": [
    {
      "part": "Switch.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Checked track color."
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
          "type": "any",
          "control": "text",
          "default": "on",
          "required": false,
          "bindable": false,
          "description": "Value submitted when name is set."
        },
        {
          "name": "onCheckedChange",
          "type": "(checked: boolean) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Fired on change."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "Switch.Root": { "color": "green", "checked": false } } },
    { "name": "on", "props": { "Switch.Root": { "color": "cyan", "checked": true } } }
  ],
  "slots": []
}
```
