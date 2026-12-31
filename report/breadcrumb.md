---
name: breadcrumb
title: Breadcrumb
type: ui
category: navigation
import: '#lib/components/ui/breadcrumb/index.js'
source: src/lib/registry/ui/breadcrumb/
underlying: []
---

# Breadcrumb

## Overview

`Breadcrumb` shows where the current page sits in a hierarchy as a row of links, separators and a final
(non-link) current page. It is a plain HTML wrapper: `nav` > `ol` > `li` items, with Neo-Retro borders,
shadow and link styles.

Use it for location trails. Use `pagination` for paging through a list. Use a plain `<nav>` with links
when a trail is not needed.

## Install

`bun x shadcn-svelte@latest add breadcrumb`

Registry dependencies: none. npm dependencies: `@lucide/svelte`, used by the separator and ellipsis icons.

## Quick start

```svelte
<script lang="ts">
  import * as Breadcrumb from '#lib/components/ui/breadcrumb/index.js';
</script>

<Breadcrumb.Root>
  <Breadcrumb.List color="white">
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Separator />
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/components">Components</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Separator />
    <Breadcrumb.Item>
      <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
    </Breadcrumb.Item>
  </Breadcrumb.List>
</Breadcrumb.Root>
```

## Anatomy

```text
Breadcrumb.Root          nav (aria-label="breadcrumb")
└── Breadcrumb.List      ol  (color, border, shadow)
    ├── Breadcrumb.Item      li
    │   └── Breadcrumb.Link  a   (or child snippet)
    ├── Breadcrumb.Separator li  (chevron by default)
    ├── Breadcrumb.Item      li
    │   └── Breadcrumb.Ellipsis span  (collapsed items)
    └── Breadcrumb.Item      li
        └── Breadcrumb.Page  span  (current page)
```

| Part      | Export names                       | Renders                      | Required? |
| --------- | ---------------------------------- | ---------------------------- | --------- |
| Root      | `Root`, `Breadcrumb`               | `nav`                        | no        |
| List      | `List`, `BreadcrumbList`           | `ol`                         | `color`   |
| Item      | `Item`, `BreadcrumbItem`           | `li`                         | no        |
| Link      | `Link`, `BreadcrumbLink`           | `a` (or the `child` snippet) | no        |
| Page      | `Page`, `BreadcrumbPage`           | `span` (current item)        | no        |
| Separator | `Separator`, `BreadcrumbSeparator` | `li`                         | no        |
| Ellipsis  | `Ellipsis`, `BreadcrumbEllipsis`   | `span`                       | no        |

Both the short and `Breadcrumb*` names are exported. No types are exported.

## Neo-Retro API

### Root

| Prop       | Type                          | Default | Required | Bindable | Notes                                       |
| ---------- | ----------------------------- | ------- | -------- | -------- | ------------------------------------------- |
| `ref`      | `HTMLElement \| null`         | `null`  | no       | yes      | Bound to the `nav`.                         |
| `class`    | `string`                      | none    | no       | no       | Applied directly to the `nav` (not merged). |
| `children` | `Snippet`                     | none    | no       | no       | Usually one `List`.                         |
| rest       | `HTMLAttributes<HTMLElement>` | none    | no       | no       | Spread on `nav`.                            |

Set attributes: `data-slot="breadcrumb"`, `aria-label="breadcrumb"` (overridable by rest props, since they
come after it).

### List

| Prop       | Type                       | Default                    | Required | Bindable | Notes                                    |
| ---------- | -------------------------- | -------------------------- | -------- | -------- | ---------------------------------------- |
| `color`    | `Color`                    | none                       | yes      | no       | Color of the trail; set as `data-color`. |
| `noShadow` | `boolean`                  | `undefined` (shadow shown) | no       | no       | Removes `neoretro-shadow`.               |
| `ref`      | `HTMLOListElement \| null` | `null`                     | no       | yes      |                                          |
| `class`    | `string`                   | none                       | no       | no       | Merged with the base classes.            |
| `children` | `Snippet`                  | none                       | no       | no       | Items and separators.                    |
| rest       | `HTMLOlAttributes`         | none                       | no       | no       |                                          |

Set attributes: `data-slot="breadcrumb-list"`, `data-color`. Classes include `neoretro-border neoretro-clr
rounded px-2.5 py-0.5 flex flex-wrap items-center`.

### Item

`li`, `data-slot="breadcrumb-item"`, classes `gap-1.5 inline-flex items-center`. Props: `ref`, `class`,
`children`, rest `HTMLLiAttributes`.

### Link

| Prop       | Type                                         | Default     | Required | Bindable | Notes                                                               |
| ---------- | -------------------------------------------- | ----------- | -------- | -------- | ------------------------------------------------------------------- |
| `href`     | `string \| undefined`                        | `undefined` | no       | no       | Link target.                                                        |
| `child`    | `Snippet<[{ props: HTMLAnchorAttributes }]>` | none        | no       | no       | Render your own element; spread `props` onto it.                    |
| `ref`      | `HTMLAnchorElement \| null`                  | `null`      | no       | yes      | Bound only on the default `a` (not with `child`).                   |
| `class`    | `string`                                     | none        | no       | no       | Merged with `neoretro-link neoretro-focus rounded transition-none`. |
| `children` | `Snippet`                                    | none        | no       | no       | Link content.                                                       |
| rest       | `HTMLAnchorAttributes`                       | none        | no       | no       | Spread on the `a` (or in `props` for `child`).                      |

