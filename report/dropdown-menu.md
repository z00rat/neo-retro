---
name: dropdown-menu
title: Dropdown Menu
type: ui
category: menus
import: '#lib/components/ui/dropdown-menu/index.js'
source: src/lib/registry/ui/dropdown-menu/
underlying: [bits-ui@2.24.4 DropdownMenu]
---

# Dropdown Menu

## Overview

A button-triggered floating list of actions, checkable items and radio choices. Use it for
"more actions" menus, option pickers attached to a button, and account menus.

Use something else when:

- The menu opens at the pointer on right-click: use `context-menu`.
- A set of menus sits in a horizontal application bar: use `menubar`.
- You need a popover with arbitrary content (forms, text): use a popover, not a menu. Menu items
  are not focusable form controls.
- You need a single select from a list in a form: use `select`.

## Install

```sh
bun x shadcn-svelte@latest add dropdown-menu
```

- `registryDependencies`: none.
- npm: `bits-ui` (`^2.24.4`). `@lucide/svelte` is used by the sub-trigger chevron icon.

## Quick start

```svelte
<script lang="ts">
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';

  let showBar = $state(true);
  let view = $state('list');
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger class="h-10 neoretro-shadow rounded neoretro-border bg-yellow px-4 font-bold text-on-yellow">
    Open
  </DropdownMenu.Trigger>

  <DropdownMenu.Content color="yellow" class="w-56">
    <DropdownMenu.Group>
      <DropdownMenu.GroupHeading>File</DropdownMenu.GroupHeading>
      <DropdownMenu.Item onSelect={() => console.log('new')}>
        New <DropdownMenu.Shortcut>⌘N</DropdownMenu.Shortcut>
      </DropdownMenu.Item>
      <DropdownMenu.Item disabled>Save</DropdownMenu.Item>
    </DropdownMenu.Group>

    <DropdownMenu.Separator />

    <DropdownMenu.CheckboxItem bind:checked={showBar}>Show bar</DropdownMenu.CheckboxItem>

    <DropdownMenu.RadioGroup bind:value={view}>
      <DropdownMenu.RadioItem value="list">List</DropdownMenu.RadioItem>
      <DropdownMenu.RadioItem value="grid">Grid</DropdownMenu.RadioItem>
    </DropdownMenu.RadioGroup>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

`Content` requires `color`. The `Trigger` is a plain button; style it with `class` for layout only.

## Anatomy

```
DropdownMenu.Root
├── DropdownMenu.Trigger
└── DropdownMenu.Content            (portalled by default)
    ├── DropdownMenu.Group
    │   └── DropdownMenu.GroupHeading
    ├── DropdownMenu.Label
    ├── DropdownMenu.Item
    │   └── DropdownMenu.Shortcut
    ├── DropdownMenu.CheckboxGroup
    │   └── DropdownMenu.CheckboxItem
    ├── DropdownMenu.RadioGroup
    │   └── DropdownMenu.RadioItem
    ├── DropdownMenu.Separator
    └── DropdownMenu.Sub
        ├── DropdownMenu.SubTrigger
        └── DropdownMenu.SubContent (portalled)
