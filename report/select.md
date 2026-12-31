---
name: select
title: Select
type: ui
category: forms
import: '#lib/components/ui/select/index.js'
source: src/lib/registry/ui/select/
underlying: [bits-ui@2.24.4 Select]
---

# Select

## Overview

A single-choice (or multi-choice) picker: a button-styled trigger that opens a listbox of options. The Neo-Retro wrapper adds the retro border, shadow, color system, a hidden-input form bridge via Bits, and Neo-Retro item highlight styling.

Use it for choosing one value from a list of about 5 to 100 options. Use `command` for searchable palettes or large lists with filtering, `dropdown-menu` for actions (not values), `radio-group` when all options should stay visible, and `input` with a datalist-style pattern only when free text is allowed.

## Install

```sh
bun x shadcn-svelte@latest add select
```

Registry dependencies: `separator` (used by `SelectSeparator`). npm dependencies: `bits-ui` (via registry), `@lucide/svelte` (chevron and scroll icons).

## Quick start

```svelte
<script lang="ts">
  import * as Select from '#lib/components/ui/select/index.js';

  const fruits = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'cherry', label: 'Cherry' },
  ];

  let value = $state('');
</script>

<Select.Root type="single" bind:value color="green">
  <Select.Trigger class="w-48">
    {fruits.find((f) => f.value === value)?.label ?? 'Pick a fruit'}
  </Select.Trigger>
  <Select.Content>
    <Select.Group>
      <Select.Label>Fruit</Select.Label>
      {#each fruits as fruit (fruit.value)}
        <Select.Item value={fruit.value} label={fruit.label}>
          {fruit.label}
        </Select.Item>
      {/each}
    </Select.Group>
  </Select.Content>
</Select.Root>
```

`type` and `color` are required on `Select.Root`. `value` must be a string for `type="single"` (use `''` for "nothing selected") and a string array for `type="multiple"`.

## Anatomy

```
Select.Root          (no DOM; provides context; renders hidden input(s) when name is set)
├── Select.Trigger   <button role="combobox">
│   └── Select.Value <span>  (optional; children replaces the default label)
└── Select.Portal    (optional; teleports Content, default target document.body)
    └── Select.Content   <div role="listbox">
        ├── Select.ScrollUpButton    (auto-shown when scrollable)
        ├── viewport <div>           (added by the wrapper)
        │   ├── Select.Group         <div>
        │   │   ├── Select.GroupHeading  <div>
        │   │   └── Select.Item      <div role="option">
        │   ├── Select.Separator     <div> (Neo-Retro Separator)
        │   └── Select.Label         <div> (plain div, not Bits)
        └── Select.ScrollDownButton  (auto-shown when scrollable)
```

| Part             | Export names (index.ts)                      | Renders                                                                               | Required?        |
| ---------------- | -------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------- |
| Root             | `Root`, `Select`                             | no element; provides context; hidden `<input>` for form submission when `name` is set | `type`, `color`  |
| Trigger          | `Trigger`, `SelectTrigger`                   | `<button role="combobox">`                                                            | no               |
| Value            | `Value`, `SelectValue`                       | `<span>`                                                                              | no (recommended) |
| Portal           | `Portal`, `SelectPortal`                     | teleport (no own DOM)                                                                 | no               |
| Content          | `Content`, `SelectContent`                   | `<div role="listbox">` inside a portal, with viewport                                 | no               |
| Item             | `Item`, `SelectItem`                         | `<div role="option">`                                                                 | `value`          |
| Group            | `Group`, `SelectGroup`                       | `<div>` container (`data-select-group`)                                               | no               |
| GroupHeading     | `GroupHeading`, `SelectGroupHeading`         | `<div>`                                                                               | no               |
| Label            | `Label`, `SelectLabel`                       | plain `<div>` (not a Bits part)                                                       | no               |
| Separator        | `Separator`, `SelectSeparator`               | Neo-Retro `Separator` (`<div>`)                                                       | no               |
| ScrollUpButton   | `ScrollUpButton`, `SelectScrollUpButton`     | `<div>` with chevron                                                                  | no               |
| ScrollDownButton | `ScrollDownButton`, `SelectScrollDownButton` | `<div>` with chevron                                                                  | no               |

