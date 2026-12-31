---
name: skeleton
title: Skeleton
type: ui
category: feedback
import: '#lib/components/ui/skeleton/index.js'
source: src/lib/registry/ui/skeleton/
underlying: []
---

# Skeleton

## Overview

A placeholder block shown in the shape of content that is still loading. It is a bordered `div` with no children, styled with the same colour and shadow system as the other components, and it animates. Use it while data loads, sized with `class` to match the content it replaces.

Use `Spinner` for an indeterminate wait with no known layout. Use `Progress` for a wait with a known percentage.

## Install

`bun x shadcn-svelte@latest add skeleton`

Registry dependencies: none. npm dependencies: none listed in `registry.json` for `skeleton`.

## Quick start

```svelte
<script lang="ts">
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="gap-2 flex flex-col">
  <Skeleton color="white" class="h-4 w-48" />
  <Skeleton color="white" class="h-4 w-32" />
</div>
```

`color` is the only required prop.

## Anatomy

```
Skeleton              (div, data-slot="skeleton")
```

| part | export names (index.ts) | renders             | required?     |
| ---- | ----------------------- | ------------------- | ------------- |
| Root | `Root`, `Skeleton`      | `div` (no children) | yes (`color`) |

`index.ts` exports 2 names: `Root` and `Skeleton` (alias).

## Neo-Retro API

### Skeleton

| prop                                                    | type                     | default     | required | bindable | what it does                                                                                                                             |
| ------------------------------------------------------- | ------------------------ | ----------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `color`                                                 | `Color`                  | none        | yes      | no       | Sets `data-color`. The block uses `neoretro-clr`.                                                                                        |
| `noShadow`                                              | `boolean \| undefined`   | `undefined` | no       | no       | **Changes the animation, not only the shadow.** `true`: no shadow, `animate-pulse`. Falsy: `neoretro-shadow` plus `neoretro-shadow-bob`. |
| `ref`                                                   | `HTMLDivElement \| null` | `null`      | no       | yes      | Bound via `bind:this`.                                                                                                                   |
| `class`                                                 | `string`                 | none        | no       | no       | Merged via `cn()`. Use it for size.                                                                                                      |
| other `HTMLAttributes<HTMLDivElement>` minus `children` | native                   | none        | no       | no       | Spread last. `children` is removed from the type (`WithoutChildren`).                                                                    |

Base classes: `rounded neoretro-border neoretro-clr p-2`. Then either `animate-pulse` (when `noShadow`) or `neoretro-shadow neoretro-shadow-bob`, each with `motion-reduce:animate-none`, then your `class`.

Data attributes set: `data-slot="skeleton"`, `data-color={color}`.

Colour inheritance: `data-color` sets `--clr` and `--on-clr` on the block. There are no children, so only the block itself uses them.

### Non-component exports

None.

## Underlying API

None. The component is a plain `div`.

## Recipes

Text line placeholders:

```svelte
<Skeleton color="white" class="h-4 w-3/4" />
```

Avatar and text row:

```svelte
<div class="gap-3 flex items-center">
  <Skeleton color="white" class="size-10 rounded-full" />
  <div class="gap-2 flex flex-col">
    <Skeleton color="white" class="h-4 w-32" />
    <Skeleton color="white" class="h-3 w-24" />
  </div>
</div>
```

Flat, pulsing placeholder (no shadow):

```svelte
<Skeleton color="white" noShadow class="h-24 w-full" />
```

Swap in content when ready:

```svelte
<script lang="ts">
  let loading = $state(true);
</script>

{#if loading}
  <Skeleton color="white" class="h-32 w-full" />
{:else}
  <article>...</article>
{/if}
```

## Styling and theming

- Colour: `color`. Border: `neoretro-border`. Corners: `rounded`. Padding: `p-2`.
- Shadow: `neoretro-shadow` unless `noShadow`. The shadow itself bobs (`neoretro-shadow-bob`, 1.25 s loop).
- Size: set with `class` (`h-*`, `w-*`, `size-*`). There is no size prop.
- Animation: the default is the bobbing shadow. `noShadow` replaces it with `animate-pulse`. Both use `motion-reduce:animate-none`, so the animation stops when the user prefers reduced motion. The `noShadow` pulse still fades with opacity, which is an intentional exception to the no-opacity rule.

## Accessibility and keyboard

- The block has no role, no label and no `aria-busy`. Screen readers skip it silently unless you add them.
- Put `aria-busy="true"` on the region that is loading, and give a visible or `aria-live` status text, for example a visually hidden "Loading".
- Skeletons are not focusable and have no keyboard behaviour.

## Pitfalls

- `color` is required.
- **`noShadow` changes the animation, not only the shadow.** It switches from `neoretro-shadow neoretro-shadow-bob` to `animate-pulse`. It is not only "no shadow".
- The default `p-2` padding is applied to an empty block, so a `class` with a fixed height and width still gets 8 px of padding inside the border.
- No `children`. Passing children is a type error and they are not rendered.
- No `size` prop. Use `class`.
- Upstream shadcn-svelte `Skeleton` takes no colour; this registry requires `color`.

## Playground spec

```json
{
  "component": "skeleton",
  "events": [],
  "parts": [
    {
      "part": "Skeleton",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Block colour. Sets data-color."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Switches from the bobbing shadow to an animate-pulse placeholder with no shadow."
        },
        {
          "name": "ref",
          "type": "HTMLDivElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Reference to the block div."
        }
      ]
    }
  ],
  "presets": [
    { "name": "text-line", "props": { "Skeleton": { "color": "white", "noShadow": false } } },
    { "name": "pulse", "props": { "Skeleton": { "color": "white", "noShadow": true } } }
  ],
  "slots": []
}
```
