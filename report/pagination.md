---
name: pagination
title: Pagination
type: ui
category: navigation
import: '#lib/components/ui/pagination/index.js'
source: src/lib/registry/ui/pagination/
underlying: [bits-ui@2.24.4 Pagination]
---

# Pagination

## Overview

`Pagination` is a styled page switcher built on the bits-ui `Pagination` primitive. You give it a total
`count`, a `perPage` size and a bindable `page`; it computes the page list (with ellipses) and you render
the items.

Use it for numbered paging over a known total. Use `data-table` when the table itself needs paging with
sorting and filtering. Use bits-ui `Pagination` directly if you need markup Neo-Retro does not supply.

## Install

`bun x shadcn-svelte@latest add pagination`

Registry dependencies: `button`. npm dependencies: `@lucide/svelte`. The components also import `bits-ui`; the project provides it.

## Quick start

```svelte
<script lang="ts">
  import * as Pagination from '#lib/components/ui/pagination/index.js';

  let page = $state(1);
</script>

<Pagination.Root count={100} perPage={10} bind:page activeColor="cyan" inactiveColor="blue">
  {#snippet children({ pages, currentPage })}
    <Pagination.Content>
      <Pagination.Item>
        <Pagination.Previous />
      </Pagination.Item>
      {#each pages as item (item.key)}
        {#if item.type === 'ellipsis'}
          <Pagination.Item>
            <Pagination.Ellipsis />
          </Pagination.Item>
        {:else}
          <Pagination.Item>
            <Pagination.Link page={item} isActive={currentPage === item.value}>
              {item.value}
            </Pagination.Link>
          </Pagination.Item>
        {/if}
      {/each}
      <Pagination.Item>
        <Pagination.Next />
      </Pagination.Item>
    </Pagination.Content>
  {/snippet}
</Pagination.Root>
```

## Anatomy

```text
Pagination.Root        div (role="navigation", aria-label="pagination")
└── Pagination.Content ul
    ├── Pagination.Item li
    │   └── Pagination.Previous  button (prev)
    ├── Pagination.Item li
    │   └── Pagination.Link      button (page number)
    ├── Pagination.Item li
    │   └── Pagination.Ellipsis  span
    └── Pagination.Item li
        └── Pagination.Next      button (next)
```

| Part     | Export names                     | Renders                                           | Required?                                              |
| -------- | -------------------------------- | ------------------------------------------------- | ------------------------------------------------------ |
| Root     | `Root`, `Pagination`             | `div` with `role="navigation"` (no `nav` element) | `activeColor`, `inactiveColor` (`count` defaults to 0) |
| Content  | `Content`, `PaginationContent`   | `ul`                                              | no                                                     |
| Item     | `Item`, `PaginationItem`         | `li`                                              | no                                                     |
| Link     | `Link`, `PaginationLink`         | `button` (bits Page)                              | `page`, `isActive`                                     |
| Previous | `Previous`, `PaginationPrevious` | `button` (bits PrevButton)                        | no                                                     |
| Next     | `Next`, `PaginationNext`         | `button` (bits NextButton)                        | no                                                     |
| Ellipsis | `Ellipsis`, `PaginationEllipsis` | `span`                                            | no                                                     |

## Neo-Retro API

### Root

| Prop            | Type                                          | Default | Required             | Bindable | Notes                                                                      |
| --------------- | --------------------------------------------- | ------- | -------------------- | -------- | -------------------------------------------------------------------------- |
| `count`         | `number`                                      | `0`     | no (wrapper default) | no       | Total items. The bits primitive requires it; the wrapper defaults it to 0. |
| `perPage`       | `number`                                      | `10`    | no                   | no       | Items per page. Overrides bits' default of 1.                              |
| `page`          | `number`                                      | `1`     | no                   | yes      | Current page. Use `bind:page`.                                             |
| `siblingCount`  | `number`                                      | `1`     | no                   | no       | Page links shown on each side of the current page.                         |
| `activeColor`   | `Color`                                       | none    | yes                  | no       | Color of the current page link (context).                                  |
| `inactiveColor` | `Color`                                       | none    | yes                  | no       | Color of other links and Previous/Next (context).                          |
| `ref`           | `HTMLDivElement \| null`                      | `null`  | no                   | yes      |                                                                            |
| `class`         | `string`                                      | none    | no                   | no       | Merged with `mx-auto flex w-full justify-center`.                          |
| `children`      | `Snippet<[{ pages, range, currentPage }]>`    | none    | no                   | no       | Render the list.                                                           |
| rest            | bits `PaginationRootProps` (minus overridden) | none    | no                   | no       | Forwarded to bits Root: `onPageChange`, `loop`, `orientation`, `child`.    |

