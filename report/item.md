---
name: item
title: Item
type: ui
category: data
import: '#lib/components/ui/item/index.js'
source: src/lib/registry/ui/item/
underlying: [bits-ui@2.24.4 Separator]
---

# Item

## Overview

A bordered, shadowed row for lists of things: a media thumbnail or icon, a title and description, and trailing actions. `Item.Group` stacks items in a column. `Item.Root` can render as any element through its `child` snippet, so a whole row can be a link or a button.

Use `Item` for a repeated row in a list or settings page. Use `Card` for a single standalone block. Use `Badge` for a short inline label, and `Skeleton` for a loading placeholder.

## Install

`bun x shadcn-svelte@latest add item`

Registry dependencies: `separator` (installed automatically). npm dependencies: none.

## Quick start

```svelte
<script lang="ts">
  import * as Item from '#lib/components/ui/item/index.js';
</script>

<Item.Group>
  <Item.Root color="white">
    <Item.Media color="blue" variant="icon">
      <span aria-hidden="true">@</span>
    </Item.Media>
    <Item.Content>
      <Item.Title>Email notifications</Item.Title>
      <Item.Description>Send a message when a task is assigned to you.</Item.Description>
    </Item.Content>
    <Item.Actions>
      <button type="button">Edit</button>
    </Item.Actions>
  </Item.Root>
</Item.Group>
```

`Item.Root` requires `color`. `Item.Media` takes `color` as optional.

## Anatomy

```
Item.Group                  (div, data-slot="item-group")
└── Item.Root               (div, data-slot="item")   or child snippet element
    ├── Item.Media          (div, data-slot="item-media")
    ├── Item.Content        (div, data-slot="item-content")
    │   ├── Item.Title      (div, data-slot="item-title")
    │   └── Item.Description(p,   data-slot="item-description")
    ├── Item.Actions        (div, data-slot="item-actions")
    ├── Item.Header         (div, data-slot="item-header")
    ├── Item.Footer         (div, data-slot="item-footer")
    └── Item.Separator      (Separator, data-slot="item-separator")
```

Header, Footer and Separator are meant to sit inside the Root. They are shown above as siblings for the tree only.

| part        | export names                     | renders                                                        | required?     |
| ----------- | -------------------------------- | -------------------------------------------------------------- | ------------- |
| Root        | `Root`, `Item`                   | `div`, or the element you return from `child`                  | yes (`color`) |
| Group       | `Group`, `ItemGroup`             | `div`                                                          | no            |
| Separator   | `Separator`, `ItemSeparator`     | Bits UI `Separator` root (`div`) with a horizontal orientation | no            |
| Header      | `Header`, `ItemHeader`           | `div`                                                          | no            |
| Footer      | `Footer`, `ItemFooter`           | `div`                                                          | no            |
| Content     | `Content`, `ItemContent`         | `div`                                                          | no            |
| Title       | `Title`, `ItemTitle`             | `div`                                                          | no            |
| Description | `Description`, `ItemDescription` | `p`                                                            | no            |
| Actions     | `Actions`, `ItemActions`         | `div`                                                          | no            |
| Media       | `Media`, `ItemMedia`             | `div`                                                          | no (`color`)  |

Exports 20 names: 10 short names and 10 `Item`-prefixed aliases. No other export exists.

## Neo-Retro API

### Item.Root