```

| part          | export names                                 | renders                                                     | required?     |
| ------------- | -------------------------------------------- | ----------------------------------------------------------- | ------------- |
| Root          | `DropdownMenu`, `Root`                       | none (provides context, `FloatingLayer` wrapper)            | no            |
| Trigger       | `DropdownMenuTrigger`, `Trigger`             | `<button type="button">`                                    | yes (to open) |
| Portal        | `DropdownMenuPortal`, `Portal`               | bits Portal, moves children to `document.body`              | no            |
| Content       | `DropdownMenuContent`, `Content`             | `<div>` wrapper + `<div>` (bits popper layer) inside Portal | yes (`color`) |
| Group         | `DropdownMenuGroup`, `Group`                 | `<div>`                                                     | no            |
| GroupHeading  | `DropdownMenuGroupHeading`, `GroupHeading`   | `<div>`                                                     | no            |
| Label         | `DropdownMenuLabel`, `Label`                 | `<div>`                                                     | no            |
| Item          | `DropdownMenuItem`, `Item`                   | `<div>`                                                     | no            |
| Shortcut      | `DropdownMenuShortcut`, `Shortcut`           | `<span>`                                                    | no            |
| CheckboxGroup | `DropdownMenuCheckboxGroup`, `CheckboxGroup` | `<div>`                                                     | no            |
| CheckboxItem  | `DropdownMenuCheckboxItem`, `CheckboxItem`   | `<div>`                                                     | no            |
| RadioGroup    | `DropdownMenuRadioGroup`, `RadioGroup`       | `<div>`                                                     | no            |
| RadioItem     | `DropdownMenuRadioItem`, `RadioItem`         | `<div>`                                                     | no            |
| Separator     | `DropdownMenuSeparator`, `Separator`         | `<div>` with `role="separator"`                             | no            |
| Sub           | `DropdownMenuSub`, `Sub`                     | bits Sub (provides submenu context, `FloatingLayer`)        | no            |
| SubTrigger    | `DropdownMenuSubTrigger`, `SubTrigger`       | `<div>` with chevron icon                                   | no            |
| SubContent    | `DropdownMenuSubContent`, `SubContent`       | `<div>` wrapper + bits content inside Portal                | no            |

Export aliases: every `DropdownMenuX` name is the same component as `X`. The index has no other
exports (no types, variants or functions).

## Neo-Retro API

### DropdownMenu (Root)

Wraps bits `DropdownMenu.Root`. `open` is bindable; everything else is forwarded.

| prop                   | type                      | default             | required | bindable | what it does                                                                    |
| ---------------------- | ------------------------- | ------------------- | -------- | -------- | ------------------------------------------------------------------------------- |
| `open`                 | `boolean`                 | `false`             | no       | yes      | Open state. Use `bind:open` or read/write it.                                   |
| `onOpenChange`         | `(open: boolean) => void` | undefined           | no       | no       | Called on open/close from user action. Not called when you set `open` yourself. |
| `onOpenChangeComplete` | `(open: boolean) => void` | undefined           | no       | no       | Called after open/close animation ends.                                         |
| `dir`                  | `'ltr' \| 'rtl'`          | inherited / `'ltr'` | no       | no       | Reading direction for keyboard and submenu side.                                |
| `children`             | `Snippet`                 | undefined           | no       | no       | Trigger and Content.                                                            |

Data attributes: none set by the wrapper.

### DropdownMenu.Trigger

Adds `neoretro-focus cursor-pointer` to `class`.

| prop       | type                           | default        | required | bindable | what it does                                   |
| ---------- | ------------------------------ | -------------- | -------- | -------- | ---------------------------------------------- |
| `ref`      | `HTMLButtonElement \| null`    | `null`         | no       | yes      | Bound element.                                 |
| `class`    | `string`                       | `''`           | no       | no       | Layout only (see Styling).                     |
| `disabled` | `boolean \| null \| undefined` | `false` (bits) | no       | no       | Disables opening. Passed through.              |
| `child`    | `Snippet<[{ props }]>`         | undefined      | no       | no       | Render your own element; pass `props` onto it. |
| `children` | `Snippet`                      | undefined      | no       | no       | Button content.                                |

Data attributes set by bits: `data-state` (`open`/`closed`), `data-dropdown-menu-trigger`.
Also `type="button"`.

### DropdownMenu.Portal

Pass-through of bits `Portal`. Content already wraps itself in a Portal, so only use this part
when you need `to` or a custom target. Props: `to`, `disabled`, `children` (see Underlying API).

### DropdownMenu.Content

The main surface. Wrapper props on top of bits:

| prop            | type                                       | default           | required | bindable | what it does                                                                                                                                    |
| --------------- | ------------------------------------------ | ----------------- | -------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `color`         | `Color`                                    | none              | **yes**  | no       | Surface color. Set as `data-color` on Content; items and sub-content read it from the parent Content. Items with their own `color` override it. |
| `ref`           | `HTMLDivElement \| null`                   | `null`            | no       | yes      | Content element.                                                                                                                                |
| `sideOffset`    | `number`                                   | `4`               | no       | no       | Gap from trigger, in px. (Bits default is `0`.)                                                                                                 |
| `portalProps`   | `WithoutChildrenOrChild<PortalProps>`      | undefined         | no       | no       | Props for the wrapping Portal (`to`, `disabled`).                                                                                               |
| `noShadow`      | `boolean`                                  | undefined         | no       | no       | When `true`, omits `neoretro-shadow`. Sub-contents inherit it when unset.                                                                       |
| `preventScroll` | `boolean`                                  | `false`           | no       | no       | Wrapper default is `false` (bits default is `true`), so the body is not scroll-locked unless you pass `true`.                                   |
| `class`         | `string`                                   | undefined         | no       | no       | Layout.                                                                                                                                         |
| `side`          | `'top' \| 'bottom' \| 'left' \| 'right'`   | `'bottom'` (bits) | no       | no       | Passed through.                                                                                                                                 |
| `align`         | `'start' \| 'center' \| 'end'`             | `'center'` (bits) | no       | no       | Passed through.                                                                                                                                 |
| `child`         | `Snippet<[{ props, wrapperProps, open }]>` | undefined         | no       | no       | Custom element. Style `props`, never `wrapperProps`.                                                                                            |
| `children`      | `Snippet`                                  | undefined         | no       | no       | Menu items.                                                                                                                                     |

Also accepts every other bits content prop (see Underlying API), e.g. `alignOffset`,
`avoidCollisions`, `collisionPadding`, `strategy`, `customAnchor`, `forceMount`, `trapFocus`,
`loop`, `escapeKeydownBehavior`, `interactOutsideBehavior`, `onEscapeKeydown`,
`onInteractOutside`, `onFocusOutside`, `onOpenAutoFocus`, `onCloseAutoFocus`, `style`, `id`.

Descendants read `color` and `noShadow` from the nearest Content.

Data attributes set by the wrapper: `data-slot="dropdown-menu-content"`, `data-color={color}`.
Set by bits: `data-state`, `data-dropdown-menu-content`, `data-side`, `data-align`.

CSS variables set by bits (used by the wrapper's `class`): `--bits-dropdown-menu-content-available-height`,
`--bits-dropdown-menu-content-transform-origin`.

### DropdownMenu.Group, GroupHeading, Label

- `Group`: `ref` (bindable), spreads the rest on bits Group.
- `GroupHeading`: `ref` (bindable), `class`, `inset?: boolean`. Sets `data-inset`. Pads `ps-8` when inset.
- `Label`: plain `<div>`. Props: `ref` (bindable), `class`, `inset?: boolean` (sets `data-inset`),
  `children`. Accepts all HTML div attributes.

### DropdownMenu.Item

| prop                 | type                     | default                | required | bindable | what it does                                                                                |
| -------------------- | ------------------------ | ---------------------- | -------- | -------- | ------------------------------------------------------------------------------------------- |
| `color`              | `Color`                  | inherited from Content | no       | no       | Overrides the item's color. Sets `data-variant`, `data-color` and `data-highlighted-color`. |
| `inset`              | `boolean`                | undefined              | no       | no       | Left padding (`ps-8`) to align with checkbox/radio items. Sets `data-inset`.                |
| `ref`                | `HTMLDivElement \| null` | `null`                 | no       | yes      |                                                                                             |
| `disabled`           | `boolean`                | `false`                | no       | no       | Bits. Sets `data-disabled`, skipped in keyboard nav.                                        |
| `textValue`          | `string`                 | undefined              | no       | no       | Typeahead text. Defaults to `textContent`.                                                  |
| `closeOnSelect`      | `boolean`                | `true`                 | no       | no       | Close the menu on select.                                                                   |
| `onSelect`           | `(event: Event) => void` | undefined              | no       | no       | Fires on select. `event.preventDefault()` keeps the menu open.                              |
| `child` / `children` | snippet                  | undefined              | no       | no       |                                                                                             |

Data attributes: `data-slot="dropdown-menu-item"`, `data-variant`, `data-color`,
`data-highlighted-color`, `data-inset`; bits sets `data-highlighted`, `data-disabled`,
`data-orientation="vertical"`, `data-dropdown-menu-item`.

### DropdownMenu.CheckboxGroup and CheckboxItem

`CheckboxGroup`: `ref` (bindable), `value` (bindable `string[]`, default `[]`), `onValueChange`.
Spreads rest on bits CheckboxGroup.

`CheckboxItem`:

| prop                                       | type                                    | default   | required | bindable | what it does                                                                |
| ------------------------------------------ | --------------------------------------- | --------- | -------- | -------- | --------------------------------------------------------------------------- |
| `checked`                                  | `boolean`                               | `false`   | no       | yes      | Checked state.                                                              |
| `indeterminate`                            | `boolean`                               | `false`   | no       | yes      | Shows a dash in the indicator (`checked && !indeterminate` styles the box). |
| `value`                                    | `string`                                | undefined | no       | no       | Membership in a CheckboxGroup.                                              |
| `onCheckedChange`                          | `(checked: boolean) => void`            | undefined | no       | no       |                                                                             |
| `onIndeterminateChange`                    | `(indeterminate: boolean) => void`      | undefined | no       | no       |                                                                             |
| `closeOnSelect`                            | `boolean`                               | `true`    | no       | no       |                                                                             |
| `textValue`, `disabled`, `onSelect`, `ref` |                                         |           |          |          | As bits.                                                                    |
| `children`                                 | `Snippet<[{ checked, indeterminate }]>` | undefined | no       | no       | Label content. Receives `checked` and `indeterminate`.                      |

Wrapper forwards `checked` and `indeterminate` as bindable. Indicator uses `data-color` `'black'`
when checked, else inherited Content color.

### DropdownMenu.RadioGroup and RadioItem

`RadioGroup`: `ref` (bindable), `value` (bindable `string`, default `''`), `onValueChange`.
Spreads rest on bits RadioGroup.

`RadioItem`: `value` (required `string`), `ref`, `textValue`, `disabled`,
`closeOnSelect` (`true`), `onSelect`, `children: Snippet<[{ checked }]>`. Indicator is a round
border dot; checked state fills with `neoretro-clr`.

### DropdownMenu.Separator

`ref` (bindable), `class`. Renders `h-px bg-border` with `-mx-1 my-1`.

### DropdownMenu.Shortcut

`<span>` with `text-xs tracking-widest ms-auto`. Props: `ref`, `class`, `children`, HTML span attributes.

### DropdownMenu.Sub, SubTrigger, SubContent

- `Sub`: `open` (bindable, default `false`). Spreads rest on bits Sub
  (`onOpenChange`, `onOpenChangeComplete`, `children`).
- `SubTrigger`: `inset?: boolean`, `ref`, `class`, bits SubTrigger props (`disabled`, `textValue`,
  `openDelay` default `0`, `onSelect`). Appends a `ChevronRightIcon` (`size-4 ms-auto`). Sets
  `data-inset`, `data-highlighted-color`.
- `SubContent`: props: `ref`, `class`, `noShadow` (falls back to Content's `noShadow` when unset),
  `align` (`'start'`), `alignOffset` (`-3`), `portalProps`. No `color` prop: it reads Content's
  color and sets `data-color`.

### Non-component exports

None. The index exports only components and aliases.

## Underlying API (bits-ui 2.24.4 DropdownMenu)

Every bits export that the wrapper re-exports:

| bits export                         | wrapper                                               |
| ----------------------------------- | ----------------------------------------------------- |
| `Root`                              | `DropdownMenu`                                        |
| `Trigger`                           | `Trigger`                                             |
| `Portal`                            | `Portal`                                              |
| `Content`                           | `Content`                                             |
| `Group`, `GroupHeading`, `Item`     | wrapped                                               |
| `RadioGroup`, `RadioItem`           | wrapped                                               |
| `CheckboxGroup`, `CheckboxItem`     | wrapped                                               |
| `Separator`                         | wrapped                                               |
| `Sub`, `SubTrigger`, `SubContent`   | wrapped                                               |
| `Arrow`                             | **not wrapped** (exported by bits, not by this index) |
| `ContentStatic`, `SubContentStatic` | **not wrapped**                                       |

### Root props (`MenuRootPropsWithoutHTML`)

| prop                   | type                  | default                   | bindable | wrapper               |
| ---------------------- | --------------------- | ------------------------- | -------- | --------------------- |
| `open`                 | `boolean`             | `false`                   | yes      | passes through, bound |
| `onOpenChange`         | `OnChangeFn<boolean>` | noop                      | no       | passes through        |
| `onOpenChangeComplete` | `OnChangeFn<boolean>` | noop                      | no       | passes through        |
| `dir`                  | `Direction`           | from BitsConfig / `'ltr'` | no       | passes through        |
| `children`             | `Snippet`             |                           | no       | passes through        |

### Trigger props (`MenuTriggerPropsWithoutHTML`)

`disabled?: boolean | null` (default `false`), `ref` (bindable `HTMLButtonElement`), `child`,
`children`. Also all `BitsPrimitiveButtonAttributes`. The wrapper forwards `type="button"` via
bits. Data: `data-state`, `data-dropdown-menu-trigger`.

### Content props (`MenuContentProps`)

From `PopperLayerProps` (= `EscapeLayerProps & DismissibleLayerProps & FloatingLayerContentProps &
PresenceLayerProps & TextSelectionLayerProps & FocusScopeProps & ScrollLockProps`) plus `loop`.
Defaults shown are the bits defaults. Where the wrapper changes a default, the wrapper value is noted.

| prop                           | type                                                                         | bits default  | wrapper                    | notes                                                                     |
| ------------------------------ | ---------------------------------------------------------------------------- | ------------- | -------------------------- | ------------------------------------------------------------------------- |
| `side`                         | `'top' \| 'bottom' \| 'left' \| 'right'`                                     | `'bottom'`    | not set                    | floating-ui placement side                                                |
| `sideOffset`                   | `number`                                                                     | `0`           | `4`                        | px                                                                        |
| `align`                        | `'start' \| 'center' \| 'end'`                                               | `'center'`    | not set                    |                                                                           |
| `alignOffset`                  | `number`                                                                     | `0`           | not set                    |                                                                           |
| `arrowPadding`                 | `number`                                                                     | `0`           | not set                    |                                                                           |
| `avoidCollisions`              | `boolean`                                                                    | `true`        | not set                    | flips/shifts to stay in viewport                                          |
| `collisionBoundary`            | `Arrayable<Boundary>`                                                        | undefined     | not set                    |                                                                           |
| `collisionPadding`             | `number \| Partial<Record<Side, number>>`                                    | `0`           | not set                    |                                                                           |
| `sticky`                       | `'partial' \| 'always'`                                                      | `'partial'`   | not set                    | align-axis sticky behaviour                                               |
| `hideWhenDetached`             | `boolean`                                                                    | `false`       | not set                    | hide when the anchor is clipped away                                      |
| `customAnchor`                 | `string \| HTMLElement \| Measurable \| null`                                | `null`        | not set                    | anchor to another element; see Recipes                                    |
| `updatePositionStrategy`       | `'optimized' \| 'always'`                                                    | `'optimized'` | not set                    | `'always'` for cursor-following                                           |
| `strategy`                     | `'absolute' \| 'fixed'`                                                      | `'fixed'`     | not set                    |                                                                           |
| `dir`                          | `Direction`                                                                  | inherited     | not set                    |                                                                           |
| `preventScroll`                | `boolean`                                                                    | `true`        | `false`                    | wrapper overrides                                                         |
| `preventOverflowTextSelection` | `boolean`                                                                    | `true`        | not set                    | from TextSelectionLayerProps                                              |
| `forceMount`                   | `boolean`                                                                    | `false`       | not set                    | with `child` for transitions                                              |
| `trapFocus`                    | `boolean`                                                                    | `false`       | not set                    |                                                                           |
| `loop`                         | `boolean`                                                                    | `true`        | not set                    |                                                                           |
| `id`                           | `string`                                                                     | generated     | not set                    |                                                                           |
| `ref`                          | `HTMLDivElement` (bindable)                                                  | `null`        | forwarded                  |                                                                           |
| `style`                        | `StyleProperties \| string`                                                  |               | forwarded to inner element |                                                                           |
| `escapeKeydownBehavior`        | `'close' \| 'ignore' \| 'defer-otherwise-close' \| 'defer-otherwise-ignore'` | `'close'`     | not set                    |                                                                           |
| `interactOutsideBehavior`      | same enum                                                                    | `'close'`     | not set                    |                                                                           |
| `onEscapeKeydown`              | `(e: KeyboardEvent) => void`                                                 | noop          | not set                    | `preventDefault()` cancels close                                          |
| `onInteractOutside`            | `(e: PointerEvent) => void`                                                  | noop          | not set                    | `preventDefault()` cancels close; clicks inside a SubContent do not close |
| `onFocusOutside`               | `(e: FocusEvent) => void`                                                    |               | not set                    |                                                                           |
| `onOpenAutoFocus`              | `(e: Event) => void`                                                         |               | not set                    |                                                                           |
| `onCloseAutoFocus`             | `(e: Event) => void`                                                         |               | not set                    |                                                                           |
| `child`                        | `Snippet<[{ props, wrapperProps, open }]>`                                   |               | forwarded                  | `props` onto your element                                                 |
| `children`                     | `Snippet`                                                                    |               | forwarded                  |                                                                           |

Snippet `child` props: `props` (style includes `--bits-dropdown-menu-content-*` CSS variables;
`data-state`, `data-side`, `data-align`, `data-dropdown-menu-content`), `wrapperProps` (do not
style; floating-ui position), `open`.

`SubContentProps` (`MenuSubContentPropsWithoutHTML`) differs: no `preventScroll` prop,
`side` defaults to `right` in LTR and `left` in RTL.

### Item props (`MenuItemPropsWithoutHTML`)

`disabled` (`false`), `textValue`, `onSelect(event)`, `closeOnSelect` (`true`), `ref`, `child`,
`children`. Renders `<div>`. Data: `data-highlighted`, `data-disabled`, `data-orientation`,
`data-dropdown-menu-item`, `data-text-value`.

### CheckboxItem props (`MenuCheckboxItemPropsWithoutHTML`)

`checked` (bindable, `false`), `onCheckedChange`, `indeterminate` (bindable, `false`),
`onIndeterminateChange`, `value` (string, group membership), `disabled`, `textValue`,
`closeOnSelect` (`true`), `onSelect`, `ref`, `child` (`props, checked, indeterminate`),
`children` (`checked, indeterminate`). Data: `data-state` (`checked`/`unchecked`/`indeterminate`).

### CheckboxGroup props

`value` (bindable `string[]`, `[]`), `onValueChange`, `ref`, `child`, `children`.
Values do not persist across open/close, so keep them in `$state` outside the menu.

### RadioGroup props

`value` (bindable `string`, `''` in wrapper; bits leaves undefined), `onValueChange`, `ref`,
`child`, `children`.

### RadioItem props

`value` (required `string`), `disabled`, `textValue`, `closeOnSelect` (`true`), `onSelect`, `ref`,
`child` (`props, checked`), `children` (`checked`). Data: `data-state` (`checked`/`unchecked`).

### Separator, Group, GroupHeading

`Separator`: `ref`, `child`, `children`; bits sets `role="separator"`. `Group`: `ref`,
`child`, `children`. `GroupHeading`: `ref`, `child`, `children`; must be inside a Group or
RadioGroup.

### Sub props (`MenuSubPropsWithoutHTML`)

`open` (bindable, `false`), `onOpenChange`, `onOpenChangeComplete`, `children`.

### SubTrigger props (`MenuSubTriggerPropsWithoutHTML`)

Item props minus `closeOnSelect`, plus `openDelay` (default `0`). Data: `data-state` (open/closed) from bits.

### SubContent props (`MenuSubContentPropsWithoutHTML`)

Content props minus `preventScroll`. Default `side` as above. `align`, `alignOffset` are
overridden by the wrapper (`'start'`, `-3`).

### Portal props (`PortalProps`)

`to?: Element | string` (default `document.body`), `disabled?: boolean` (default `false`), `children`.
When `disabled`, content renders in place.

### Agent support (bits, not a prop)

The bits docs describe an agent bridge: the menu registers as an action menu (`open`, `close`, `setOpen`, `press(label)`),
and per-item `data-agent-confirm` gates a press. Rows in a table can carry `data-agent-row`. The wrapper passes
`data-*` attributes through `restProps`, so they reach the DOM.

### Data attributes (bits)

`data-dropdown-menu-trigger`, `data-dropdown-menu-content`, `data-dropdown-menu-item`,
`data-dropdown-menu-checkbox-group`, `data-dropdown-menu-checkbox-item`,
`data-dropdown-menu-radio-group`, `data-dropdown-menu-radio-item`,
`data-dropdown-menu-sub-trigger`, `data-dropdown-menu-sub-content`, `data-state`,
`data-highlighted`, `data-disabled`, `data-orientation`, `data-side`, `data-align`,
`data-text-value`, `data-value` (radio items), `data-inset` is set by the wrapper.
Pattern: `data-<variant>-<part>`.

### CSS variables (bits, set on content)

`--bits-dropdown-menu-content-available-height`, `--bits-dropdown-menu-content-available-width`,
`--bits-dropdown-menu-content-transform-origin`, `--bits-dropdown-menu-anchor-width`,
`--bits-dropdown-menu-anchor-height`. Sub-content uses `--bits-menu-content-*`.

## Recipes

**Controlled open state**

```svelte
<script lang="ts">
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';

  let open = $state(false);
