---
name: spinner
title: Spinner
type: ui
category: feedback
import: "#lib/components/ui/spinner/index.js"
source: src/lib/registry/ui/spinner/
underlying: [@lucide/svelte@1.96.0 Hourglass]
---

# Spinner

## Overview

An animated hourglass icon that signals an indeterminate wait. It is a Lucide icon with `role="status"` and `aria-label="Loading"`, rotated by `animate-spin`. Use it for a short wait where the amount of progress is unknown.

Use `Progress` when you know the percentage. Use `Skeleton` when you can show the shape of the content that is loading.

## Install

`bun x shadcn-svelte@latest add spinner`

Registry dependencies: none. **npm dependency:** `@lucide/svelte`, declared under `devDependencies` in the `spinner` entry of `registry.json`.

## Quick start

```svelte
<script lang="ts">
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<Spinner />
<Spinner color="blue" />
```

No prop is required.

## Anatomy

```
Spinner               (svg from @lucide/svelte Hourglass, role="status")
```

| part | export names (index.ts)                | renders | required? |
| ---- | -------------------------------------- | ------- | --------- |
| Root | `Spinner` (default export re-exported) | `svg`   | no        |

`index.ts` exports one name: `Spinner`. No aliases.

## Neo-Retro API

### Spinner

The prop type is `ComponentProps<typeof HourglassIcon> & { color?: Color }`, so it takes every Lucide icon prop plus `color`.

| prop                  | type               | default        | required | bindable | what it does                                                                                                                             |
| --------------------- | ------------------ | -------------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `color`               | `Color`            | `undefined`    | no       | no       | When set: `data-color` is set and the icon uses `text-clr`. When unset: `text-on-clr`. The `color` attribute is not forwarded to Lucide. |
| `class`               | `string`           | none           | no       | no       | Merged via `cn()` with `size-4 animate-spin`. Use `size-*` to resize.                                                                    |
| `size`                | `number \| string` | `24` in Lucide | no       | no       | Lucide sets `width`/`height` attributes from it, but the `size-4` class overrides them through CSS. Use `class="size-*"` instead.        |
| `strokeWidth`         | `number \| string` | `2`            | no       | no       | Lucide stroke width.                                                                                                                     |
| `absoluteStrokeWidth` | `boolean`          | `false`        | no       | no       | Deprecated in Lucide 1.96 (use `nonScalingStroke`). Forwarded.                                                                           |
| `nonScalingStroke`    | `boolean`          | `false`        | no       | no       | Lucide: keeps stroke width when scaled. Forwarded.                                                                                       |
| `title`               | `string`           | none           | no       | no       | Lucide icon title. Forwarded.                                                                                                            |
| `children`            | `Snippet`          | none           | no       | no       | Lucide passes children into the SVG. Forwarded.                                                                                          |
| other SVG attributes  | native             | none           | no       | no       | Spread last, so you can override `role`, `aria-label`, `data-*`.                                                                         |

Set by the component: `role="status"`, `aria-label="Loading"`, `data-color={color}`, and classes `size-4 animate-spin` plus `text-clr` or `text-on-clr`.

Colour: `color` sets `data-color`, which sets `--clr` on the icon. The icon's `text-clr` class then uses that colour.

### Non-component exports

None.

## Underlying API (@lucide/svelte 1.96.0 Hourglass)

`Spinner` renders `Hourglass` (`@lucide/svelte/icons/hourglass`), which renders the Lucide `Icon` component. The wrapper passes every prop through except `class` and `color`, which it handles itself.

| Lucide prop                                                                   | pass-through?                                      | note                                                                               |
| ----------------------------------------------------------------------------- | -------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `color`                                                                       | hidden (the wrapper's `color` is the `Color` name) | Lucide's stroke colour defaults to `currentColor`; use the wrapper `color` instead |
| `size`                                                                        | passed                                             | sets `width`/`height` attributes; overridden by `size-4` CSS                       |
| `strokeWidth`, `absoluteStrokeWidth`, `nonScalingStroke`, `title`, `children` | passed                                             | see table above                                                                    |

The spin comes from the `animate-spin` class, not from Lucide.

Lucide's `Icon` component adds `aria-hidden="true"` only when none of its accessibility props (`aria-*`, `role` or `title`) are passed. The spinner always passes `role` and `aria-label`, so the icon is never hidden by Lucide.

## Recipes

Spinner inside a button:

```svelte
<script lang="ts">
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<button type="button" disabled>
  <Spinner class="size-4" /> Saving
</button>
```

Larger spinner: `<Spinner class="size-8" color="cyan" />`.

Spinner with a visible label instead of the default ARIA label:

```svelte
<Spinner aria-label="Loading your files" />
```

Show while loading:

```svelte
{#if loading}
  <Spinner />
{:else}
  <Results />
{/if}
```

## Styling and theming

- Colour: `color` (the 16 names in `_shared.md`). Without it, the icon uses `text-on-clr`, which follows the surrounding `[data-color]` context.
- Size: `class="size-*"`. Do not rely on `size`.
- Animation: `animate-spin` (Tailwind's default spin keyframes). The shadow and border do not apply: the spinner is a bare icon.

## Accessibility and keyboard

- `role="status"` makes it a live region, and `aria-label="Loading"` is its accessible name. Screen readers announce changes to a live region, not the label on its own, so put the spinner next to text that says what is loading when that matters.
- Override `aria-label` through props when the default text is too generic.
- The spinner is not focusable and has no keyboard behaviour.

## Pitfalls

- `color` is optional. When it is unset, the icon uses `text-on-clr`.
- `size` looks like a size prop but is overridden by the `size-4` class. Use `class="size-*"`.
- The component does not expose its own `size` variants. Use `class`.
- The default `aria-label="Loading"` is English and is not translated.

## Playground spec

```json
{
  "component": "spinner",
  "events": [],
  "parts": [
    {
      "part": "Spinner",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Icon colour. Sets data-color and text-clr. Unset uses text-on-clr."
        },
        {
          "name": "strokeWidth",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 4,
          "step": 0.5,
          "default": 2,
          "required": false,
          "bindable": false,
          "description": "Lucide stroke width."
        },
        {
          "name": "nonScalingStroke",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Keeps the stroke width when the icon is scaled."
        },
        {
          "name": "aria-label",
          "type": "string",
          "control": "text",
          "default": "Loading",
          "required": false,
          "bindable": false,
          "description": "Accessible name for the status region."
        },
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "default": "size-4 animate-spin",
          "required": false,
          "bindable": false,
          "description": "Layout classes. Use size-* to resize."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "Spinner": {} } },
    { "name": "large-cyan", "props": { "Spinner": { "color": "cyan", "class": "size-8 animate-spin" } } }
  ],
  "slots": []
}
```