| prop                                   | type                                            | default     | required | bindable | what it does                                                                                                                                     |
| -------------------------------------- | ----------------------------------------------- | ----------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `color`                                | `Color`                                         | none        | yes      | no       | Sets `data-color`; the surface uses `neoretro-clr`.                                                                                              |
| `size`                                 | `'default' \| 'sm'`                             | `'default'` | no       | no       | `default` adds `gap-4 p-4`; `sm` adds `gap-2.5 px-4 py-3`. Sets `data-size`.                                                                     |
| `noShadow`                             | `boolean`                                       | `false`     | no       | no       | When `true`, omits `neoretro-shadow`.                                                                                                            |
| `pressable`                            | `boolean`                                       | `undefined` | no       | no       | When truthy, sets `data-pressable` (an empty attribute). The shadow then moves on press.                                                         |
| `child`                                | `Snippet<[{ props: Record<string, unknown> }]>` | `undefined` | no       | no       | Render delegation. Receives `props` and must spread them on its element.                                                                         |
| `ref`                                  | `HTMLDivElement \| null`                        | `null`      | no       | yes      | The root element, in both branches. In child mode it is set through an attachment in `props` on the element you spread them onto (see Pitfalls). |
| `class`                                | `string`                                        | none        | no       | no       | Merged via `cn()`. Layout only.                                                                                                                  |
| `children`                             | `Snippet`                                       | none        | no       | no       | Rendered in the default branch only.                                                                                                             |
| other `HTMLAttributes<HTMLDivElement>` | native                                          | none        | no       | no       | Spread on the element. In child mode they are spread into `props`.                                                                               |

Base classes: `group/item neoretro-focus rounded neoretro-border neoretro-clr text-sm mb-2 flex flex-wrap items-center transition-colors duration-100 outline-none`, plus `neoretro-shadow` unless `noShadow`, plus the size classes.

Data attributes set: `data-slot="item"`, `data-color={color}`, `data-size={size}`, `data-pressable` (only when `pressable` is truthy).

Child-mode attributes: the same `data-slot`, `data-color`, `data-size` and `data-pressable` values are put into `props`, along with the merged `class` and an attachment that binds `ref`.

Color inheritance: `color` sets the `[data-color]` variables. Descendants inherit `--clr` and `--on-clr`. `Item.Media` in `icon` and `image` variants also uses `neoretro-clr`.

### Item.Group

`div`, `data-slot="item-group"`, no role. Props: `ref`, `class`, `children`, native `div` attributes. Base class: `group/item-group flex flex-col`.

### Item.Content

`div`, `data-slot="item-content"`. Props: `ref`, `class`, `children`, native `div` attributes. Base classes: `gap-1 flex flex-1 flex-col [&+[data-slot=item-content]]:flex-none`.

### Item.Title

`div`, `data-slot="item-title"`. Props: `ref`, `class`, `children`, native `div` attributes. Base classes: `gap-2 text-sm leading-snug font-bold tracking-tight flex w-fit items-center`.

### Item.Description

`p`, `data-slot="item-description"`. Props: `ref` (`HTMLParagraphElement`), `class`, `children`, native `p` attributes. Base classes: `text-sm leading-normal font-normal [&>a]:neoretro-link line-clamp-2`. Links inside it get `neoretro-link`. The text is clamped to two lines.

### Item.Actions

`div`, `data-slot="item-actions"`. Props: `ref`, `class`, `children`, native `div` attributes. Base classes: `gap-2 flex items-center`.

### Item.Header

`div`, `data-slot="item-header"`. Props: `ref`, `class`, `children`, native `div` attributes. Base classes: `gap-2 flex basis-full items-center justify-between`.

### Item.Footer

`div`, `data-slot="item-footer"`. Props: `ref`, `class`, `children`, native `div` attributes. Base classes: `gap-2 flex basis-full items-center justify-between`.

### Item.Media

`div`, `data-slot="item-media"`.

