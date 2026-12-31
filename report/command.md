---
name: command
title: Command
type: ui
category: menus
import: '#lib/components/ui/command/index.js'
source: src/lib/registry/ui/command/
underlying: [bits-ui@2.24.4 Command, bits-ui@2.24.4 Dialog]
---

# Command

## Overview

A keyboard-first searchable list: a text input filters a set of items, groups and separators, and the user picks one with arrow keys and Enter. Items can be buttons (`Command.Item`) or links (`Command.LinkItem`). `CommandDialog` wraps it in a modal for a "command palette" (Cmd/Ctrl+K).

Use it for command palettes, search-and-jump, and large filterable lists. Use `select` for choosing one value from a small fixed list inside a form, `dropdown-menu` for context actions, and `combobox`-style patterns (not in this registry) when the input value itself is the result.

## Install

```sh
bun x shadcn-svelte@latest add command
```

Registry dependencies: `dialog` (used by `CommandDialog`). npm devDependencies (`registry.json`): `@lucide/svelte` (`search` icon in `CommandInput`). `bits-ui` comes in through the registry.

## Quick start

```svelte
<script lang="ts">
  import * as Command from '#lib/components/ui/command/index.js';
</script>

<Command.Root color="blue">
  <Command.Input placeholder="Search..." />
  <Command.List>
    <Command.Empty>No results.</Command.Empty>
    <Command.Group heading="Actions">
      <Command.Item value="new-file" onSelect={() => console.log('new file')}>
        New file
        <Command.Shortcut>Ctrl+N</Command.Shortcut>
      </Command.Item>
      <Command.Item value="open">Open</Command.Item>
    </Command.Group>
    <Command.Separator />
    <Command.Group heading="Go to">
      <Command.LinkItem value="docs" href="/docs">Docs</Command.LinkItem>
    </Command.Group>
  </Command.List>
</Command.Root>
```

`color` is required on `Command.Root` and `Command.Dialog`. `Command.Item` requires a stable `value` if its text can change (see Pitfalls).

## Anatomy

```
Command.Root            <div>  (color, shouldFilter, filter, value, api)
├── <label>             visually hidden label (Bits; from `label` prop)
├── Command.Input       wrapper <div data-slot="command-input-wrapper"> with search icon + <input>
└── Command.List        <div>  (aria-label "Suggestions..." by default; scrollable)
    ├── Command.Empty           (only when nothing matches)
    ├── Command.Loading         (progress indicator)
    ├── Command.Group           <div>  (heading optional)
    │   ├── heading             <div> (only when `heading` set)
    │   └── Command.Item        <div role="option">  |  Command.LinkItem <a role="option">
    └── Command.Separator       <div aria-hidden>

Command.Dialog          Dialog.Root + Dialog.Content (sr-only title and description) + Command.Root
Command.Shortcut        <span> (keyboard hint, Neo-Retro only)
```

| Part         | Export names (index.ts)         | Renders                                                         | Required?                        |
| ------------ | ------------------------------- | --------------------------------------------------------------- | -------------------------------- |
| Root         | `Root`, `Command`               | `<div>` (Bits `Command.Root`)                                   | `color`                          |
| Dialog       | `Dialog`, `CommandDialog`       | `Dialog.Root` + `Dialog.Content` + `Command.Root`               | `color`, `children`              |
| Input        | `Input`, `CommandInput`         | wrapper `<div>` + `<input>`                                     | no                               |
| List         | `List`, `CommandList`           | `<div>`                                                         | no                               |
| Viewport     | not exported                    | Bits viewport (not wrapped)                                     | n/a                              |
| Group        | `Group`, `CommandGroup`         | `<div>` (+ optional heading and GroupItems)                     | no                               |
| GroupHeading | not exported                    | Bits GroupHeading (used internally by Group when `heading` set) | n/a                              |
| GroupItems   | not exported                    | Bits GroupItems (used internally by Group)                      | n/a                              |
| Item         | `Item`, `CommandItem`           | `<div role="option">`                                           | no (`value` for stable identity) |
| LinkItem     | `LinkItem`, `CommandLinkItem`   | `<a role="option">`                                             | no                               |
| Empty        | `Empty`, `CommandEmpty`         | `<div>`                                                         | no                               |
| Loading      | `Loading`, `CommandLoading`     | `<div>`                                                         | no                               |
| Separator    | `Separator`, `CommandSeparator` | `<div aria-hidden>`                                             | no                               |
| Shortcut     | `Shortcut`, `CommandShortcut`   | `<span>` (plain, Neo-Retro)                                     | no                               |

