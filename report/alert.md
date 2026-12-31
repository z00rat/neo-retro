---
name: alert
title: Alert
type: ui
category: feedback
import: '#lib/components/ui/alert/index.js'
source: src/lib/registry/ui/alert/
underlying: []
---

# Alert

## Overview

A bordered, shadowed callout with an optional icon, a title, a description and an optional action in the top-right corner. The root defaults to `role="alert"`, and a `role` prop replaces it. Use it for a message that the user should notice, such as a warning or an error that came back from a request.

Use `Card` for a general content block. Use `Badge` for a short inline status. Use `Item` for a list row.

## Install

`bun x shadcn-svelte@latest add alert`

Registry dependencies: none. npm dependencies: none listed in `registry.json` for `alert`.

## Quick start

```svelte
<script lang="ts">
  import * as Alert from '#lib/components/ui/alert/index.js';
</script>

<Alert.Root color="red">
  <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"></svg>
  <Alert.Title>Payment failed</Alert.Title>
  <Alert.Description>Your card was declined. Try another card.</Alert.Description>
</Alert.Root>
```

`color` is the only required prop. An SVG child is auto-sized to 16 px and placed in the first column.

## Anatomy

```
Alert.Root            (div role="alert", data-slot="alert")
├── svg               (optional icon, sized by the root; direct child)
├── Alert.Title       (div, data-slot="alert-title")
├── Alert.Description (div, data-slot="alert-description")
└── Alert.Action      (div, data-slot="alert-action", absolute top-right)
```

| part        | export names                      | renders                       | required?     |
| ----------- | --------------------------------- | ----------------------------- | ------------- |
| Root        | `Root`, `Alert`                   | `div role="alert"` (default)  | yes (`color`) |
| Title       | `Title`, `AlertTitle`             | `div`                         | no            |
| Description | `Description`, `AlertDescription` | `div`                         | no            |
| Action      | `Action`, `AlertAction`           | `div` (absolutely positioned) | no            |

The package exports 8 names: 4 short names and 4 `Alert`-prefixed aliases.

## Neo-Retro API

### Alert.Root

| prop                                   | type                     | default | required | bindable | what it does                                                             |
| -------------------------------------- | ------------------------ | ------- | -------- | -------- | ------------------------------------------------------------------------ |
| `color`                                | `Color`                  | none    | yes      | no       | Sets `data-color`. The surface uses `neoretro-clr`.                      |
| `noShadow`                             | `boolean`                | `false` | no       | no       | When `true`, omits `neoretro-shadow`.                                    |
| `ref`                                  | `HTMLDivElement \| null` | `null`  | no       | yes      | Bound via `bind:this`.                                                   |
| `class`                                | `string`                 | none    | no       | no       | Merged via `cn()`. Layout only.                                          |
| `children`                             | `Snippet`                | none    | no       | no       | Alert contents.                                                          |
| other `HTMLAttributes<HTMLDivElement>` | native                   | none    | no       | no       | Spread after the default `role="alert"`, so a passed `role` replaces it. |

Base classes: `gap-y-0.5 rounded neoretro-border neoretro-clr px-4 py-3 has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-1 has-[>svg]:grid-cols-[--spacing(4)_1fr] has-data-[slot=alert-action]:pr-18 relative grid w-full grid-cols-[0_1fr] items-start [&>svg]:text-current`, plus `neoretro-shadow` unless `noShadow`.

Data attributes set: `data-slot="alert"`, `data-color={color}`. Default attribute: `role="alert"` (overridable through rest props).

Icon behaviour: a direct `svg` child is sized `size-4`, shifted down 4 px, coloured `currentColor`, and gets its own grid column when present (`has-[>svg]`).

### Alert.Title

`div`, `data-slot="alert-title"`. Props: `ref`, `class`, `children`, native `div` attributes. Base classes: `min-h-4 text-lg font-bold tracking-tight col-start-2 line-clamp-1`. The title is one line (`line-clamp-1`).

### Alert.Description