| prop                                                | type                             | default     | required | bindable | what it does                                                                                                                                                                              |
| --------------------------------------------------- | -------------------------------- | ----------- | -------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`                                           | `'default' \| 'icon' \| 'image'` | `'default'` | no       | no       | `icon`: 8 × 8 box with border and radius, child SVG at 4 × 4. `image`: 10 × 10 box with `overflow-hidden`, child `img` covers it. `default`: transparent, no border. Sets `data-variant`. |
| `color`                                             | `Color`                          | none        | no       | no       | Sets `data-color`. `neoretro-clr` applies only when `variant` is not `default`.                                                                                                           |
| `ref`, `class`, `children`, native `div` attributes |                                  |             | no       |          | as elsewhere                                                                                                                                                                              |

Base classes: `gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 flex shrink-0 items-center justify-center *:pointer-events-none group-has-data-[slot=item-description]/item:self-start`.

### Item.Separator

Wraps the registry `Separator`. Its prop type is `ComponentProps<typeof Separator>`, so it accepts everything `Separator` accepts. It sets `orientation="horizontal"` by default and `data-slot="item-separator"`. Its class is `my-0` plus your `class`. A caller-supplied `orientation` overrides the default because `restProps` is spread after it.

### Non-component exports

None. `index.ts` only re-exports components. There are no variant functions or types.

## Underlying API (bits-ui 2.24.4 Separator)

`Item.Separator` renders the registry Separator, which renders `bits-ui` `Separator.Root`. The wrapper passes through all Bits UI Separator props. The ones that matter here:

| prop             | type                         | default        | note                                                                                                   |
| ---------------- | ---------------------------- | -------------- | ------------------------------------------------------------------------------------------------------ |
| `orientation`    | `'horizontal' \| 'vertical'` | `'horizontal'` | `Item.Separator` sets `'horizontal'`; a caller value overrides it because `restProps` is spread after. |
| `decorative`     | `boolean`                    | `false`        | `true` gives `role="none"` and `aria-hidden="true"`.                                                   |
| `ref` (bindable) | `HTMLDivElement`             | `null`         | Bound by `Item.Separator` with `bind:ref`.                                                             |
| `child`          | `Snippet<[{ props }]>`       | none           | Passed through `restProps`.                                                                            |
| `children`       | `Snippet`                    | none           | Passed through `restProps`; with children, the Separator draws its label layout.                       |

Item adds no behavior of its own around the Bits primitive.

`Item.Root`, `Item.Group`, and the other parts are plain HTML and wrap no Bits UI primitive.

## Recipes

Pressable row that behaves as a link (child snippet):

```svelte
<Item.Root color="green" pressable>
  {#snippet child({ props })}
    <a href="/settings/profile" {...props}>
      <Item.Content>
        <Item.Title>Profile</Item.Title>
      </Item.Content>
    </a>
  {/snippet}
</Item.Root>
```

In child mode, the `a` gets the classes, `data-slot`, `data-color`, `data-size` and `data-pressable`. The children you put inside the snippet are your own.

Compact row: `<Item.Root color="white" size="sm">...</Item.Root>`.

Flat row with no shadow: `<Item.Root color="white" noShadow>...</Item.Root>`.

Image thumbnail:

```svelte
<Item.Media color="cyan" variant="image">
  <img src="/avatar.png" alt="" />
</Item.Media>
```

Footer row under the content, with a separator between rows:

```svelte
<Item.Group>
  <Item.Root color="white">
    <Item.Content><Item.Title>Build</Item.Title></Item.Content>
    <Item.Footer><span>Passed</span></Item.Footer>
  </Item.Root>
  <Item.Separator />
  <Item.Root color="white">...</Item.Root>
</Item.Group>
```

Controlled ref to the root element:

```svelte
<script lang="ts">
  let row: HTMLDivElement | null = $state(null);
</script>

<Item.Root color="white" bind:ref={row}>...</Item.Root>
```

Responsive layout via `class`: `<Item.Root color="white" class="flex-col sm:flex-row">`.

## Styling and theming

- Colors: `color` on `Item.Root` and `Item.Media` (one of the 16 theme color names). Do not set colors through `class`.
- Shadow: `neoretro-shadow`. On a pressable item the shadow moves on `:active` through the `data-pressable` rules in `tailwind.css`. Use `noShadow` to remove it.
- Size: only `default` and `sm`.
- Animations: `transition-colors duration-100` on the root. The media icon/image has no animation.
- `class` is for layout (widths, flex direction, gaps). Use it on any part.

## Accessibility and keyboard

- `Item.Group` sets no role. If the rows form a list, add `role="list"` to the group and `role="listitem"` to each `Item.Root` yourself.
- The root has `outline-none` plus `neoretro-focus`, which draws a focus ring for keyboard users when the item is focusable. A non-focusable row gets no focus ring.
- In child mode the element you render is what receives focus and keyboard events. Use a real `a` or `button` for interactive rows.
- `Item.Media` icons: add `aria-hidden="true"` to decorative SVGs or text. `Item.Media` itself has no role.
- `Item.Description` clamps to two lines (`line-clamp-2`). Long text is hidden visually, not removed from the DOM.

## Pitfalls

- `Item.Root` `color` is required. `Item.Media` `color` is optional.
- **`ref` in child mode.** The attachment in `props` binds `ref` to the element you spread `props` onto, and resets it to `null` when that element unmounts. Spread `props` onto the element, or `bind:ref` stays `null`.
- Child mode drops `children`. `{@render children?.()}` only runs in the default branch, as in any `child` snippet. Put the content inside the snippet.
- **`Item.Group` has no role.** Add `role="list"` and `role="listitem"` yourself if screen readers should announce the rows as a list (see Accessibility).
- `size` values are `default` and `sm` only. There is no `xs` size and no `variant` prop in this registry.
- `Item.Media` `variant` defaults to `default`, which is transparent and has no border. Icons and images need `variant="icon"` or `variant="image"`.
- Differences from shadcn-svelte: shadcn-svelte `Item.Root` has `variant` (`default`, `outline`, `muted`) and `size` (`default`, `sm`, `xs`). This registry has neither `variant` nor `xs`. It has `noShadow`, `pressable` and `color` instead.
- `Item.Separator`'s `style` prop takes the separator's line style keywords (`solid`, `dashed`, `dotted`), which set the line variant. Any other value is set as the inline CSS `style` attribute.

## Playground spec

```json
{
  "component": "item",
  "events": [],
  "parts": [
    {
      "part": "Item.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Surface colour. Sets data-color."
        },
        {
          "name": "size",
          "type": "'default' | 'sm'",
          "control": "select",
          "options": ["default", "sm"],
          "default": "default",
          "required": false,
          "bindable": false,
          "description": "Padding and gap preset. Sets data-size."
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
          "name": "pressable",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Sets data-pressable so the shadow moves on press."
        },
        {
          "name": "child",
          "type": "Snippet<[{ props: Record<string, unknown> }]>",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Render delegation. Spread props on your element."
        },
        {
          "name": "ref",
          "type": "HTMLDivElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Reference to the root div (default and child mode)."
        }
      ]
    },
    {
      "part": "Item.Media",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Colour for icon and image variants."
        },
        {
          "name": "variant",
          "type": "'default' | 'icon' | 'image'",
          "control": "select",
          "options": ["default", "icon", "image"],
          "default": "default",
          "required": false,
          "bindable": false,
          "description": "Media box style."
        }
      ]
    },
    {
      "part": "Item.Separator",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": "black",
          "required": false,
          "bindable": false,
          "description": "Line colour, from the separator."
        },
        {
          "name": "thickness",
          "type": "'xs' | 'sm' | 'md' | 'lg'",
          "control": "select",
          "options": ["xs", "sm", "md", "lg"],
          "default": "sm",
          "required": false,
          "bindable": false,
          "description": "Line thickness, from the separator."
        },
        {
          "name": "style",
          "type": "'solid' | 'dashed' | 'dotted'",
          "control": "select",
          "options": ["solid", "dashed", "dotted"],
          "default": "solid",
          "required": false,
          "bindable": false,
          "description": "Line style keyword, from the separator. Other values are inline CSS."
        }
      ]
    },
    {
      "part": "Item.Group",
      "props": []
    },
    {
      "part": "Item.Content",
      "props": []
    },
    {
      "part": "Item.Title",
      "props": []
    },
    {
      "part": "Item.Description",
      "props": []
    },
    {
      "part": "Item.Actions",
      "props": []
    },
    {
      "part": "Item.Header",
      "props": []
    },
    {
      "part": "Item.Footer",
      "props": []
    }
  ],
  "presets": [
    { "name": "default", "props": { "Item.Root": { "color": "white", "size": "default" } } },
    { "name": "compact-pressable", "props": { "Item.Root": { "color": "green", "size": "sm", "pressable": true } } }
  ],
  "slots": [
    { "name": "children", "part": "Item.Root", "sample": "Item row" },
    { "name": "children", "part": "Item.Title", "sample": "Item title" },
    { "name": "children", "part": "Item.Description", "sample": "Item description" },
    { "name": "children", "part": "Item.Actions", "sample": "Action" }
  ]
}
```
