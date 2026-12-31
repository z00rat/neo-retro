---
name: slider
title: Slider
type: ui
category: forms
import: '#lib/components/ui/slider/index.js'
source: src/lib/registry/ui/slider/
underlying: [bits-ui@2.24.4 Slider]
---

# Slider

## Overview

A track with one or more draggable thumbs that pick a number within a range. Use it for continuous or stepped values (volume, opacity, price range, a level between two bounds).

Use `Input type="number"` when the exact number matters more than the drag. Use `Radio Group` or `Select` for a few fixed choices. Use `Switch` for on/off.

## Install

`bun x shadcn-svelte@latest add slider`

`registry.json` entry `slider`: `"registryDependencies": []`. Bits-ui provides the behavior.

## Quick start

```svelte
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';

  let volume = $state([50]);
</script>

<Slider color="cyan" bind:value={volume} min={0} max={100} step={1} />
```

Required: `color` (`Color`). `value` is an array (`number[]`), one entry per thumb.

## Anatomy

```
Slider.Root                    (span, data-slot="slider", role none)
├─ span[data-slot="slider-track"]   (track, neoretro-shadow, z-10)
│  ├─ div[data-slot="slider-buffered"]  (only when buffered is set)
│  └─ span[data-slot="slider-range"]    (filled part, data-color)
├─ span[data-slot="slider-thumb"]     (one per value, z-20, role="slider")
│  └─ (ghost shadow div, z-0, unless noShadow)
└─ tooltip div                        (only while hovering and children is given)
```

| part | export names     | renders | required? |
| ---- | ---------------- | ------- | --------- |
| Root | `Root`, `Slider` | `span`  | `color`   |

`index.ts` exports `Root` and `Slider` only. Bits' `Range`, `Thumb`, `Tick`, `TickLabel` and `ThumbLabel` are not exported by the registry; the wrapper uses `Range` and `Thumb` internally.

## Neo-Retro API

### Slider.Root

| prop               | type                         | default               | required | bindable | what it does                                                                                                                                   |
| ------------------ | ---------------------------- | --------------------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `color`            | `Color`                      | none                  | yes      | no       | Range and thumb color. Becomes `data-color` on range and thumb.                                                                                |
| `value`            | `number[]`                   | `[0]`                 | no       | yes      | Thumb values. Bound with `bind:value`.                                                                                                         |
| `type`             | `'multiple'`                 | `'multiple'`          | no       | no       | Only `'multiple'` is typed. Single-value mode is not exposed by the wrapper.                                                                   |
| `min`              | `number`                     | `0`                   | no       | no       | Lower bound. Passed to bits.                                                                                                                   |
| `max`              | `number`                     | `100`                 | no       | no       | Upper bound.                                                                                                                                   |
| `step`             | `number`                     | `1`                   | no       | no       | Increment. The wrapper types it as `number`; bits also accepts an array, which the wrapper does not allow.                                     |
| `orientation`      | `'horizontal' \| 'vertical'` | `'horizontal'`        | no       | no       | Layout and arrow-key axis. Sets `data-orientation`.                                                                                            |
| `noShadow`         | `boolean`                    | `false`               | no       | no       | Removes the track and thumb shadow (`neoretro-shadow`).                                                                                        |
| `buffered`         | `number`                     | `undefined`           | no       | no       | Percentage (0-100, clamped) of a bar shown behind the range, for "loaded" progress.                                                            |
| `bufferColor`      | `Color`                      | `'bright-black'`      | no       | no       | Color of the buffered bar (`data-color`). Not tied to `color`.                                                                                 |
| `onValueChange`    | `(value: number[]) => void`  | `noop`                | no       | no       | Fired during drag and on keyboard change.                                                                                                      |
| `onValueCommit`    | `(value: number[]) => void`  | `noop`                | no       | no       | Fired when the user finishes dragging or a keyboard change completes.                                                                          |
| `children`         | `Snippet<[number]>`          | none                  | no       | no       | Tooltip content. Receives the value under the pointer (snapped to `step`), not the thumb value. Shown only while the pointer is over the root. |
| `id`               | `string`                     | generated             | no       | no       | Root id.                                                                                                                                       |
| `disabled`         | `boolean`                    | `false`               | no       | no       | Disables all thumbs.                                                                                                                           |
| `dir`              | `'ltr' \| 'rtl'`             | BitsConfig or `'ltr'` | no       | no       | Reverses direction. The tooltip value follows it; the `buffered` bar does not (see Pitfalls).                                                  |
| `autoSort`         | `boolean`                    | `true`                | no       | no       | Keeps multi-thumb values sorted.                                                                                                               |
| `thumbPositioning` | `'exact' \| 'contain'`       | `'contain'`           | no       | no       | Thumb placement.                                                                                                                               |
| `trackPadding`     | `number`                     | `undefined`           | no       | no       | Percent padding at both track ends.                                                                                                            |
| `ref`              | `HTMLSpanElement \| null`    | `null`                | no       | yes      | Root element.                                                                                                                                  |

