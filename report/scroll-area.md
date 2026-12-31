---
name: scroll-area
title: Scroll Area
type: ui
category: layout
import: '#lib/components/ui/scroll-area/index.js'
source: src/lib/registry/ui/scroll-area/
underlying: [bits-ui@2.24.4 ScrollArea]
---

# Scroll Area

## Overview

A box with a fixed size whose content scrolls, with a styled scrollbar in place of the browser's own. The native scrollbars are hidden by bits; the visible bar is a Neo-Retro `Scrollbar` with a `Thumb`.

Use it for a bounded panel: a long list, a code excerpt, a sidebar. Use the native scroll (a plain `overflow-auto` element) when the browser's scrollbar is what you want, or inside text you do not style. Use `Scroll Area` with `orientation="both"` for a wide grid.

## Install

`bun x shadcn-svelte@latest add scroll-area`

Registry dependencies: none. npm dependencies: `bits-ui` (project dependency).

## Quick start

```svelte
<script lang="ts">
  import * as ScrollArea from '#lib/components/ui/scroll-area/index.js';
</script>

<ScrollArea.Root class="h-72 w-48">
  <div class="p-4">
    {#each Array.from({ length: 50 }, (_, i) => i + 1) as n (n)}
      <p class="text-sm">Item {n}</p>
    {/each}
  </div>
</ScrollArea.Root>
```

The root needs a height (`h-72` here). Without a height the box grows with its content and never scrolls.

## Anatomy

```
ScrollArea.Root          (div, data-slot="scroll-area", data-color, data-scroll-area-root)
├── ScrollArea.Viewport  (div, data-slot="scroll-area-viewport")        the scrolling box
│   └── your content
├── ScrollArea.Scrollbar (div, data-slot="scroll-area-scrollbar")      vertical (default)
│   └── ScrollArea.Thumb (div, data-slot="scroll-area-thumb")          added by the wrapper
├── ScrollArea.Scrollbar (horizontal, when orientation is horizontal or both)
└── ScrollArea.Corner    (bits corner, between the two bars)
```

| part      | export names (index.ts)            | renders                                         | required?                           |
| --------- | ---------------------------------- | ----------------------------------------------- | ----------------------------------- |
| Root      | `Root`, `ScrollArea`               | `div` (bits ScrollArea.Root)                    | no                                  |
| Scrollbar | `Scrollbar`, `ScrollAreaScrollbar` | `div` (bits ScrollArea.Scrollbar), with a Thumb | rendered by Root from `orientation` |

`index.ts` exports `Root`/`ScrollArea` and `Scrollbar`/`ScrollAreaScrollbar`. Root already renders its scrollbars from `orientation`, so you rarely need `Scrollbar` yourself. The Viewport, Thumb and Corner are not exported; use the `viewportRef` binding to reach the viewport.

## Neo-Retro API

### ScrollArea.Root

Prop type: bits `ScrollAreaRootProps` minus `child`, plus the wrapper's props.

| prop                   | type                                        | default          | required | bindable | what it does / why you would use it                                                                                   |
| ---------------------- | ------------------------------------------- | ---------------- | -------- | -------- | --------------------------------------------------------------------------------------------------------------------- |
| `orientation`          | `'vertical' \| 'horizontal' \| 'both'`      | `'vertical'`     | no       | no       | Which bars to render. `both` renders both and the corner. This is the wrapper's prop, not a bits one.                 |
| `type`                 | `'hover' \| 'scroll' \| 'auto' \| 'always'` | `'hover'` (bits) | no       | no       | When bars show. See Recipes. Passed through to bits.                                                                  |
| `scrollHideDelay`      | `number`                                    | `600` (bits)     | no       | no       | Milliseconds before a `hover` or `scroll` bar hides. Passed through to bits.                                          |
| `dir`                  | `'ltr' \| 'rtl'`                            | config value     | no       | no       | Reading direction. Passed through to bits.                                                                            |
| `color`                | `Color`                                     | none             | no       | no       | Colour for the border and the viewport's `neoretro-clr`. Becomes `data-color` on the root. Does not colour the thumb. |
| `scrollbarXClasses`    | `string`                                    | `''`             | no       | no       | Extra classes for the horizontal scrollbar (merged with `cn()`).                                                      |
| `scrollbarYClasses`    | `string`                                    | `''`             | no       | no       | Extra classes for the vertical scrollbar (merged with `cn()`).                                                        |
| `ref`                  | `HTMLDivElement \| null`                    | `null`           | no       | yes      | The root element.                                                                                                     |
| `viewportRef`          | `HTMLElement \| null`                       | `null`           | no       | yes      | The viewport element, for `scrollTo`, `scrollTop` and similar.                                                        |
| `id`                   | `string`                                    | generated        | no       | no       | Root id.                                                                                                              |
| `children`             | `Snippet`                                   | none             | no       | no       | Your scrollable content. Goes inside the viewport.                                                                    |
| `class`                | `string`                                    | none             | no       | no       | Merged with `neoretro-border rounded`. Give it the size (`h-*`, `w-*`).                                               |
| other `div` attributes | native                                      | none             | no       | no       | Spread onto the root.                                                                                                 |

