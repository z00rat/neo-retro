---
name: menubar
title: Menubar
type: ui
category: menus
import: '#lib/components/ui/menubar/index.js'
source: src/lib/registry/ui/menubar/
underlying: [bits-ui@2.24.4 Menubar]
---

# Menubar

## Overview

A horizontal bar of menu triggers (File, Edit, View), each opening a dropdown-style menu.
Once one menu is open, ArrowLeft and ArrowRight move to the neighbouring menu (wraps when `loop` is true).
Use it for application-level command bars.

Use something else when:

- A single button needs a menu: use `dropdown-menu`.
- The menu opens on right-click at the pointer: use `context-menu`.
- Navigation links, tabs or segmented choices are needed: use tabs or links.

## Install

```sh
bun x shadcn-svelte@latest add menubar
```

- `registryDependencies`: none.
- npm: `bits-ui` (`^2.24.4`) and `@lucide/svelte` (used by the submenu chevron).

## Quick start

```svelte
<script lang="ts">
  import * as Menubar from '#lib/components/ui/menubar/index.js';

  let showStatus = $state(true);
  let view = $state('list');
</script>

<Menubar.Root color="white">
  <Menubar.Menu value="file">
    <Menubar.Trigger>File</Menubar.Trigger>
    <Menubar.Content class="w-56">
      <Menubar.Item onSelect={() => console.log('new')}>
        New <Menubar.Shortcut>⌘N</Menubar.Shortcut>
      </Menubar.Item>
      <Menubar.Item disabled>Save</Menubar.Item>
    </Menubar.Content>
  </Menubar.Menu>

  <Menubar.Menu value="view">
    <Menubar.Trigger>View</Menubar.Trigger>
    <Menubar.Content class="w-56">
      <Menubar.CheckboxItem bind:checked={showStatus}>Status bar</Menubar.CheckboxItem>
      <Menubar.RadioGroup bind:value={view}>
        <Menubar.RadioItem value="list">List</Menubar.RadioItem>
        <Menubar.RadioItem value="grid">Grid</Menubar.RadioItem>
      </Menubar.RadioGroup>
    </Menubar.Content>
  </Menubar.Menu>
</Menubar.Root>
```

`Root` requires `color`. `Content` takes its color from the Root (no `color` prop). `Trigger` is a `<button>`.
Give each `Menu` a `value` when you control the open menu from the Root (see Recipes); bits generates one
otherwise.

## Anatomy

```
Menubar.Root                         (div, the bar)
├── Menubar.Menu                     (one per menu; each gets a value)
│   ├── Menubar.Trigger              (button)
│   └── Menubar.Content              (portalled)
│       ├── Menubar.Group
│       │   └── Menubar.GroupHeading
│       ├── Menubar.Label
│       ├── Menubar.Item
│       │   └── Menubar.Shortcut
│       ├── Menubar.CheckboxItem
│       ├── Menubar.RadioGroup
│       │   └── Menubar.RadioItem
│       ├── Menubar.Separator
│       └── Menubar.Sub
│           ├── Menubar.SubTrigger
│           └── Menubar.SubContent  (portalled)
```

| part         | export names                          | renders                                      | required?                            |
| ------------ | ------------------------------------- | -------------------------------------------- | ------------------------------------ |
| Root         | `Root`, `Menubar`                     | `<div>` (the bar)                            | yes (`color`)                        |
| Menu         | `Menu`, `MenubarMenu`                 | bits Menu (no DOM; provides context)         | yes (one per menu)                   |
| Trigger      | `Trigger`, `MenubarTrigger`           | `<button>` (`type="button"`)                 | yes                                  |
| Portal       | `Portal`, `MenubarPortal`             | bits Portal                                  | no                                   |
| Content      | `Content`, `MenubarContent`           | `<div>` wrapper + `<div>` inside Portal      | yes (no prop; color comes from Root) |
| Group        | `Group`, `MenubarGroup`               | `<div>` (`role="group"`)                     | no                                   |
| GroupHeading | `GroupHeading`, `MenubarGroupHeading` | `<div>`                                      | no                                   |
| Label        | `Label`, `MenubarLabel`               | `<div>` (wrapper, not bits)                  | no                                   |
| Item         | `Item`, `MenubarItem`                 | `<div>` (`role="menuitem"`)                  | no                                   |
| Shortcut     | `Shortcut`, `MenubarShortcut`         | `<span>` (wrapper, not bits)                 | no                                   |
| CheckboxItem | `CheckboxItem`, `MenubarCheckboxItem` | `<div>` (`role="menuitemcheckbox"`)          | no                                   |
| RadioGroup   | `RadioGroup`, `MenubarRadioGroup`     | `<div>`                                      | no                                   |
| RadioItem    | `RadioItem`, `MenubarRadioItem`       | `<div>` (`role="menuitemradio"`)             | no                                   |
| Separator    | `Separator`, `MenubarSeparator`       | `<div>` (`role="separator"`)                 | no                                   |
| Sub          | `Sub`, `MenubarSub`                   | bits Sub (state only, no DOM)                | no                                   |
| SubTrigger   | `SubTrigger`, `MenubarSubTrigger`     | `<div>` + chevron                            | no                                   |
| SubContent   | `SubContent`, `MenubarSubContent`     | `<div>` wrapper + bits content inside Portal | no                                   |

