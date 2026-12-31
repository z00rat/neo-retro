---
name: background-pattern
title: Background Pattern
type: ui
category: layout
import: '#lib/components/ui/background-pattern/index.js'
source: src/lib/registry/ui/background-pattern/
underlying: []
---

# Background Pattern

## Overview

A decorative, non-interactive SVG background tiled with one of 14 preset patterns, or a custom snippet. It sits behind content (absolute, full size by default) and can fade out toward edges or the center with a CSS mask.

Use it for hero sections, panels, and page backgrounds where a repeated texture helps. Use an `<img>` or CSS `background-image` for photographs or a fixed image. Use an inline SVG when the decoration is a single one-off shape.

## Install

`bun x shadcn-svelte@latest add background-pattern`

Registry dependencies: none. npm dependencies: none.

## Quick start

```svelte
<script lang="ts">
  import { BackgroundPattern } from '#lib/components/ui/background-pattern/index.js';
</script>

<div class="h-64 relative overflow-hidden">
  <BackgroundPattern pattern="dots" size={20} />
  <div class="p-6 relative z-10">Content above the pattern</div>
</div>
```

The parent needs `relative` (or any positioned ancestor) because the default `absolute` sets `inset-0 absolute z-0 size-full`. Put content in a sibling with `relative z-10`.

## Anatomy

```
BackgroundPattern (div, data-slot="background-pattern")
└── svg (aria-hidden, size-full)
    └── defs
        └── pattern (id = background-pattern-<props.id>, tile width x height)
            └── tile content (preset shapes or snippet)
    └── rect (fill = url(#pattern id))
```

| Part                       | Export names                                                                                                          | Renders                    | Required?                 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------- | -------------------------- | ------------------------- |
| BackgroundPattern          | `BackgroundPattern`                                                                                                   | `div` with an inline `svg` | none (all props optional) |
| Preset constants and types | `PATTERN_TYPES`, `PATTERN_MASKS`, `PatternType`, `PatternMask`, `PatternContext`, `Pattern`, `BackgroundPatternProps` | none (values and types)    | n/a                       |

The package exports `BackgroundPattern` together with the constants and types listed above.

## Neo-Retro API

### BackgroundPattern

Props type: `BackgroundPatternProps` (see the exported types below). Other div attributes go to the root through rest props.

| prop          | type                                                   | default  | required | bindable | what it does                                                                     |
| ------------- | ------------------------------------------------------ | -------- | -------- | -------- | -------------------------------------------------------------------------------- |
| `pattern`     | `Pattern` (`PatternType \| Snippet<[PatternContext]>`) | `'dots'` | no       | no       | Preset name, or a snippet that draws inside the tile.                            |
| `size`        | `number`                                               | `20`     | no       | no       | Tile edge length in user units (px). Other shapes scale from it.                 |
| `strokeWidth` | `number`                                               | `1`      | no       | no       | Stroke width for stroked presets. Also passed to snippets as `strokeWidth`.      |
| `rotation`    | `number`                                               | `0`      | no       | no       | Degrees. Applied as `patternTransform="rotate(n)"` when non-zero.                |
| `opacity`     | `number`                                               | `0.2`    | no       | no       | Written to the root's inline `opacity`.                                          |
| `mask`        | `PatternMask`                                          | `'none'` | no       | no       | Edge or center fade, as a CSS `mask-image` (see Styling).                        |
| `absolute`    | `boolean`                                              | `true`   | no       | no       | `true`: `inset-0 absolute z-0 size-full`. `false`: `relative size-full`.         |
| `ref`         | `HTMLDivElement \| null`                               | `null`   | no       | yes      | Root element.                                                                    |
| `class`       | `string`                                               | none     | no       | no       | Extra classes on the root (layout only).                                         |
| `style`       | `string` (CSS)                                         | none     | no       | no       | Appended after the generated `opacity` and mask declarations. Can override them. |