Non-component exports: none (`index.ts` exports only the 12 parts and their `Select*` aliases). Bits `Select.ContentStatic`, `Select.Viewport` and `Select.Arrow` are not wrapped; the viewport is added internally by `SelectContent`.

## Neo-Retro API

### Root

| prop                   | type                                                                         | default                                         | required | bindable | what it does / why you would use it                                             |
| ---------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------- | -------- | -------- | ------------------------------------------------------------------------------- |
| `type`                 | `'single' \| 'multiple'`                                                     | none                                            | yes      | no       | Single or multi selection. Read once at mount; changing it later has no effect. |
| `color`                | `Color`                                                                      | none                                            | yes      | no       | Surface color. Provided by context to Trigger, Content, Item, and Separator.    |
| `value`                | `string \| string[]`                                                         | `""` (single) or `[]` (multiple) when undefined | no       | yes      | Selected value(s). Initialized in place when `undefined`.                       |
| `onValueChange`        | `(value: string) => void` (single) or `(value: string[]) => void` (multiple) | `noop`                                          | no       | no       | Fired on change.                                                                |
| `open`                 | `boolean`                                                                    | `false`                                         | no       | yes      | Open state.                                                                     |
| `onOpenChange`         | `(open: boolean) => void`                                                    | `noop`                                          | no       | no       | Fired on open/close.                                                            |
| `onOpenChangeComplete` | `(open: boolean) => void`                                                    | `noop`                                          | no       | no       | Fired after the open/close animation.                                           |
| `disabled`             | `boolean`                                                                    | `false`                                         | no       | no       | Disables the trigger and blocks opening.                                        |
| `required`             | `boolean`                                                                    | `false`                                         | no       | no       | Marks the hidden input required for native form validation.                     |
| `name`                 | `string`                                                                     | `""`                                            | no       | no       | When non-empty, renders hidden input(s) so the value submits with a form.       |
| `autocomplete`         | `string`                                                                     | none                                            | no       | no       | Forwarded to the hidden input.                                                  |
| `items`                | `{ value: string; label: string; disabled?: boolean }[]`                     | `[]`                                            | no       | no       | Lets typeahead work while the menu is closed (single-select only).              |
| `allowDeselect`        | `boolean`                                                                    | `false`                                         | no       | no       | Clicking the selected item again clears the value (single only).                |
| `loop`                 | `boolean`                                                                    | `false`                                         | no       | no       | Keyboard navigation wraps at the ends.                                          |
| `scrollAlignment`      | `'nearest' \| 'center'`                                                      | `'nearest'`                                     | no       | no       | How the highlighted item scrolls into view.                                     |
| `children`             | snippet                                                                      | none                                            | no       | no       | Trigger, Content and any other parts.                                           |

The wrapper does not destructure `child`; any other Bits Root prop passes through. The `type` contract is enforced by TypeScript only, with no runtime check.

### Trigger

| prop       | type                                                           | default    | required | bindable | what it does                                                                 |
| ---------- | -------------------------------------------------------------- | ---------- | -------- | -------- | ---------------------------------------------------------------------------- |
| `noShadow` | `boolean`                                                      | `false`    | no       | no       | Removes `neoretro-shadow` from the trigger.                                  |
| `ref`      | `HTMLButtonElement \| null`                                    | `null`     | no       | yes      | The `<button>`.                                                              |
| `type`     | `'button' \| 'submit' \| 'reset'`                              | `'button'` | no       | no       | Set by the wrapper; passes through.                                          |
| `children` | snippet                                                        | none       | no       | no       | Replaces the default content. The chevron is always appended after children. |
| `child`    | not accepted (removed from the wrapper type by `WithoutChild`) | n/a        | no       | no       | Runtime use replaces the `<button>` and drops the chevron. See Pitfalls.     |
| `id`       | `string`                                                       | generated  | no       | no       | Trigger id.                                                                  |

Color: sets `data-color`; class uses `neoretro-clr`, `neoretro-border`, `neoretro-focus` and `neoretro-invalid` (aria-invalid decoration). Chevron: `size-4`.

