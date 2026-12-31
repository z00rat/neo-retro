---
name: table
title: Table
type: ui
category: data
import: '#lib/components/ui/table/index.js'
source: src/lib/registry/ui/table/
underlying: []
---

# Table

## Overview

`Table` is a styled, static HTML table: a bordered, shadowed wrapper around a native `<table>` with
`Header`, `Body`, `Footer`, `Row`, `Head`, `Cell` and `Caption` parts. It renders plain HTML only; it
has no state, sorting or paging.

Use it for fixed or server-rendered rows where you control the markup.

- Use `data-table` when you need sorting, filtering, selection or pagination. That item is built on
  `@tanstack/svelte-table` and renders its rows through these `Table` parts.
- Use a bare `<table>` when you want no Neo-Retro styling at all.

## Install

`bun x shadcn-svelte@latest add table`

Registry dependencies: none. npm dependencies: none declared in `registry.json`. The components use
`cn` from `#lib/utils`, which needs `clsx` and `tailwind-merge`.

## Quick start

```svelte
<script lang="ts">
  import * as Table from '#lib/components/ui/table/index.js';
</script>

<Table.Root headerColor="blue" rowColor="cyan">
  <Table.Caption>Recent invoices.</Table.Caption>
  <Table.Header>
    <Table.Row>
      <Table.Head>Invoice</Table.Head>
      <Table.Head class="text-right">Amount</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.Cell class="font-medium">INV001</Table.Cell>
      <Table.Cell class="text-right">$250.00</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table.Root>
```

## Anatomy

```text
Table.Root                      div (wrapper: border, shadow, overflow-clip)
└── div.overflow-auto
    └── table                   <- Root's class and restProps go here
        ├── Table.Caption       caption  (optional)
        ├── Table.Header        thead
        │   └── Table.Row       tr
        │       └── Table.Head  th
        ├── Table.Body          tbody
        │   └── Table.Row       tr
        │       └── Table.Cell  td
        └── Table.Footer        tfoot
```

| Part    | Export names              | Renders           | Required?                 |
| ------- | ------------------------- | ----------------- | ------------------------- |
| Root    | `Root`, `Table`           | div > div > table | `headerColor`, `rowColor` |
| Caption | `Caption`, `TableCaption` | `caption`         | no                        |
| Header  | `Header`, `TableHeader`   | `thead`           | no                        |
| Row     | `Row`, `TableRow`         | `tr`              | no                        |
| Head    | `Head`, `TableHead`       | `th`              | no                        |
| Body    | `Body`, `TableBody`       | `tbody`           | no                        |
| Cell    | `Cell`, `TableCell`       | `td`              | no                        |
| Footer  | `Footer`, `TableFooter`   | `tfoot`           | no                        |

Each part is exported under both the short name and the `Table*` alias. No other exports exist.

## Neo-Retro API

### Root

| Prop          | Type                  | Default                    | Required | Bindable | Notes                                                                    |
| ------------- | --------------------- | -------------------------- | -------- | -------- | ------------------------------------------------------------------------ |
| `headerColor` | `Color`               | none                       | yes      | no       | Color of the `Caption` and `Head` parts (via context).                   |
| `rowColor`    | `Color`               | none                       | yes      | no       | Color of every `Row` (via context), also used as hover color.            |
| `noShadow`    | `boolean`             | `undefined` (shadow shown) | no       | no       | Removes `neoretro-shadow` from the wrapper div.                          |
| `ref`         | `HTMLElement \| null` | `null`                     | no       | yes      | Bound to the inner `<table>`.                                            |
| `class`       | `string`              | none                       | no       | no       | Applied to the inner `<table>`, not the wrapper.                         |
| `children`    | `Snippet`             | none                       | no       | no       | Table content.                                                           |
| rest          | `HTMLTableAttributes` | none                       | no       | no       | Spread onto the inner `<table>` (e.g. `aria-label`, `aria-describedby`). |

Context published to children: `tableHeaderColor` and `tableRowColor` (both getters).