Non-component exports: none (no functions, variants, types or stores). The root component file also exports the type `CommandRootApi`. The imperative methods are on the component instance (see Root).

## Neo-Retro API

### Root

| prop                      | type                                                             | default               | required | bindable | what it does                                                                              |
| ------------------------- | ---------------------------------------------------------------- | --------------------- | -------- | -------- | ----------------------------------------------------------------------------------------- |
| `color`                   | `Color`                                                          | none                  | yes      | no       | Surface color, provided to Input and Item through context.                                |
| `value`                   | `string`                                                         | `""`                  | no       | yes      | Selected item value.                                                                      |
| `onValueChange`           | `(value: string) => void`                                        | `noop`                | no       | no       | Called when the selected value changes.                                                   |
| `api`                     | `CommandRootApi \| null`                                         | `null`                | no       | yes      | Component instance (see imperative methods below). Typed as the Bits Root component type. |
| `ref`                     | `HTMLDivElement \| null`                                         | `null`                | no       | yes      | Root element.                                                                             |
| `shouldFilter`            | `boolean`                                                        | `true`                | no       | no       | Set `false` to disable built-in filtering (you render the filtered items).                |
| `filter`                  | `(value: string, search: string, keywords?: string[]) => number` | `computeCommandScore` | no       | no       | Score 0 to 1; 0 hides the item.                                                           |
| `label`                   | `string`                                                         | `""`                  | no       | no       | Visually hidden label for screen readers.                                                 |
| `loop`                    | `boolean`                                                        | `false`               | no       | no       | Wrap around at the ends when using arrow keys.                                            |
| `vimBindings`             | `boolean`                                                        | `true`                | no       | no       | Ctrl+n/j/p/k and Ctrl+l/h navigation.                                                     |
| `disablePointerSelection` | `boolean`                                                        | `false`               | no       | no       | Pointer movement does not change the selection.                                           |
| `disableInitialScroll`    | `boolean`                                                        | `false`               | no       | no       | Do not scroll to the first item on mount.                                                 |
| `columns`                 | `number \| null`                                                 | `null`                | no       | no       | Grid layout columns.                                                                      |
| `onStateChange`           | `(state: Readonly<CommandState>) => void`                        | `noop`                | no       | no       | Receives `search`, `value`, `filtered` (count, items map, groups set).                    |
| `class`                   | `string`                                                         | none                  | no       | no       | Merged with the built-in root classes (`cn`).                                             |
| `children`                | snippet                                                          | none                  | no       | no       | Input, List, etc.                                                                         |
| `child`                   | snippet `({ props })`                                            | none                  | no       | no       | Replaces the root `<div>`. The `label` element is still rendered before it.               |

Class merged: `rounded neoretro-shadow neoretro-clr flex size-full flex-col overflow-hidden`. Attributes: `data-slot="command"`, `data-color`. Pass-through: other `div` attributes.

Imperative methods (on the component instance, `bind:api` or `bind:this`):

- `getValidItems(): HTMLElement[]`: visible, non-disabled items.
- `updateSelectedToIndex(index: number): void`: selects the item at index (no-op if out of range).
- `updateSelectedByGroup(change: 1 | -1): void`: moves to the first item of the next or previous group.
- `updateSelectedByItem(change: number): void`: moves by one item (wraps when `loop`).

### Dialog

