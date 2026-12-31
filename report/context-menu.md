---
name: context-menu
title: Context Menu
type: ui
category: menus
import: '#lib/components/ui/context-menu/index.js'
source: src/lib/registry/ui/context-menu/
underlying: [bits-ui@2.24.4 ContextMenu]
---

# Context Menu

## Overview

A floating action list that opens at the pointer on right-click (contextmenu) over a region. Use it
for object-level actions: file rows, canvas items, table cells, editor surfaces.

Use something else when:

- The menu should open from a button: use `dropdown-menu`.
- Actions belong in a horizontal application bar: use `menubar`.
- You need a multi-select list in a form: use `select` or a checkbox group.

Note: this wrapper does **not** export a `CheckboxGroup` (see Pitfalls). Use `CheckboxItem` without a group,
or switch to `dropdown-menu` if you need grouped checkboxes.

## Install

```sh
bun x shadcn-svelte@latest add context-menu
```

- `registryDependencies`: none (`registry.json`).
- npm: `bits-ui` (`^2.24.4`). `@lucide/svelte` is imported by the sub-trigger
  (the shared `init` registry item lists `@lucide/svelte` and `bits-ui`).

## Quick start

```svelte
<script lang="ts">
  import * as ContextMenu from '#lib/components/ui/context-menu/index.js';

  let showGrid = $state(true);
</script>

<ContextMenu.Root>
  <ContextMenu.Trigger class="h-32 w-64 rounded neoretro-border flex items-center justify-center">
    Right-click here
  </ContextMenu.Trigger>

  <ContextMenu.Content color="white" class="w-56">
    <ContextMenu.Item onSelect={() => console.log('edit')}>
      Edit <ContextMenu.Shortcut>⌘E</ContextMenu.Shortcut>
    </ContextMenu.Item>
    <ContextMenu.Item disabled>Duplicate</ContextMenu.Item>
    <ContextMenu.Separator />
    <ContextMenu.CheckboxItem bind:checked={showGrid}>Show grid</ContextMenu.CheckboxItem>
    <ContextMenu.Separator />
    <ContextMenu.Item color="red">Delete</ContextMenu.Item>
  </ContextMenu.Content>
</ContextMenu.Root>
```

`Content` requires `color`. `Trigger` is a `<div>` wrapper: the children are the area that opens the menu.

## Anatomy

```
ContextMenu.Root
├── ContextMenu.Trigger             (<div>, the right-click target)
└── ContextMenu.Content             (portalled by default)
    ├── ContextMenu.Group
    │   └── ContextMenu.GroupHeading
    ├── ContextMenu.Label
    ├── ContextMenu.Item
    │   └── ContextMenu.Shortcut
    ├── ContextMenu.CheckboxItem
    ├── ContextMenu.RadioGroup
    │   └── ContextMenu.RadioItem
    ├── ContextMenu.Separator
    └── ContextMenu.Sub
        ├── ContextMenu.SubTrigger
        └── ContextMenu.SubContent  (portalled)
```

| part         | export names (`index.ts`)                 | renders                                               | required?     |
| ------------ | ----------------------------------------- | ----------------------------------------------------- | ------------- |
| Root         | `Root`, `ContextMenu`                     | none (bits `FloatingLayer` wrapper, provides context) | no            |
| Trigger      | `Trigger`, `ContextMenuTrigger`           | `<div>` (bits trigger)                                | yes           |
| Portal       | `Portal`, `ContextMenuPortal`             | bits Portal to `document.body`                        | no            |
| Content      | `Content`, `ContextMenuContent`           | `<div>` wrapper + `<div>` inside Portal               | yes (`color`) |
| Group        | `Group`, `ContextMenuGroup`               | `<div>` (`role="group"`)                              | no            |
| GroupHeading | `GroupHeading`, `ContextMenuGroupHeading` | `<div>`                                               | no            |
| Label        | `Label`, `ContextMenuLabel`               | `<div>` (wrapper, not bits)                           | no            |
| Item         | `Item`, `ContextMenuItem`                 | `<div>` (`role="menuitem"`)                           | no            |
| Shortcut     | `Shortcut`, `ContextMenuShortcut`         | `<span>` (wrapper, not bits)                          | no            |
| CheckboxItem | `CheckboxItem`, `ContextMenuCheckboxItem` | `<div>` (`role="menuitemcheckbox"`)                   | no            |
| RadioGroup   | `RadioGroup`, `ContextMenuRadioGroup`     | `<div>`                                               | no            |
| RadioItem    | `RadioItem`, `ContextMenuRadioItem`       | `<div>` (`role="menuitemradio"`)                      | no            |
| Separator    | `Separator`, `ContextMenuSeparator`       | `<div>` (`role="separator"`)                          | no            |
| Sub          | `Sub`, `ContextMenuSub`                   | bits Sub (state only, no DOM)                         | no            |
| SubTrigger   | `SubTrigger`, `ContextMenuSubTrigger`     | `<div>` + chevron                                     | no            |
| SubContent   | `SubContent`, `ContextMenuSubContent`     | `<div>` wrapper + bits content inside Portal          | no            |

