---
name: card
title: Card
type: ui
category: layout
import: '#lib/components/ui/card/index.js'
source: src/lib/registry/ui/card/
underlying: []
---

# Card

## Overview

A bordered, shadowed surface that groups a header, body and footer. Every part is a plain `<div>` (the description is a `<p>`). Use it for a self-contained block of content. Use `Alert` for a status message, `Item` for a row in a list, and `Skeleton` while content is loading.

## Install

`bun x shadcn-svelte@latest add card`

Registry dependencies: none. npm dependencies: none.

## Quick start

```svelte
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<Card.Root color="white">
  <Card.Header>
    <Card.Title>Server status</Card.Title>
    <Card.Description>Last checked 2 minutes ago.</Card.Description>
    <Card.Action>
      <button type="button">Refresh</button>
    </Card.Action>
  </Card.Header>
  <Card.Content>
    <p>All 3 services are healthy.</p>
  </Card.Content>
  <Card.Footer>
    <span>Region: eu-west</span>
  </Card.Footer>
</Card.Root>
```

`color` is the only required prop.

## Anatomy

```
Card.Root                 (div, data-slot="card")
├── Card.Header           (div, data-slot="card-header")
│   ├── Card.Title        (div, data-slot="card-title")
│   ├── Card.Description  (p,   data-slot="card-description")
│   └── Card.Action       (div, data-slot="card-action")
├── Card.Content          (div, data-slot="card-content")
└── Card.Footer           (div, data-slot="card-footer")
```

| part        | export names                     | renders | required?     |
| ----------- | -------------------------------- | ------- | ------------- |
| Root        | `Root`, `Card`                   | `div`   | yes (`color`) |
| Header      | `Header`, `CardHeader`           | `div`   | no            |
| Title       | `Title`, `CardTitle`             | `div`   | no            |
| Description | `Description`, `CardDescription` | `p`     | no            |
| Action      | `Action`, `CardAction`           | `div`   | no            |
| Content     | `Content`, `CardContent`         | `div`   | no            |
| Footer      | `Footer`, `CardFooter`           | `div`   | no            |

The index exports exactly these 14 names (7 short names, 7 `Card`-prefixed aliases). No other export exists.

## Neo-Retro API

### Card.Root

| prop                                   | type                       | default | required | bindable | what it does                                                                                                    |
| -------------------------------------- | -------------------------- | ------- | -------- | -------- | --------------------------------------------------------------------------------------------------------------- |
| `color`                                | `Color` (see `_shared.md`) | none    | yes      | no       | Sets `data-color`. The surface uses `neoretro-clr`, so it takes the theme colour.                               |
| `noShadow`                             | `boolean`                  | `false` | no       | no       | When `true`, omits the `neoretro-shadow` class.                                                                 |
| `ref`                                  | `HTMLDivElement \| null`   | `null`  | no       | yes      | Bound to the root `div` through `bind:this`.                                                                    |
| `class`                                | `string`                   | none    | no       | no       | Merged with the base classes. Use for layout only.                                                              |
| `children`                             | `Snippet`                  | none    | no       | no       | Rendered inside the `div`.                                                                                      |
| other `HTMLAttributes<HTMLDivElement>` | native                     | none    | no       | no       | Spread last (`{...restProps}`), so they reach the `div`. A `data-slot` you pass will override the built-in one. |

Base classes: `gap-4 rounded neoretro-border neoretro-clr py-4 flex flex-col`, plus `neoretro-shadow` unless `noShadow`.

Data attributes set: `data-slot="card"`, `data-color={color}`.

Colour inheritance: `color` is set on the root only. Children inherit it through the CSS variables that `[data-color]` sets (`--clr`, `--on-clr`). The children themselves set no `data-color`.

### Card.Header

`<div>`, `data-slot="card-header"`. Props: `ref` (bindable), `class`, `children`, native `div` attributes.
Base classes: `gap-1.5 px-4 [.border-b]:pb-6 @container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start has-data-[slot=card-action]:grid-cols-[1fr_auto]`. When a `Card.Action` is a child, the header becomes a two-column grid.

### Card.Title

`<div>`, `data-slot="card-title"`. Props: `ref` (bindable), `class`, `children`, native `div` attributes.
Base classes: `text-xl font-bold tracking-tight`.

### Card.Description

`<p>`, `data-slot="card-description"`. Props: `ref` (bindable, `HTMLParagraphElement`), `class`, `children`, native `p` attributes.
Base classes: `text-sm`.

### Card.Action

`<div>`, `data-slot="card-action"`. Props: `ref` (bindable), `class`, `children`, native `div` attributes.
Base classes: `col-start-2 row-span-2 row-start-1 self-start justify-self-end`. Place it inside `Card.Header`. It is positioned by the header's grid.