Attributes Bits sets: `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls` (content id when open), `aria-activedescendant` (highlighted item id), `data-state`, `data-disabled`, `data-placeholder` (when no value), `data-select-trigger`.

### Value

| prop          | type                                                    | default | required | bindable | what it does                     |
| ------------- | ------------------------------------------------------- | ------- | -------- | -------- | -------------------------------- |
| `placeholder` | `string`                                                | none    | no       | no       | Shown when nothing is selected.  |
| `ref`         | `HTMLSpanElement \| null`                               | `null`  | no       | yes      | The `<span>`.                    |
| `children`    | snippet `({ selection, placeholder, disabled })`        | none    | no       | no       | Custom display of the selection. |
| `child`       | snippet `({ props, selection, placeholder, disabled })` | none    | no       | no       | Replaces the `<span>`.           |

Default display (no children): single → selected label or placeholder; multiple → labels joined with `", "` or placeholder. Labels come from the `label` (or `value`) of the item, kept after the menu closes.

Snippet `selection` shapes:

- `{ type: 'single', selected?: { value, label }, setValue(value: string) }`
- `{ type: 'multiple', selected: { value, label }[], setValue(value: string[]) }`

Attributes: `data-placeholder`, `data-select-value`.

### Portal

Passes all props to Bits `Select.Portal`: `to` (`Element | string`, default `document.body`), `disabled` (`boolean`, default `false`), `children`.

### Content

| prop                | type                                      | default           | required | bindable | what it does                                                                            |
| ------------------- | ----------------------------------------- | ----------------- | -------- | -------- | --------------------------------------------------------------------------------------- |
| `sideOffset`        | `number`                                  | `4`               | no       | no       | Gap from trigger.                                                                       |
| `side`              | `'top' \| 'bottom' \| 'left' \| 'right'`  | `'bottom'` (Bits) | no       | no       | Passed through. Unset in the wrapper, so Bits default applies.                          |
| `align`             | `'start' \| 'center' \| 'end'`            | `'start'`         | no       | no       | Forced by the wrapper; a consumer `align` prop overrides it because it is spread after. |
| `preventScroll`     | `boolean`                                 | `true`            | no       | no       | Wrapper default (Bits default is `false`).                                              |
| `noShadow`          | `boolean`                                 | `false`           | no       | no       | Removes `neoretro-shadow`.                                                              |
| `portalProps`       | `PortalProps`                             | none              | no       | no       | Forwarded to the internal `Select.Portal` (`to`, `disabled`).                           |
| `forceMount`        | `boolean`                                 | `false`           | no       | no       | Keeps the content mounted while closed.                                                 |
| `ref`               | `HTMLDivElement \| null`                  | `null`            | no       | yes      | The listbox element.                                                                    |
| `onInteractOutside` | `(e: PointerEvent) => void`               | `noop`            | no       | no       | Call `preventDefault` to keep it open.                                                  |
| `onEscapeKeydown`   | `(e: KeyboardEvent) => void`              | `noop`            | no       | no       | Escape handler.                                                                         |
| `child`             | snippet `({ props, wrapperProps, open })` | none              | no       | no       | Replaces the listbox element.                                                           |
| `children`          | snippet                                   | none              | no       | no       | Items, groups, separators, labels.                                                      |
| `id`                | `string`                                  | generated         | no       | no       | Content id.                                                                             |

Wrapper-only: `side` (Bits), `forceMount`. The internal viewport (`scroll-my-1 p-1`) and the scroll buttons are always rendered by the wrapper. Class: `neoretro-border neoretro-clr neoretro-animate`, `max-h-[min(24rem,var(--bits-select-content-available-height))]`, `min-w-(--bits-select-anchor-width)`, `max-w-(--bits-select-content-available-width)`, `overflow-hidden`, and `neoretro-shadow` unless `noShadow`.

### Item

