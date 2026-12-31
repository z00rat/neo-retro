---
name: resizable
title: Resizable
type: ui
category: layout
import: '#lib/components/ui/resizable/index.js'
source: src/lib/registry/ui/resizable/
underlying: [paneforge@1.0.2 PaneGroup, Pane, PaneResizer]
---

# Resizable

## Overview

`Resizable` is a Neo-Retro wrapper over PaneForge 1.0.2. A `PaneGroup` lays out `Pane`s in a row or
column; a `Handle` between two panes lets the user drag to resize them. The group and handle are styled;
`Pane` is the raw PaneForge component with no styling.

Use it for split views such as a sidebar with a content area, or a code and preview split. Use CSS grid or
flex when the sizes never change.

## Install

`bun x shadcn-svelte@latest add resizable`

Registry dependencies: none. npm dependencies: `paneforge@^1.0.2` and `@lucide/svelte` (both listed under `devDependencies` in
`registry.json`). The handle uses the `@lucide/svelte` grip icon.

## Quick start

```svelte
<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<div class="neoretro-shadow neoretro-border h-80 rounded w-full overflow-hidden">
  <Resizable.PaneGroup direction="horizontal">
    <Resizable.Pane defaultSize={30} minSize={10}>
      <div class="p-4">Sidebar</div>
    </Resizable.Pane>
    <Resizable.Handle withHandle />
    <Resizable.Pane defaultSize={70}>
      <div class="p-4">Content</div>
    </Resizable.Pane>
  </Resizable.PaneGroup>
</div>
```

## Anatomy

```text
Resizable.PaneGroup   div[data-slot=resizable-pane-group][data-pane-group][data-direction]
├── Resizable.Pane    div[data-pane][data-pane-id]           (raw PaneForge, no styling)
├── Resizable.Handle  div[role=separator][data-slot=resizable-handle]
│   └── grip box      (only when withHandle)
└── Resizable.Pane    div[data-pane]
```

| Part      | Export names                      | Renders                       | Required?   |
| --------- | --------------------------------- | ----------------------------- | ----------- |
| PaneGroup | `PaneGroup`, `ResizablePaneGroup` | `div` (PaneForge PaneGroup)   | `direction` |
| Pane      | `Pane`, `ResizablePane`           | `div` (PaneForge Pane)        | no          |
| Handle    | `Handle`, `ResizableHandle`       | `div` (PaneForge PaneResizer) | no          |

Exports:

```ts
export { PaneGroup, Pane, Handle, PaneGroup as ResizablePaneGroup, Pane as ResizablePane, Handle as ResizableHandle };
```

No types are re-exported (PaneForge's `PaneGroupProps`, `PaneProps`, `PaneResizerProps` are imported from
`paneforge`).

## Neo-Retro API

### PaneGroup

| Prop               | Type                                 | Default                    | Required | Bindable | Notes                                                                                                                                                |
| ------------------ | ------------------------------------ | -------------------------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `direction`        | `'horizontal' \| 'vertical'`         | none                       | yes      | no       | Side by side or stacked.                                                                                                                             |
| `this`             | `PaneGroup` (component instance)     | `undefined`                | no       | yes      | Imperative handle: `getLayout()`, `setLayout()`, `getId()`.                                                                                          |
| `ref`              | `HTMLElement \| null`                | `null`                     | no       | yes      | The group div.                                                                                                                                       |
| `autoSaveId`       | `string \| null`                     | `null`                     | no       | no       | Saves the layout under this id (PaneForge storage).                                                                                                  |
| `storage`          | `PaneGroupStorage`                   | PaneForge `defaultStorage` | no       | no       | Object with `getItem(name)` and `setItem(name, value)`. The default wraps `localStorage`; if it is unavailable it logs an error and becomes a no-op. |
| `keyboardResizeBy` | `number \| null`                     | `null`                     | no       | no       | Percentage points moved per arrow key. `null` uses 10. Shift+arrow moves 100; Home/End move -100/+100.                                               |
| `onLayoutChange`   | `(layout: number[]) => void \| null` | no-op                      | no       | no       | Called with the new pane sizes, in percentages that sum to 100 (see Pitfalls).                                                                       |
| `style`            | `string \| null`                     | none                       | no       | no       | Merged with PaneForge's inline styles. Use `class` for layout.                                                                                       |
| `id`               | `string`                             | generated                  | no       | no       |                                                                                                                                                      |
| `class`            | `string`                             | none                       | no       | no       | Merged with `cn`; base `flex size-full`, plus `data-[direction=vertical]:flex-col`.                                                                  |
| `children`         | `Snippet`                            | none                       | no       | no       | Panes and handles.                                                                                                                                   |
| rest               | `HTMLAttributes<HTMLDivElement>`     | none                       | no       | no       | Spread on the group div.                                                                                                                             |