Wrapper classes: `rounded neoretro-border relative w-full overflow-clip` plus `neoretro-shadow` unless
`noShadow`. Inner: `overflow-auto` div, then `text-sm w-full caption-bottom` on the table.

### Header, Body, Footer

| Prop       | Type                                      | Default | Required | Bindable | Notes                       |
| ---------- | ----------------------------------------- | ------- | -------- | -------- | --------------------------- |
| `ref`      | `HTMLTableSectionElement \| null`         | `null`  | no       | yes      | `bind:this` on the section. |
| `class`    | `string`                                  | none    | no       | no       | Merged with `cn`.           |
| `children` | `Snippet`                                 | none    | no       | no       |                             |
| rest       | `HTMLAttributes<HTMLTableSectionElement>` | none    | no       | no       | Spread on the section.      |

Set attributes: `data-slot="table-header" | "table-body" | "table-footer"`. Header adds
`[&_tr]:border-border [&_tr]:border-b-2`. Footer adds `font-semibold border-t-2`.

### Row

| Prop       | Type                                  | Default | Required | Bindable | Notes                                |
| ---------- | ------------------------------------- | ------- | -------- | -------- | ------------------------------------ |
| `ref`      | `HTMLTableRowElement \| null`         | `null`  | no       | yes      |                                      |
| `class`    | `string`                              | none    | no       | no       |                                      |
| `children` | `Snippet`                             | none    | no       | no       | Cells.                               |
| rest       | `HTMLAttributes<HTMLTableRowElement>` | none    | no       | no       | Spread on the `tr` (e.g. `onclick`). |

Set attributes: `data-slot="table-row"`, `data-color` and `data-hover-color` both from the table's
`rowColor`. Classes include `neoretro-clr neoretro-hover border-b-2`.

### Head

| Prop       | Type                           | Default | Required | Bindable | Notes                                         |
| ---------- | ------------------------------ | ------- | -------- | -------- | --------------------------------------------- |
| `ref`      | `HTMLTableCellElement \| null` | `null`  | no       | yes      |                                               |
| `class`    | `string`                       | none    | no       | no       |                                               |
| `children` | `Snippet`                      | none    | no       | no       |                                               |
| rest       | `HTMLThAttributes`             | none    | no       | no       | Spread on the `th` (`scope`, `colspan`, ...). |

Set attributes: `data-slot="table-head"`, `data-color` from the table's `headerColor`. Classes:
`h-12 neoretro-clr px-4 font-semibold text-left align-middle`.

### Cell

| Prop       | Type                           | Default | Required | Bindable | Notes                                                      |
| ---------- | ------------------------------ | ------- | -------- | -------- | ---------------------------------------------------------- |
| `ref`      | `HTMLTableCellElement \| null` | `null`  | no       | yes      |                                                            |
| `class`    | `string`                       | none    | no       | no       | Default classes: `p-4 align-top`.                          |
| `children` | `Snippet`                      | none    | no       | no       |                                                            |
| rest       | `HTMLTdAttributes`             | none    | no       | no       | Spread on the `td` (`colspan`, `rowspan`, `onclick`, ...). |

Set attributes: `data-slot="table-cell"`. No color is applied to cells; they inherit from the row.

### Caption

| Prop       | Type                          | Default | Required | Bindable | Notes                                         |
| ---------- | ----------------------------- | ------- | -------- | -------- | --------------------------------------------- |
| `ref`      | `HTMLElement \| null`         | `null`  | no       | yes      |                                               |
| `class`    | `string`                      | none    | no       | no       | Default classes: `neoretro-clr py-2 text-sm`. |
| `children` | `Snippet`                     | none    | no       | no       |                                               |
| rest       | `HTMLAttributes<HTMLElement>` | none    | no       | no       |                                               |

Set attributes: `data-slot="table-caption"`, `data-color` from `headerColor`.

### Non-component exports

None. `index.ts` exports only components. No types are exported.

## Underlying API