| prop                     | type                      | default                         | required | bindable | what it does                                                                                                             |
| ------------------------ | ------------------------- | ------------------------------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------ |
| `open`                   | `boolean`                 | `false`                         | no       | yes      | Dialog open state.                                                                                                       |
| `color`                  | `Color`                   | none                            | yes      | no       | Passed to `Dialog.Content` and `Command.Root`.                                                                           |
| `title`                  | `string`                  | `"Command Palette"`             | no       | no       | Visually hidden `Dialog.Title` (screen reader).                                                                          |
| `description`            | `string`                  | `"Search for a command to run"` | no       | no       | Visually hidden `Dialog.Description`.                                                                                    |
| `portalProps`            | `DialogPortalProps`       | none                            | no       | no       | Forwarded to `Dialog.Content` (`to`, `disabled`).                                                                        |
| `value`                  | `string`                  | `""`                            | no       | yes      | Forwarded to the inner Root.                                                                                             |
| `ref`                    | `HTMLDivElement \| null`  | `null`                          | no       | yes      | Inner Command root element.                                                                                              |
| `children`               | snippet                   | none                            | yes      | no       | Command contents (Input, List, ...). The type requires it.                                                               |
| `onOpenChange`           | `(open: boolean) => void` | none                            | no       | no       | Dialog Root callback (Bits `Dialog.Root`).                                                                               |
| other Dialog root props  |                           |                                 | no       |          | Spread to `Dialog.Root` (see Pitfalls).                                                                                  |
| other Command root props |                           |                                 | no       |          | Spread to the inner `Command.Root` (filter, shouldFilter, loop, label, ...).                                             |
| `class`                  | `string`                  | none                            | no       | no       | Merged (`cn`) into the inner `Command.Root` class, after the built-in selector classes. Does not style `Dialog.Content`. |

`Dialog.Content` gets `class="p-0 overflow-hidden"` and the `color`. The inner `Command.Root` gets a long built-in `class` string that adds sizing selectors for the child parts (`data-command-input` height, `data-command-item` padding, icon sizes), merged with your `class`. Dialog title and description are sr-only.

### Input

| prop                      | type                       | default | required | bindable | what it does                                                              |
| ------------------------- | -------------------------- | ------- | -------- | -------- | ------------------------------------------------------------------------- |
| `value`                   | `string`                   | `""`    | no       | yes      | Search query. Filters items when `shouldFilter` is true.                  |
| `autofocus`               | `boolean`                  | `false` | no       | no       | Focus on mount (Bits prop; passes through).                               |
| `ref`                     | `HTMLInputElement \| null` | `null`  | no       | yes      | The `<input>`.                                                            |
| `child`                   | snippet `({ props })`      | none    | no       | no       | Replaces the `<input>`. The wrapper `<div>` and search icon still render. |
| `placeholder`, `id`, etc. | `HTMLInputAttributes`      |         | no       | no       | Pass-through to `<input>`.                                                |

Wrapper: `<div data-slot="command-input-wrapper">` with `SearchIcon` (`size-4 shrink-0`) and the input. Input class: `rounded neoretro-clr disabled:neoretro-disable flex size-full border-none outline-none placeholder:text-current/50`, plus your `class`. Attributes: `data-slot="command-input"`, `data-color`. The wrapper class is fixed (`gap-2 px-4 h-10 flex shrink-0 items-center`); `class` on Input styles the `<input>`, not the wrapper.

### List

| prop                 | type                     | default                   | what it does                    |
| -------------------- | ------------------------ | ------------------------- | ------------------------------- |
| `aria-label`         | `string`                 | `"Suggestions..."` (Bits) | Accessible name of the listbox. |
| `ref`                | `HTMLDivElement \| null` | `null`                    | List element.                   |
| `child` / `children` | snippet                  | none                      | Render control.                 |

Class: `scroll-py-1 md:max-h-112.5 lg:max-h-150 max-h-75 overflow-x-hidden overflow-y-auto`. Set `tabindex={-1}` (fixed by the wrapper; consumer `tabindex` overrides because it is spread after).