| prop            | type                                  | default | required | bindable | what it does                                                                              |
| --------------- | ------------------------------------- | ------- | -------- | -------- | ----------------------------------------------------------------------------------------- |
| `value`         | `string`                              | none    | yes      | no       | The item value written to the root.                                                       |
| `label`         | `string`                              | `value` | no       | no       | Text used for typeahead and for `Select.Value`.                                           |
| `disabled`      | `boolean`                             | `false` | no       | no       | Disables selection.                                                                       |
| `onHighlight`   | `() => void`                          | `noop`  | no       | no       | Called when the item becomes highlighted (keyboard or pointer). Use instead of `onfocus`. |
| `onUnhighlight` | `() => void`                          | `noop`  | no       | no       | Called when the highlight leaves.                                                         |
| `ref`           | `HTMLDivElement \| null`              | `null`  | no       | yes      | The option element.                                                                       |
| `children`      | snippet `({ selected, highlighted })` | none    | no       | no       | Custom item content. Falls back to `label                                                 |     | value`. |
| `child`         | `WithoutChild` (removed by wrapper)   | n/a     | no       | no       | Not supported by the wrapper.                                                             |

Class: `neoretro-focus rounded`, hover and highlight colors (`bg-on-clr-hover` / `text-clr-hover`, also under `data-highlighted:`), `data-disabled:neoretro-disable`, `relative flex w-full cursor-pointer`, `select-none`, `px-2 py-1.5 text-sm`. The selected item is shown by color alone (`data-selected:bg-bright-black`, `data-selected:text-on-bright-black`); the highlight colors win while it is highlighted. There is no indicator. Attributes Bits sets: `role="option"`, `aria-selected`, `aria-disabled`, `data-value`, `data-label`, `data-selected`, `data-highlighted`, `data-disabled`, `data-select-item`.

### Group, GroupHeading, Label, Separator

- `Group`: `ref`, `children`, `child`; `data-select-group`. No color.
- `GroupHeading`: `ref`, `children`, `child`; class `px-2 py-1.5 text-sm font-bold data-inset:ps-8`. Attribute `data-select-group-heading` (Bits).
- `Label`: NOT a Bits part. Plain `<div>` with `WithElementRef<HTMLAttributes<HTMLDivElement>>`. Class `px-2 py-1.5 pr-8 pl-2 text-sm font-bold data-inset:ps-8`.
- `Separator`: Neo-Retro `Separator` with `color` (`Color`, default `'black'`), `class` merges `-mx-1 my-1` into the Neo-Retro `Separator`, so the line is 2 px by default (`thickness` `sm`). Accepts Bits `Separator` root props: `orientation` (`'horizontal'`, Bits default) and `decorative` (`false`, Bits default, so it is exposed as a separator to assistive tech unless you set `decorative={true}`).

### ScrollUpButton, ScrollDownButton

- Props: `delay` (`(tick: number) => number`, default `() => 50`), `ref`. `children` and `child` are removed by the wrapper type (`WithoutChildrenOrChild`); the chevron icon is always rendered inside.
- Rendered only when the list can scroll in that direction (`canScrollUp`/`canScrollDown`). Hover over them scrolls.
- Wrapper class: `py-1 flex cursor-pointer items-center justify-center`. Icon `size-4`.

## Underlying API (bits-ui 2.24.4 Select)

Bits parts: Root, Value, Content, ContentStatic, Item, Group, GroupHeading, Trigger, Portal, Viewport, ScrollUpButton, ScrollDownButton. Wrapper exposes all except `ContentStatic`, `Viewport`.

**Root** (`SelectRootProps` = base & single|multiple)

- Base: `disabled` (false), `required` (false), `name` (`""`), `open` (bindable, false), `onOpenChange`, `onOpenChangeComplete`, `loop` (false), `scrollAlignment` (`'nearest'`), `items` (`[]`), `allowDeselect` (false), `autocomplete`, `children`.
- Single: `value` (bindable, `string`), `onValueChange(value: string)`, `type: 'single'` (required).
- Multiple: `value` (bindable, `string[]`), `onValueChange(value: string[])`, `type: 'multiple'` (required).
- Wrapper handling: `value` defaults to `""` or `[]`. `type` is read once at mount, so later changes are ignored. `open`, `value` are bound through.
- Hidden input: rendered only when `name` is non-empty. For multiple, one hidden input per value; for none, a single empty one.
- Context: keyboard typeahead, highlight tracking, aria wiring.