Wrapper-set attributes: `role="navigation"`, `aria-label="pagination"`, `data-slot="pagination"`. These
come before the rest props, so you can override them.

Context published: `paginationActiveColor` and `paginationInactiveColor` (both getters).

### Content

`ul`, `data-slot="pagination-content"`, classes `gap-2 flex flex-row items-center`. Props: `ref`, `class`,
`children`, rest `HTMLAttributes<HTMLUListElement>`.

### Item

`li`, `data-slot="pagination-item"`. Props: `ref`, `children`, rest `HTMLLiAttributes`. No classes.

### Link

| Prop       | Type                                                      | Default     | Required | Bindable | Notes                                                     |
| ---------- | --------------------------------------------------------- | ----------- | -------- | -------- | --------------------------------------------------------- |
| `page`     | `Page` (`{ type: 'page', value: number }` via `PageItem`) | none        | yes      | no       | The page item from `pages`.                               |
| `isActive` | `boolean`                                                 | none        | yes      | no       | Marks the current page. Not derived for you.              |
| `size`     | `'default' \| 'sm' \| 'lg' \| 'icon' \| 'icon-sm'`        | `'icon'`    | no       | no       | Button size.                                              |
| `ref`      | `HTMLButtonElement \| null`                               | `null`      | no       | yes      |                                                           |
| `class`    | `string`                                                  | none        | no       | no       | Merged after button and `neoretro-clr` classes.           |
| `children` | `Snippet`                                                 | page number | no       | no       | Defaults to `page.value`.                                 |
| rest       | bits `PageProps` minus `page`/`children`                  | none        | no       | no       | Includes `disabled`, `id`, `type`, `child`, `aria-label`. |

Set attributes: `data-slot="pagination-link"`, `data-active`, `data-size`, `data-color`.

- Active: `aria-current="page"`, `tabindex="-1"`, `data-color={activeColor}`.
- Inactive: `data-pressable`, `data-color={inactiveColor}`.

### Previous and Next

| Prop       | Type                                       | Default           | Required | Bindable | Notes                                 |
| ---------- | ------------------------------------------ | ----------------- | -------- | -------- | ------------------------------------- |
| `ref`      | `HTMLButtonElement \| null`                | `null`            | no       | yes      |                                       |
| `class`    | `string`                                   | none              | no       | no       |                                       |
| `children` | `Snippet`                                  | chevron and label | no       | no       | Replaces the default content.         |
| rest       | bits `PrevButtonProps` / `NextButtonProps` | none              | no       | no       | Includes `disabled`, `type`, `child`. |

Defaults: `aria-label="Go to previous page"` / `"Go to next page"` (overridable); `data-pressable`;
`data-color={inactiveColor}`; size is fixed to `default` with `gap-1 px-2.5` (no `size` prop).
Default content: chevron plus the text "Previous" / "Next" (text hidden below the `sm` breakpoint).

### Ellipsis

`span`, `data-slot="pagination-ellipsis"`, classes `size-10 flex items-center justify-center`,
with an ellipsis icon (hidden from assistive tech) and an `sr-only` "More pages" label. No props beyond `ref`, `class`
and rest `HTMLAttributes<HTMLSpanElement>`.

### Non-component exports

None. The `Page`, `PageItem` and `Ellipsis` types come from bits-ui.

## Underlying API (bits-ui 2.24.4 Pagination)