### Group

| prop         | type                     | default                             | what it does                                                               |
| ------------ | ------------------------ | ----------------------------------- | -------------------------------------------------------------------------- |
| `heading`    | `string`                 | none                                | Neo-Retro: renders a heading `<div>` with `px-2 py-1.5 text-sm font-bold`. |
| `value`      | `string`                 | `heading` or generated `----bits-N` | Group identity.                                                            |
| `forceMount` | `boolean`                | `false`                             | Keep the group visible regardless of filtering.                            |
| `ref`        | `HTMLDivElement \| null` | `null`                              | Group element.                                                             |
| `children`   | snippet                  | none                                | Items.                                                                     |

Class: `p-2 overflow-hidden`. Attribute `data-command-group`. The heading is a Bits GroupHeading with `class` set by the wrapper; the Bits `GroupItems` wrapper is internal (not exported).

### Item

| prop                 | type                     | default                                    | required | bindable | what it does                                                                                       |
| -------------------- | ------------------------ | ------------------------------------------ | -------- | -------- | -------------------------------------------------------------------------------------------------- |
| `value`              | `string`                 | `""` (falls back to element `textContent`) | no       | no       | Unique value; used for filtering, ranking and selection. Give a stable value when text is dynamic. |
| `onSelect`           | `() => void`             | `noop`                                     | no       | no       | Called on click or Enter when highlighted.                                                         |
| `keywords`           | `string[]`               | `[]`                                       | no       | no       | Extra search terms.                                                                                |
| `disabled`           | `boolean`                | `false`                                    | no       | no       | Not selectable.                                                                                    |
| `forceMount`         | `boolean`                | `false`                                    | no       | no       | Always render regardless of filter.                                                                |
| `ref`                | `HTMLDivElement \| null` | `null`                                     | no       | yes      | The item element.                                                                                  |
| `child` / `children` | snippet                  | none                                       | no       | no       | Render control.                                                                                    |

Color: `data-hover-color` from context. Class: `neoretro-focus gap-2 rounded neoretro-hover px-2 py-1.5 text-sm data-disabled:neoretro-disable`, `select-none`, icons `size-4`. Attributes Bits sets: `role="option"`, `aria-selected`, `aria-disabled`, `data-selected`, `data-disabled`, `data-value`, `data-group`, `data-command-item`.

### LinkItem

Same props as Item. Renders `<a>`; `href` and other anchor attributes pass through (typed via `BitsPrimitiveAnchorAttributes`). Adds class `neoretro-link` (wavy decoration, underline on hover, `underline-offset-2`). Attribute `data-slot="command-item"`.

### Empty

| prop         | type      | default | what it does                  |
| ------------ | --------- | ------- | ----------------------------- |
| `forceMount` | `boolean` | `false` | Render even when items match. |

Renders only when no items match the non-empty search (Bits `shouldRender`). Class: `py-4 text-sm text-center`.

### Loading

| prop       | type     | default | what it does                        |
| ---------- | -------- | ------- | ----------------------------------- |
| `progress` | `number` | `0`     | Progress 0 to 100 (Bits attribute). |

Renders a `<div>` with `role="progressbar"`, `aria-valuemin` 0, `aria-valuemax` 100, `aria-valuenow` set from `progress`, and `aria-label="Loading..."` (Bits). No default Neo-Retro class. Use it inside `Command.List` for async sources. Its visual is entirely yours. The `children` snippet is rendered inside it.

### Separator

| prop         | type      | default | what it does               |
| ------------ | --------- | ------- | -------------------------- |
| `forceMount` | `boolean` | `false` | Render even when filtered. |

Class: `-mx-1 my-1 bg-border h-0.5`. Uses `bg-border` (not `neoretro-border`), so it is a thin filled bar.

### Shortcut

A plain `<span>` with `HTMLAttributes<HTMLSpanElement>`. Class `text-xs tracking-widest ml-auto`. Not a Bits part.