Not exported by `index.ts` (exists in bits): `CheckboxGroup`, `Arrow`, `ContentStatic`, `SubContentStatic`.
`RadioGroup` and `Sub` are exported.

Export aliases: every `ContextMenuX` is the same component as `X`. No non-component exports.

## Neo-Retro API

### ContextMenu (Root)

Destructures `open` (bindable, default `false`) and forwards the rest to bits
`ContextMenu.Root`.

| prop                   | type                      | default             | required | bindable | what it does                                       |
| ---------------------- | ------------------------- | ------------------- | -------- | -------- | -------------------------------------------------- |
| `open`                 | `boolean`                 | `false`             | no       | yes      | Open state. Use `bind:open` or a function binding. |
| `onOpenChange`         | `(open: boolean) => void` | undefined           | no       | no       | Fires on user open/close. Not on programmatic set. |
| `onOpenChangeComplete` | `(open: boolean) => void` | undefined           | no       | no       | After the open/close animation.                    |
| `dir`                  | `'ltr' \| 'rtl'`          | inherited / `'ltr'` | no       | no       | Direction for keyboard and submenu side.           |
| `children`             | `Snippet`                 | undefined           | no       | no       | Trigger and Portal/Content.                        |

Data attributes: none set by the wrapper.

### ContextMenu.Trigger

Passes `class` and all other props to the bits `<div>` through `{...restProps}`.
It does not add `neoretro-focus` (the trigger is a plain `<div>` target; add your own focus style if it is
focusable).

| prop       | type                        | default   | required | bindable | what it does                              |
| ---------- | --------------------------- | --------- | -------- | -------- | ----------------------------------------- |
| `ref`      | `HTMLDivElement \| null`    | `null`    | no       | yes      | The `<div>`.                              |
| `disabled` | `boolean`                   | `false`   | no       | no       | Disables the right-click open.            |
| `class`    | `string`                    |           | no       | no       | Layout only (passed through).             |
| `style`    | `string \| StyleProperties` |           | no       | no       | Merged with bits `pointerEvents: 'auto'`. |
| `child`    | `Snippet<[{ props }]>`      | undefined | no       | no       | Render your own element with `props`.     |
| `children` | `Snippet`                   | undefined | no       | no       | The right-click area.                     |

Data attributes set by bits: `data-state` (`open`/`closed`), `data-context-menu-trigger`.

### ContextMenu.Portal

Pass-through of bits `Portal` (`to`, `disabled`, `children`).
Content already portals itself; use this only for a custom `to` target.

### ContextMenu.Content

| prop                 | type                                     | default          | required | bindable | what it does                                                                         |
| -------------------- | ---------------------------------------- | ---------------- | -------- | -------- | ------------------------------------------------------------------------------------ |
| `color`              | `Color`                                  | none             | **yes**  | no       | Surface color. Set as `data-color`; children read it via context `contextMenuColor`. |
| `ref`                | `HTMLDivElement \| null`                 | `null`           | no       | yes      | The content `<div>`.                                                                 |
| `noShadow`           | `boolean`                                | `false`          | no       | no       | `true` omits `neoretro-shadow`. Sub-contents inherit it when unset.                  |
| `portalProps`        | `ContextMenuPrimitive.PortalProps`       | undefined        | no       | no       | Props for the wrapping Portal. Typed as the full bits `PortalProps` (see Pitfalls).  |
| `class`              | `string`                                 |                  | no       | no       | Layout. Merged with `cn`.                                                            |
| `side`               | `'top' \| 'bottom' \| 'left' \| 'right'` | `'right'` (bits) | no       | no       | Passed through; the wrapper does not set it.                                         |
| `sideOffset`         | `number`                                 | `2` (bits)       | no       | no       | Passed through; the wrapper does not set it.                                         |
| `align`              | `'start' \| 'center' \| 'end'`           | `'start'` (bits) | no       | no       | Passed through; the wrapper does not set it.                                         |
| `preventScroll`      | `boolean`                                | `true` (bits)    | no       | no       | Passed through; bits default kept, so the body scroll-locks while open.              |
| `child` / `children` | snippet                                  |                  | no       | no       | `child` receives `{ props, wrapperProps, open }`.                                    |

