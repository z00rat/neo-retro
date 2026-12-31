---
name: toggle
title: Toggle
type: ui
category: actions
import: '#lib/components/ui/toggle/index.js'
source: src/lib/registry/ui/toggle/
underlying: [bits-ui@2.24.4 Toggle]
---

# Toggle

## Overview

A two-state button that stays pressed or unpressed. Use it for an on/off formatting or view option in a toolbar (bold, grid view, pin) where the label or icon stays put.

Use `Switch` for a setting that is saved and read as on/off (with a form-friendly hidden input). Use `ToggleGroup` when several toggles belong together and you need single or multiple selection. Use `Button` for a one-shot action.

## Install

`bun x shadcn-svelte@latest add toggle`

`registry.json` entry `toggle`: `"registryDependencies": []`. Uses `tailwind-variants` (already in the registry lib) and `bits-ui`.

## Quick start

```svelte
<script lang="ts">
  import BoldIcon from '@lucide/svelte/icons/bold';
  import { Toggle } from '#lib/components/ui/toggle/index.js';

  let bold = $state(false);
</script>

<Toggle color="cyan" bind:pressed={bold} aria-label="Bold">
  <BoldIcon />
</Toggle>
```

Required: `color` (`Color`). Use `aria-label` when the content is only an icon.

## Anatomy

```
Toggle.Root     (button, data-slot="toggle", data-pressable, data-state on/off)
└─ children     (your label or icon, receives { pressed })
```

| part | export names     | renders                | required? |
| ---- | ---------------- | ---------------------- | --------- |
| Root | `Root`, `Toggle` | `button type="button"` | `color`   |

`index.ts` exports `Root`, `Toggle`, `toggleVariants` (a `tailwind-variants` function), and the types `ToggleSize` and `ToggleVariants`. The `Toggle` wrapper file also exports `toggleVariants`, `ToggleSize` and `ToggleVariants` from the `module` script.

## Neo-Retro API

### Toggle.Root

| prop              | type                              | default     | required | bindable | what it does                                                                                 |
| ----------------- | --------------------------------- | ----------- | -------- | -------- | -------------------------------------------------------------------------------------------- |
| `color`           | `Color`                           | none        | yes      | no       | Pressed background color. Becomes `data-color`; pressed state uses `data-[state=on]:bg-clr`. |
| `pressed`         | `boolean`                         | `false`     | no       | yes      | Pressed state.                                                                               |
| `onPressedChange` | `(pressed: boolean) => void`      | `noop`      | no       | no       | Fired on user press.                                                                         |
| `size`            | `'default' \| 'sm' \| 'lg'`       | `'default'` | no       | no       | Height and padding variant from `toggleVariants`.                                            |
| `noShadow`        | `boolean`                         | `false`     | no       | no       | Removes the `neoretro-shadow` class.                                                         |
| `disabled`        | `boolean`                         | `false`     | no       | no       | Disables.                                                                                    |
| `type`            | `'button' \| 'submit' \| 'reset'` | `'button'`  | no       | no       | Set by bits.                                                                                 |
| `ref`             | `HTMLButtonElement \| null`       | `null`      | no       | yes      | Element reference.                                                                           |
| `children`        | `Snippet<[{ pressed }]>`          | none        | no       | no       | Label/icon. Receives `pressed`.                                                              |
| `child`           | `Snippet<[{ props, pressed }]>`   | none        | no       | no       | Render delegation.                                                                           |

Attributes set by the wrapper: `data-slot="toggle"`, `data-pressable`, `data-color`. Bits also sets `data-state` (`on`/`off`), `aria-pressed`, `data-disabled`, `data-toggle-root`, `id`.

Classes: `data-[state=on]:bg-clr data-[state=on]:text-on-clr data-[state=on]:selection:bg-on-clr data-[state=on]:selection:text-clr` plus `toggleVariants({ size, noShadow })` plus caller `class`.

### Non-component exports

- `toggleVariants` (`tv` from `tailwind-variants`). Base classes: `peer bg-background text-foreground neoretro-border cursor-pointer focus-visible:neoretro-focus inline-flex items-center justify-center gap-2 whitespace-nowrap rounded text-sm font-bold outline-none disabled:neoretro-disable aria-invalid:border-red [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0`.
  - `size`: `default` = `h-10 min-w-10 px-2`; `sm` = `h-9 min-w-9 px-1.5`; `lg` = `h-11 min-w-11 px-2.5`.
  - `noShadow`: `true` = `''`; `false` = `neoretro-shadow`.
  - Defaults: `size: 'default'`, `noShadow: false`.
  - Signature: `toggleVariants(props?: { size?: 'default'|'sm'|'lg' | null; noShadow?: boolean | null; class?: ClassValue }) => string`.
- `type ToggleSize = VariantProps<typeof toggleVariants>['size']`.
- `type ToggleVariants = VariantProps<typeof toggleVariants>`.

## Underlying API (bits-ui 2.24.4 Toggle)