Root classes: `neoretro-border rounded`, plus `data-slot="scroll-area"` and `data-color` when `color` is set. Bits adds `position: relative` and two CSS variables for the corner: `--bits-scroll-area-corner-width` and `--bits-scroll-area-corner-height`.

Data attributes set by bits on the root: `data-scroll-area-root`.

### Viewport (inside Root)

The wrapper renders it with `data-slot="scroll-area-viewport"` and the classes `neoretro-focus neoretro-clr rounded size-full transition-[color,box-shadow]`. It takes the children. Its inline `overflow-x` and `overflow-y` come from bits: `scroll` on each axis with a bar, `hidden` on axes without one.

The viewport is the scrolling element. Set `viewportRef` to reach it:

```svelte
let viewport: HTMLElement | null = $state(null);
<ScrollArea.Root bind:viewportRef={viewport}>...</ScrollArea.Root>
```

### Scrollbar (rendered by Root)

Exported, but Root already renders it. Root renders one per axis from `orientation` and passes only `class` (`scrollbarYClasses` or `scrollbarXClasses`).

| part       | classes                                                                                         | data attributes                                                                                                            |
| ---------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| vertical   | `flex touch-none p-px transition-colors select-none w-3 h-full border-l border-l-transparent`   | `data-slot="scroll-area-scrollbar"`, `data-orientation="vertical"`, `data-state` and `data-scroll-area-scrollbar-y` (bits) |
| horizontal | `flex touch-none p-px transition-colors select-none h-3 flex-col border-t border-t-transparent` | `data-orientation="horizontal"`, `data-scroll-area-scrollbar-x` (bits)                                                     |

The Thumb inside it: `data-slot="scroll-area-thumb"`, classes `rounded bg-foreground relative flex-1`, `data-scroll-area-thumb-x` or `-y`, `data-state` (bits). The thumb is not configurable from the wrapper: no thumb class prop.

## Underlying API (bits-ui 2.24.4 ScrollArea)

### ScrollArea.Root

| prop              | type                                        | default         | wrapper                    | note |
| ----------------- | ------------------------------------------- | --------------- | -------------------------- | ---- |
| `type`            | `'hover' \| 'scroll' \| 'auto' \| 'always'` | `'hover'`       | passed through `restProps` |      |
| `scrollHideDelay` | `number`                                    | `600`           | passed through `restProps` |      |
| `dir`             | `'ltr' \| 'rtl'`                            | config-resolved | passed through `restProps` |      |
| `ref` (bindable)  | `HTMLDivElement`                            | `null`          | passed (`bind:ref`)        |      |
| `id`              | `string`                                    | generated       | passed                     |      |
| `child`           | `Snippet`                                   | none            | removed from the type      |      |
| `children`        | `Snippet`                                   | none            | passed                     |      |

Data attribute: `data-scroll-area-root` (bits). Style: `position: relative` plus `--bits-scroll-area-corner-height` and `--bits-scroll-area-corner-width`.

Overflow is not set on the root; it lives on the viewport.

### ScrollArea.Viewport

| prop             | type             | wrapper                  | note                                |
| ---------------- | ---------------- | ------------------------ | ----------------------------------- |
| `ref` (bindable) | `HTMLDivElement` | `bind:ref={viewportRef}` | Typed `HTMLElement` in the wrapper. |
| `children`       | `Snippet`        | passed                   |                                     |

Data attribute: `data-scroll-area-viewport`. Inline `overflowX` / `overflowY` (see above). Bits adds a `data-scroll-area-content` wrapper around the children, with `style: min-width: fit-content` when a horizontal bar is active. The wrapper does not add that element; bits' Viewport `children` render through it.

Global CSS from bits: `[data-scroll-area-viewport]` gets `scrollbar-width: none`, `-ms-overflow-style: none` and hides `::-webkit-scrollbar`, so the browser bar is hidden. The same CSS gives the viewport `display: flex; flex-direction: column; align-items: stretch`, and `[data-scroll-area-content] { flex-grow: 1 }`.