Not exported by this wrapper (bits exports them): `CheckboxGroup`, `Arrow`, `ContentStatic`, `SubContentStatic`.

Export aliases: every `MenubarX` is the same component as `X`. No non-component exports.

## Neo-Retro API

### Menubar (Root)

| prop            | type                      | default             | required | bindable | what it does                                                                    |
| --------------- | ------------------------- | ------------------- | -------- | -------- | ------------------------------------------------------------------------------- |
| `color`         | `Color`                   | none                | **yes**  | no       | Bar color. Sets `data-color`; triggers and items read it from the Root context. |
| `value`         | `string`                  | `''`                | no       | yes      | Value of the open menu. `''` means none open. Setting it opens/closes menus.    |
| `onValueChange` | `(value: string) => void` | undefined           | no       | no       | Called on change (open, close or switch).                                       |
| `ref`           | `HTMLDivElement \| null`  | `null`              | no       | yes      |                                                                                 |
| `class`         | `string`                  |                     | no       | no       | Merged with `cn`. Layout only.                                                  |
| `dir`           | `'ltr' \| 'rtl'`          | inherited / `'ltr'` | no       | no       | Forwarded; the wrapper does not set it.                                         |
| `loop`          | `boolean`                 | `true` (bits)       | no       | no       | Wrap between menus with arrow keys (passed through).                            |
| `children`      | `Snippet`                 | undefined           | no       | no       |                                                                                 |

Base classes: `h-10 neoretro-shadow gap-1 rounded neoretro-border neoretro-clr p-1 flex items-center`.
Data: `data-slot="menubar"`, `data-color={color}`; bits adds `data-menubar-root`.

### Menubar.Menu

Pass-through of bits `Menubar.Menu`. Props: `value` (string; bits generates an id when
omitted), `onOpenChange`, `children`. There is no `open` prop: control open state through the Root's `value`.
Renders no DOM.

### Menubar.Trigger

Renders `<button>`.

| prop                 | type                        | default | required | bindable | what it does              |
| -------------------- | --------------------------- | ------- | -------- | -------- | ------------------------- |
| `ref`                | `HTMLButtonElement \| null` | `null`  | no       | yes      |                           |
| `disabled`           | `boolean`                   | `false` | no       | no       | Disables the trigger.     |
| `class`              | `string`                    |         | no       | no       | Layout. Merged with `cn`. |
| `child` / `children` | snippet                     |         | no       | no       |                           |

Classes include `neoretro-focus rounded neoretro-highlighted px-2 py-1 text-sm font-bold`.
`data-highlighted-color` comes from the Root's `color`. Data: `data-slot="menubar-trigger"`; bits
`data-menubar-trigger`, `data-state` (`open`/`closed`).

### Menubar.Portal

Pass-through of bits Portal (`to`, `disabled`, `children`).

### Menubar.Content

Wraps bits content (which renders the shared `MenuContent`).

