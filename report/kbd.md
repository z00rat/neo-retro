---
name: kbd
title: Kbd
type: ui
category: utility
import: '#lib/components/ui/kbd/index.js'
source: src/lib/registry/ui/kbd/
underlying: []
---

# Kbd

## Overview

`Kbd` renders a keyboard key label (`<kbd>`) with the Neo-Retro border, surface color and small
type. `KbdGroup` joins several keys into a row, for shortcuts such as Ctrl + K.

Use `Kbd` for key names in help text, menus, tooltips, and input addons. Use `KbdGroup` for chords.
Use `Button` or `Badge` for clickable or status labels; `Kbd` is not interactive.

## Install

`bun x shadcn-svelte@latest add kbd`

Registry dependencies: none.
npm dependencies: none.

## Quick start

```svelte
<script lang="ts">
  import { Kbd, KbdGroup } from '#lib/components/ui/kbd/index.js';
</script>

<p>
  Press
  <KbdGroup>
    <Kbd color="white">Ctrl</Kbd>
    <Kbd color="white">K</Kbd>
  </KbdGroup>
  to search.
</p>
```

`Kbd.color` is required by the type. `KbdGroup` takes no color; each `Kbd` sets its own.

## Anatomy

```
KbdGroup.Root -> <kbd data-slot="kbd-group">   (a <kbd> wrapping other <kbd>)
  Kbd.Root    -> <kbd data-slot="kbd">
```

| part            | export names                | renders | required? |
| --------------- | --------------------------- | ------- | --------- |
| `Kbd.Root`      | `Root`, `Kbd` (alias)       | `<kbd>` | yes       |
| `KbdGroup.Root` | `Group`, `KbdGroup` (alias) | `<kbd>` | no        |

## Neo-Retro API

Exports: `Root`, `Group`, and aliases `Kbd`, `KbdGroup`.

No types, variants or functions are exported.

### Kbd.Root

Props type: `WithElementRef<HTMLAttributes<HTMLElement>> & { color: Color }`.

| prop              | type                               | default | required | bindable | what it does / why you would use it                                      |
| ----------------- | ---------------------------------- | ------- | -------- | -------- | ------------------------------------------------------------------------ |
| `ref`             | `HTMLElement \| null`              | `null`  | no       | yes      | The `<kbd>` (`bind:this`).                                               |
| `color`           | `Color` (see `$colors`)            | none    | **yes**  | no       | Sets `data-color` and `neoretro-clr` (surface and text).                 |
| `class`           | `string`                           | none    | no       | no       | Layout only. Merged after the base classes.                              |
| `children`        | `Snippet`                          | none    | no       | no       | The key label text or icon. Rendered with `{@render children?.()}`.      |
| (all other props) | `HTMLAttributes<HTMLElement>` keys | native  | no       | no       | Forwarded to `<kbd>`: `id`, `title`, `aria-*`, `data-*`, `style`, `on*`. |

Data attributes set: `data-slot="kbd"`, `data-color` (from `color`).

Fixed classes: `h-5 min-w-5 gap-1 rounded neoretro-border neoretro-clr px-1 text-xs font-medium pointer-events-none inline-flex w-fit items-center justify-center select-none`.
Icon sizing: `[&_svg:not([class*="size-"])]:size-3`.
Tooltip context: `in-data-[slot=tooltip-content]:bg-background in-data-[slot=tooltip-content]:text-foreground` (inside a tooltip whose content has `data-slot="tooltip-content"`, the key uses background and foreground instead of the color).

Snippets: `children` only.

### KbdGroup.Root

Props type: `WithElementRef<HTMLAttributes<HTMLElement>>`.

| prop              | type                               | default | required | bindable | what it does / why you would use it |
| ----------------- | ---------------------------------- | ------- | -------- | -------- | ----------------------------------- |
| `ref`             | `HTMLElement \| null`              | `null`  | no       | yes      | The group `<kbd>`.                  |
| `class`           | `string`                           | none    | no       | no       | Layout only.                        |
| `children`        | `Snippet`                          | none    | no       | no       | Usually several `Kbd`.              |
| (all other props) | `HTMLAttributes<HTMLElement>` keys | native  | no       | no       | Forwarded to `<kbd>`.               |

Data attributes set: `data-slot="kbd-group"`. Classes: `gap-1 inline-flex items-center`.
No `color`; each child `Kbd` sets its own.

## Underlying API (none)

Plain HTML `<kbd>`. The wrapper adds the classes, `data-slot`, `data-color` and `bind:this`, and hides
nothing. No Bits primitive is used.

Per MDN, `<kbd>` takes only the global attributes, so `title`, `id`, `aria-*`,
`role`, `hidden` and `style` are the attributes that matter. Its semantics come from nesting:

- A `<kbd>` inside a `<kbd>` is one key of a larger input, for example `<kbd><kbd>Ctrl</kbd>+<kbd>K</kbd></kbd>`. `KbdGroup` is the outer `<kbd>`, and each `Kbd` is an inner key, so the markup matches MDN's pattern.
- `<samp>` inside a `<kbd>` marks text the system shows (menu and button names). `<kbd>` inside `<samp>` marks echoed user input. The wrapper does not add either; put them in children if you need them.
- MDN notes that the browser's monospace default can be overridden with CSS, but user preferences may override that.