### ScrollArea.Scrollbar

| prop                 | type                         | default                     | wrapper                              | note                                                         |
| -------------------- | ---------------------------- | --------------------------- | ------------------------------------ | ------------------------------------------------------------ |
| `orientation`        | `'horizontal' \| 'vertical'` | none (required in the type) | passed by Root                       |                                                              |
| `forceMount`         | `boolean`                    | `false`                     | passed through `restProps`           | Honoured by the `hover` variant. Only use it for animations. |
| `ref` (bindable)     | `HTMLDivElement`             | `null`                      | passed                               |                                                              |
| `child` / `children` | `Snippet`                    | none                        | `children` rendered before the Thumb |                                                              |

Data attributes (bits): `data-state` (`visible` / `hidden`), `data-scroll-area-scrollbar-x` (horizontal) or `-y` (vertical).

The bits `type` decides which variant renders: `hover` (shown on hover), `scroll` (shown on scroll), `auto` (shown when overflowing), `always` (always shown). The variant comes from the root's `type`, not from a prop on the bar.

### ScrollArea.Thumb

| prop             | type             | wrapper     | note |
| ---------------- | ---------------- | ----------- | ---- |
| `forceMount`     | `boolean`        | not exposed |      |
| `ref` (bindable) | `HTMLDivElement` | not exposed |      |

Data attributes: `data-state`, `data-scroll-area-thumb-x` / `-y`. Bits sets its `transform` on the element while dragging or scrolling.

### ScrollArea.Corner

Not a separate part; Root always renders it after the bars. It fills the gap where a vertical and a horizontal bar meet, sized by `--bits-scroll-area-corner-width` and `--bits-scroll-area-corner-height`. Data attribute: `data-scroll-area-corner`.

## Recipes

Show bars all the time (a panel the user must notice):

```svelte
<ScrollArea.Root type="always" class="h-72 w-48">
  <div class="p-4">...</div>
</ScrollArea.Root>
```

Show bars while scrolling (macOS-like), with a short hide delay:

```svelte
<ScrollArea.Root type="scroll" scrollHideDelay={300} class="h-72 w-48">...</ScrollArea.Root>
```

Browser-like bars that stay while content overflows:

```svelte
<ScrollArea.Root type="auto" class="h-72 w-48">...</ScrollArea.Root>
```

Wide content with both bars (a grid or a code block):

```svelte
<ScrollArea.Root orientation="both" class="h-72 w-full">
  <div class="p-4 w-[60rem]">...</div>
</ScrollArea.Root>
```

Horizontal list:

```svelte
<ScrollArea.Root orientation="horizontal" class="w-full">
  <div class="gap-4 p-4 flex whitespace-nowrap">...</div>
</ScrollArea.Root>
```

Scroll to the bottom from code, for a log view:

```svelte
<script lang="ts">
  import * as ScrollArea from '#lib/components/ui/scroll-area/index.js';

  let viewport: HTMLElement | null = $state(null);
  const scrollToEnd = () => viewport?.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
</script>

<ScrollArea.Root bind:viewportRef={viewport} class="h-48 w-full">
  <pre class="p-4 text-xs">...</pre>
</ScrollArea.Root>
<button onclick={scrollToEnd}>Latest</button>
```

Thinner or coloured bars, with the classes the wrapper accepts (these are layout-only overrides; do not restyle the colour with them):

```svelte
<ScrollArea.Root scrollbarYClasses="w-2" scrollbarXClasses="h-2" class="h-72 w-48">...</ScrollArea.Root>
```

Coloured frame (the colour follows the theme):

```svelte
<ScrollArea.Root color="blue" class="h-72 w-48">...</ScrollArea.Root>
```

Animated scrollbar with a Svelte transition, using `forceMount` on the bits Scrollbar. This only works through a custom component that renders the bits Scrollbar itself; the wrapper's Scrollbar is internal. Use the Bits Scrollbar directly for this.

## Styling and theming

- `color` changes the border and the viewport colour (`neoretro-clr`) through `data-color`. The thumb is always `bg-foreground`.
- The thumb is `bg-foreground` and cannot be recoloured through the wrapper.
- The scrollbar width is `w-3` (vertical) or `h-3` (horizontal) by default. Override it with `scrollbarYClasses` / `scrollbarXClasses`; `tailwind-merge` replaces the conflicting default class (for example `w-2` replaces `w-3`).
- The corner is `--bits-scroll-area-corner-*` sized and needs no styling.
- Rounded corners: the root and the viewport are `rounded`; the root's `neoretro-border` draws the frame.