Set attributes: `data-slot="resizable-pane-group"`, and from PaneForge `data-pane-group`,
`data-direction`, `data-pane-group-id`, plus inline `display: flex` styles.

### Pane (raw PaneForge `Pane`; `ResizablePane`)

| Prop            | Type                                                    | Default                                            | Required | Bindable | Notes                                                     |
| --------------- | ------------------------------------------------------- | -------------------------------------------------- | -------- | -------- | --------------------------------------------------------- |
| `defaultSize`   | `number`                                                | none (panes without it share the remainder evenly) | no       | no       | Initial size as a percentage of the group (see Pitfalls). |
| `minSize`       | `number`                                                | `0` (type JSDoc)                                   | no       | no       | Minimum size, percent of the group.                       |
| `maxSize`       | `number`                                                | `100` (type JSDoc)                                 | no       | no       | Maximum size, percent of the group.                       |
| `collapsible`   | `boolean`                                               | `false`                                            | no       | no       | Allows collapsing to `collapsedSize`.                     |
| `collapsedSize` | `number`                                                | `0`                                                | no       | no       | Size when collapsed, percent.                             |
| `order`         | `number`                                                | none                                               | no       | no       | Order when panes are conditionally rendered.              |
| `onCollapse`    | `() => void`                                            | no-op                                              | no       | no       | Fires when the pane collapses.                            |
| `onExpand`      | `() => void`                                            | no-op                                              | no       | no       | Fires when the pane expands.                              |
| `onResize`      | `(size: number, prevSize: number \| undefined) => void` | no-op                                              | no       | no       | Fires on size change. Use it for reactive UI.             |
| `id`            | `string`                                                | generated                                          | no       | no       |                                                           |
| `ref`           | `HTMLElement \| null`                                   | `null`                                             | no       | yes      |                                                           |
| `children`      | `Snippet`                                               | none                                               | no       | no       |                                                           |
| rest            | `HTMLAttributes<HTMLDivElement>`                        | none                                               | no       | no       |                                                           |

Imperative methods (via `bind:this` on the Pane component): `collapse()`, `expand()`, `getSize()`,
`isCollapsed()`, `isExpanded()`, `resize(size)`, `getId()`.

Set attributes: `data-pane`, `data-pane-id`, `data-pane-group-id`. No `data-slot` and no classes.

### Handle

| Prop               | Type                                                      | Default   | Required | Bindable | Notes                                                                  |
| ------------------ | --------------------------------------------------------- | --------- | -------- | -------- | ---------------------------------------------------------------------- |
| `withHandle`       | `boolean`                                                 | `false`   | no       | no       | Shows a grip box (`bg-border`, `h-4 w-3`) in the middle.               |
| `disabled`         | `boolean`                                                 | `false`   | no       | no       | Disables dragging and keyboard resize.                                 |
| `onDraggingChange` | `(isDragging: boolean) => void`                           | no-op     | no       | no       |                                                                        |
| `tabindex`         | `number`                                                  | `0`       | no       | no       | Focusable by default. Maps to PaneForge `tabIndex`.                    |
| `id`               | `string`                                                  | generated | no       | no       |                                                                        |
| `ref`              | `HTMLElement \| null`                                     | `null`    | no       | yes      |                                                                        |
| `class`            | `string`                                                  | none      | no       | no       | Merged with `cn`. Orientation classes use `data-[direction=vertical]`. |
| rest               | `HTMLAttributes<HTMLDivElement>` minus `child`/`children` | none      | no       | no       | Spread through PaneForge.                                              |

Set attributes: `data-slot="resizable-handle"`, from PaneForge: `role="separator"`, `data-direction`,
`data-active` (`"pointer"` or `"keyboard"` while dragging), `data-enabled`, `data-pane-resizer-id`, `tabindex`.

Classes: `neoretro-focus neoretro-border` plus a 1-px line (`w-px`, `h-px` for vertical) with an expanded
`after:` hit area, and rotation of the grip for vertical groups.

### Non-component exports

None. Only the three components are exported. PaneForge exports `PaneGroupStorage` and the prop types.

## Underlying API (paneforge 1.0.2)

The wrapper passes every PaneForge prop through. The Handle wrapper removes `child` and `children` from the type.
The PaneGroup wrapper forces `bind:this` and `bind:ref`.

### PaneGroup (`PaneGroup`, PaneForge `PaneGroupProps`)