Set attributes: `data-slot="breadcrumb-link"`.

### Page

`span`, `data-slot="breadcrumb-page"`, `aria-current="page"`, classes
`font-black tracking-wide`. Props: `ref`, `class`, `children`, rest `HTMLAttributes<HTMLSpanElement>`.
Use it for the last item, which is the current page and not a link.

### Separator

`li`, `data-slot="breadcrumb-separator"`, `role="presentation"`, `aria-hidden="true"`, classes `[&>svg]:size-4`.
Renders a chevron-right icon unless `children` is given. Props: `ref`, `class`, `children`, rest `HTMLLiAttributes`.

### Ellipsis

`span`, `data-slot="breadcrumb-ellipsis"`, classes `size-6 flex items-center justify-center`, with an
ellipsis icon (hidden from assistive tech) and an `sr-only` "More" label. Props: `ref`, `class`, rest `HTMLAttributes<HTMLSpanElement>` (no children).

### Non-component exports

None. Only components are exported.

## Underlying API

None. These are plain HTML wrappers. The native attributes that matter:

- `nav`: `aria-label` (overridable), `id`.
- `a`: `href`, `target`, `rel`, `aria-current` (set `aria-current="page"` on a link only if it is the
  current page, though `Breadcrumb.Page` is the usual choice).
- `li`, `ol`: none beyond the rest props.

The wrappers pass all rest props through and hide none.

## Recipes

- **Framework router links.** Use `child` on `Breadcrumb.Link` so your router's link component receives
  the props:
  `<Breadcrumb.Link>{#snippet child({ props })}<a {...props} href="/docs">Docs</a>{/snippet}</Breadcrumb.Link>`.
  (`child` replaces the default `a`; `ref` is not bound in that case.)
- **Collapsed middle.** Replace the middle items with a `Breadcrumb.Item` containing `Breadcrumb.Ellipsis`,
  keeping a `Breadcrumb.Separator` between items.
- **Custom separator.** `<Breadcrumb.Separator>/</Breadcrumb.Separator>`.
- **Different color per trail.** `<Breadcrumb.List color="cyan">`.
- **No shadow.** `<Breadcrumb.List color="green" noShadow>`.
- **Render from data.** `{#each crumbs as crumb, i (crumb.href)}` with a separator between items, and a
  `Breadcrumb.Page` for the last.
- **Accessible current label.** Keep the last item as `Breadcrumb.Page`; it is the current page.

## Styling and theming

- Trail color: `color` on `List`, resolved by `neoretro-clr` through `data-color`. Do not override colors
  with `class`.
- Links use `neoretro-link` (underline/hover style) and `neoretro-focus` (focus ring); both follow the theme.
- `class` on `List` and `Link` is for layout (spacing, truncation); `Root` `class` is not merged.
- Separator and ellipsis icons are sized by `[&>svg]:size-4` and `size-6`.

## Accessibility and keyboard

- Root is a `nav` labeled "breadcrumb"; keep the label or override it for localized text.
- Links are focusable and follow normal link keyboard behavior (Tab, Enter).
- The current item is a `span` with `aria-current="page"`; it is not a link, so it is not in the Tab order.
- Separators are hidden from assistive tech (`aria-hidden`, `role="presentation"`).
- The ellipsis's "More" label is read by assistive tech; the icon is hidden.

## Pitfalls

- **`List` requires `color`.** `Root` and `Link` take none.
- **Link `ref` with `child`.** The default `a` is the only element bound to `ref`; with `child`, `ref` is not bound.
- **Root `class` is not merged.** It is applied as given, so Tailwind conflicts are not resolved. Root has
  no default classes, so nothing conflicts.
- **Deviation from shadcn-svelte.** The colored trail (`color` on `List`) and `noShadow` are Neo-Retro
  additions; the List is not the Root.

## Playground spec

```json
{
  "component": "breadcrumb",
  "events": [],
  "parts": [
    {
      "part": "Breadcrumb.List",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Color of the trail."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Removes the list shadow."
        }
      ]
    },
    {
      "part": "Breadcrumb.Link",
      "props": [
        {
          "name": "href",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Link target."
        },
        {
          "name": "child",
          "type": "Snippet<[{ props }]>",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Render delegation for a custom element."
        }
      ]
    },
    {
      "part": "Breadcrumb.Separator",
      "props": [
        {
          "name": "children",
          "type": "Snippet",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Custom separator content; defaults to a chevron."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": {
        "Breadcrumb.List": { "color": "white", "noShadow": false },
        "Breadcrumb.Link": { "href": "#" }
      }
    }
  ],
  "slots": [
    { "name": "children", "part": "Breadcrumb.Link", "sample": "Home" },
    { "name": "children", "part": "Breadcrumb.Page", "sample": "Current page" }
  ]
}
```