**Trigger**: `ref`, `child`, `children`, `type` (`'button'`). Attributes listed above; `role="combobox"`. Key handling: Enter, Space, ArrowDown, ArrowUp open when closed; ArrowDown/ArrowUp highlight the first/last candidate; Tab closes; Enter/Space select while open; Alt+ArrowUp closes; Home/End/PageUp/PageDown move the highlight; printable keys run typeahead. Pointer: trigger `onpointerdown` and `onpointerup` handlers open and select; item `onpointermove` highlights and `onpointerdown`/`onpointerup` select.

**Value**: `placeholder` (`string | undefined`), `ref`, `child` (`{ props, selection, placeholder, disabled }`), `children` (`{ selection, placeholder, disabled }`). Attributes: `data-placeholder`, `data-select-value`.

**Portal**: `to` (`Element | string`, default `document.body`), `disabled` (false), `children`.

**Content**

- Bits defaults: `side` `'bottom'`, `sideOffset` `0` (wrapper sets 4), `align` `'center'` (wrapper forces `'start'`), `alignOffset` 0, `arrowPadding` 0, `avoidCollisions` true, `collisionBoundary` undefined, `collisionPadding` 0, `sticky` `'partial'`, `hideWhenDetached` false, `updatePositionStrategy` `'optimized'`, `strategy` `'fixed'`, `preventScroll` false (wrapper sets true), `customAnchor` null, `interactOutsideBehavior` `'close'`, `escapeKeydownBehavior` `'close'`, `preventOverflowTextSelection` true, `dir` `'ltr'`, `loop` false, `forceMount` false, `onInteractOutside`, `onFocusOutside`, `onEscapeKeydown`, `ref`, `child` (`{ wrapperProps, props, open }`), `children`.
- Content sets `role="listbox"`, `aria-multiselectable` (multiple), `data-state`, `data-select-content`, transition attrs. Its floating CSS vars come from `getFloatingContentCSSVars('select')`: `--bits-select-content-transform-origin`, `--bits-select-content-available-width`, `--bits-select-content-available-height`, `--bits-select-anchor-width`, `--bits-select-anchor-height` (`combobox` when used as combobox).
- Focus policy: `trapFocus: false`, `loop: false`.

**ContentStatic** (not wrapped): same as Content without floating; `trapFocus` true, `preventScroll` true.

**Item**

- `value` (required), `label` (default `value`), `disabled` (false), `onHighlight`, `onUnhighlight`, `ref`, `children` (`{ selected, highlighted }`), `child`.
- Attributes: `role="option"`, `aria-selected`, `aria-disabled`, `data-value`, `data-label`, `data-disabled`, `data-highlighted`, `data-selected`, `data-select-item`.
- Pointer: `onpointermove` highlights, `onpointerdown` / `onpointerup` select.

**Group** / **GroupHeading**: `ref`, `children`, `child`. Attributes `data-select-group`, `data-select-group-heading`.

**Viewport** (wrapped internally): `ref`, `children`, `child`; attribute `data-select-viewport`; global CSS hides scrollbars.

**ScrollUpButton / ScrollDownButton**: `delay` (`(tick: number) => number`, default `() => 50`), `ref`, `children`, `child`; attributes `data-select-scroll-up-button` / `data-select-scroll-down-button`. Rendered only when the list is scrollable.

Bits-only, not wrapped: `ContentStatic`, `Viewport` (as a public export), `Arrow`.

Methods: none exposed on the root.

## Recipes

**Single select with bind**

```svelte
<Select.Root type="single" bind:value color="blue">
  <Select.Trigger />
  <Select.Content>
    <Select.Item value="a" label="Alpha" />
    <Select.Item value="b" label="Beta" />
  </Select.Content>
</Select.Root>
```

Without `Select.Value`, the trigger is empty. Add `<Select.Value placeholder="Pick one" />` inside `Trigger` to show the label.

**Placeholder and custom display**

```svelte
<Select.Trigger>
  <Select.Value placeholder="Choose a plan">
    {#snippet children({ selection })}
      {selection.type === 'single' ? (selection.selected?.label ?? 'Choose a plan') : ''}
    {/snippet}
  </Select.Value>
</Select.Trigger>
```