## Underlying API (bits-ui 2.24.4 Command, Dialog)

Reference: https://bits-ui.com/docs/components/command/llms.txt.

Bits parts: Root, Empty, Group, GroupHeading, GroupItems, Input, Item, LinkItem, List, Viewport, Loading, Separator. The wrapper exposes all except GroupHeading, GroupItems and Viewport as standalone exports (GroupHeading and GroupItems are used internally by Group).

**Root** (`CommandRootProps`)

- `label` (default `""`): rendered as a visually hidden `<label>` (`srOnlyStyles`) before the Root content.
- `shouldFilter` (default `true`), `filter` (default `computeCommandScore`), `loop` (default `false`), `vimBindings` (default `true`), `disablePointerSelection` (default `false`), `disableInitialScroll` (default `false`), `columns` (default `null`), `onStateChange`, `value` (bindable, default `""`), `onValueChange` (called only when the value changes), `ref`, `child`, `children`.
- Attributes: `id`, `data-command-root`, `data-color` (wrapper), `role="application"`.
- Methods: `getValidItems()`, `updateSelectedToIndex(index)`, `updateSelectedByGroup(change)`, `updateSelectedByItem(change)`. Exposed on the instance.

**Input**: `value` (bindable, `""`), `autofocus` (default `false`), `id`, `ref`, `child`, plus `HTMLInputAttributes`. Bits renders `<input>` with `bind:value`. Attributes: `data-command-input`, `role="combobox"`, `aria-autocomplete="list"`, `aria-expanded="true"`, `aria-controls` (viewport id), `aria-labelledby` (root label id), `aria-activedescendant` (highlighted item id).

**List**: `ref`, `child`, `children`; default `aria-label` `"Suggestions..."`. Attribute `data-command-list`. CSS variable `--bits-command-list-height` is written by Viewport.

**Viewport**: `ref`, `child`, `children`. Measures the list height into `--bits-command-list-height`. Not wrapped; the Neo-Retro `List` is the scroll element.

**Group**: `value` (wrapper supplies `heading`/generated), `forceMount` (default `false`), `ref`, `child`, `children`. Renders `GroupHeading` and `GroupItems` internally. Attributes: `data-command-group`, `data-value`, `role="group"`, `aria-labelledby` (heading id, when a heading exists).

**GroupHeading**: `ref`, `child`, `children`. Attribute `data-command-group-heading`.

**GroupItems**: `ref`, `child`, `children`. Wrapped in `<div style="display: contents;">`. Attribute `data-command-group-items`.

**Item**: `value` (default `""`; falls back to `textContent.trim()`), `disabled` (false), `onSelect` (`() => void`), `keywords` (`string[]`, default `[]`), `forceMount` (false), `ref`, `child`, `children`. Attributes: `id`, `role="option"`, `aria-disabled`, `aria-selected`, `data-value`, `data-group`, `data-selected`, `data-disabled`, `data-command-item`. Each item is wrapped in `<div style="display: contents;" data-item-wrapper data-value=...>`. Events: `onclick` selects and calls `onSelect`; `onpointermove` selects unless `disablePointerSelection`.

**LinkItem**: same props as Item, renders `<a>`. Attribute `data-command-item`.

**Empty**: `forceMount` (false), `ref`, `child`, `children`. Attribute `data-command-empty`. Renders when there are no visible items and search is non-empty.

**Loading**: `progress` (number, default `0`), `ref`, `child`, `children`. Attributes `data-command-loading`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-label`.

**Separator**: `forceMount` (false), `ref`, `child`, `children`. Attributes `data-command-separator`, `aria-hidden="true"`. Rendered only when `forceMount` or no search is active (Bits `shouldRender`).

**Dialog**: the wrapper uses `Dialog.Root` with `bind:open`, `Dialog.Content`, `Dialog.Header`, `Dialog.Title`, `Dialog.Description` from the registry's own dialog. Bits `Dialog.Root` props pass through (`open`, `onOpenChange`, `onOpenChangeComplete`, and others).

**Keyboard**: ArrowDown/ArrowUp (and ArrowRight/ArrowLeft for grid when `columns` is set), Home/End, Enter (selects highlighted item). With `vimBindings`: Ctrl+n / Ctrl+j (down), Ctrl+p / Ctrl+k (up), Ctrl+l (right), Ctrl+h (left). Escape handling is not in the Command root; the Dialog handles Escape.

## Recipes

**Command palette (Cmd/Ctrl+K)**

```svelte
<script lang="ts">
  import * as Command from '#lib/components/ui/command/index.js';

  let open = $state(false);
