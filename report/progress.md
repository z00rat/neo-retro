---
name: progress
title: Progress
type: ui
category: feedback
import: '#lib/components/ui/progress/index.js'
source: src/lib/registry/ui/progress/
underlying: [bits-ui@2.24.4 Progress]
---

# Progress

## Overview

A horizontal bar that shows how far a task has got, from `min` to `max`. The track is a bordered box; the indicator is a second box that slides in from the left as `value` grows.

Use it for a task with a known end: an upload, a multi-step form, a countdown of a fixed length. Use `Spinner` for a wait with no measurable end. Use `Skeleton` for a placeholder while content loads. `value={null}` draws an indeterminate bar that slides across the track, for a wait with no known end (see Pitfalls).

## Install

`bun x shadcn-svelte@latest add progress`

Registry dependencies: none. npm dependencies: `bits-ui` (project dependency).

## Quick start

```svelte
<script lang="ts">
  import * as Progress from '#lib/components/ui/progress/index.js';
</script>

<Progress.Root value={40} indicatorColor="green" aria-label="Upload progress" />
```

`indicatorColor` is required (the wrapper's type has no default for it). `value` defaults to `0`.

## Anatomy

```
Progress.Root          (div, role="progressbar", data-slot="progress", data-color=trackColor)
└── indicator          (div, data-slot="progress-indicator", data-color=indicatorColor)
```

| part | export names (index.ts) | renders                                              | required?                    |
| ---- | ----------------------- | ---------------------------------------------------- | ---------------------------- |
| Root | `Root`, `Progress`      | `div` (bits Progress.Root with `role="progressbar"`) | `indicatorColor` is required |

The indicator is not a separate exported component. The wrapper renders it inside `Root`.

`index.ts` exports `Root` and `Progress` only.

## Neo-Retro API

### Progress.Root

Prop type: bits `ProgressRootProps` minus `child` and `children`, plus the wrapper's props.

| prop                             | type                     | default                                                    | required | bindable | what it does / why you would use it                                                                                         |
| -------------------------------- | ------------------------ | ---------------------------------------------------------- | -------- | -------- | --------------------------------------------------------------------------------------------------------------------------- |
| `value`                          | `number \| null`         | `0` (bits default; the wrapper passes `undefined` through) | no       | no       | Current value. Clamped visually to `[min, max]`. `null` is indeterminate: a 30% bar slides across the track (see Pitfalls). |
| `min`                            | `number`                 | `0`                                                        | no       | no       | Lowest value. The fill is `(value - min) / (max - min)`.                                                                    |
| `max`                            | `number`                 | `100`                                                      | no       | no       | Highest value. Use a real range; `max === min` falls back to a range of 1.                                                  |
| `indicatorColor`                 | `Color`                  | none                                                       | **yes**  | no       | Colour of the fill. Becomes `data-color` on the indicator.                                                                  |
| `trackColor`                     | `Color`                  | none                                                       | no       | no       | Colour of the track. Becomes `data-color` on the root.                                                                      |
| `noShadow`                       | `boolean`                | `false`                                                    | no       | no       | Removes the hard shadow on the track.                                                                                       |
| `ref`                            | `HTMLDivElement \| null` | `null`                                                     | no       | yes      | The root element.                                                                                                           |
| `id`                             | `string`                 | generated                                                  | no       | no       | Root id.                                                                                                                    |
| `class`                          | `string`                 | none                                                       | no       | no       | Merged with the base classes through `cn()`. Layout and size only.                                                          |
| `aria-label` / `aria-labelledby` | `string`                 | none                                                       | no       | no       | Accessible name. Pass one of them (see Accessibility).                                                                      |
| `aria-valuetext`                 | `string`                 | none                                                       | no       | no       | Human text for the value, for example `"3 of 5 files"`.                                                                     |
| other `div` attributes           | native                   | none                                                       | no       | no       | Spread onto the root.                                                                                                       |

Base classes: `h-4 rounded neoretro-border neoretro-clr relative w-full overflow-hidden`, plus `neoretro-shadow` unless `noShadow`. The default height is `h-4` (16 px) and the width is `w-full`.

Indicator classes: `inset-0 rounded neoretro-clr absolute transition-all`. Its horizontal position is an inline `transform: translateX(-N%)`, so the `transition-all` class animates the change.

Data attributes: `data-slot="progress"`, `data-color` (track colour, only when `trackColor` is set). On the indicator: `data-slot="progress-indicator"`, `data-color` (only when `indicatorColor` is set).

## Underlying API (bits-ui 2.24.4 Progress)

| prop             | type                   | default   | wrapper                    | note                                                                                     |
| ---------------- | ---------------------- | --------- | -------------------------- | ---------------------------------------------------------------------------------------- |
| `value`          | `number \| null`       | `0`       | passed                     | `null` gives `data-state="indeterminate"`, `data-indeterminate`, and no `aria-valuenow`. |
| `max`            | `number`               | `100`     | passed                     |                                                                                          |
| `min`            | `number`               | `0`       | passed                     |                                                                                          |
| `ref` (bindable) | `HTMLDivElement`       | `null`    | passed (`bind:ref`)        |                                                                                          |
| `child`          | `Snippet<[{ props }]>` | none      | removed from the type      | Not available through the wrapper.                                                       |
| `children`       | `Snippet`              | none      | removed from the type      | Not available through the wrapper.                                                       |
| `id`             | `string`               | generated | passed through `restProps` |                                                                                          |

Attributes bits sets on the root:

- `role="progressbar"`
- `aria-valuemin` (= `min`), `aria-valuemax` (= `max`)
- `aria-valuenow` (= `value`, absent when `value` is `null`)
- `data-value` (= `value`, absent when `null`)
- `data-state`: `"indeterminate"` when `null`, `"loaded"` when `value === max`, otherwise `"loading"`.
- `data-min`, `data-max`
- `data-indeterminate` (present only when `null`)
- `data-progress-root`
- `value` (bits passes the `value` key to the element, so it appears as an HTML attribute on the `div`)

The wrapper's `restProps` (including `aria-*`) are merged with these. Bits' keys win on conflict.

No CSS variables are set by bits. The indicator is the wrapper's own element, not a bits part.

## Recipes

Upload with a smooth animated value (`Tween` from Svelte):

```svelte
<script lang="ts">
  import * as Progress from '#lib/components/ui/progress/index.js';
  import { cubicInOut } from 'svelte/easing';
  import { Tween } from 'svelte/motion';

  const tween = new Tween(0, { duration: 600, easing: cubicInOut });
</script>

<Progress.Root value={Math.round(tween.current)} indicatorColor="blue" aria-label="Uploading" />
<button onclick={() => tween.set(Math.min(100, tween.target + 25))}>Add 25%</button>
```

Labelled bar with a visible text value, using `aria-labelledby` and `aria-valuetext`:

```svelte
<script lang="ts">
  import * as Progress from '#lib/components/ui/progress/index.js';

  let done = $state(3);
  const total = 5;
  const labelId = $props.id();
</script>

<div class="text-sm flex justify-between"><span id={labelId}>Files</span><span>{done}/{total}</span></div>
<Progress.Root
  aria-labelledby={labelId}
  aria-valuetext="{done} of {total} files"
  value={done}
  min={0}
  max={total}
  indicatorColor="green"
/>
```

Step count with a custom range (a `min` above zero):

```svelte
<Progress.Root min={1} max={4} value={2} indicatorColor="yellow" aria-label="Step 2 of 4" />
```

Coloured track and fill, no hard shadow (for a dense table cell):

```svelte
<Progress.Root value={80} trackColor="white" indicatorColor="magenta" noShadow class="h-2" aria-label="Quota" />
```

Indeterminate wait (a sliding bar, no percentage):

```svelte
<Progress.Root value={null} indicatorColor="cyan" aria-label="Loading" />
```

Use `Spinner` instead when no bar is wanted.

## Styling and theming

- `indicatorColor` and `trackColor` take a Neo-Retro colour name. The fill uses `neoretro-clr` on its `data-color`, and the track uses `neoretro-clr` on the root, so both follow the active theme.
- Do not set colours with `class`. Use the colour props.
- Height: `h-4` by default. Use `class="h-2"` (or any `h-*`) for a thinner bar.
- The indicator's `transition-all` class animates the `transform` change. Remove it only in a custom copy of the component.
- No animation is applied to the track. An indeterminate indicator (`value={null}`) runs `neoretro-progress-indeterminate` from the Neo-Retro stylesheet, a 1.5 s loop. `motion-reduce:animate-none` stops it under reduced motion.

## Accessibility and keyboard

- The root has `role="progressbar"` (set by bits). It is not focusable and takes no keyboard input.
- Give it an accessible name: `aria-label`, or `aria-labelledby` pointing at a visible label. Without one, screen readers announce only a bare progress bar.
- `aria-valuenow` is the raw `value`, not the clamped percentage. Values outside `[min, max]` are announced as given.
- Add `aria-valuetext` when the number alone is unclear (for example "3 of 5 files").
- The indicator is decorative (plain `div`, no text).

## Pitfalls

- **Indeterminate has no percentage.** With `value={null}` the indicator gets no inline `transform`; the keyframes move it, so the bar does not show a value. Without the `neoretro-progress-indeterminate` CSS, the bar stays at the left edge and does not move.
- **`indicatorColor` is required.** Omitting it is a type error and the indicator gets no `data-color`.
- **`data-state` values.** Style against `indeterminate`, `loading` and `loaded`.
- **`max === min` is a range of 1.** The divisor is `(max - min || 1)`, so the bar jumps to full as soon as `value` exceeds `min`.
- **Values outside the range.** The fill is clamped to `[0, 100]%`, but `aria-valuenow` and `data-value` carry the raw value.
- **No `child` or `children`.** Both are removed from the type. The indicator cannot be replaced or wrapped.
- Upstream shadcn-svelte `Progress` takes `value` and `max` only. The colour props and `noShadow` are specific to this registry.

## Playground spec

```json
{
  "component": "progress",
  "events": [],
  "parts": [
    {
      "part": "Progress.Root",
      "props": [
        {
          "name": "value",
          "type": "number | null",
          "control": "number",
          "min": 0,
          "max": 100,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Current value. null is indeterminate and draws a sliding bar."
        },
        {
          "name": "min",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 100,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Lowest value."
        },
        {
          "name": "max",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 1000,
          "step": 1,
          "default": 100,
          "required": false,
          "bindable": false,
          "description": "Highest value."
        },
        {
          "name": "indicatorColor",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Colour of the fill."
        },
        {
          "name": "trackColor",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Colour of the track."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Removes the hard shadow on the track."
        },
        {
          "name": "aria-label",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Accessible name for the progress bar."
        },
        {
          "name": "aria-valuetext",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Human text for the value."
        },
        {
          "name": "ref",
          "type": "HTMLDivElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Reference to the root div."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": { "Progress.Root": { "value": 40, "indicatorColor": "green", "aria-label": "Progress" } }
    },
    {
      "name": "quota",
      "props": {
        "Progress.Root": { "value": 80, "trackColor": "white", "indicatorColor": "magenta", "noShadow": true }
      }
    }
  ],
  "slots": []
}
```