</script>

<button onclick={() => (open = true)}>Open from outside</button>
<DropdownMenu.Root bind:open>
  <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
  <DropdownMenu.Content color="white">
    <DropdownMenu.Item onSelect={() => (open = false)}>Done</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

`onOpenChange` does not fire when you set `open` yourself.

**Keep the menu open after selecting**

```svelte
<DropdownMenu.CheckboxItem closeOnSelect={false} bind:checked={wrap}>Wrap lines</DropdownMenu.CheckboxItem>
```

**Keep checkbox group values** (values do not persist across open/close)

```svelte
<script lang="ts">
  let fields = $state<string[]>(['name']);
</script>

<DropdownMenu.CheckboxGroup bind:value={fields}>
  <DropdownMenu.CheckboxItem value="name">Name</DropdownMenu.CheckboxItem>
  <DropdownMenu.CheckboxItem value="email">Email</DropdownMenu.CheckboxItem>
</DropdownMenu.CheckboxGroup>
```

**Radio selection with a label** (`RadioItem` children receive `checked`)

```svelte
<DropdownMenu.RadioGroup bind:value={sort}>
  <DropdownMenu.RadioItem value="new">
    {#snippet children({ checked })}Newest{/snippet}
  </DropdownMenu.RadioItem>
</DropdownMenu.RadioGroup>
```