| prop          | type                                     | default    | required | bindable | what it does                                                                    |
| ------------- | ---------------------------------------- | ---------- | -------- | -------- | ------------------------------------------------------------------------------- |
| `ref`         | `HTMLDivElement \| null`                 | `null`     | no       | yes      |                                                                                 |
| `side`        | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | no       | no       | Wrapper default.                                                                |
| `sideOffset`  | `number`                                 | `8`        | no       | no       | Wrapper default; bits default `0`.                                              |
| `align`       | `'start' \| 'center' \| 'end'`           | `'start'`  | no       | no       | Wrapper default; bits default `'center'`.                                       |
| `alignOffset` | `number`                                 | `-4`       | no       | no       | Wrapper default; bits default `0`.                                              |
| `noShadow`    | `boolean`                                | `false`    | no       | no       | Omits `neoretro-shadow`. SubContent inherits it when unset.                     |
| `portalProps` | `PortalProps` (full)                     | undefined  | no       | no       | Props for the wrapping Portal. Typed as full bits `PortalProps` (see Pitfalls). |
| `class`       | `string`                                 |            | no       | no       | Merged with `cn`. Base includes `mt-0.5`.                                       |

Context set: `menubarNoShadow` (getter). Data: `data-slot="menubar-content"`,
`data-color={getColor()}`; bits: `data-menubar-content`, `data-state`, `data-side`, `data-align`,
`data-starting-style`, `data-ending-style`.

CSS variables used by the wrapper's class: `--bits-menubar-content-available-height`,
`--bits-menubar-content-transform-origin` (see Underlying API).

Other bits content props (`dir`, `loop`, `forceMount`, `escapeKeydownBehavior`, `onInteractOutside`, `onCloseAutoFocus`
and the rest) pass through `{...restProps}`. Two are forced by bits and cannot be changed here: `preventScroll`
and `trapFocus` (see Pitfalls).

### Menubar.Group, GroupHeading, Label

- `Group`: `ref` (bindable), rest on bits Group. It has no `inset` prop; use `GroupHeading inset` for indented labels.
- `GroupHeading`: `ref`, `class`, `inset?` (`data-inset`, `ps-8`).
- `Label`: plain `<div>`. `ref`, `class`, `inset?`, `children`.

### Menubar.Item

| prop            | type                     | default     | required | bindable | what it does                                                                |
| --------------- | ------------------------ | ----------- | -------- | -------- | --------------------------------------------------------------------------- |
| `color`         | `Color`                  | inherited   | no       | no       | Per-row color; sets `data-variant`, `data-color`, `data-highlighted-color`. |
| `inset`         | `boolean`                | `undefined` | no       | no       | `ps-8`, `data-inset`. Wrapper-only prop.                                    |
| `ref`           | `HTMLDivElement \| null` | `null`      | no       | yes      |                                                                             |
| `disabled`      | `boolean`                | `false`     | no       | no       | Skipped by keyboard navigation.                                             |
| `textValue`     | `string`                 | undefined   | no       | no       | Typeahead text.                                                             |
| `closeOnSelect` | `boolean`                | `true`      | no       | no       |                                                                             |
| `onSelect`      | `(event: Event) => void` | undefined   | no       | no       | `preventDefault()` keeps the menu open.                                     |

Data: `data-slot="menubar-item"`, `data-variant`, `data-color`, `data-highlighted-color`, `data-inset`;
bits `data-menubar-item`, `data-highlighted`, `data-disabled`, `data-text-value`.

### Menubar.CheckboxItem

`checked` (bindable, `false`), `indeterminate` (bindable, `false`),
`onCheckedChange`, `onIndeterminateChange`, `value`, `disabled`, `textValue`, `closeOnSelect` (`true`), `ref`,
`children: Snippet<[{ checked, indeterminate }]>`, `child`. Indicator is a square with a dash when indeterminate.
`value` only matters inside a group, and this wrapper exports no `CheckboxGroup`.

### Menubar.RadioGroup and RadioItem

`RadioGroup`: `ref`, `value` (bindable `string`, default `''`), `onValueChange`.
`RadioItem`: `value` (required), `ref`, `disabled`, `textValue`, `closeOnSelect` (`true`),
`onSelect`, `children: Snippet<[{ checked }]>`, `child`. Round indicator; checked fills with `neoretro-clr`.

### Menubar.Separator and Shortcut

- `Separator`: `ref`, `class`. `-mx-1 my-1 bg-border h-0.5`.
- `Shortcut`: `<span>`, `text-xs tracking-widest ms-auto`.

### Menubar.Sub, SubTrigger, SubContent

- `Sub`: `open` (bindable `false`), rest on bits Sub (`onOpenChange`,
  `onOpenChangeComplete`, `children`).
- `SubTrigger`: `inset?` (default `undefined`), `ref`, `class`, bits props
  (`disabled`, `textValue`, `openDelay` default `0`, `onSelect`). Appends `ChevronRightIcon` (`size-4 ms-auto`).
