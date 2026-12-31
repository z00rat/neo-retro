---
name: badge
title: Badge
type: ui
category: feedback
import: '#lib/components/ui/badge/index.js'
source: src/lib/registry/ui/badge/
underlying: []
---

# Badge

## Overview

A small, bordered, coloured label for a status, count, category or tag. It renders a `<span>` by default and an `<a>` when you pass `href`. Use it for short text that sits inline with other content.

Use `Alert` for a message that needs a full sentence and a title. Use `Button` for an action. Use `Item` for a row.

## Install

`bun x shadcn-svelte@latest add badge`

Registry dependencies: none. npm dependencies: none.

## Quick start

```svelte
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<Badge color="green">Online</Badge>
<Badge color="red" href="/incidents/42">3 incidents</Badge>
```

`color` is the only required prop.

## Anatomy

```
Badge                    (span, or a when href is set; data-slot="badge")
└── children (text, or an svg icon)
```

| part  | export names | renders                           | required?     |
| ----- | ------------ | --------------------------------- | ------------- |
| Badge | `Badge`      | `span`, or `a` when `href` is set | yes (`color`) |

The index exports one name: `Badge`. It is a default export re-exported under a named export, so it
has no alias and no part components.

## Neo-Retro API

### Badge

| prop                         | type                  | default     | required | bindable | what it does                                                                                        |
| ---------------------------- | --------------------- | ----------- | -------- | -------- | --------------------------------------------------------------------------------------------------- |
| `color`                      | `Color`               | none        | yes      | no       | Sets `data-color`. The label uses `neoretro-clr`.                                                   |
| `href`                       | `string \| undefined` | `undefined` | no       | no       | When set, the element is `a` with this `href`. When empty or unset, the element is `span`.          |
| `ref`                        | `HTMLElement \| null` | `null`      | no       | yes      | Bound via `bind:this` on the rendered element.                                                      |
| `class`                      | `string`              | none        | no       | no       | Layout only.                                                                                        |
| `children`                   | `Snippet`             | none        | no       | no       | Label content.                                                                                      |
| other `HTMLAnchorAttributes` | native                | none        | no       | no       | Spread last. `target`, `rel`, `download`, `aria-*`, `data-*`, and event handlers reach the element. |

Base classes: `neoretro-focus gap-1 rounded neoretro-border neoretro-clr px-2.5 py-0.5 text-xs [&>svg]:size-3 inline-flex w-fit shrink-0 items-center justify-center whitespace-nowrap [&>svg]:pointer-events-none`.

Data attributes set: `data-slot="badge"`, `data-color={color}`.

Child SVG icons are sized `size-3` (12 px) and do not take pointer events.

Colour inheritance: `data-color` sets `--clr` and `--on-clr` on the badge. Children inherit them.

### Non-component exports

None.

## Underlying API

None. `Badge` is a plain `span` or `a` through `svelte:element`. Native attributes that matter when `href` is set: `target`, `rel`, `download`, `hreflang`, `referrerpolicy`. They are forwarded through `restProps`.

## Recipes

Status with an icon. Icons inside are auto-sized:

```svelte
<script lang="ts">
  import CheckIcon from '@lucide/svelte/icons/check';
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<Badge color="green"><CheckIcon /> Passed</Badge>
```

Link badge that opens in a new tab with safe `rel`:

```svelte
<Badge color="blue" href="https://example.com" target="_blank" rel="noopener noreferrer">Docs</Badge>
```

Counter with a bound element:

```svelte
<script lang="ts">
  let el: HTMLElement | null = $state(null);
</script>

<Badge color="magenta" bind:ref={el}>12</Badge>
```

Layout only with `class`: `<Badge color="cyan" class="mt-1">New</Badge>`.

## Styling and theming

- Colours come from `color` only. Do not override the border, shadow or background through `class`.
- Border: `neoretro-border`. Corners: `rounded`. No shadow on the badge.
- Focus: `neoretro-focus` gives a focus ring when the badge is focusable (an `a` with `href`).
- Size: fixed by `px-2.5 py-0.5 text-xs`. No size prop exists. Change layout with `class` only (e.g. `class="text-sm"` would fight `text-xs`, so avoid it).

## Accessibility and keyboard

- A `span` badge is not focusable and has no role. Its text is read as normal text.
- A badge with `href` is an `a`. It is focusable and activated with Enter. The `neoretro-focus` class draws the focus ring.
- A badge that only conveys a status (for example, "Online") should include that word in its text. Colour alone is not enough.
- Decorative icons inside should get `aria-hidden="true"`.

## Pitfalls

- `color` is required. It is typed as `Color` (16 names, see `_shared.md`).
- `href` decides the element. `href=""` is falsy and renders a `span` with no link.
- Badge does not forward `size`. No size prop exists in this registry.
- Badge has no `variant` prop (shadcn-svelte offers `variant` with values such as `default`, `secondary`, `destructive`, `outline`). This registry uses `color` instead.

## Playground spec

```json
{
  "component": "badge",
  "events": [],
  "parts": [
    {
      "part": "Badge",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Badge colour. Sets data-color."
        },
        {
          "name": "href",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "When set, the badge renders as a link."
        },
        {
          "name": "target",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Passed to the anchor when href is set."
        },
        {
          "name": "ref",
          "type": "HTMLElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Reference to the rendered element."
        }
      ]
    }
  ],
  "presets": [
    { "name": "status", "props": { "Badge": { "color": "green" } } },
    { "name": "link", "props": { "Badge": { "color": "blue", "href": "#" } } }
  ],
  "slots": [{ "name": "children", "part": "Badge", "sample": "New" }]
}
```