Snippet: `pattern` may be `Snippet<[PatternContext]>`. Its argument is `{ size, half, strokeWidth }` (`PatternContext`). `quarter` is not passed even though presets use it.

Data attributes set: `data-slot="background-pattern"` on the root. The SVG has `aria-hidden="true"`. The pattern's `id` is `background-pattern-<$props.id()>`, unique per instance.

Color: presets draw with `currentColor` (or `fill="currentColor"`). Set the color with a text-color class on the root or an ancestor, for example `text-foreground`. Nothing inherits a palette color prop; this component has no `color` prop.

### Exported constants and types

```ts
export const PATTERN_TYPES = [
  'dots',
  'circles',
  'grid',
  'horizontal-lines',
  'waves',
  'checkerboard',
  'cross',
  'diamonds',
  'hexagons',
  'triangles',
  'bricks',
  'stars',
  'truchet',
  'isometric',
] as const;
export type PatternType = (typeof PATTERN_TYPES)[number];

export const PATTERN_MASKS = [
  'none',
  'fade-edges',
  'fade-center',
  'fade-top',
  'fade-bottom',
  'fade-left',
  'fade-right',
  'fade-horizontal',
  'fade-vertical',
  'spotlight',
] as const;
export type PatternMask = (typeof PATTERN_MASKS)[number];

export type PatternContext = { size: number; half: number; strokeWidth: number };
export type Pattern = PatternType | Snippet<[PatternContext]>;
export type BackgroundPatternProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  ref?: HTMLDivElement | null;
  pattern?: Pattern;
  size?: number;
  strokeWidth?: number;
  rotation?: number;
  opacity?: number;
  mask?: PatternMask;
  absolute?: boolean;
};
```

### Every preset name

Tile size is `size` by `size` except `bricks` (2 x size wide, size high) and `triangles` (2 x size wide, 2 x size high). `half = size/2`, `quarter = size/4`.

| name               | tile          | what is drawn                                                                                                                                                      | stroke or fill |
| ------------------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------- |
| `dots`             | size x size   | one filled circle at the center, radius `size * 0.1` (default)                                                                                                     | fill           |
| `circles`          | size x size   | one circle at the center, radius `size * 0.2`                                                                                                                      | stroke         |
| `grid`             | size x size   | the top and left edges of the tile (`M size 0 H 0 V size`)                                                                                                         | stroke         |
| `horizontal-lines` | size x size   | one horizontal line at mid-height                                                                                                                                  | stroke         |
| `waves`            | size x size   | one up-and-down zig-zag from left-middle to right-middle, with `quarter`-size steps; `stroke-linecap="square"`                                                     | stroke         |
| `checkerboard`     | size x size   | filled squares at top-left and bottom-right quadrants                                                                                                              | fill           |
| `cross`            | size x size   | a plus sign between `quarter` and `size - quarter`; `stroke-linecap="square"`                                                                                      | stroke         |
| `diamonds`         | size x size   | diamond outline with corners at the four edge midpoints                                                                                                            | stroke         |
| `hexagons`         | size x size   | pointy-top hexagon outline (vertices at top and bottom, vertical sides), radius `size * 0.4`                                                                       | stroke         |
| `triangles`        | 2size x 2size | two rows of outlined triangles (two per row, offset)                                                                                                               | stroke         |
| `bricks`           | 2size x size  | horizontal lines at top and middle; vertical seams at x = size (top row) and x = 0 (bottom row)                                                                    | stroke         |
| `stars`            | size x size   | one four-point star outline centred in the tile, drawn as two overlapping slim diamonds (vertical and horizontal), outer radius `size * 0.35`, inner `size * 0.12` | stroke         |
| `truchet`          | size x size   | two quarter-circle arcs of radius `half`                                                                                                                           | stroke         |
| `isometric`        | size x size   | cube outline (hexagon with inner Y lines)                                                                                                                          | stroke         |

### Every mask name

Each mask sets `mask-image` and `-webkit-mask-image` on the root:

| mask              | gradient                                                                             |
| ----------------- | ------------------------------------------------------------------------------------ |
| `none`            | no mask                                                                              |
| `fade-edges`      | `radial-gradient(circle, black 40%, transparent 95%)`                                |
| `fade-center`     | `radial-gradient(circle, transparent 30%, black 90%)`                                |
| `fade-top`        | `linear-gradient(to bottom, transparent 0%, black 60%)`                              |
| `fade-bottom`     | `linear-gradient(to top, transparent 0%, black 60%)`                                 |
| `fade-left`       | `linear-gradient(to right, transparent 0%, black 60%)`                               |
| `fade-right`      | `linear-gradient(to left, transparent 0%, black 60%)`                                |
| `fade-horizontal` | `linear-gradient(to right, transparent 0%, black 30%, black 70%, transparent 100%)`  |
| `fade-vertical`   | `linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)` |
| `spotlight`       | `radial-gradient(circle, black 20%, transparent 70%)`                                |

## Underlying API

None. The component is plain Svelte markup: a `div`, an inline `svg` with `defs > pattern` and a `rect` filled with `url(#id)`, and CSS `opacity` and `mask-image`. No library is wrapped. Native attributes that matter: `class`, `style`, `id`, and `aria-*` (the SVG is always `aria-hidden`).

Native attributes passed through `...restProps` to the root div: any `HTMLAttributes<HTMLDivElement>` (`id`, `data-*`, `role`, event handlers). `children` is removed from the type.

## Recipes

**Dotted hero behind a heading**

```svelte
<section class="py-20 text-foreground relative overflow-hidden">
  <BackgroundPattern pattern="dots" size={20} opacity={0.3} mask="fade-edges" />
  <h1 class="relative z-10 text-center">Hello</h1>
</section>
```

**Rotated cross grid**

```svelte
<BackgroundPattern pattern="cross" size={16} rotation={45} />
```

**Fade the pattern toward the bottom of a panel**

```svelte
<div class="h-80 relative">
  <BackgroundPattern pattern="waves" size={24} strokeWidth={1.5} mask="fade-bottom" />
</div>
```

**Use in flow instead of absolute (fixed height panel)**

```svelte
<div class="h-40 w-full">
  <BackgroundPattern pattern="grid" absolute={false} size={24} />
</div>
```

`absolute={false}` makes the root `relative size-full`. The parent must give it a height.

**Custom tile with a snippet**

```svelte
<BackgroundPattern size={20} strokeWidth={1}>
  {#snippet pattern({ size, half, strokeWidth })}
    <rect x={half - 2} y={half - 2} width="4" height="4" fill="currentColor" />
  {/snippet}
</BackgroundPattern>
```

Use `strokeWidth` from the context. `quarter` is not in the context; compute `size / 4` yourself.

A top-level `{#snippet pattern(...)}` inside the component tag is passed as the `pattern` prop, the same as `pattern={...}` with a snippet value.

**Fade a triangle pattern toward the center**

```svelte
<div class="text-foreground relative">
  <BackgroundPattern pattern="triangles" size={18} opacity={0.15} mask="fade-center" />
</div>
```

Color comes from the ancestor's text color (`text-foreground`), not from a prop.

**Pass a custom style**

```svelte
<BackgroundPattern pattern="stars" size={28} style="opacity: 0.5" />
```

`style` is appended after the component's `opacity`, so this value wins.

**Bind the root**

```svelte
<script lang="ts">
  let root: HTMLDivElement | null = $state(null);
</script>

<BackgroundPattern bind:ref={root} pattern="isometric" size={32} />
```

## Styling and theming

- The pattern uses `currentColor`. Set the color through the text color of the root or an ancestor. Neo-Retro's `text-foreground` and other color utilities work here, but this component does not set `data-color` or any `--clr` variable.
- `opacity` defaults to 0.2. Use `opacity` for strength, not a `class`.
- Masks are CSS `mask-image`. They apply to the whole root, so the fade is relative to the root's box.
- Layout is `class` territory: `size`, `z-*`, `absolute`/`relative` (through `absolute`), `inset-*`.
- Do not use `class` for colors. Colors and borders come from the theme.
- No animations.
- The root is `pointer-events-none select-none overflow-hidden`, so it never blocks clicks. Keep interactive content above it with `relative z-10`.