- `SubContent`: `ref`, `class`, `noShadow` (falls back to Content via
  `menubarNoShadow`), `align` (wrapper default `'start'`), `alignOffset` (wrapper default `-3`), `portalProps`
  (`WithoutChildrenOrChild`). No `color` prop; `data-color` comes from context.

### Non-component exports

None.

## Underlying API (bits-ui 2.24.4 Menubar)

Every bits export the wrapper re-exports is wrapped. Not wrapped: `CheckboxGroup`, `Arrow`, `ContentStatic`,
`SubContentStatic`.

### Root props (`MenubarRootPropsWithoutHTML`)

`dir` (`Direction`; resolved from BitsConfig when unset), `loop` (`true`), `value` (bindable `string`, default `""`),
`onValueChange(value)`, `ref` (bindable `HTMLDivElement`), `child`, `children`. Also all
`BitsPrimitiveDivAttributes`. The wrapper binds `value` and sets `color`.

### Menu props (`MenubarMenuPropsWithoutHTML`)

`value` (string; an id is generated when omitted), `onOpenChange(open)`, `children`. No `open`.

### Trigger props (`MenubarTriggerPropsWithoutHTML`)

`disabled` (`false`), `ref` (bindable `HTMLButtonElement`), `child`, `children`, all button attributes.
Renders `<button>`. Bits attaches a trigger attachment to track the node for submenu focus.

### Content props (`MenubarContentProps` = `MenuContentProps`)

Bits forwards everything to `MenuContent` and forces `preventScroll={false}`.
Bits sets `trapFocus` to a literal `true` on both render branches, after the spread.

| prop                                  | type                                                                         | bits default   | wrapper      | notes                                        |
| ------------------------------------- | ---------------------------------------------------------------------------- | -------------- | ------------ | -------------------------------------------- |
| `side`                                | `Side`                                                                       | `'bottom'`     | `'bottom'`   |                                              |
| `sideOffset`                          | `number`                                                                     | `0`            | `8`          | px                                           |
| `align`                               | `Align`                                                                      | `'center'`     | `'start'`    |                                              |
| `alignOffset`                         | `number`                                                                     | `0`            | `-4`         |                                              |
| `arrowPadding`                        | `number`                                                                     | `0`            | not set      | padding for an `Arrow` (not wrapped)         |
| `avoidCollisions`                     | `boolean`                                                                    | `true`         | not set      |                                              |
| `collisionBoundary`                   | `Arrayable<Boundary>`                                                        | undefined      | not set      |                                              |
| `collisionPadding`                    | `number \| Partial<Record<Side, number>>`                                    | `0`            | not set      |                                              |
| `sticky`                              | `'partial' \| 'always'`                                                      | `'partial'`    | not set      |                                              |
| `hideWhenDetached`                    | `boolean`                                                                    | `false`        | not set      |                                              |
| `updatePositionStrategy`              | `'optimized' \| 'always'`                                                    | `'optimized'`  | not set      |                                              |
| `strategy`                            | `'fixed' \| 'absolute'`                                                      | `'fixed'`      | not set      |                                              |
| `customAnchor`                        | `string \| HTMLElement \| Measurable \| null`                                | `null`         | not set      | anchor to another element                    |
| `preventScroll`                       | `boolean`                                                                    | forced `false` | not settable | caller value is ignored                      |
| `preventOverflowTextSelection`        | `boolean`                                                                    | `true`         | not set      |                                              |
| `trapFocus`                           | `boolean`                                                                    | forced `true`  | not settable | literal in bits                              |
| `loop`                                | `boolean`                                                                    | `true`         | not set      |                                              |
| `forceMount`                          | `boolean`                                                                    | `false`        | not set      |                                              |
| `dir`                                 | `Direction`                                                                  | inherited      | not set      |                                              |
| `interactOutsideBehavior`             | `'close' \| 'ignore' \| 'defer-otherwise-close' \| 'defer-otherwise-ignore'` | `'close'`      | not set      |                                              |
| `escapeKeydownBehavior`               | same enum                                                                    | `'close'`      | not set      |                                              |
| `onInteractOutside`                   | `(e: PointerEvent) => void`                                                  | noop           | not set      | `preventDefault()` cancels close             |
| `onFocusOutside`                      | `(e: FocusEvent) => void`                                                    | noop           | not set      |                                              |
| `onEscapeKeydown`                     | `(e: KeyboardEvent) => void`                                                 | noop           | not set      | `preventDefault()` cancels close             |
| `onOpenAutoFocus`, `onCloseAutoFocus` | `(e: Event) => void`                                                         | noop           | not set      |                                              |
| `ref`                                 | `HTMLDivElement` (bindable)                                                  | `null`         | forwarded    |                                              |
| `child` / `children`                  | snippet                                                                      |                | forwarded    | `child` gets `{ props, wrapperProps, open }` |