**Multiple selection**

```svelte
<script lang="ts">
  let tags = $state<string[]>([]);
</script>

<Select.Root type="multiple" bind:value={tags} color="cyan">
  <Select.Trigger>
    <Select.Value placeholder="Tags" />
  </Select.Trigger>
  <Select.Content>
    <Select.Item value="svelte" label="Svelte" />
    <Select.Item value="bits" label="Bits UI" />
  </Select.Content>
</Select.Root>
```

**Forms (native submit)**

```svelte
<Select.Root type="single" name="country" required bind:value color="green">...</Select.Root>
```

`name` renders a hidden input, so `FormData` contains the value. `required` makes it validate natively.

**Typeahead while closed (single only)**

```svelte
<Select.Root
  type="single"
  items={[
    { value: 'a', label: 'Alpha' },
    { value: 'b', label: 'Beta' },
  ]}
  bind:value
  color="blue"
>
  ...
</Select.Root>
```

**Group with heading and separator**

```svelte
<Select.Content>
  <Select.Group>
    <Select.GroupHeading>Fruit</Select.GroupHeading>
    <Select.Item value="apple" label="Apple" />
  </Select.Group>
  <Select.Separator />
  <Select.Group>
    <Select.GroupHeading>Veg</Select.GroupHeading>
    <Select.Item value="carrot" label="Carrot" />
  </Select.Group>
</Select.Content>
```

**Disabled item** — `<Select.Item value="x" label="Locked" disabled />`.

**Chips in multiple mode** (custom `Select.Value` via `child`; the wrapper forwards `child` to Bits `Select.Value`)

```svelte
<Select.Root type="multiple" items={themes} bind:value={picked} color="cyan">
  <Select.Trigger>
    <Select.Value placeholder="Pick themes">
      {#snippet child({ props, selection, placeholder })}
        <div {...props} class="gap-1 flex flex-1 flex-wrap">
          {#if selection.type === 'multiple' && selection.selected.length > 0}
            {#each selection.selected as s (s.value)}
              <span class="rounded bg-muted px-1 text-xs">{s.label}</span>
            {/each}
          {:else}
            <span>{placeholder}</span>
          {/if}
        </div>
      {/snippet}
    </Select.Value>
  </Select.Trigger>
  <!-- Content and Items as usual -->
</Select.Root>
```

**Anchor to another element** — `<Select.Content customAnchor="#toolbar">` (string selector or `HTMLElement`; Bits Content prop passed through `restProps`).

**Keep open on outside interaction** — `<Select.Content interactOutsideBehavior="ignore">` or `onInteractOutside={(e) => e.preventDefault()}`.

**Ignore Escape** — `<Select.Content escapeKeydownBehavior="ignore">`.

**Highlight side effects** — `<Select.Item value="a" label="A" onHighlight={() => preview('a')} onUnhighlight={() => preview(null)}>A</Select.Item>`.

**Controlled open** — `<Select.Root type="single" bind:open bind:value color="blue">`.

**Portal target** — `<Select.Content portalProps={{ to: '#dialog-root' }}>`.

**Custom item content and highlight**

```svelte
<Select.Item value="apple" label="Apple">
  {#snippet children({ selected, highlighted })}
    <span class:font-bold={selected}>{highlighted ? '> ' : ''}Apple</span>
  {/snippet}
</Select.Item>
```

## Styling and theming

- `color` (Root) is the only color prop. It sets `data-color` on the trigger and content, `data-hover-color` on items, and the separator's own `color` (default `black`, separate from Root).
- `noShadow` on Trigger and on Content removes `neoretro-shadow`. Items have no shadow.
- Borders: `neoretro-border` on trigger and content. The separator is a thickness-based line (`border-clr`), not a boxed border.
- Radii: `rounded` on trigger, content and items.
- `class` on parts: layout only (`w-48`, `gap-*`, `px-*`, `py-*`). The trigger already sets `w-full`; use `class="w-48"` to size it.
- Focus: `neoretro-focus` on trigger (`focus-visible`), item (`focus-visible`). Disabled items use `neoretro-disable`.
- Invalid: trigger has `neoretro-invalid` (uses `aria-invalid`); set `aria-invalid="true"` on the trigger.
- CSS variables: `--bits-select-anchor-width` (use `w-(--bits-select-anchor-width)`), `--bits-select-anchor-height`, `--bits-select-content-available-height`, `--bits-select-content-transform-origin`.
- Animation: content slides in from its side via `data-[side=...]:slide-in-from-*` and `neoretro-animate` (`data-[state=open]` zoom-in-95, duration 200).