- Props: `direction` (required, `'horizontal' | 'vertical'`), `autoSaveId` (`string | null`, default `null`),
  `keyboardResizeBy` (`number | null`, default `null`), `onLayoutChange` (`(layout: number[]) => void`),
  `storage` (`PaneGroupStorage`, default `defaultStorage`), `id` (generated), `ref` ($bindable),
  `child`, `children`, `style`, plus HTML div attributes.
- Exported functions (component exports, reached through `bind:this` on the PaneForge component):
  `getLayout(): number[]`, `setLayout(layout: number[])`, `getId(): string`.
- Attributes: `data-pane-group`, `data-direction`, `data-pane-group-id`, inline flex style.

### Pane (PaneForge `Pane`, `PaneProps`)

- Props: `collapsedSize` (percent), `collapsible`, `defaultSize` (percent), `maxSize` (default 100 per type JSDoc),
  `minSize` (default 0 per type JSDoc), `order`, `onCollapse`, `onExpand`, `onResize`, `id`, `ref` ($bindable),
  `child`, `children`, `style`, plus HTML div attributes.
- Exported functions: `collapse()` (to `collapsedSize`), `expand()`, `getId()`,
  `getSize()`, `isCollapsed()`, `isExpanded()`, `resize(size)`.
- Attributes: `data-pane`, `data-pane-id`, `data-pane-group-id`. PaneForge also writes an inline `style`
  (`flex` sizing) from its layout.

### PaneResizer (Handle, PaneForge `PaneResizerProps`)

- Props: `disabled` (default `false`), `onDraggingChange`, `tabindex` (default `0`, mapped to `tabIndex`), `id`,
  `ref` ($bindable), `child`, `children`, plus HTML div attributes.
- Attributes: `role="separator"`, `data-pane-resizer`, `data-direction`, `data-pane-group-id`, `data-active`
  (`'pointer'` while dragging, `'keyboard'` while focused, otherwise absent), `data-enabled` (`!disabled`),
  `data-pane-resizer-id`. Inline `style` sets cursor, `touch-action: none` and `user-select: none`.

### Storage

`PaneGroupStorage` has `getItem(name: string): string | null` and `setItem(name: string, value: string): void`.
`autoSaveId` saves through this storage on layout change and restores it when panes mount. The default is
`localStorage` (see the PaneGroup table).

### Pass-through summary

- PaneGroup, Pane, Handle: every PaneForge prop is passed through; the wrapper only adds `data-slot`,
  classes and `bind:this`/`bind:ref` plumbing. Handle drops `child`/`children` from the type.
- Not exposed by the wrapper: none beyond the above. `style` is forwarded as a rest prop on all three.

## Recipes

- **Persist the layout.** `<Resizable.PaneGroup direction="horizontal" autoSaveId="main-split">`.
  Use `storage` for a custom store.
- **Read or set the layout.** `<Resizable.PaneGroup bind:this={group} direction="horizontal">`, then
  `group.getLayout()` and `group.setLayout([30, 70])`.
- **Collapse a sidebar.** `<Resizable.Pane collapsible collapsedSize={4} minSize={10} bind:this={side}>`,
  then `side.collapse()` / `side.expand()`.
- **React to size changes.** `onResize={(size) => …}` on Pane, or `onLayoutChange` on PaneGroup.
- **Vertical split.** `<Resizable.PaneGroup direction="vertical">` with a horizontal handle (the handle picks
  its orientation from the group).
- **Nested groups.** Put a `PaneGroup` inside a `Pane`; give the inner group `class="h-full"` if needed.
- **Disable dragging.** `<Resizable.Handle disabled />`.
- **Conditional panes.** Give every pane an explicit `order` when panes come and go with `{#if}`, and put the
  `Resizable.Handle` inside the same `{#if}` as the pane it precedes .
- **Keyboard step.** `<Resizable.PaneGroup keyboardResizeBy={5} ...>` moves 5 points per arrow key.
- **Remember the layout across loads (SSR-friendly).** Read the sizes in `+page.server.ts` from a cookie and pass
  them as `defaultSize`, and write the cookie in `onLayoutChange`. With
  `autoSaveId`, the layout is kept in `localStorage` instead.
- **Reactive minimum.** `minSize={panelMin}` with `panelMin = $derived(...)` converts a pixel width (300px) into a
  percentage of the window, so the pane keeps that minimum on resize.
  `bind:innerWidth` on `<svelte:window>` supplies the width.
- **Overflowing content.** Wrap the content of a `Pane` in `<div class="overflow-auto">`.
- **Responsive direction.** Switch `direction` between `horizontal` and `vertical` based on a media query state.
- **Custom grip.** The wrapper's Handle takes no children, so the grip is fixed; `withHandle` shows the built-in one and omitting it shows a bare 1-px line.