Content CSS variables: the wrapper uses only the `--bits-menubar-content-*` names. Bits also merges the
`--bits-menu-content-*` variables into the same style object.

### Item props (`MenubarItemPropsWithoutHTML`)

`disabled` (`false`), `textValue`, `onSelect(event: Event)`, `closeOnSelect` (`true`), `ref`, `child`, `children`.
Renders `<div role="menuitem">`.

### CheckboxItem, RadioItem, RadioGroup, CheckboxGroup props

Same as the dropdown-menu items. `RadioItem` has no `indeterminate`. `CheckboxGroup` exists in bits and is not wrapped.

### Separator, Group, GroupHeading

Separator: `role="separator"`. Group: `role="group"`. GroupHeading: `ref`, `child`, `children`; must sit inside a
Group or RadioGroup.

### Sub props (`MenubarSubPropsWithoutHTML`)

`open` (bindable, `false`), `onOpenChange`, `onOpenChangeComplete` (after the animation completes), `children`.

### SubTrigger props

`disabled`, `textValue`, `onSelect`, `openDelay` (`0`), `ref`, `child`, `children`.

### SubContent props

Content props minus `preventScroll`. Bits sub-content: `side` defaults to `right` in LTR and `left`
in RTL; `loop` `true`; `trapFocus` `false`. `align` is not set there, so the floating default applies in bits;
the wrapper sets `'start'` and `alignOffset` `-3`. Sub-content uses the `menu` CSS-variable variant:
`--bits-menu-content-available-height`.

### Portal props

`to` (`document.body`), `disabled` (`false`), `children`.

### Data attributes (bits)

`data-menubar-root`, `data-menubar-trigger`, `data-menubar-content`, `data-menubar-item`,
`data-menubar-checkbox-item`, `data-menubar-radio-item`, `data-menubar-sub-trigger`,
`data-menubar-sub-content`, `data-menubar-group`, `data-menubar-group-heading`, `data-menubar-radio-group`,
`data-menubar-separator`, `data-state`, `data-highlighted`, `data-disabled`, `data-orientation`, `data-side`,
`data-align`, `data-value`, `data-text-value`, `data-starting-style`, `data-ending-style`.

### CSS variables (bits)

`--bits-menubar-content-available-height`, `--bits-menubar-content-available-width`,
`--bits-menubar-content-transform-origin`, `--bits-menubar-content-anchor-width`,
`--bits-menubar-content-anchor-height`. Sub-content uses `--bits-menu-content-*`.

## Recipes