**Submenu**

```svelte
<DropdownMenu.Sub>
  <DropdownMenu.SubTrigger inset>Export</DropdownMenu.SubTrigger>
  <DropdownMenu.SubContent class="w-48">
    <DropdownMenu.Item>PNG</DropdownMenu.Item>
    <DropdownMenu.Item>SVG</DropdownMenu.Item>
  </DropdownMenu.SubContent>
</DropdownMenu.Sub>
```

**Per-item color** (overrides the Content color for one row)

```svelte
<DropdownMenu.Item color="red">Delete</DropdownMenu.Item>
```

**Prevent closing on one item**

```svelte
<DropdownMenu.Item
  onSelect={(e) => {
    e.preventDefault();
    save();
  }}
>
  Save and stay
</DropdownMenu.Item>
```

**Custom trigger element** (use `child`, not `Trigger` styling)

```svelte
<DropdownMenu.Trigger>
  {#snippet child({ props })}
    <button {...props} class="h-10 neoretro-border rounded px-3">Actions</button>
  {/snippet}
</DropdownMenu.Trigger>
```

**Async action** (wait before closing with `closeOnSelect`)

```svelte
<DropdownMenu.Item
  closeOnSelect={false}
  onSelect={async (e) => {
    e.preventDefault();
    await upload();
    open = false;
  }}
>
  Upload
</DropdownMenu.Item>
```