### Card.Content

`<div>`, `data-slot="card-content"`. Props: `ref` (bindable), `class`, `children`, native `div` attributes.
Base classes: `px-4`.

### Card.Footer

`<div>`, `data-slot="card-footer"`. Props: `ref` (bindable), `class`, `children`, native `div` attributes.
Base classes: `px-4 [.border-t]:pt-4 flex items-center`. The `[.border-t]` variant adds top padding when a `.border-t` class is on the footer.

### Non-component exports

None. The index exports only the 14 component aliases listed in Anatomy.

## Underlying API

None. Every part is a plain HTML element and wraps no Bits UI primitive. Native attributes that matter: `id`, `role`, `aria-*`, `data-*`, `hidden`, `tabindex`, `onclick` and other DOM event handlers (all forwarded through `restProps`).

## Recipes

Controlled element reference:

```svelte
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';

  let el: HTMLDivElement | null = $state(null);
</script>

<Card.Root color="blue" bind:ref={el}>
  <Card.Content>Measured on mount: {el?.offsetHeight ?? 0}px</Card.Content>
</Card.Root>
```

Without shadow (for example inside a dense layout):

```svelte
<Card.Root color="yellow" noShadow>...</Card.Root>
```

Card with a header action on the right:

```svelte
<Card.Header>
  <Card.Title>Inbox</Card.Title>
  <Card.Action><button type="button">New</button></Card.Action>
</Card.Header>
```

Bottom-bordered header (the `[.border-b]` variant adds bottom padding only if the class is present):

```svelte
<Card.Header class="pb-6 border-b">...</Card.Header>
```

Responsive width via `class` (layout only):

```svelte
<Card.Root color="cyan" class="max-w-sm w-full">...</Card.Root>
```

## Styling and theming

- `color` accepts the 16 names in `_shared.md`. It becomes `data-color` and the theme variables resolve from it.
- Do not set colours, borders, shadows or corners through `class`. Use `color` and `noShadow`.
- Shadow: `neoretro-shadow`. The shadow is removed only by `noShadow`.
- Border: `neoretro-border`. Corners: `rounded`.
- No size variants. `sm` and `lg` are intentionally not provided (see Pitfalls).
- No animations on the card itself.

## Accessibility and keyboard

- The component adds no role. A card is a generic container, so its structure comes from the markup you put inside it.
- Use a heading element for the title if the card has a semantic heading role. `Card.Title` is a `div`, so pass `role="heading"` and `aria-level` through its native attributes, or wrap the title's text in your own heading element inside the `Card.Title`.
- The card has no keyboard behaviour. `Card.Action` contents are ordinary controls and keep their own focus.

## Pitfalls

- `color` is required. Omitting it fails type-checking, and the attribute is not set at runtime.
- No `size` prop, including when syncing with upstream shadcn-svelte.
- `Card.Description` renders a `<p>`. Do not put block elements (`div`, lists) inside it. Use `Card.Content` for those.
- `Card.Action` only lays out correctly inside `Card.Header`. Outside it, it is just a `div` with grid-placement classes that have no effect.
- The header's `has-data-[slot=card-action]` rule depends on the `data-slot` attribute. If you override `data-slot` on `Card.Action`, the two-column header layout stops applying.
- Compared with shadcn-svelte: the shadcn version uses theme tokens and a `size` concept. This version uses `color` and `noShadow` instead.

## Playground spec

```json
{
  "component": "card",
  "events": [],
  "parts": [
    {
      "part": "Card.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Surface colour. Sets data-color and the theme variables for children."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Omits the neoretro-shadow class when true."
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
      "part": "Card.Header",
      "props": []
    },
    {
      "part": "Card.Title",
      "props": []
    },
    {
      "part": "Card.Description",
      "props": []
    },
    {
      "part": "Card.Action",
      "props": []
    },
    {
      "part": "Card.Content",
      "props": []
    },
    {
      "part": "Card.Footer",
      "props": []
    }
  ],
  "presets": [
    { "name": "default", "props": { "Card.Root": { "color": "white", "noShadow": false } } },
    { "name": "flat", "props": { "Card.Root": { "color": "yellow", "noShadow": true } } }
  ],
  "slots": [
    { "name": "children", "part": "Card.Root", "sample": "Card body" },
    { "name": "children", "part": "Card.Title", "sample": "Card title" },
    { "name": "children", "part": "Card.Description", "sample": "Card description" },
    { "name": "children", "part": "Card.Content", "sample": "Card content" },
    { "name": "children", "part": "Card.Footer", "sample": "Card footer" }
  ]
}
```