**Controlled open menu** (`value` is the menu's `value`; `''` means none open)

```svelte
<script lang="ts">
  import * as Menubar from '#lib/components/ui/menubar/index.js';

  let active = $state('');
</script>

<Menubar.Root color="white" bind:value={active}>
  <Menubar.Menu value="file">
    <Menubar.Trigger>File</Menubar.Trigger>
    <Menubar.Content>…</Menubar.Content>
  </Menubar.Menu>
</Menubar.Root>
```

**Function binding** (full control of reads and writes)

```svelte
<script lang="ts">
  import * as Menubar from '#lib/components/ui/menubar/index.js';

  let active = $state('');
  function getValue() {
    return active;
  }
  function setValue(next: string) {
    active = next;
  }
</script>

<Menubar.Root color="white" bind:value={getValue, setValue}>…</Menubar.Root>
```

**Track switches with onValueChange**

```svelte
<Menubar.Root color="white" onValueChange={(v) => console.log('open menu:', v || 'none')}>…</Menubar.Root>
```

**Open a menu from outside the bar**

```svelte
<button onclick={() => (active = 'file')}>Open File</button>
<Menubar.Root color="white" bind:value={active}>
  <Menubar.Menu value="file">…</Menubar.Menu>
</Menubar.Root>
```

**Keep a menu open after selecting**

```svelte
<Menubar.CheckboxItem closeOnSelect={false} bind:checked={wrap}>Wrap text</Menubar.CheckboxItem>
```

**Prevent a menu item from closing the menu with `preventDefault`**

```svelte
<Menubar.Item
  onSelect={(e) => {
    e.preventDefault();
    save();
  }}
>
  Save and stay
</Menubar.Item>
```

**Radio choice with children** (`children` receives `checked`)

```svelte
<Menubar.RadioGroup bind:value={zoom}>
  <Menubar.RadioItem value="100">
    {#snippet children({ checked })}{checked ? '✓ ' : ''}100%{/snippet}
  </Menubar.RadioItem>
</Menubar.RadioGroup>
```

**Per-row color**

```svelte
<Menubar.Item color="red">Quit</Menubar.Item>
```

**Submenu**

```svelte
<Menubar.Sub>
  <Menubar.SubTrigger>Export</Menubar.SubTrigger>
  <Menubar.SubContent class="w-48">
    <Menubar.Item>PDF</Menubar.Item>
  </Menubar.SubContent>
</Menubar.Sub>
```

**Anchor a menu to another element** (`customAnchor`)

```svelte
<script lang="ts">
  import * as Menubar from '#lib/components/ui/menubar/index.js';

  let bar = $state<HTMLElement | null>(null);
</script>

<div bind:this={bar}>…</div>
<Menubar.Root color="white">
  <Menubar.Menu value="view">
    <Menubar.Trigger>View</Menubar.Trigger>
    <Menubar.Content customAnchor={bar}>…</Menubar.Content>
  </Menubar.Menu>
</Menubar.Root>
```

**Disable arrow-key movement between menus**

```svelte
<Menubar.Root color="white" loop={false}>…</Menubar.Root>
```

**Position below the bar, flush** (the wrapper default is `sideOffset={8}`, `alignOffset={-4}`)

```svelte
<Menubar.Content sideOffset={0} alignOffset={0}>…</Menubar.Content>
```

**Custom trigger element**

```svelte
<Menubar.Trigger>
  {#snippet child({ props })}
    <a {...props} href="/help">Help</a>
  {/snippet}
</Menubar.Trigger>
```

**Transitions with forceMount**

```svelte
<Menubar.Content forceMount>
  {#snippet child({ wrapperProps, props, open })}
    {#if open}
      <div {...wrapperProps}>
        <div {...props} transition:fly>…</div>
      </div>
    {/if}
  {/snippet}
</Menubar.Content>
```

**Async action**

```svelte
<Menubar.Item
  closeOnSelect={false}
  onSelect={async (e) => {
    e.preventDefault();
    await save();
    active = '';
  }}
>
  Save
</Menubar.Item>
```

## Styling and theming

- The Root `color` (one of the 16 theme color names) sets the bar surface and `data-color`. Triggers highlight with
  `data-highlighted-color` from the Root color. Content color is read from the Root via context
  (see Pitfalls for the Content `color` prop).
- Colors follow the theme via `[data-color]` rules in `tailwind.css`.
- Bar: `neoretro-shadow rounded neoretro-border neoretro-clr p-1 h-10`. Do not override these.
- Content: `rounded neoretro-border neoretro-clr p-1`; `neoretro-shadow` unless `noShadow`; `mt-0.5` for spacing.
- Animation: `neoretro-animate`, keyed on `data-state`; `data-side` drives the slide direction.
- `class` is for layout only: width (`w-56`), min-width, gap, and text sizing.
- Trigger: `neoretro-focus` for the focus ring; `neoretro-highlighted` for hover and open styling.
- Max height on content: `max-h-(--bits-menubar-content-available-height)`.

## Accessibility and keyboard

Behavior comes from Bits:

- Trigger: Enter and Space open the menu.
- Once a menu is open, ArrowRight and ArrowLeft move to the next or previous menu. The next menu opens and gets
  focus. Wrapping follows `loop`.
- Within a menu: ArrowUp/ArrowDown move the highlight; Home/End jump; typeahead matches `textValue` or text;
  Enter/Space select; Escape closes and returns focus to the trigger.
- SubTrigger: ArrowRight opens (LTR); ArrowLeft closes.
- Disabled items are skipped.
- `trapFocus` is forced on for menubar content (see Underlying API), so Tab stays inside an open menu.

ARIA roles come from bits: `menubar`, `menu`, `menuitem`, `menuitemcheckbox`, `menuitemradio`, `group`,
`separator`.

What you must supply:

- A visible accessible name on each Trigger.
- An accessible name on the Root when it is not otherwise labelled (`aria-label` or `aria-labelledby`).
- `GroupHeading` inside a `Group`.

## Pitfalls

- **Content has no `color` prop.** Content's `data-color` comes from the Root context. Set the color on
  `Menubar.Root`. A `color` passed to Content is not destructured and falls through to the DOM.
- **Root context is required.** Trigger, Item, CheckboxItem, RadioItem, SubTrigger, SubContent and
  Content read the Root color from context. Use them only inside `Menubar.Root`.
- **`preventScroll` cannot be enabled.** Bits forces `preventScroll={false}` on menubar content.
  Caller values are ignored.
- **`trapFocus` cannot be disabled.** Bits sets `trapFocus` after the spread, so caller values are
  overridden. Menus always trap Tab focus.
- **`Menu` has no `open` prop.** Control open state with the Root's `value` (or `onValueChange`).
- **No `CheckboxGroup` export.** This wrapper exports `CheckboxItem` but not `CheckboxGroup`. Bind `checked`
  directly, or use `dropdown-menu`.
- **`portalProps` on Content is typed as full `PortalProps`** (children included), unlike the SubContent
  version. Pass `to` and `disabled` only.
- **The wrapper overrides bits offsets.** `sideOffset={8}` and `alignOffset={-4}` replace bits defaults `0`.
- **`value` `''` is closed.** Menu `value` strings must be unique within one Root for controlled state to work.

## Playground spec

```json
{
  "component": "menubar",
  "events": [
    { "name": "onValueChange", "part": "Menubar.Root", "signature": "(value: string) => void" },
    { "name": "onOpenChange", "part": "Menubar.Menu", "signature": "(open: boolean) => void" },
    { "name": "onSelect", "part": "Menubar.Item", "signature": "(event: Event) => void" },
    { "name": "onCheckedChange", "part": "Menubar.CheckboxItem", "signature": "(checked: boolean) => void" },
    { "name": "onValueChange", "part": "Menubar.RadioGroup", "signature": "(value: string) => void" },
    { "name": "onInteractOutside", "part": "Menubar.Content", "signature": "(event: PointerEvent) => void" }
  ],
  "parts": [
    {
      "part": "Menubar.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Bar color; also the default color for Content and Items."
        },
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "options": null,
          "default": "",
          "required": false,
          "bindable": true,
          "description": "Open menu value; empty means none open."
        },
        {
          "name": "loop",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Wrap arrow-key navigation between menus."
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
      "part": "Menubar.Content",
      "props": [
        {
          "name": "side",
          "type": "'top' | 'bottom' | 'left' | 'right'",
          "control": "select",
          "options": ["top", "bottom", "left", "right"],
          "default": "bottom",
          "required": false,
          "bindable": false,
          "description": "Preferred side."
        },
        {
          "name": "sideOffset",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 24,
          "step": 1,
          "default": 8,
          "required": false,
          "bindable": false,
          "description": "Gap from the trigger in px."
        },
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
          "default": -4,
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
          "description": "Padding for an arrow, if one is used."
        },
        {
          "name": "sticky",
          "type": "'partial' | 'always'",
          "control": "select",
          "options": ["partial", "always"],
          "default": "partial",
          "required": false,
          "bindable": false,
          "description": "Sticky behavior on the align axis."
        },
        {
          "name": "hideWhenDetached",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Hide when the trigger is clipped away."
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
      "part": "Menubar.Item",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Overrides the Root color for this row."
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
      "part": "Menubar.CheckboxItem",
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
      "part": "Menubar.Trigger",
      "props": [
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable the trigger."
        }
      ]
    },
    {
      "part": "Menubar.SubTrigger",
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
      "part": "Menubar.SubContent",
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
    { "name": "default", "props": { "Menubar.Root": { "color": "white" }, "Menubar.Content": { "class": "w-56" } } },
    {
      "name": "yellow bar",
      "props": { "Menubar.Root": { "color": "yellow" }, "Menubar.Content": { "class": "w-56" } }
    },
    { "name": "flush", "props": { "Menubar.Content": { "sideOffset": 0, "alignOffset": 0 } } }
  ],
  "slots": [
    { "name": "children", "part": "Menubar.Trigger", "sample": "File" },
    { "name": "children", "part": "Menubar.Content", "sample": "Menu items" }
  ]
}
```