| prop              | type                              | default    | bindable | wrapper                                                                                                                                                  |
| ----------------- | --------------------------------- | ---------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pressed`         | `boolean`                         | `false`    | yes      | Bound with `bind:pressed`.                                                                                                                               |
| `onPressedChange` | `(pressed) => void`               | `noop`     | no       | Passed.                                                                                                                                                  |
| `disabled`        | `boolean \| null \| undefined`    | `false`    | no       | Passed.                                                                                                                                                  |
| `type`            | `'button' \| 'submit' \| 'reset'` | `'button'` | no       | Bits applies `mergeProps(restProps, state, { type })`, so bits' `type` wins over any `type` you pass. A Toggle cannot submit a form through the wrapper. |
| `id`              | `string`                          | generated  | no       | Passed.                                                                                                                                                  |
| `ref`             | `HTMLButtonElement`               | `null`     | yes      | Bound.                                                                                                                                                   |
| `child`           | `Snippet<[{ props, pressed }]>`   | none       | no       | Render delegation. Spread `props` on your element.                                                                                                       |
| `children`        | `Snippet<[{ pressed }]>`          | none       | no       | Passed. Receives `{ pressed }`.                                                                                                                          |
| `onclick`         | `MouseEventHandler`               | none       | no       | Passed through `restProps`. `mergeProps` composes it with bits' handler, so both run.                                                                    |

Attributes: `id`, `aria-pressed` (`true`/`false`), `data-state` (`on`/`off`), `data-disabled`, `disabled` (when disabled), `data-toggle-root`. Handler: `onclick`. Bits' `toggleAttrs` helper (`createBitsAttrs`, `parts: ["root"]`) is also exported. Bits exposes `setPressed(boolean)` and `toggle()` through its agent hook, not through the Svelte component API.

## Recipes

**Icon-only toggle**

```svelte
<Toggle color="yellow" bind:pressed aria-label="Italic"><ItalicIcon /></Toggle>
```

**Reacting to changes**

```svelte
<Toggle color="green" onPressedChange={(p) => save(p)}>Save</Toggle>
```

**Pressed-aware label (children snippet)**

```svelte
<Toggle color="cyan">
  {#snippet children({ pressed })}
    {pressed ? 'On' : 'Off'}
  {/snippet}
</Toggle>
```

**Size and flat style**

```svelte
<Toggle color="red" size="sm" noShadow>Compact</Toggle>
```

**Disabled**

```svelte
<Toggle color="blue" disabled>Locked</Toggle>
```

**Custom element via child**

```svelte
<Toggle color="magenta">
  {#snippet child({ props, pressed })}
    <a {...props} href="#">{pressed ? 'Pinned' : 'Pin'}</a>
  {/snippet}
</Toggle>
```

Note: `color` is required on the wrapper even when `child` is used, because the wrapper always sets `data-color`.

## Styling and theming

- `color` drives the pressed background and text: on state uses `bg-clr` and `text-on-clr`, which come from `[data-color]` in `tailwind.css` (`--clr` and `--on-clr`). Unpressed state uses `bg-background text-foreground`.
- Shadow: `neoretro-shadow` (unless `noShadow`). It presses in on `active:` through `data-pressable`.
- Border: `neoretro-border`. Focus: `focus-visible:neoretro-focus`. Disabled: `disabled:neoretro-disable`.
- Icons inside: auto-sized to `size-4` and `pointer-events-none` by the base classes.
- `class` is for layout only (width, margin). `size` is the only supported size control; do not add `size-*` through `class` to change the height.

## Accessibility and keyboard

- Role: native `button` with `aria-pressed` (true/false). Screen readers announce the pressed state.
- Keys: `Enter` and `Space` activate, native button behavior.
- Consumer must supply: an accessible name (text content or `aria-label`) when the toggle is icon-only.
- Focus ring: `neoretro-focus` on `focus-visible`.

## Pitfalls

- `color` is required. Without it, the type check fails and the pressed color is missing.
- `class` cannot override `noShadow` or `size` cleanly because `toggleVariants` merges them; use the props.
- `type` is forced to `button` by bits (`mergeProps(restProps, state, { type })`), so passing `type="submit"` has no effect.
- `toggleVariants` classes include `aria-invalid:border-red` but the Toggle does not set `aria-invalid`; set it yourself when needed.
- Differences from shadcn-svelte: adds required `color`, a `noShadow` prop, and neo-retro border and shadow. There is no `variant` prop (no outline variant).

## Playground spec

```json
{
  "component": "toggle",
  "events": [{ "name": "onPressedChange", "part": "Toggle.Root", "signature": "(pressed: boolean) => void" }],
  "parts": [
    {
      "part": "Toggle.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Pressed color."
        },
        {
          "name": "pressed",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": true,
          "description": "Pressed state."
        },
        {
          "name": "size",
          "type": "'default' | 'sm' | 'lg'",
          "control": "select",
          "options": ["default", "sm", "lg"],
          "default": "default",
          "required": false,
          "bindable": false,
          "description": "Size variant."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Remove the hard shadow."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable the toggle."
        },
        {
          "name": "onPressedChange",
          "type": "(pressed: boolean) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Fired on user press."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "Toggle.Root": { "color": "cyan", "pressed": false, "size": "default" } } },
    { "name": "small-flat", "props": { "Toggle.Root": { "color": "yellow", "size": "sm", "noShadow": true } } }
  ],
  "slots": [{ "name": "children", "part": "Toggle.Root", "sample": "Bold" }]
}
```