Every other bits content prop is accepted through `{...restProps}`; see Underlying API for the full list.
The notable ones are `alignOffset`, `collisionPadding`, `avoidCollisions`, `strategy`, `customAnchor`,
`forceMount`, `trapFocus`, `loop`, `escapeKeydownBehavior`, `interactOutsideBehavior`, `onEscapeKeydown`,
`onInteractOutside`, `onFocusOutside`, `onOpenAutoFocus`, `onCloseAutoFocus`, `style`, `id`.

Context set for descendants: `contextMenuColor` and `contextMenuNoShadow` (both getters).

Data attributes set by the wrapper: `data-slot="context-menu-content"`, `data-color={color}`.
Set by bits: `data-state`, `data-side`, `data-align`, `data-context-menu-content`, `data-starting-style`,
`data-ending-style` (during transitions).

CSS variables set by bits (used by the wrapper's `class`): `--bits-context-menu-content-available-height`,
`--bits-context-menu-content-transform-origin`.

### ContextMenu.Group, GroupHeading, Label

- `Group`: `ref` (bindable), rest on bits Group.
- `GroupHeading`: `ref`, `class`, `inset?: boolean` (sets `data-inset`, `ps-8`).
- `Label`: plain `<div>`, not bits. `ref`, `class`, `inset?`, `children`, HTML div attributes.

### ContextMenu.Item

Same contract as the dropdown Item.

| prop            | type                     | default                | required | bindable | what it does                                                                |
| --------------- | ------------------------ | ---------------------- | -------- | -------- | --------------------------------------------------------------------------- |
| `color`         | `Color`                  | inherited from Content | no       | no       | Per-row color; sets `data-variant`, `data-color`, `data-highlighted-color`. |
| `inset`         | `boolean`                | undefined              | no       | no       | `ps-8`, sets `data-inset`. Wrapper-only prop.                               |
| `ref`           | `HTMLDivElement \| null` | `null`                 | no       | yes      |                                                                             |
| `disabled`      | `boolean`                | `false`                | no       | no       | Skipped by keyboard navigation.                                             |
| `textValue`     | `string`                 | undefined              | no       | no       | Typeahead text.                                                             |
| `closeOnSelect` | `boolean`                | `true`                 | no       | no       |                                                                             |
| `onSelect`      | `(event: Event) => void` | undefined              | no       | no       | `preventDefault()` keeps the menu open.                                     |

Data attributes: `data-slot="context-menu-item"`, `data-variant`, `data-color`, `data-highlighted-color`,
`data-inset`; bits: `data-context-menu-item`, `data-highlighted`, `data-disabled`, `data-text-value`.

### ContextMenu.CheckboxItem

`checked` (bindable, `false`), `indeterminate` (bindable, `false`),
`onCheckedChange`, `onIndeterminateChange`, `value`, `disabled`, `textValue`, `closeOnSelect` (`true`), `ref`,
`children: Snippet<[{ checked, indeterminate }]>`, `child: Snippet<[{ props, checked, indeterminate }]>`.
The indicator is a square; `indeterminate` shows a dash. The indicator's color is `black` when checked or indeterminate, else the
Content color.

Note: `value` only has an effect inside a group. This wrapper exports no `CheckboxGroup`, so set `checked` directly.

### ContextMenu.RadioGroup and RadioItem

`RadioGroup`: `ref`, `value` (bindable `string`, default `''`), `onValueChange`.
`RadioItem`: `value` (required), `ref`, `disabled`, `textValue`, `closeOnSelect` (`true`),
`onSelect`, `children: Snippet<[{ checked }]>`, `child`. Indicator is a round dot; checked fills with `neoretro-clr`.

### ContextMenu.Separator and Shortcut

- `Separator`: `ref`, `class`. Renders `-mx-1 my-1 bg-border h-0.5`.
- `Shortcut`: `<span>` with `text-xs tracking-widest ms-auto`. Props: `ref`,
  `class`, `children`, span attributes.

### ContextMenu.Sub, SubTrigger, SubContent

- `Sub`: `open` (bindable, `false`), rest on bits Sub (`onOpenChange`,
  `onOpenChangeComplete`, `children`).
- `SubTrigger`: `inset?`, `ref`, `class`, bits props (`disabled`, `textValue`,
  `openDelay` default `0`, `onSelect`). Appends `ChevronRightIcon` (`size-4 ms-auto`).
- `SubContent`: `ref`, `class`, `noShadow` (falls back to Content's
  `noShadow` when unset), `align` (wrapper default `'start'`, bits default `'center'`), `alignOffset`
  (wrapper default `-3`), `portalProps` (`WithoutChildrenOrChild`). No `color` prop: it reads the Content color
  from context and sets `data-color`.

### Non-component exports

None. `index.ts` exports only components and their aliases.

## Underlying API (bits-ui 2.24.4 ContextMenu)

Every bits export that the wrapper re-exports is wrapped. Not wrapped: `ContentStatic`, `SubContentStatic`,
`Arrow` (bits exports them; this registry item does not).

### Root props (`ContextMenuRootProps` = `MenuRootProps`)

| prop                   | type                  | bits default              | bindable | wrapper          |
| ---------------------- | --------------------- | ------------------------- | -------- | ---------------- |
| `open`                 | `boolean`             | `false`                   | yes      | bound by wrapper |
| `onOpenChange`         | `OnChangeFn<boolean>` | noop                      | no       | passes through   |
| `onOpenChangeComplete` | `OnChangeFn<boolean>` | noop                      | no       | passes through   |
| `dir`                  | `Direction`           | from BitsConfig / `'ltr'` | no       | passes through   |
| `children`             | `Snippet`             |                           | no       | passes through   |

### Trigger props (`ContextMenuTriggerPropsWithoutHTML`)

`disabled?: boolean` (default `false`), `ref` (bindable `HTMLDivElement`), `child`, `children`, plus all
`BitsPrimitiveDivAttributes`. Renders `<div>` with `style: { pointerEvents: 'auto' }`, merged with
`restProps.style` and `restProps.tabindex`. Uses a floating anchor at the pointer.
Data: `data-state`, `data-context-menu-trigger`.

### Content props (`ContextMenuContentProps` = `MenuContentProps`)

Defaults are the bits values.

| prop                           | type                                                                         | bits default  | wrapper                        | notes                                                                     |
| ------------------------------ | ---------------------------------------------------------------------------- | ------------- | ------------------------------ | ------------------------------------------------------------------------- |
| `side`                         | `'top' \| 'right' \| 'bottom' \| 'left'`                                     | `'right'`     | not set                        |                                                                           |
| `sideOffset`                   | `number`                                                                     | `2`           | not set                        |                                                                           |
| `align`                        | `'start' \| 'center' \| 'end'`                                               | `'start'`     | not set                        |                                                                           |
| `alignOffset`                  | `number`                                                                     | `0`           | not set                        | px, from "start" or "end"                                                 |
| `arrowPadding`                 | `number`                                                                     | `0`           | not set                        | padding between arrow and edges (used with `Arrow`, which is not wrapped) |
| `avoidCollisions`              | `boolean`                                                                    | `true`        | not set                        | flip/shift to stay in boundary                                            |
| `collisionBoundary`            | `Arrayable<Boundary>`                                                        | undefined     | not set                        | element(s) to check collisions against                                    |
| `collisionPadding`             | `number \| Partial<Record<Side, number>>`                                    | `0`           | not set                        | viewport padding for collisions                                           |
| `sticky`                       | `'partial' \| 'always'`                                                      | `'partial'`   | not set                        | align-axis sticky behavior                                                |
| `hideWhenDetached`             | `boolean`                                                                    | `false`       | not set                        | hide when the anchor is clipped away                                      |
| `updatePositionStrategy`       | `'optimized' \| 'always'`                                                    | `'optimized'` | not set                        | `'always'` repositions on every change                                    |
| `strategy`                     | `'fixed' \| 'absolute'`                                                      | `'fixed'`     | not set                        | positioning strategy                                                      |
| `customAnchor`                 | `string \| HTMLElement \| Measurable \| null`                                | `null`        | not set                        | anchor to another element instead of the pointer trigger                  |
| `preventScroll`                | `boolean`                                                                    | `true`        | not set                        | scroll lock while open                                                    |
| `preventOverflowTextSelection` | `boolean`                                                                    | `true`        | not set                        | keeps text selection inside the element                                   |
| `forceMount`                   | `boolean`                                                                    | `false`       | not set                        | keep mounted for transitions (use with `child`)                           |
| `trapFocus`                    | `boolean`                                                                    | `false`       | not set                        |                                                                           |
| `loop`                         | `boolean`                                                                    | `true`        | not set                        |                                                                           |
| `dir`                          | `Direction`                                                                  | inherited     | not set                        |                                                                           |
| `onOpenAutoFocus`              | `(e: Event) => void`                                                         | noop          | not set                        | can be prevented                                                          |
| `onCloseAutoFocus`             | `(e: Event) => void`                                                         | noop          | not set                        | can be prevented                                                          |
| `onEscapeKeydown`              | `(e: KeyboardEvent) => void`                                                 | noop          | not set                        | `preventDefault()` cancels close                                          |
| `escapeKeydownBehavior`        | `'close' \| 'ignore' \| 'defer-otherwise-close' \| 'defer-otherwise-ignore'` | `'close'`     | not set                        |                                                                           |
| `onInteractOutside`            | `(e: PointerEvent) => void`                                                  | noop          | not set                        | `preventDefault()` cancels close                                          |
| `onFocusOutside`               | `(e: FocusEvent) => void`                                                    | noop          | not set                        | `preventDefault()` cancels close                                          |
| `interactOutsideBehavior`      | same enum as escape                                                          | `'close'`     | not set                        |                                                                           |
| `ref`                          | `HTMLDivElement` (bindable)                                                  | `null`        | forwarded                      |                                                                           |
| `style`                        | `StyleProperties \| string`                                                  |               | forwarded to the inner element |                                                                           |
| `id`                           | `string`                                                                     | generated     | forwarded                      |                                                                           |
| `child`                        | `Snippet<[{ props, wrapperProps, open }]>`                                   |               | forwarded                      | `props` onto your element; never style `wrapperProps`                     |
| `children`                     | `Snippet`                                                                    |               | forwarded                      |                                                                           |

Snippet `child` props: `props` (carries `--bits-context-menu-content-*` CSS variables, `data-state`,
`data-side`, `data-align`, `data-context-menu-content`), `wrapperProps` (floating-ui position; keep unstyled),
`open` (for `{#if open}` with transitions).

Right-click validity: a pointer event counts as a valid
outside interaction only when it is a secondary click (`button === 2`) on a target that is not inside this
content and whose closest `[data-context-menu-trigger]` is a different trigger from the one that opened this menu.
A right-click on the same trigger therefore does not dismiss the menu.

### Item, CheckboxItem, RadioItem, Separator, Group, GroupHeading

Same bits primitives and props as the dropdown menu. Differences:

- `Item` renders `role="menuitem"`; `CheckboxItem` `role="menuitemcheckbox"`; `RadioItem` `role="menuitemradio"`;
  `Separator` `role="separator"`; `Group` `role="group"`.
- `Item` `data-text-value` is set from `textValue`.

### Sub props (`ContextMenuSubPropsWithoutHTML`)

`open` (bindable, `false`), `onOpenChange`, `onOpenChangeComplete` (called after the open/close animation
completes), `children`.

### SubTrigger props

`disabled` (`false`), `textValue`, `onSelect`, `openDelay` (default `0`), `ref`, `child`, `children`.

### SubContent props (`ContextMenuSubContentProps`)

Same set as Content, except `preventScroll` is not in the sub-content type. Defaults:
`side` defaults to `right` in LTR and `left` in RTL; `loop` defaults to `true`; `trapFocus` defaults to `false`.
`align` is not set there, so the floating default (`'center'`) applies in bits; the wrapper sets `'start'`. Sub-content uses the `menu` CSS-variable
variant: `--bits-menu-content-available-height` and `--bits-menu-content-transform-origin`.

### Portal props

`to` (default `document.body`), `disabled` (`false`), `children`.

### Data attributes (bits)

`data-context-menu-trigger`, `data-context-menu-content`, `data-context-menu-item`,
`data-context-menu-checkbox-item`, `data-context-menu-radio-item`, `data-context-menu-sub-trigger`,
`data-context-menu-sub-content` (pattern from `createBitsAttrs`), `data-state`, `data-highlighted`,
`data-disabled`, `data-orientation`, `data-side`, `data-align`, `data-text-value`, `data-value`,
`data-starting-style` and `data-ending-style` on content during transitions.

### CSS variables (bits)

Content: `--bits-context-menu-content-available-height`, `--bits-context-menu-content-available-width`,
`--bits-context-menu-content-transform-origin`, `--bits-context-menu-anchor-width`,
`--bits-context-menu-anchor-height`.
Sub-content: the `--bits-menu-content-*` set (see above).

The wrapper passes `data-*` attributes through `restProps`, so they reach the DOM.

## Recipes

**Controlled open** (for example, open from a keyboard shortcut)

```svelte
<script lang="ts">
  import * as ContextMenu from '#lib/components/ui/context-menu/index.js';

  let open = $state(false);
</script>

<ContextMenu.Root bind:open>
  <ContextMenu.Trigger>Canvas</ContextMenu.Trigger>
  <ContextMenu.Content color="white">…</ContextMenu.Content>
</ContextMenu.Root>
```

`onOpenChange` does not fire when you set `open` yourself.

**Function binding** (full control of reads and writes)

```svelte
<script lang="ts">
  import * as ContextMenu from '#lib/components/ui/context-menu/index.js';

  let myOpen = $state(false);
  function getOpen() {
    return myOpen;
  }
  function setOpen(next: boolean) {
    myOpen = next;
  }
</script>

<ContextMenu.Root bind:open={getOpen, setOpen}>…</ContextMenu.Root>
```

**Per-target menu** (one Root per row; the Trigger wraps each row)

```svelte
{#each rows as row (row.id)}
  <ContextMenu.Root>
    <ContextMenu.Trigger class="p-2 block">{row.name}</ContextMenu.Trigger>
    <ContextMenu.Content color="white">
      <ContextMenu.Item onSelect={() => remove(row.id)} color="red">Delete</ContextMenu.Item>
    </ContextMenu.Content>
  </ContextMenu.Root>
{/each}
```

**Anchor the menu to a fixed element instead of the pointer** (`customAnchor`)

```svelte
<script lang="ts">
  import * as ContextMenu from '#lib/components/ui/context-menu/index.js';

  let toolbar = $state<HTMLElement | null>(null);
</script>

<div bind:this={toolbar} class="h-10 neoretro-border w-full"></div>
<ContextMenu.Root>
  <ContextMenu.Trigger>Canvas</ContextMenu.Trigger>
  <ContextMenu.Content color="white" customAnchor={toolbar} side="bottom" align="start">…</ContextMenu.Content>
</ContextMenu.Root>
```

`customAnchor` accepts a selector string, an `HTMLElement`, a `Measurable`, or `null`. Use `null` to go back
to the trigger.

**Hide the menu when its anchor scrolls away**

```svelte
<ContextMenu.Content color="white" hideWhenDetached updatePositionStrategy="always">…</ContextMenu.Content>
```

**Keep the menu open on an outside right-click** (for example, a second canvas you handle yourself)

```svelte
<ContextMenu.Content
  color="white"
  onInteractOutside={(e) => {
    if (isCanvas(e.target)) e.preventDefault();
  }}
>
  …
</ContextMenu.Content>
```

**Ignore Escape** (the user must click outside or pick an item)

```svelte
<ContextMenu.Content color="white" escapeKeydownBehavior="ignore">…</ContextMenu.Content>
```

**Radio choice**

```svelte
<ContextMenu.RadioGroup bind:value={align}>
  <ContextMenu.RadioItem value="left">Left</ContextMenu.RadioItem>
  <ContextMenu.RadioItem value="right">Right</ContextMenu.RadioItem>
</ContextMenu.RadioGroup>
```

**Submenu**

```svelte
<ContextMenu.Sub>
  <ContextMenu.SubTrigger inset>Add</ContextMenu.SubTrigger>
  <ContextMenu.SubContent class="w-48">
    <ContextMenu.Item>Header</ContextMenu.Item>
  </ContextMenu.SubContent>
</ContextMenu.Sub>
```

**Keep open after select**

```svelte
<ContextMenu.CheckboxItem closeOnSelect={false} bind:checked={snap}>Snap to grid</ContextMenu.CheckboxItem>
```

**Disable on some targets**

```svelte
<ContextMenu.Trigger disabled={!editable}>…</ContextMenu.Trigger>
```

**Position relative to the pointer** (bits defaults are `side="right"`, `sideOffset={2}`, `align="start"`)

```svelte
<ContextMenu.Content color="white" side="bottom" align="start" sideOffset={0}>…</ContextMenu.Content>
```

**Transitions with forceMount** (you own visibility through `open` from the child snippet)

```svelte
<ContextMenu.Content color="white" forceMount>
  {#snippet child({ wrapperProps, props, open })}
    {#if open}
      <div {...wrapperProps}>
        <div {...props} transition:fly={{ duration: 300 }}>…</div>
      </div>
    {/if}
  {/snippet}
</ContextMenu.Content>
```

Plain CSS transitions need no `forceMount`: the `neoretro-animate` utility keys on `data-state`.

**Custom trigger element**

```svelte
<ContextMenu.Trigger>
  {#snippet child({ props })}
    <canvas {...props} class="h-64 w-full"></canvas>
  {/snippet}
</ContextMenu.Trigger>
```

## Styling and theming

- `color` (the 16 color names) sets the surface and `data-color`. Items inherit via `contextMenuColor`.
  Colors follow the active theme through `[data-color]` in `tailwind.css`.
- Rows use `neoretro-highlighted`; the highlight color is the row's `color` or the Content color.
- Surface: `rounded neoretro-border neoretro-clr p-1`; `neoretro-shadow` unless `noShadow`.
- Animation: `neoretro-animate` (keyed on `data-state`, zoom 95 and duration 200). `data-side` drives the slide-in
  direction through `slide-in-from-*` (from `tw-animate-css`).
- Do not override colors, borders, shadows or corners with `class`. Use `class` for width, layout and text size.
- Trigger: `class` is passed through to the `<div>`; use it for size and layout only.
- Chevron on SubTrigger: `size-4 ms-auto`. SVG icons inherit `text-current`.
- Max height: `max-h-(--bits-context-menu-content-available-height)` keeps long menus inside the viewport.

## Accessibility and keyboard

Key behaviors come from bits menu semantics:

- Right-click (contextmenu) opens the menu at the pointer.
- Menu keys: ArrowUp/ArrowDown move the highlight; Home/End jump; typeahead matches `textValue` or text;
  Enter/Space select; Escape closes. Disabled items are skipped.
- SubTrigger: ArrowRight opens (LTR); ArrowLeft closes.
- Focus on open and close: `onOpenAutoFocus` / `onCloseAutoFocus` can be prevented.
- `trapFocus` is `false` by default, so Tab can leave the menu.

What you must supply:

- The Trigger region is a `<div>`. It is not focusable and has no role. Make it reachable by keyboard
  (for example, a visible button that opens the same menu) when the action matters.
- An accessible name for the Trigger region if it is interactive.
- `GroupHeading` inside a `Group`.

## Pitfalls

- **No `CheckboxGroup` export.** `index.ts` does not export a `CheckboxGroup`, unlike `dropdown-menu` and
  `menubar`. `CheckboxItem` `value` therefore has no group to join. Bind `checked` directly, or switch to
  dropdown-menu for grouped checkboxes.
- **`color` is required.** `color` is typed `Color` with no default. Omitting it leaves
  `data-color` empty.
- **Trigger is a `<div>`, not a button.** It is not focusable or keyboard-operable. Use `dropdown-menu` when
  keyboard users must reach the same actions.
- **Items read Content context.** Item, checkbox, radio, sub-trigger and sub-content
  read a context that only exists inside `ContextMenu.Content`. Use them only inside Content.
- **`portalProps` is typed as full `PortalProps`.** It includes `children`, unlike the
  dropdown and sub-content versions. Pass only `to` and `disabled`.
- **`preventScroll` is on.** The bits default `true` is kept, so the body is scroll-locked while open. Set
  `preventScroll={false}` to change it.
- **Right-click on the same trigger does not close the menu**. A right-click on another
  context trigger does.
- **Submenu side and alignment differ from the root content.** SubContent defaults to `align="start"` and
  `alignOffset={-3}` in this wrapper; `side` follows direction.

## Playground spec

```json
{
  "component": "context-menu",
  "events": [
    { "name": "onOpenChange", "part": "ContextMenu.Root", "signature": "(open: boolean) => void" },
    { "name": "onSelect", "part": "ContextMenu.Item", "signature": "(event: Event) => void" },
    { "name": "onCheckedChange", "part": "ContextMenu.CheckboxItem", "signature": "(checked: boolean) => void" },
    { "name": "onValueChange", "part": "ContextMenu.RadioGroup", "signature": "(value: string) => void" },
    { "name": "onEscapeKeydown", "part": "ContextMenu.Content", "signature": "(event: KeyboardEvent) => void" },
    { "name": "onInteractOutside", "part": "ContextMenu.Content", "signature": "(event: PointerEvent) => void" }
  ],
  "parts": [
    {
      "part": "ContextMenu.Root",
      "props": [
        {
          "name": "open",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": true,
          "description": "Open state."
        },
        {
          "name": "dir",
          "type": "'ltr' | 'rtl'",
          "control": "select",
          "options": ["ltr", "rtl"],
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Reading direction."
        }
      ]
    },
    {
      "part": "ContextMenu.Trigger",
      "props": [
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable the right-click open."
        }
      ]
    },
    {
      "part": "ContextMenu.Content",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Surface color."
        },
        {
          "name": "side",
          "type": "'top' | 'bottom' | 'left' | 'right'",
          "control": "select",
          "options": ["top", "bottom", "left", "right"],
          "default": "right",
          "required": false,
          "bindable": false,
          "description": "Preferred side (bits default)."
        },
        {
          "name": "sideOffset",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 24,
          "step": 1,
          "default": 2,
          "required": false,
          "bindable": false,
          "description": "Gap from pointer in px."
        },
        {
          "name": "align",
          "type": "'start' | 'center' | 'end'",
          "control": "select",
          "options": ["start", "center", "end"],
          "default": "start",
          "required": false,
          "bindable": false,
          "description": "Alignment (bits default)."
        },
        {
          "name": "alignOffset",
          "type": "number",
          "control": "number",
          "min": -24,
          "max": 24,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Alignment offset in px."
        },
        {
          "name": "avoidCollisions",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Flip and shift to stay in viewport."
        },
        {
          "name": "collisionPadding",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 32,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Viewport padding for collisions."
        },
        {
          "name": "arrowPadding",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 32,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Padding between an arrow and the viewport edges."
        },
        {
          "name": "sticky",
          "type": "'partial' | 'always'",
          "control": "select",
          "options": ["partial", "always"],
          "default": "partial",
          "required": false,
          "bindable": false,
          "description": "Keep content in the boundary while the anchor is partly visible or always."
        },
        {
          "name": "hideWhenDetached",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Hide when the anchor is clipped away."
        },
        {
          "name": "updatePositionStrategy",
          "type": "'optimized' | 'always'",
          "control": "select",
          "options": ["optimized", "always"],
          "default": "optimized",
          "required": false,
          "bindable": false,
          "description": "Reposition frequency."
        },
        {
          "name": "strategy",
          "type": "'fixed' | 'absolute'",
          "control": "select",
          "options": ["fixed", "absolute"],
          "default": "fixed",
          "required": false,
          "bindable": false,
          "description": "Floating positioning strategy."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Omit the neo shadow."
        },
        {
          "name": "preventScroll",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Scroll lock while open."
        },
        {
          "name": "preventOverflowTextSelection",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Keep text selection inside the menu."
        },
        {
          "name": "trapFocus",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Trap Tab focus inside the menu."
        },
        {
          "name": "loop",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Wrap keyboard navigation."
        },
        {
          "name": "forceMount",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Keep mounted for transitions."
        },
        {
          "name": "escapeKeydownBehavior",
          "type": "'close' | 'ignore' | 'defer-otherwise-close' | 'defer-otherwise-ignore'",
          "control": "select",
          "options": ["close", "ignore", "defer-otherwise-close", "defer-otherwise-ignore"],
          "default": "close",
          "required": false,
          "bindable": false,
          "description": "Escape key behavior."
        },
        {
          "name": "interactOutsideBehavior",
          "type": "'close' | 'ignore' | 'defer-otherwise-close' | 'defer-otherwise-ignore'",
          "control": "select",
          "options": ["close", "ignore", "defer-otherwise-close", "defer-otherwise-ignore"],
          "default": "close",
          "required": false,
          "bindable": false,
          "description": "Outside pointer behavior."
        },
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Layout classes (width, min-width)."
        }
      ]
    },
    {
      "part": "ContextMenu.Item",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Overrides the Content color for this row."
        },
        {
          "name": "inset",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Left padding for alignment."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable the item."
        },
        {
          "name": "closeOnSelect",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Close on select."
        },
        {
          "name": "textValue",
          "type": "string",
          "control": "text",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Typeahead text."
        }
      ]
    },
    {
      "part": "ContextMenu.CheckboxItem",
      "props": [
        {
          "name": "checked",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": true,
          "description": "Checked state."
        },
        {
          "name": "indeterminate",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": true,
          "description": "Indeterminate state."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable the item."
        },
        {
          "name": "closeOnSelect",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Close on select."
        }
      ]
    },
    {
      "part": "ContextMenu.SubTrigger",
      "props": [
        {
          "name": "inset",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Left padding for alignment."
        },
        {
          "name": "openDelay",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 500,
          "step": 10,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Delay before the submenu opens on hover, ms."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable the sub trigger."
        }
      ]
    },
    {
      "part": "ContextMenu.SubContent",
      "props": [
        {
          "name": "align",
          "type": "'start' | 'center' | 'end'",
          "control": "select",
          "options": ["start", "center", "end"],
          "default": "start",
          "required": false,
          "bindable": false,
          "description": "Alignment (wrapper default)."
        },
        {
          "name": "alignOffset",
          "type": "number",
          "control": "number",
          "min": -24,
          "max": 24,
          "step": 1,
          "default": -3,
          "required": false,
          "bindable": false,
          "description": "Alignment offset in px."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Omit the neo shadow (falls back to Content)."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "ContextMenu.Content": { "color": "white", "class": "w-56" } } },
    { "name": "danger", "props": { "ContextMenu.Content": { "color": "red", "class": "w-56" } } },
    {
      "name": "below",
      "props": { "ContextMenu.Content": { "color": "yellow", "side": "bottom", "align": "start", "sideOffset": 0 } }
    }
  ],
  "slots": [
    { "name": "children", "part": "ContextMenu.Trigger", "sample": "Right-click here" },
    { "name": "children", "part": "ContextMenu.Content", "sample": "Menu items" }
  ]
}
```