## Accessibility and keyboard

- The root and SVG are decorative. The SVG is `aria-hidden="true"`. Screen readers skip the element.
- Not focusable. No keyboard behavior.
- Provide any meaning in text, not in the pattern. Do not rely on the texture to convey state.
- The root carries `select-none`, so text selection is off for the decoration only, not for content placed above it.

## Pitfalls

- **Layout needs a positioned parent.** With the default `absolute`, the root is `absolute inset-0 size-full`. Without a `relative` parent the pattern covers the nearest positioned ancestor or the viewport.
- **`z-0` on the pattern.** The root is `z-0` in `absolute` mode. Content must be `relative z-10` (or higher) to stack above it.
- **Snippet context has no `quarter`.** `PatternContext` is `{ size, half, strokeWidth }`. Presets use `quarter` internally, but a custom snippet must compute it.
- **`style` overrides the generated opacity.** The generated `opacity: <n>` comes first; a `style` string with its own `opacity` wins.
- **Tile sizes differ.** `bricks` and `triangles` use 2x tiles, so `size` is not the visual period for those two.
- **`rotation` only when non-zero.** `rotation={0}` writes no transform.
- **`mask` is a CSS mask, not a clip.** Pattern pixels outside the mask become transparent. The root already sets `overflow-hidden`.
- This is a custom Neo-Retro component, not a port of a shadcn-svelte component.

## Playground spec

```json
{
  "component": "background-pattern",
  "events": [],
  "parts": [
    {
      "part": "BackgroundPattern",
      "props": [
        {
          "name": "pattern",
          "type": "PatternType | Snippet<[PatternContext]>",
          "control": "select",
          "options": [
            "dots",
            "circles",
            "grid",
            "horizontal-lines",
            "waves",
            "checkerboard",
            "cross",
            "diamonds",
            "hexagons",
            "triangles",
            "bricks",
            "stars",
            "truchet",
            "isometric"
          ],
          "default": "dots",
          "required": false,
          "bindable": false,
          "description": "Preset tile. Snippet patterns are not editable here."
        },
        {
          "name": "size",
          "type": "number",
          "control": "number",
          "min": 4,
          "max": 80,
          "step": 1,
          "default": 20,
          "required": false,
          "bindable": false,
          "description": "Tile edge length in px."
        },
        {
          "name": "strokeWidth",
          "type": "number",
          "control": "number",
          "min": 0.5,
          "max": 4,
          "step": 0.5,
          "default": 1,
          "required": false,
          "bindable": false,
          "description": "Stroke width for stroked presets."
        },
        {
          "name": "rotation",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 360,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Pattern rotation in degrees."
        },
        {
          "name": "opacity",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 1,
          "step": 0.05,
          "default": 0.2,
          "required": false,
          "bindable": false,
          "description": "Root opacity."
        },
        {
          "name": "mask",
          "type": "PatternMask",
          "control": "select",
          "options": [
            "none",
            "fade-edges",
            "fade-center",
            "fade-top",
            "fade-bottom",
            "fade-left",
            "fade-right",
            "fade-horizontal",
            "fade-vertical",
            "spotlight"
          ],
          "default": "none",
          "required": false,
          "bindable": false,
          "description": "CSS mask-image fade."
        },
        {
          "name": "absolute",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Absolute (true) or relative in flow (false)."
        },
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Extra layout classes on the root."
        },
        {
          "name": "ref",
          "type": "HTMLDivElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Root element."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": {
        "BackgroundPattern": {
          "pattern": "dots",
          "size": 20,
          "strokeWidth": 1,
          "rotation": 0,
          "opacity": 0.2,
          "mask": "none",
          "absolute": true
        }
      }
    }
  ],
  "slots": []
}
```