The wrapper omits `child`, `children` (from bits) and `type`/`value`/`min`/`max`/`step` from the bits props, then re-adds its own. Other span attributes pass through `restProps`.

Attributes set by the wrapper: `data-slot="slider"`, `data-orientation` (from bits), `dir`. Classes include `peer data-disabled:neoretro-disable rounded relative flex w-full cursor-pointer touch-none items-center select-none` and vertical variants (`min-h-44`, `h-full`, `w-auto`, `flex-col`).

Non-component exports: none.

### Internal parts (not exported)

- Track: `span`, `data-slot="slider-track"`, `data-orientation`. Classes include `neoretro-border bg-background relative z-10 grow overflow-hidden` and `neoretro-shadow` unless `noShadow`. Horizontal `h-3`, vertical `w-3`.
- Buffered: `div`, `data-slot="slider-buffered"`, `data-color` from `bufferColor`, `bg-clr`, inline `width` (horizontal) or `height` (vertical) set to the clamped `buffered` percent.
- Range: bits `Slider.Range`, `data-slot="slider-range"`, `data-color`, classes `neoretro-clr absolute`.
- Thumb: bits `Slider.Thumb` with `child` snippet; renders `span data-slot="slider-thumb" data-color` with `neoretro-focus rounded neoretro-border neoretro-clr size-5 absolute z-20`. A ghost `div` with `neoretro-shadow` sits behind it at `z-0` unless `noShadow`.
- Tooltip: `div.absolute.z-30` positioned at `left: hoverPercent%` (horizontal) or `top: (100 - hoverPercent)%` (vertical); content `bg-background text-foreground text-xs font-mono px-2 py-1 rounded neoretro-border neoretro-shadow`.

## Underlying API (bits-ui 2.24.4 Slider)

### Root