## Accessibility and keyboard

Set by Bits:

- Trigger: `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`. Highlighted option is tracked with `aria-activedescendant`, not DOM focus.
- Content: `role="listbox"`; `aria-multiselectable="true"` in multiple mode. Items: `role="option"`, `aria-selected`, `aria-disabled`.
- Keys: Enter/Space/ArrowDown/ArrowUp open; ArrowUp/ArrowDown move highlight; Home/End and PageUp/PageDown jump; Enter (and Space with empty typeahead) select; Tab closes; Escape closes (`escapeKeydownBehavior`); Alt+ArrowUp closes; printable keys do typeahead.
- The user must supply: an accessible name for the trigger (a visible `<label for>` or `aria-label` on `Select.Trigger`), `aria-invalid` for error state, and `label` values readable by screen readers when the item body is an icon.

## Pitfalls

- `type` is read once at mount. Changing it at runtime does nothing. Use `{#key type}` to reset.
- Using `Select.Label` with `bind:ref` is fine, but Label is a plain `<div>`; Bits does not link it to the listbox with `aria-labelledby`. Add `aria-labelledby` on Content yourself if needed.
- `Select.Item` `child` is not supported (the wrapper removes it from the type). Use `children` with the snippet.
- `Select.Trigger` `child` is removed by the wrapper type. At runtime it replaces the button, and the chevron disappears.
- `Select.Content` `child` (runtime only) replaces Bits' default children, which is where the wrapper renders the Viewport and both scroll buttons. Those are then dropped.
- The wrapper always renders the Viewport and the scroll buttons; they cannot be switched off.
- `required` does nothing without `name`: the hidden input that carries `required` is only rendered when `name` is set.
- `align` is forced to `'start'` by the wrapper's default (consumer can override because it is spread after).
- `preventScroll` default differs: wrapper `true`, Bits `false`.

- `items` typeahead only works for `type="single"`.
- Using `Select.Value` without `placeholder` and with no selection shows nothing; add the placeholder.
- Differences from shadcn-svelte: this wrapper requires `color` and `type`; adds `noShadow`, `portalProps` on Content; `Select.Label` is a plain div not a Bits part; separator takes a `color`.

## Playground spec