**Anchor to another element** (`customAnchor` takes a selector, an element, a `Measurable`, or `null`)

```svelte
<script lang="ts">
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';

  let bar = $state<HTMLElement | null>(null);
</script>

<div bind:this={bar} class="h-10 neoretro-border"></div>
<DropdownMenu.Root>
  <DropdownMenu.Trigger>Actions</DropdownMenu.Trigger>
  <DropdownMenu.Content color="white" customAnchor={bar}>…</DropdownMenu.Content>
</DropdownMenu.Root>
```

**Responsive side**: set `side` and `align` on Content (defaults are `bottom` and `center`).

```svelte
<DropdownMenu.Content color="white" side="top" align="end" sideOffset={8}>…</DropdownMenu.Content>
```

**Content without the neo shadow** (for dense or nested surfaces)

```svelte
<DropdownMenu.Content color="white" noShadow>…</DropdownMenu.Content>
```

**Transitions with forceMount**

```svelte
<DropdownMenu.Content color="white" forceMount>
  {#snippet child({ props, wrapperProps, open })}
    <div {...wrapperProps}>
      {#if open}<div {...props}>…</div>{/if}
    </div>
  {/snippet}
</DropdownMenu.Content>
```

Transitions are driven by `data-state` in `neoretro-animate`; forceMount is only needed if you
use Svelte transitions instead of CSS.