`div`, `data-slot="alert-description"`. Props: `ref`, `class`, `children`, native `div` attributes. Base classes: `gap-1 text-sm [&_p]:leading-relaxed col-start-2 grid justify-items-start`. Child `p` elements get `leading-relaxed`.

### Alert.Action

`div`, `data-slot="alert-action"`. Props: `ref`, `class`, `children`, native `div` attributes. Base classes: `top-2.5 right-3 absolute`. The root adds `pr-18` (via `has-data-[slot=alert-action]`) so the title does not run under it. Only one action is intended per alert.

### Non-component exports

None.

## Underlying API

None. Every part is a plain `div`. The native attributes that matter are `id`, `aria-*`, `data-*`, and event handlers, all forwarded through `restProps`. `role` defaults to `alert` and can be overridden.

## Recipes

Alert with an action button:

```svelte
<Alert.Root color="yellow">
  <Alert.Title>Storage almost full</Alert.Title>
  <Alert.Description>You have used 92% of your quota.</Alert.Description>
  <Alert.Action><button type="button">Manage</button></Alert.Action>
</Alert.Root>
```

No shadow (for an inline, flat message): `<Alert.Root color="blue" noShadow>...</Alert.Root>`.

Icon in the first column (any SVG direct child):

```svelte
<script lang="ts">
  import AlertTriangleIcon from '@lucide/svelte/icons/triangle-alert';
</script>

<Alert.Root color="red">
  <AlertTriangleIcon />
  <Alert.Title>Build failed</Alert.Title>
  <Alert.Description>Check the logs for step 3.</Alert.Description>
</Alert.Root>
```

Description only (no title): `<Alert.Root color="green"><Alert.Description>Saved.</Alert.Description></Alert.Root>`.

## Styling and theming

- Colour comes from `color` only. Do not set background or border colours through `class`.
- Shadow: `neoretro-shadow`. Removed by `noShadow`.
- Border: `neoretro-border`. Corners: `rounded`.
- Icon: give it `size-4` by default. Do not set its colour; it inherits `currentColor` from the alert colour.
- No size variants. No animations.

## Accessibility and keyboard

- The root has `role="alert"` unless you pass another `role`. Screen readers announce its contents when it is rendered or updated. Render alerts only when they should be announced, or keep one live alert mounted and change its text.
- The alert has no keyboard behaviour. If `Alert.Action` contains a button, the button is focusable through normal tab order.
- Decorative icons should carry `aria-hidden="true"`.
- To use a different live-region role, pass `role` to the root.

## Pitfalls

- `color` is required.
- Every alert is announced by screen readers when mounted. Showing many alerts at once can be noisy.
- `Alert.Action` is absolutely positioned. It overlaps any content that is not padded. The root's `pr-18` padding (applied only when `Alert.Action` is a child) leaves room for it.
- Icon detection uses `:has(> svg)` and `[&>svg]`. An icon wrapped in another element (for example a `span`) is not sized or shifted; add your own classes in that case.
- No `variant` or `size` prop exists. Shadcn-svelte uses `variant` (`default`, `destructive`). This registry uses `color` instead.

## Playground spec

```json
{
  "component": "alert",
  "events": [],
  "parts": [
    {
      "part": "Alert.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Alert colour. Sets data-color."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Omits the neoretro-shadow class."
        },
        {
          "name": "ref",
          "type": "HTMLDivElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Reference to the root div."
        }
      ]
    },
    {
      "part": "Alert.Title",
      "props": []
    },
    {
      "part": "Alert.Description",
      "props": []
    },
    {
      "part": "Alert.Action",
      "props": []
    }
  ],
  "presets": [
    { "name": "warning", "props": { "Alert.Root": { "color": "yellow", "noShadow": false } } },
    { "name": "error", "props": { "Alert.Root": { "color": "red", "noShadow": false } } }
  ],
  "slots": [
    { "name": "children", "part": "Alert.Title", "sample": "Heads up" },
    { "name": "children", "part": "Alert.Description", "sample": "Something needs your attention." },
    { "name": "children", "part": "Alert.Action", "sample": "Dismiss" }
  ]
}
```