</script>

<svelte:window
  onkeydown={(e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      open = !open;
    }
  }}
/>

<Command.Dialog bind:open color="blue">
  <Command.Input placeholder="Type a command..." />
  <Command.List>
    <Command.Empty>No results.</Command.Empty>
    <Command.Item value="theme" onSelect={() => (open = false)}>Toggle theme</Command.Item>
  </Command.List>
</Command.Dialog>
```

**Controlled selected value**

```svelte
<script lang="ts">
  let selected = $state('');
</script>

<Command.Root color="blue" bind:value={selected} onValueChange={(v) => console.log(v)}>...</Command.Root>
```

**Keywords for better matching**

```svelte
<Command.Item value="settings" keywords={['preferences', 'config']}>Settings</Command.Item>
```

**Custom filter**

```svelte
<Command.Root color="blue" filter={(value, search) => (value.startsWith(search) ? 1 : 0)}>...</Command.Root>
```

**Manual filtering (you own the list)**

```svelte
<script lang="ts">
  let query = $state('');
  const rows = ['Apple', 'Banana', 'Cherry'];
  const shown = $derived(rows.filter((r) => r.toLowerCase().includes(query.toLowerCase())));
</script>

<Command.Root color="blue" shouldFilter={false}>
  <Command.Input bind:value={query} />
  <Command.List>
    {#each shown as row (row)}
      <Command.Item value={row}>{row}</Command.Item>
    {/each}
  </Command.List>
</Command.Root>
```

**Async loading indicator**

```svelte
<Command.List>
  <Command.Loading {progress}>Loading...</Command.Loading>
</Command.List>
```

**Links inside the palette**

```svelte
<Command.LinkItem value="docs" href="/docs">Docs</Command.LinkItem>
```

**Grid layout** — `<Command.Root color="blue" columns={4}>` switches keyboard navigation to a grid (ArrowLeft/ArrowRight, or Ctrl+h/l with vim bindings). Style cells through `class` on `Command.Item`. `disableInitialScroll` stops the first item from scrolling into view on mount.

**Nested views with Backspace to go back** — keep a stack of views and render the list from the top one. Pressing Backspace on an empty input pops the stack. Set `disableInitialScroll` when views change the list.

**Extend the default score** — import `computeCommandScore` from `bits-ui` (the wrapper does not re-export it):

```svelte
<script lang="ts">
  import { computeCommandScore } from 'bits-ui';

  const filter = (value: string, search: string, keywords?: string[]) => computeCommandScore(value, search, keywords);
</script>

<Command.Root color="blue" {filter}>...</Command.Root>
```

**Jump to the last item** — with `bind:api` (the Bits instance), call `api.getValidItems()` and `api.updateSelectedToIndex(items.length - 1)`.

**Imperative selection**

```svelte
<script lang="ts">
  import type { ComponentProps } from 'svelte';

  let api = $state<unknown>(null);
</script>

<Command.Root color="blue" bind:api>...</Command.Root>
<button onclick={() => (api as { updateSelectedByItem: (n: number) => void })?.updateSelectedByItem(1)}>Next</button>
```

Typing of `api` is weak (see Pitfalls); cast as shown.

**Disabled item** — `<Command.Item value="x" disabled>Locked</Command.Item>`.

**Shortcut hint** — `<Command.Item value="save">Save <Command.Shortcut>Ctrl+S</Command.Shortcut></Command.Item>`.

## Styling and theming

- `color` (Root and Dialog) sets `data-color` on the root and input, and `data-hover-color` on items and links. Colors come from `neoretro-clr` and `neoretro-hover`.
- Root shadow: `neoretro-shadow` is applied by the Root. The Root has no `noShadow` prop; use your own wrapper to change it. Dialog content has no shadow override.
- Borders: the Command root has no border class; Dialog content uses its own `neoretro-border`.
- Input: `placeholder:text-current/50` on the placeholder; `class` on `Command.Input` styles the `<input>`.
- Item: `neoretro-focus` (focus ring), `neoretro-hover` (highlight), `neoretro-link` on LinkItem.
- Separator uses `bg-border`, not `neoretro-border`.
- Class props on parts merge via `cn`. On `Command.Dialog`, `class` goes to the inner `Command.Root`, not the dialog panel (see Pitfalls).
- Animation: none defined on Command. Dialog open/close animates via the Dialog wrapper.

## Accessibility and keyboard

- Root: the visually hidden `<label>` (from `label`) names the combobox-like list; set `label` when you have no visible heading.
- Input: `autocomplete`, `aria-controls` and `aria-activedescendant` are wired by Bits (`aria-activedescendant` tracks the highlighted item, focus stays in the input).
- List: `aria-label` defaults to `"Suggestions..."`. Override it for a meaningful name.
- Items: `role="option"`, `aria-selected`, `aria-disabled`. Groups get `role="group"` and `aria-labelledby` pointing at the heading (Bits).
- Loading: `role="progressbar"` with min, max and now values (Bits).
- Dialog: title and description are visually hidden; override with `title`/`description` for real text.
- Keys: see Underlying API. Escape closes the dialog. Ctrl+n/j/p/k work only when `vimBindings` is true.
- The user must supply: a visible or `label` name; an empty-state message; focus management when the palette opens (`autofocus` on `Command.Input` focuses it on mount).

## Pitfalls

- `Command.Dialog` `class` goes to the inner `Command.Root`, merged after the built-in selector classes (input height, item padding, icon sizes). It does not reach the dialog panel. To restyle the panel, use your own wrapper.
- The dialog spreads the same `restProps` into both `Dialog.Root` and `Command.Root`, so Command props (`filter`, `loop`, `label`, `shouldFilter`) also reach `Dialog.Root` and Dialog props (`onOpenChange`) reach `Command.Root`. Both ignore what they do not use. Harmless, but type-unsafe.
- `Command.Item` without `value` uses `textContent`. If the text changes (counts, translation), filtering and selection use the new text and selection can jump. Give a stable `value`.
- Groups without `value` or `heading` get a fallback value from `useId()`, which is a global counter . Each re-run of the template expression yields a new value, so pass an explicit `value` on groups whose identity matters.
- Typing of `api`: it is typed as `CommandRootApi` (the Bits Root component type), while the value is the component instance with the four methods. The project types may not match. Cast at the call site (see recipe).
- `Command.Input` `child`: the wrapper `<div>` and search icon still render.
- `Command.List` `tabindex={-1}` is fixed by the wrapper; a consumer `tabindex` overrides it.
- `Command.Empty` shows only when a search is non-empty and nothing matches. For an always-visible empty state, use `forceMount`.
- `Command.Separator` renders only when there is no active search (unless `forceMount`).
- `Command.LinkItem` types include anchor attributes (`href`, `target`, ...) from Bits, so `href` is accepted and passed to the `<a>`.
- Differences from shadcn-svelte: this wrapper requires `color`; adds `Command.Dialog` `color`, `title`, `description`; includes `Command.Loading` and `Command.Shortcut`; no `Command.Viewport`.

## Playground spec

```json
{
  "component": "command",
  "events": [
    { "name": "onValueChange", "part": "Command.Root", "signature": "(value: string) => void" },
    { "name": "onStateChange", "part": "Command.Root", "signature": "(state: Readonly<CommandState>) => void" },
    { "name": "onSelect", "part": "Command.Item", "signature": "() => void" },
    { "name": "onOpenChange", "part": "Command.Dialog", "signature": "(open: boolean) => void" }
  ],
  "parts": [
    {
      "part": "Command.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Surface color; inherited by input and items."
        },
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": "",
          "required": false,
          "bindable": true,
          "description": "Selected item value."
        },
        {
          "name": "label",
          "type": "string",
          "control": "text",
          "default": "",
          "required": false,
          "bindable": false,
          "description": "Visually hidden label for screen readers."
        },
        {
          "name": "shouldFilter",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Built-in filtering on or off."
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
          "name": "vimBindings",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Ctrl+n/j/p/k navigation."
        },
        {
          "name": "disablePointerSelection",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Ignore pointer movement for selection."
        },
        {
          "name": "disableInitialScroll",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Skip scrolling to the first item on mount."
        },
        {
          "name": "columns",
          "type": "number | null",
          "control": "number",
          "min": 1,
          "max": 6,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Grid columns."
        }
      ]
    },
    {
      "part": "Command.Dialog",
      "props": [
        {
          "name": "open",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": true,
          "description": "Dialog open state."
        },
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Dialog and command color."
        },
        {
          "name": "title",
          "type": "string",
          "control": "text",
          "default": "Command Palette",
          "required": false,
          "bindable": false,
          "description": "Visually hidden dialog title."
        },
        {
          "name": "description",
          "type": "string",
          "control": "text",
          "default": "Search for a command to run",
          "required": false,
          "bindable": false,
          "description": "Visually hidden dialog description."
        }
      ]
    },
    {
      "part": "Command.Input",
      "props": [
        {
          "name": "placeholder",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Input placeholder."
        },
        {
          "name": "autofocus",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Focus on mount."
        },
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": "",
          "required": false,
          "bindable": true,
          "description": "Search query."
        }
      ]
    },
    {
      "part": "Command.List",
      "props": [
        {
          "name": "aria-label",
          "type": "string",
          "control": "text",
          "default": "Suggestions...",
          "required": false,
          "bindable": false,
          "description": "Accessible name of the list."
        }
      ]
    },
    {
      "part": "Command.Group",
      "props": [
        {
          "name": "heading",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Group heading text."
        },
        {
          "name": "forceMount",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Keep visible regardless of filter."
        }
      ]
    },
    {
      "part": "Command.Item",
      "props": [
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Stable value for filtering and selection."
        },
        {
          "name": "keywords",
          "type": "string[]",
          "control": "json",
          "default": [],
          "required": false,
          "bindable": false,
          "description": "Extra search terms."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable selection."
        },
        {
          "name": "forceMount",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Always render."
        }
      ]
    },
    {
      "part": "Command.LinkItem",
      "props": [
        {
          "name": "href",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Link target (anchor attribute)."
        }
      ]
    },
    {
      "part": "Command.Empty",
      "props": [
        {
          "name": "forceMount",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Render even when items match."
        }
      ]
    },
    {
      "part": "Command.Loading",
      "props": [
        {
          "name": "progress",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 100,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Loading progress 0 to 100."
        }
      ]
    },
    {
      "part": "Command.Separator",
      "props": [
        {
          "name": "forceMount",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Render even while searching."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": { "Command.Root": { "color": "blue" }, "Command.Input": { "placeholder": "Search..." } }
    },
    {
      "name": "palette",
      "props": {
        "Command.Dialog": { "color": "blue", "title": "Command Palette" },
        "Command.Input": { "placeholder": "Type a command..." }
      }
    }
  ],
  "slots": [
    { "name": "children", "part": "Command.Root", "sample": "Command contents" },
    { "name": "children", "part": "Command.Item", "sample": "Item" },
    { "name": "children", "part": "Command.Group", "sample": "Group items" },
    { "name": "children", "part": "Command.Shortcut", "sample": "Ctrl+K" }
  ]
}
```