## Recipes

**Shortcut in help text**

```svelte
<p>Save with <KbdGroup><Kbd color="white">Ctrl</Kbd><Kbd color="white">S</Kbd></KbdGroup>.</p>
```

**Key in a menu item**

```svelte
<button class="flex w-full justify-between">
  <span>Copy</span>
  <Kbd color="white">Ctrl C</Kbd>
</button>
```

Use a single `Kbd` for "Ctrl C" text or split the keys into a `KbdGroup`.

**Icon key**

```svelte
<script lang="ts">
  import MinusIcon from '@lucide/svelte/icons/minus';
</script>

<Kbd color="yellow" title="Minus key">
  <MinusIcon />
</Kbd>
```

An icon-only key has no text for screen readers. Give it a `title`, or put the spoken name in visually hidden text inside the key (`<span class="sr-only">Minus key</span>`). Avoid relying on `aria-label` on the `<kbd>`: per ARIA in HTML, `kbd` maps to no role (generic), and naming a generic element is not reliable.

**Inside an input**

```svelte
<InputGroup>
  <InputGroupInput placeholder="Search" />
  <InputGroupAddon align="inline-end">
    <Kbd color="white">/</Kbd>
  </InputGroupAddon>
</InputGroup>
```

The addon rule `has-[>kbd]:me-[-0.35rem]` adjusts the spacing for a direct `kbd` child.

**Inside a tooltip** (the `data-slot="tooltip-content"` rule makes the key follow the tooltip surface)

```svelte
<!-- tooltip content element must carry data-slot="tooltip-content" -->
<Kbd color="white">Esc</Kbd>
```

**Decorative key that should be hidden from assistive tech**

```svelte
<Kbd color="white" aria-hidden="true">Tab</Kbd>
```

## Styling and theming

- Surface: `neoretro-clr` (background from `--clr`, text from `--on-clr`), set by `data-color` from `color`. Changing the theme changes keys.
- Border: `neoretro-border` (2px `border-border`). No shadow on keys.
- Size: `h-5 min-w-5`, text `text-xs font-medium`, padding `px-1`, corners `rounded`.
- Icons inside: `size-3`.
- Tooltip context switches to background and foreground.
- `pointer-events-none` on the key: it does not capture clicks (put click handlers on a parent).
- `class` is for layout and spacing only; do not override colors or borders.
- No animations.

## Accessibility and keyboard

- A `<kbd>` is the HTML element for keyboard input. The component adds no ARIA. The visible text is what assistive tech reads, so use spelled-out text or `aria-label` where an abbreviation is unclear (for example "Ctrl" versus "Control").
- Icon-only keys need a text alternative: a `title`, or visually hidden text inside the key. See the icon recipe for why `aria-label` on `<kbd>` is not the answer.
- `KbdGroup` renders a `<kbd>` containing `<kbd>` children. This is the nesting MDN describes for a key combination.
- `pointer-events-none` means the key cannot be clicked or focused. It is not interactive.
- Keyboard: none of its own.

## Pitfalls

- `color` is required on `Kbd` (type). Missing it leaves `data-color` absent, so `neoretro-clr` has no surface color to read.
- `KbdGroup` has no `color`; putting `color` on it passes an unknown attribute to `<kbd>` through `restProps`, which renders as `color="..."` on the element. Put color on the child `Kbd`s.
- `KbdGroup` renders a `<kbd>`, not a `<div>`. Do not place block content inside it.
- `Kbd` children are inline text. Long labels such as "Shift" need `min-w-5` (already set), but very long labels grow the key; use a `KbdGroup` split instead.
- Differences from shadcn-svelte: `color` required on `Kbd`; the tooltip-context classes are Neo-Retro additions (`in-data-[slot=tooltip-content]`).

## Playground spec

```json
{
  "component": "kbd",
  "events": [
    {
      "name": "onclick",
      "part": "Kbd.Root",
      "signature": "(event: MouseEvent & { currentTarget: EventTarget & HTMLElement }) => void"
    }
  ],
  "parts": [
    {
      "part": "Kbd.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Key surface color. Required by the type."
        },
        {
          "name": "title",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Native tooltip text on the key."
        },
        {
          "name": "aria-label",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Accessible name, used when the visible text is an icon."
        },
        {
          "name": "aria-hidden",
          "type": "'true' | undefined",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Hides the key from assistive tech when decorative."
        },
        {
          "name": "ref",
          "type": "HTMLElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Bound <kbd> element."
        }
      ]
    },
    {
      "part": "KbdGroup.Root",
      "props": [
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Layout classes only."
        }
      ]
    }
  ],
  "presets": [
    { "name": "single", "props": { "Kbd.Root": { "color": "white" } } },
    { "name": "yellow", "props": { "Kbd.Root": { "color": "yellow" } } }
  ],
  "slots": [
    { "name": "children", "part": "Kbd.Root", "sample": "K" },
    { "name": "children", "part": "KbdGroup.Root", "sample": "Ctrl K" }
  ]
}
```