### Pagination.Root

- `count` (required, `number`), `perPage` (default 1), `siblingCount` (default 1), `page` ($bindable, default 1),
  `onPageChange` (`(page: number) => void`), `loop` (default false), `orientation` (`'horizontal' | 'vertical'`,
  default `'horizontal'`), `ref` ($bindable), `child`, `children`, plus HTML `div` attributes.
- Snippet props for `children`: `pages: PageItem[]`, `range: { start, end }`, `currentPage: number`.
  For `child`: the same plus `props`.
- Data attributes: `data-pagination-root` and `data-orientation`.

### Pagination.Page

- `page` (required, `PageItem` with `type: 'page'`, `value`, `key`), `disabled`, `id`, `type` (default
  `'button'`), `ref` ($bindable), `child`, `children`, plus HTML button attributes.
- Data attributes: `data-pagination-page`, `data-value`, `data-selected` (when current). Sets `aria-label`
  to `Page N` unless overridden.
- Behavior: click and Space/Enter select the page; arrow keys move focus between page triggers.

### Pagination.PrevButton / Pagination.NextButton

- `ref` ($bindable), `child`, `children`, `type` (default `'button'`), `disabled`, `id`, plus HTML button attributes.
- Data attributes: `data-pagination-prev` / `data-pagination-next`.
- `disabled` is computed: prev is disabled on page 1, next on the last page, in addition to
  a user-supplied `disabled`. Keyboard Space/Enter and click call `prevPage()` / `nextPage()`, which clamp.
- Snippet props for `child`: `props`.

### Pass-through summary

- `style` and `id` are rest props on Root, Page, PrevButton and NextButton. The wrapper forwards them
  unchanged.

- Root: wrapper passes every bits prop through (`count`, `page`, `perPage`, `siblingCount`, `onPageChange`,
  `loop`, `orientation`, `child`, `children`). Wrapper overrides: `perPage` default (10 instead of 1),
  `count` default (0), `role`, `aria-label`, `data-slot`, `class`.
- Link: wrapper passes `page`, `child`, `disabled`, `id`, `type`, `ref` through; `children` falls back to `page.value`.
- Previous/Next: pass-through; wrapper sets `aria-label`, `data-color`, classes; `children` has a fallback.
- Ellipsis: not a bits part; a plain `span`.

## Recipes

- **Controlled page.** `let page = $state(1)` and `bind:page={page}`; read `page` for your data query.
- **React to changes.** `<Pagination.Root onPageChange={(p) => load(p)} ...>`.
- **Vertical keyboard navigation.** `orientation="vertical"` on `Pagination.Root`.
- **Loop keyboard focus.** `loop` on `Pagination.Root`.
- **Small size.** `<Pagination.Link size="icon-sm" ...>` for dense UIs.
- **Custom ellipsis.** Replace `Pagination.Ellipsis` with your own markup in the `{#if}` branch.
- **Compact previous/next.** `<Pagination.Previous>` with `{#snippet children()}<ChevronLeft />{/snippet}`
  to drop the text.
- **Fully controlled page.** Bits function binding: `<Pagination.Root bind:page={getPage, setPage} ...>`
  (`getPage` and `setPage` are plain functions around your `$state`). Svelte 5 accepts the same syntax on the
  wrapper, which forwards `page` as bindable.
- **Custom root element.** `child` on `Pagination.Root` receives `props` and `pages`, `range`, `currentPage`
  (bits `child` snippet). The wrapper forwards `child` through its rest props.