None. Every part is a plain HTML wrapper. The native attributes that matter:

- `<table>` (via Root rest props): `aria-label`, `aria-labelledby`, `aria-describedby`.
- `<th>`: `scope="col" | "row"`, `colspan`, `rowspan`, `abbr`.
- `<td>`: `colspan`, `rowspan`, `headers`.
- `<tr>`: `onclick`, `tabindex` (for interactive rows).

The wrapper passes all rest props through to the element it names. It hides none.

## Recipes

- **Static table with caption.** Quick start above. The `Caption` is optional but recommended for
  screen readers, or use `aria-label` on `Root`.
- **Right-align numbers.** Put `class="text-right"` on `Table.Head` and `Table.Cell`.
- **Full-width cell (empty state).** `<Table.Cell colspan={columns} class="h-24 text-center">No results.</Table.Cell>`.
- **Footer totals.** Add `<Table.Footer>` with a `Table.Row` and cells after `Table.Body`.
- **Flat rows without shadow.** `<Table.Root noShadow ...>`.
- **Clickable rows.** `<Table.Row onclick={() => open(item)} tabindex={0} onkeydown={...}>`. The row
  already has `neoretro-hover`. Add `cursor-pointer` yourself, since the row sets no pointer cursor.
- **Bind the DOM node.** `let el = $state<HTMLTableElement>(); <Table.Root bind:ref={el}>`.
- **Different header and row colors.** `<Table.Root headerColor="magenta" rowColor="green">`.

## Styling and theming

- Colors are set only through `headerColor` and `rowColor`, which become `data-color` attributes
  resolved by `neoretro-clr` to theme variables. Do not override colors with `class`.
- Borders come from `neoretro-border` on the wrapper and `neoretro-border-l` on cells; the shadow
  from `neoretro-shadow` (removed by `noShadow`).
- Use `class` only for layout and sizing: widths (`w-25`), alignment (`text-right`), padding changes
  on `Cell` or `Head`.
- Colors and shadows follow the active theme. The inner table has no `data-color`.

## Accessibility and keyboard

- Use real table markup: `Header` with `Head` cells for column headers, `Body` for data.
- Provide `Caption` or `aria-label` on `Root`; the wrapper does not set a label.
- Add `scope="col"` to `Head` for column headers. The wrapper does not set `scope`.
- Rows are not focusable by default. If `onclick` is used on a row, add `tabindex` and key handling.
- The table does not support sticky headers; the wrapper's `overflow-auto` makes horizontal scrolling
  possible but does not keep the header in view.

## Pitfalls

- **Colors are required.** `headerColor` and `rowColor` have no defaults.
  TypeScript rejects `<Table.Root>` without them.
- **`class` goes to the inner `<table>`.** Wrapper styling cannot be changed through `class`.
- **Context-dependent parts.** `Caption`, `Head` and `Row` call their context getter during init. Using them outside
  `Table.Root` gives `undefined` and the call throws.
- **No pointer cursor on rows.** `Table.Row` sets no `cursor-pointer`. Add it on clickable rows.
- **Deviation from shadcn-svelte.** shadcn-svelte's `Table.Root` takes no color props; here the colors
  are required props with `data-color`.
- **No size variants.** Do not add `xs`/`sm`/`lg` table sizes.

## Playground spec

```json
{
  "component": "table",
  "events": [],
  "parts": [
    {
      "part": "Table.Root",
      "props": [
        {
          "name": "headerColor",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Color of the caption and header cells."
        },
        {
          "name": "rowColor",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Color of every row and its hover state."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Removes the wrapper shadow."
        },
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Layout classes applied to the inner table element."
        }
      ]
    },
    {
      "part": "Table.Cell",
      "props": [
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Layout classes for the cell, for example text-right."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": {
        "Table.Root": { "headerColor": "blue", "rowColor": "cyan", "noShadow": false }
      }
    }
  ],
  "slots": [{ "name": "children", "part": "Table.Root", "sample": "Rows go here" }]
}
```