## Accessibility and keyboard

- Native scrollbars are hidden by bits, so the custom bars are the only visible ones. Pointer, wheel and touch scrolling work without any extra setup.
- The viewport has no `tabindex` from bits and the wrapper adds none, so keyboard scrolling depends on the browser making the scroller focusable. The `neoretro-focus` class on the viewport only shows a ring if the viewport gets focus; set `viewport.tabIndex = 0` through `viewportRef` if you need it reliably.
- The bars are decorative from the screen reader's view; they have no role. Give the scrollable region a name (`aria-label` on the root, or `role="region"` with a label) when the content matters.
- `type="hover"` hides the bars until the pointer moves over the area. A mouse-free user does not see them; use `type="always"` or `auto` for panels that must advertise scrolling.

## Pitfalls

- **Height is required.** The root needs a height in `class` (`h-*`) or a parent with a height. Without one the viewport grows to the content and never scrolls.
- **`orientation` defaults to `vertical`.** A horizontal-only list needs `orientation="horizontal"`; a grid needs `both`.
- **The thumb ignores `color`.** `color` cascades to the viewport only. The thumb stays `bg-foreground`.
- **`scrollbarYClasses` / `scrollbarXClasses` default to `''`.** They merge with the scrollbar's base classes through `cn()`, so a conflicting class such as `w-2` replaces the default `w-3`.
- **`viewportRef` is typed `HTMLElement | null`**, but the bits viewport is a `div`. The value is correct at runtime.
- **The `Scrollbar` and `Thumb` are internal.** You cannot pass `forceMount`, a thumb class or a thumb ref through the wrapper. Use Bits directly for those.
- **Hover is the default `type`.** Bars are hidden until hovered, which is hard to discover without a mouse. Use `type="always"` for panels a user must notice.
- **Overflow is on the viewport.** The root does not set overflow, and the wrapper's root class does not change that.
- **The viewport is a flex column.** Bits' CSS makes `[data-scroll-area-viewport]` a `display: flex` column with `align-items: stretch`, and the content wrapper grows to fill it.
- The `color`, `scrollbarXClasses`, `scrollbarYClasses` and `viewportRef` props are specific to this registry.

## Playground spec

```json
{
  "component": "scroll-area",
  "events": [],
  "parts": [
    {
      "part": "ScrollArea.Root",
      "props": [
        {
          "name": "orientation",
          "type": "'vertical' | 'horizontal' | 'both'",
          "control": "select",
          "options": ["vertical", "horizontal", "both"],
          "default": "vertical",
          "required": false,
          "bindable": false,
          "description": "Which scrollbars to render."
        },
        {
          "name": "type",
          "type": "'hover' | 'scroll' | 'auto' | 'always'",
          "control": "select",
          "options": ["hover", "scroll", "auto", "always"],
          "default": "hover",
          "required": false,
          "bindable": false,
          "description": "When the scrollbars are visible."
        },
        {
          "name": "scrollHideDelay",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 3000,
          "step": 50,
          "default": 600,
          "required": false,
          "bindable": false,
          "description": "Milliseconds before a hover or scroll bar hides."
        },
        {
          "name": "dir",
          "type": "'ltr' | 'rtl'",
          "control": "select",
          "options": ["ltr", "rtl"],
          "default": "ltr",
          "required": false,
          "bindable": false,
          "description": "Reading direction."
        },
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Border and viewport colour."
        },
        {
          "name": "scrollbarYClasses",
          "type": "string",
          "control": "text",
          "default": "",
          "required": false,
          "bindable": false,
          "description": "Extra classes for the vertical scrollbar."
        },
        {
          "name": "scrollbarXClasses",
          "type": "string",
          "control": "text",
          "default": "",
          "required": false,
          "bindable": false,
          "description": "Extra classes for the horizontal scrollbar."
        },
        {
          "name": "ref",
          "type": "HTMLDivElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Reference to the root div."
        },
        {
          "name": "viewportRef",
          "type": "HTMLElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Reference to the scrolling viewport."
        }
      ]
    }
  ],
  "presets": [
    { "name": "vertical", "props": { "ScrollArea.Root": { "orientation": "vertical", "type": "hover" } } },
    { "name": "always-both", "props": { "ScrollArea.Root": { "orientation": "both", "type": "always" } } }
  ],
  "slots": [{ "name": "children", "part": "ScrollArea.Root", "sample": "Scrollable content" }]
}
```