| prop                             | type                         | default                             | bindable    | wrapper                                                                                                                                        |
| -------------------------------- | ---------------------------- | ----------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`                           | `'single' \| 'multiple'`     | none                                | no          | Wrapper passes `'multiple'`.                                                                                                                   |
| `value`                          | `number` / `number[]`        | `[]` for multiple, `min` for single | yes         | Bound.                                                                                                                                         |
| `min`                            | `number`                     | `0` (or min of step array)          | no          | Passed.                                                                                                                                        |
| `max`                            | `number`                     | `100` (or max of step array)        | no          | Passed.                                                                                                                                        |
| `step`                           | `number \| number[]`         | `1`                                 | no          | Passed (wrapper types `number` only).                                                                                                          |
| `dir`                            | `'ltr' \| 'rtl'`             | config or `'ltr'`                   | no          | Passed.                                                                                                                                        |
| `autoSort`                       | `boolean`                    | `true`                              | no          | Passed.                                                                                                                                        |
| `orientation`                    | `'horizontal' \| 'vertical'` | `'horizontal'`                      | no          | Passed.                                                                                                                                        |
| `disabled`                       | `boolean`                    | `false`                             | no          | Passed.                                                                                                                                        |
| `thumbPositioning`               | `'exact' \| 'contain'`       | `'contain'`                         | no          | Passed.                                                                                                                                        |
| `trackPadding`                   | `number`                     | none                                | no          | Passed.                                                                                                                                        |
| `onValueChange`, `onValueCommit` | `OnChangeFn`                 | `noop`                              | no          | Passed.                                                                                                                                        |
| `id`, `ref`                      |                              |                                     | yes (`ref`) | Passed.                                                                                                                                        |
| `child` / `children`             | snippets                     | none                                | no          | `children` replaced by the wrapper's track snippet. Root snippet args: `ticks` (deprecated), `thumbs` (deprecated), `tickItems`, `thumbItems`. |

Attributes: `role` none, `data-orientation`, `data-disabled`, `data-slider-root`, `dir`.

### Thumb (used internally)

| prop                             | type      | default  | notes                                    |
| -------------------------------- | --------- | -------- | ---------------------------------------- |
| `index`                          | `number`  | required | Index into `value`.                      |
| `disabled`                       | `boolean` | `false`  |                                          |
| `id`, `ref`, `child`, `children` |           |          | Child snippet args: `{ active, props }`. |

Attributes: `role="slider"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-orientation`, `tabindex` (`-1` when disabled, else `0`), `data-active` (while grabbed), `data-orientation`, `data-disabled`, `data-slider-thumb`.

### Keyboard

Handled keys: `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`. Nothing else, so `PageUp` and `PageDown` do nothing.

- `Home` sets the thumb to `min`, `End` to `max`.
- `ArrowLeft` and `ArrowRight` step by one `step`, but only when `orientation` is horizontal. In vertical mode they are ignored.
- `ArrowUp` and `ArrowDown` step by one `step` in both orientations.
- With `dir="rtl"` (horizontal), Left steps up and Right steps down.
- `Meta` plus an arrow jumps to a bound: Left/Right go to `min` or `max` depending on direction, and Up/Down go to `max` or `min` depending on direction.
- Every key calls `onValueCommit` after the update.

### Not exported by the registry

`Range`, `Tick`, `TickLabel`, `ThumbLabel` and the `ticks`/`tickItems` snippet data are available in bits but not wired by the wrapper.

## Recipes

**Two thumbs (range)**

```svelte
<Slider color="magenta" bind:value={range} min={0} max={100} />
```

Set `value={[20, 80]}` for a range with two thumbs; `autoSort` keeps them ordered.

**Stepped values**

```svelte
<Slider color="green" value={[10]} step={5} />
```

Stepped values snap to multiples of `step` on drag and keys.

**Live tooltip (children)**

```svelte
<Slider color="cyan" bind:value>
  {#snippet children(v)}
    {v}%
  {/snippet}
</Slider>
```

The tooltip shows the pointer value, not the thumb value. Omit `children` to hide it.

**Commit only on release**

```svelte
<Slider color="red" bind:value onValueCommit={(v) => save(v)} />
```

**Right-to-left**

```svelte
<Slider color="cyan" dir="rtl" bind:value />
```

Bits reverses the track, so `min` is on the right. Keys follow the direction (see Underlying API), and the tooltip value follows the pointer.

**Submit values with a form**

Bits renders no hidden input for the slider. Render one per value yourself:

```svelte
<form method="POST">
  <Slider color="cyan" bind:value={range} />
  {#each range as v, i (i)}
    <input type="hidden" name="range" value={v} />
  {/each}
</form>
```

**Thumb and tick labels**: bits' `Slider.ThumbLabel`, `Slider.TickLabel`, `Slider.Tick` and the `tickItems`/`thumbItems` snippet data are not exported by the registry, so they are not available through this wrapper. Use `children` for a single hover label.

**Buffered progress**

```svelte
<Slider color="blue" value={[30]} buffered={60} />
```

**Vertical**

```svelte
<Slider color="yellow" orientation="vertical" value={[40]} class="h-60" />
```

Vertical sliders have a `min-h-44` default. Use `class` for height.

**Disabled**

```svelte
<Slider color="black" disabled value={[50]} />
```

**Without shadows**

```svelte
<Slider color="white" noShadow value={[50]} />
```

## Styling and theming

- The range and thumb use `neoretro-clr` (`bg-clr text-on-clr`) with `data-color`. Changing `color` changes the filled range and the thumb.
- The track is `bg-background` with `neoretro-border`, and `neoretro-shadow` unless `noShadow`. The thumb has its own border and a ghost shadow.
- Focus: `neoretro-focus` on the thumb. Invalid: `in-aria-invalid:border-red` on track and thumb.
- Disabled: `data-disabled:neoretro-disable` on root.
- Buffered bar: colored by `bufferColor` (default `bright-black`), not tied to `color`.
- Track thickness: `h-3` (horizontal) or `w-3` (vertical). Thumb `size-5`.
- `class` on Root is for layout (width, height). Do not override colors or borders with `class`.

## Accessibility and keyboard

- Thumb has `role="slider"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-orientation`.
- Keys: Up and Down step in both orientations. Left and Right step only when horizontal. Home and End go to `min` and `max`. Meta plus an arrow jumps to a bound. PageUp and PageDown are not handled.
- Pointer: drag thumbs or click the track (bits handles the pointer math).
- Consumer must supply: an accessible name for each thumb (the wrapper sets none; use a `Label` with `id` or `aria-label` on the root, which passes through to the span), and a text equivalent of the value when the tooltip is the only display.
- Thumbs are tab stops (`tabindex=0`) unless disabled.

## Pitfalls

- Only `type="multiple"`: the wrapper's `type` is typed as `'multiple'` and defaults to it. `value` is always an array, even for one thumb (`value={[50]}`).
- Stepped arrays: bits accepts `step: number[]` but the wrapper types `step` as `number`, so arrays are a type error.
- Tooltip shows the hovered value, not the current thumb value. Keyboard changes do not update it.
- RTL: when `dir` is `rtl`, the tooltip value is mirrored to match the reversed track, for horizontal and vertical sliders. The `buffered` bar is not mirrored and still fills from the left in RTL.
- Bits' `ticks` and `tickItems` snippet data are not rendered. No tick marks are available through the registry.
- `child` is not allowed on Root (omitted from the wrapper type).
- Differences from shadcn-svelte: adds required `color`, neo-retro track/thumb styling, a tooltip via `children`, `buffered` bar, and `noShadow`. No single-thumb type.

## Playground spec

```json
{
  "component": "slider",
  "events": [
    { "name": "onValueChange", "part": "Slider.Root", "signature": "(value: number[]) => void" },
    { "name": "onValueCommit", "part": "Slider.Root", "signature": "(value: number[]) => void" }
  ],
  "parts": [
    {
      "part": "Slider.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Range and thumb color."
        },
        {
          "name": "value",
          "type": "number[]",
          "control": "json",
          "default": [0],
          "required": false,
          "bindable": true,
          "description": "Thumb values."
        },
        {
          "name": "min",
          "type": "number",
          "control": "number",
          "min": -1000,
          "max": 1000,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Lower bound."
        },
        {
          "name": "max",
          "type": "number",
          "control": "number",
          "min": -1000,
          "max": 1000,
          "step": 1,
          "default": 100,
          "required": false,
          "bindable": false,
          "description": "Upper bound."
        },
        {
          "name": "step",
          "type": "number",
          "control": "number",
          "min": 0.01,
          "max": 100,
          "step": 0.01,
          "default": 1,
          "required": false,
          "bindable": false,
          "description": "Increment."
        },
        {
          "name": "orientation",
          "type": "'horizontal' | 'vertical'",
          "control": "select",
          "options": ["horizontal", "vertical"],
          "default": "horizontal",
          "required": false,
          "bindable": false,
          "description": "Layout axis."
        },
        {
          "name": "buffered",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 100,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Buffered percent."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Remove shadows."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable thumbs."
        },
        {
          "name": "dir",
          "type": "'ltr' | 'rtl'",
          "control": "select",
          "options": ["ltr", "rtl"],
          "default": "ltr",
          "required": false,
          "bindable": false,
          "description": "Direction."
        },
        {
          "name": "autoSort",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Keep thumbs sorted."
        },
        {
          "name": "thumbPositioning",
          "type": "'exact' | 'contain'",
          "control": "select",
          "options": ["exact", "contain"],
          "default": "contain",
          "required": false,
          "bindable": false,
          "description": "Thumb placement."
        },
        {
          "name": "trackPadding",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 50,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Percent padding at track ends."
        },
        {
          "name": "onValueChange",
          "type": "(value: number[]) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Fired during changes."
        },
        {
          "name": "onValueCommit",
          "type": "(value: number[]) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Fired on commit."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "Slider.Root": { "color": "cyan", "value": [50] } } },
    { "name": "range", "props": { "Slider.Root": { "color": "magenta", "value": [20, 80] } } },
    { "name": "buffered", "props": { "Slider.Root": { "color": "blue", "value": [30], "buffered": 60 } } }
  ],
  "slots": [{ "name": "children", "part": "Slider.Root", "sample": "tooltip" }]
}
```