## Styling and theming

- `color` (`Color`, 16 names from `_shared.md`) drives the surface. It is set as `data-color`; the
  `[data-color]` rules set `--clr` / `--on-clr`. Items inherit it from the Content. Colors change with the theme.
- Item rows use `neoretro-highlighted` (hover/focus background from `data-highlighted-color`).
  Their highlight color is the item's `color`, or the Content color.
- Surface: `rounded neoretro-border neoretro-clr p-1`; `neoretro-shadow` unless `noShadow`.
- Animation: `neoretro-animate` (zoom/slide keyed on `data-state` and `data-side`).
- Do not override colors, borders, shadows or corners with `class`. `class` is for width, min-width,
  layout and typography.
- Width: `class="w-56"` on Content, `class="w-48"` on SubContent.
- Shortcut text: `text-xs tracking-widest ms-auto`.
- Chevron on SubTrigger: `size-4 ms-auto`; SVG icons inherit `text-current`.

## Accessibility and keyboard

Keys follow bits menu semantics:

- Trigger: Enter, Space and ArrowDown open the menu.
- Menu: ArrowUp/ArrowDown move the highlight; Home/End jump; typing does typeahead via `textValue` or
  text content; Enter/Space select; Escape closes and returns focus to the trigger.
- SubTrigger: ArrowRight (ltr) opens the submenu; ArrowLeft closes it.
- Items with `disabled` are skipped.