## Styling and theming

- The group has no `color` prop; style panes with your own classes (`bg-…`, `neoretro-border`, padding).
- Handle colors: its grip uses `bg-border` and the handle border uses `neoretro-border`; focus uses `neoretro-focus`.
- Use `class` for layout: sizes, heights (the group is `size-full`, so give its container a height), and pane padding.
- The wrapper adds no shadow or border to the group; add `neoretro-border neoretro-shadow rounded overflow-hidden`
  on a parent.

## Accessibility and keyboard

- Each Handle is `role="separator"` with `tabindex="0"` (PaneForge); focus is shown by `neoretro-focus`.
- Keyboard (handle focused): ArrowLeft/ArrowRight resize a horizontal group and ArrowUp/ArrowDown a vertical
  one, by `keyboardResizeBy` (default 10 points). Shift+arrow moves 100, Home/End move -100/+100. F6 moves focus
  to the next handle in the group.
- Pointer: drag the handle; `data-active` marks pointer or keyboard dragging.
- `disabled` blocks pointer dragging, touch dragging and keyboard resize ; the handle stays in the DOM with `data-enabled="false"`.
- Give panes names with `aria-label` if they are landmarks (the wrapper adds none).

## Pitfalls

- **Pane is unstyled.** The `Pane` export is PaneForge's `Pane` directly, so a bare `Resizable.Pane` has no
  border, background or padding; add classes yourself.
- **Units are percentages, not pixels.** The default layout sums to 100, and keyboard and drag deltas are percentage
  points, so `onLayoutChange` and `getLayout()` return percentages. Use values such as `33`, `34`, `33` that sum to 100.
- **Handle focus cycles.** F6 moves focus between handles in the group, which is PaneForge behaviour, not a
  Neo-Retro choice.
- **Index exports no types.** Import `PaneGroupProps`, `PaneProps`, `PaneResizerProps` from `paneforge`.
- **The `this` prop.** The group uses `this: paneGroup = $bindable()`.
  Use `bind:this` to get the instance; passing `this` as a normal prop does not work the same way.
- **Handle takes no children.** The wrapper's `Handle` type removes `children` and `child`, so a custom grip cannot be passed as a snippet; use `withHandle` for the built-in grip.

- **Deviation from shadcn-svelte.** shadcn-svelte's resizable styles the pane; here the pane is raw and the
  handle is styled with Neo-Retro focus and border classes.

## Playground spec

```json
{
  "component": "resizable",
  "events": [
    { "name": "onLayoutChange", "part": "Resizable.PaneGroup", "signature": "(layout: number[]) => void" },
    {
      "name": "onResize",
      "part": "Resizable.Pane",
      "signature": "(size: number, prevSize: number | undefined) => void"
    },
    { "name": "onDraggingChange", "part": "Resizable.Handle", "signature": "(isDragging: boolean) => void" }
  ],
  "parts": [
    {
      "part": "Resizable.PaneGroup",
      "props": [
        {
          "name": "direction",
          "type": "'horizontal' | 'vertical'",
          "control": "select",
          "options": ["horizontal", "vertical"],
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Side by side or stacked."
        },
        {
          "name": "autoSaveId",
          "type": "string | null",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Persist the layout under this id."
        },
        {
          "name": "keyboardResizeBy",
          "type": "number | null",
          "control": "number",
          "min": 0,
          "max": 50,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Keyboard resize step, in percentage points (null uses 10)."
        },
        {
          "name": "onLayoutChange",
          "type": "(layout: number[]) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Called with pane sizes when they change."
        }
      ]
    },
    {
      "part": "Resizable.Pane",
      "props": [
        {
          "name": "defaultSize",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 100,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Initial size, in group percentage units."
        },
        {
          "name": "minSize",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 100,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Minimum size."
        },
        {
          "name": "maxSize",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 100,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Maximum size."
        },
        {
          "name": "collapsible",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Allow collapsing."
        },
        {
          "name": "collapsedSize",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 100,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Size when collapsed."
        }
      ]
    },
    {
      "part": "Resizable.Handle",
      "props": [
        {
          "name": "withHandle",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Show the grip box."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable dragging and keyboard resize."
        },
        {
          "name": "tabindex",
          "type": "number",
          "control": "number",
          "min": -1,
          "max": 10,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Tab order of the handle."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": {
        "Resizable.PaneGroup": { "direction": "horizontal" },
        "Resizable.Pane": { "defaultSize": 25, "minSize": 10 },
        "Resizable.Handle": { "withHandle": true, "disabled": false, "tabindex": 0 }
      }
    }
  ],
  "slots": []
}
```