- **Non-button page links.** Use bits `child` on `Pagination.Link` to render an `<a>`, and spread the
  props it receives (`child` is forwarded through the wrapper's rest props).
- **Show the range.** Use `range` from the snippet: `Showing {range.start}-{range.end}`.
- **Disable the active link.** Pass `disabled` to `Pagination.Link` (bits forwards it).

## Styling and theming

- Link and Previous/Next use `buttonVariants` from the `button` item (`neoretro-clr`, border, shadow, focus
  ring), so they follow the active theme.
- Colors: `activeColor` and `inactiveColor` set `data-color`, resolved by `neoretro-clr`. Do not override
  colors with `class`.
- Use `class` only for layout (for example `w-full` on Root, or spacing on Content).

## Accessibility and keyboard

- Root is a `div` with `role="navigation"` and `aria-label="pagination"`. Change the label for multiple paginations on a page.
- Previous and Next have labels ("Go to previous page", "Go to next page"); their visible text is hidden
  on small screens but still exposed to assistive tech via the labels.
- The current page gets `aria-current="page"` and `tabindex="-1"` (removed from the Tab order; keep it
  that way only if the list has another focusable path to the page).
- Keyboard: Tab reaches the buttons; Space/Enter select a page; arrow keys move between page triggers
  (Bits behavior).
- The ellipsis's "More pages" label is read by screen readers; the icon is hidden.

## Pitfalls

- **Defaults differ from bits.** The wrapper sets `perPage` to 10 and `count` to 0; bits defaults `perPage` to 1. Pass `perPage` explicitly if you
  expect the bits default.
- **`isActive` is manual.** The wrapper does not derive it from `page`; if you omit it, the current page
  has no active styling and keeps the Tab stop.
- **Previous and Next have no `size` prop.** Their size is fixed to `default`.
- **`activeColor` and `inactiveColor` are required.** TypeScript rejects `Root` without them.
- **Deviation from shadcn-svelte.** shadcn-svelte's `Pagination.Link` takes `isActive` and `size`; here
  colors are required props and `data-color` drives the look.
- **Auto-disable at the bounds.** Previous is disabled on page 1 and Next on the last page. You do not need to compute `disabled` yourself.
- **Current page skipped by Tab.** The active link has `tabindex="-1"`, so Tab skips the current page; arrow
  keys still reach it.

## Playground spec

```json
{
  "component": "pagination",
  "events": [{ "name": "onPageChange", "part": "Pagination.Root", "signature": "(page: number) => void" }],
  "parts": [
    {
      "part": "Pagination.Root",
      "props": [
        {
          "name": "count",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 1000,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Total number of items."
        },
        {
          "name": "perPage",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 100,
          "step": 1,
          "default": 10,
          "required": false,
          "bindable": false,
          "description": "Items per page."
        },
        {
          "name": "page",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 100,
          "step": 1,
          "default": 1,
          "required": false,
          "bindable": true,
          "description": "Current page (bindable)."
        },
        {
          "name": "siblingCount",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 5,
          "step": 1,
          "default": 1,
          "required": false,
          "bindable": false,
          "description": "Page links shown on each side of the current page."
        },
        {
          "name": "activeColor",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Color of the current page."
        },
        {
          "name": "inactiveColor",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Color of other pages and the previous and next buttons."
        },
        {
          "name": "loop",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Loop keyboard focus at the ends."
        },
        {
          "name": "orientation",
          "type": "'horizontal' | 'vertical'",
          "control": "select",
          "options": ["horizontal", "vertical"],
          "default": "horizontal",
          "required": false,
          "bindable": false,
          "description": "Keyboard navigation orientation."
        },
        {
          "name": "onPageChange",
          "type": "(page: number) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Called when the page changes."
        }
      ]
    },
    {
      "part": "Pagination.Link",
      "props": [
        {
          "name": "size",
          "type": "ButtonSize",
          "control": "select",
          "options": ["default", "sm", "lg", "icon", "icon-sm"],
          "default": "icon",
          "required": false,
          "bindable": false,
          "description": "Button size."
        },
        {
          "name": "isActive",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Marks the current page."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disables the page button (bits prop, passed through)."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": {
        "Pagination.Root": {
          "count": 100,
          "perPage": 10,
          "page": 1,
          "siblingCount": 1,
          "activeColor": "cyan",
          "inactiveColor": "blue"
        },
        "Pagination.Link": { "size": "icon", "isActive": true }
      }
    }
  ],
  "slots": [{ "name": "children", "part": "Pagination.Link", "sample": "1" }]
}
```