ARIA and focus come from bits (`role="menu"`, `menuitem`, `menuitemcheckbox`, `menuitemradio`,
`separator`, roving focus).

What you must supply:

- A visible accessible name for the Trigger (text or `aria-label`).
- `aria-label` on a Content with no visible heading, if needed.
- `GroupHeading` inside a `Group` (or `RadioGroup`); bits throws otherwise.

Focus: `trapFocus` defaults to `false` here, so Tab leaves the menu. `neoretro-focus` on the
Trigger gives the focus ring.

## Pitfalls

- **Content requires `color`.** It has no default. Omitting it fails type-check and leaves `data-color`
  empty, so the fallback `[data-color]` background applies.
- **Use items only inside Content.** Item, CheckboxItem, RadioItem and SubTrigger read the surface color
  from the parent Content and throw outside it. This includes SubContent.
- **`preventScroll` default differs from bits.** Bits defaults `true`; the wrapper defaults `false`.
  Pass `preventScroll` explicitly if you want scroll lock.
- **`sideOffset` default differs from bits.** Bits `0`; wrapper `4`.
- **`SubContent` has no `color` prop.** It inherits from Content.
- **`inset` is a wrapper-only prop.** Label, GroupHeading, Item, SubTrigger accept `inset`; bits does
  not. It only sets `data-inset` and `ps-8` padding.