```json
{
  "component": "select",
  "events": [
    { "name": "onValueChange", "part": "Select.Root", "signature": "(value: string) => void" },
    { "name": "onOpenChange", "part": "Select.Root", "signature": "(open: boolean) => void" },
    { "name": "onOpenChangeComplete", "part": "Select.Root", "signature": "(open: boolean) => void" },
    { "name": "onInteractOutside", "part": "Select.Content", "signature": "(event: PointerEvent) => void" },
    { "name": "onEscapeKeydown", "part": "Select.Content", "signature": "(event: KeyboardEvent) => void" },
    { "name": "onHighlight", "part": "Select.Item", "signature": "() => void" },
    { "name": "onUnhighlight", "part": "Select.Item", "signature": "() => void" }
  ],
  "parts": [
    {
      "part": "Select.Root",
      "props": [
        {
          "name": "type",
          "type": "'single' | 'multiple'",
          "control": "select",
          "options": ["single", "multiple"],
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Single or multi selection; read once at mount."
        },
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Surface color; inherited by trigger, content and items."
        },
        {
          "name": "value",
          "type": "string | string[]",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Selected value(s)."
        },
        {
          "name": "open",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": true,
          "description": "Open state."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable the control."
        },
        {
          "name": "required",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Native form validation via the hidden input."
        },
        {
          "name": "name",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Form field name; renders hidden input when set."
        },
        {
          "name": "allowDeselect",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Allow clearing a single selection."
        },
        {
          "name": "loop",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Wrap keyboard navigation."
        },
        {
          "name": "scrollAlignment",
          "type": "'nearest' | 'center'",
          "control": "select",
          "options": ["nearest", "center"],
          "default": "nearest",
          "required": false,
          "bindable": false,
          "description": "Scroll alignment for the highlighted item."
        },
        {
          "name": "items",
          "type": "{ value: string; label: string; disabled?: boolean }[]",
          "control": "json",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Typeahead items for closed single select."
        },
        {
          "name": "autocomplete",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Autocomplete on the hidden input."
        }
      ]
    },
    {
      "part": "Select.Trigger",
      "props": [
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Remove the shadow from the trigger."
        }
      ]
    },
    {
      "part": "Select.Value",
      "props": [
        {
          "name": "placeholder",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Text shown when nothing is selected."
        }
      ]
    },
    {
      "part": "Select.Content",
      "props": [
        {
          "name": "side",
          "type": "'top' | 'bottom' | 'left' | 'right'",
          "control": "select",
          "options": ["top", "bottom", "left", "right"],
          "default": "bottom",
          "required": false,
          "bindable": false,
          "description": "Side of the trigger (Bits default)."
        },
        {
          "name": "sideOffset",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 32,
          "step": 1,
          "default": 4,
          "required": false,
          "bindable": false,
          "description": "Gap from the trigger, px."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Remove the shadow from the list."
        },
        {
          "name": "forceMount",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Keep mounted while closed."
        },
        {
          "name": "preventScroll",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Prevent page scroll while open."
        },
        {
          "name": "align",
          "type": "'start' | 'center' | 'end'",
          "control": "select",
          "options": ["start", "center", "end"],
          "default": "start",
          "required": false,
          "bindable": false,
          "description": "Alignment on the trigger edge (wrapper default start; overrides the forced value)."
        },
        {
          "name": "interactOutsideBehavior",
          "type": "'close' | 'ignore' | 'defer-otherwise-close' | 'defer-otherwise-ignore'",
          "control": "select",
          "options": ["close", "ignore", "defer-otherwise-close", "defer-otherwise-ignore"],
          "default": "close",
          "required": false,
          "bindable": false,
          "description": "What an outside pointer interaction does."
        },
        {
          "name": "escapeKeydownBehavior",
          "type": "'close' | 'ignore' | 'defer-otherwise-close' | 'defer-otherwise-ignore'",
          "control": "select",
          "options": ["close", "ignore", "defer-otherwise-close", "defer-otherwise-ignore"],
          "default": "close",
          "required": false,
          "bindable": false,
          "description": "What Escape does while open."
        }
      ]
    },
    {
      "part": "Select.Item",
      "props": [
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Item value."
        },
        {
          "name": "label",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Label used for display and typeahead; defaults to value."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable this option."
        }
      ]
    },
    {
      "part": "Select.GroupHeading",
      "props": []
    },
    {
      "part": "Select.Separator",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": "black",
          "required": false,
          "bindable": false,
          "description": "Separator color."
        },
        {
          "name": "decorative",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Hide the separator from assistive tech."
        },
        {
          "name": "orientation",
          "type": "'horizontal' | 'vertical'",
          "control": "select",
          "options": ["horizontal", "vertical"],
          "default": "horizontal",
          "required": false,
          "bindable": false,
          "description": "Separator direction."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "single",
      "props": {
        "Select.Root": { "type": "single", "color": "green" },
        "Select.Value": { "placeholder": "Pick a fruit" }
      }
    },
    {
      "name": "multiple",
      "props": { "Select.Root": { "type": "multiple", "color": "cyan" }, "Select.Value": { "placeholder": "Tags" } }
    }
  ],
  "slots": [
    { "name": "children", "part": "Select.Trigger", "sample": "Pick one" },
    { "name": "children", "part": "Select.Item", "sample": "Option" },
    { "name": "children", "part": "Select.GroupHeading", "sample": "Group" },
    { "name": "children", "part": "Select.Label", "sample": "Label" }
  ]
}
```