- **`data-slot` vs bits attributes.** The wrapper adds `data-slot="dropdown-menu-*"`; bits adds
  `data-dropdown-menu-*`. Target either in CSS; both are present.

## Playground spec

```json
{
  "component": "dropdown-menu",
  "events": [
    { "name": "onOpenChange", "part": "DropdownMenu.Root", "signature": "(open: boolean) => void" },
    { "name": "onSelect", "part": "DropdownMenu.Item", "signature": "(event: Event) => void" },
    { "name": "onCheckedChange", "part": "DropdownMenu.CheckboxItem", "signature": "(checked: boolean) => void" },
    { "name": "onValueChange", "part": "DropdownMenu.RadioGroup", "signature": "(value: string) => void" },
    { "name": "onEscapeKeydown", "part": "DropdownMenu.Content", "signature": "(event: KeyboardEvent) => void" },
    { "name": "onInteractOutside", "part": "DropdownMenu.Content", "signature": "(event: PointerEvent) => void" }
  ],
  "parts": [
    {
      "part": "DropdownMenu.Root",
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
      "part": "DropdownMenu.Content",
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
          "name": "sideOffset",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 24,
          "step": 1,
          "default": 4,
          "required": false,
          "bindable": false,
          "description": "Gap from trigger in px."
        },
        {
          "name": "side",
          "type": "'top' | 'bottom' | 'left' | 'right'",
          "control": "select",
          "options": ["top", "bottom", "left", "right"],
          "default": "bottom",
          "required": false,
          "bindable": false,
          "description": "Preferred side (bits default)."
        },
        {
          "name": "align",
          "type": "'start' | 'center' | 'end'",
          "control": "select",
          "options": ["start", "center", "end"],
          "default": "center",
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
          "description": "Viewport padding for collision checks."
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
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Omit the neo shadow."
        },
        {
          "name": "preventScroll",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Scroll lock while open (wrapper default false)."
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
      "part": "DropdownMenu.Item",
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
          "description": "Left padding for alignment with checkbox/radio rows."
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
          "description": "Close the menu on select."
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
      "part": "DropdownMenu.CheckboxItem",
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
      "part": "DropdownMenu.SubTrigger",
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
      "part": "DropdownMenu.SubContent",
      "props": [
        {
          "name": "align",
          "type": "'start' | 'center' | 'end'",
          "control": "select",
          "options": ["start", "center", "end"],
          "default": "start",
          "required": false,
          "bindable": false,
          "description": "Alignment."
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
    { "name": "default", "props": { "DropdownMenu.Content": { "color": "yellow", "class": "w-56" } } },
    { "name": "dense", "props": { "DropdownMenu.Content": { "color": "white", "noShadow": true, "class": "w-48" } } },
    {
      "name": "above",
      "props": { "DropdownMenu.Content": { "color": "magenta", "side": "top", "align": "end", "sideOffset": 8 } }
    }
  ],
  "slots": [
    { "name": "children", "part": "DropdownMenu.Content", "sample": "Menu items" },
    { "name": "children", "part": "DropdownMenu.Item", "sample": "Action" }
  ]
}
```
