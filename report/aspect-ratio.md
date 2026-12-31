---
name: aspect-ratio
title: Aspect Ratio
type: ui
category: layout
import: '#lib/components/ui/aspect-ratio/index.js'
source: src/lib/registry/ui/aspect-ratio/
underlying: [bits-ui@2.24.4 AspectRatio]
---

# Aspect Ratio

## Overview

A box that keeps a fixed width-to-height ratio as its width changes, for images, video and embeds. The box sizes itself with a padding trick, and its content fills that box.

Use it for media whose shape must stay fixed: a 16:9 video, a 4:3 photo, a square thumbnail. Use plain CSS `aspect-ratio` on a single element when you do not need the wrapper's own padding box. Use `class` on the content element (not on the root) to size the media.

## Install

`bun x shadcn-svelte@latest add aspect-ratio`

Registry dependencies: none. npm dependencies: `bits-ui` (project dependency).

## Quick start

```svelte
<script lang="ts">
  import * as AspectRatio from '#lib/components/ui/aspect-ratio/index.js';
</script>

<AspectRatio.Root ratio={16 / 9}>
  <img src="/hero.jpg" alt="Mountain lake at dawn" class="size-full object-cover" />
</AspectRatio.Root>
```

`ratio` is a number (width divided by height). It defaults to `1`, which is a square.

## Anatomy

```
(div, style: position relative, width 100%, padding-bottom: 100 / ratio %)   bits outer wrapper
└── (div, data-slot="aspect-ratio", data-aspect-ratio-root,                  bits root, your class goes here
     style: position absolute; inset 0)
    └── your content
```

| part | export names          | renders                                                                                    | required? |
| ---- | --------------------- | ------------------------------------------------------------------------------------------ | --------- |
| Root | `Root`, `AspectRatio` | outer `div` (bits) containing the inner `div` (bits Root, with `data-slot="aspect-ratio"`) | no        |

The package exports `Root` and `AspectRatio` only.

## Neo-Retro API

### AspectRatio.Root

Prop type: bits `AspectRatioRootProps`.

| prop                   | type                     | default     | required | bindable | what it does / why you would use it                                                                                               |
| ---------------------- | ------------------------ | ----------- | -------- | -------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `ratio`                | `number`                 | `1`         | no       | no       | Width divided by height. `16 / 9` is widescreen, `4 / 3` is classic, `1` is square. Passed to bits, which computes the padding.   |
| `ref`                  | `HTMLDivElement \| null` | `null`      | no       | yes      | The inner element (the one that takes `class`), not the outer wrapper.                                                            |
| `id`                   | `string`                 | generated   | no       | no       | Inner element id.                                                                                                                 |
| `child`                | `Snippet<[{ props }]>`   | `undefined` | no       | no       | Render delegation for the inner element. The outer wrapper is still rendered.                                                     |
| `children`             | `Snippet`                | none        | no       | no       | Your content. Put the media inside, sized with `size-full`.                                                                       |
| `class`                | `string`                 | none        | no       | no       | Merged onto the **inner** element. Use it for classes that go on the content box (for example `rounded`), not for the outer size. |
| other `div` attributes | native                   | none        | no       | no       | Spread onto the inner element.                                                                                                    |

`data-slot="aspect-ratio"` is set by the wrapper on the inner element. Bits sets `data-aspect-ratio-root`.

The wrapper adds no classes or colour. There is no `color` or `size` prop.

## Underlying API (bits-ui 2.24.4 AspectRatio)

| prop             | type                   | default   | wrapper                       | note                                                                        |
| ---------------- | ---------------------- | --------- | ----------------------------- | --------------------------------------------------------------------------- |
| `ratio`          | `number`               | `1`       | passed (through `restProps`)  | `0` or unset gives `padding-bottom: 0%`.                                    |
| `ref` (bindable) | `HTMLDivElement`       | `null`    | passed (`bind:ref`)           | The inner element.                                                          |
| `id`             | `string`               | generated | passed through                |                                                                             |
| `child`          | `Snippet<[{ props }]>` | none      | passed through                | Renders your element with the inner props; the outer wrapper still renders. |
| `children`       | `Snippet`              | none      | rendered in the inner element |                                                                             |

Structure:

- Outer `div` with inline style `position: relative; width: 100%; padding-bottom: {100 / ratio}%`. The wrapper cannot reach it.
- Inner element: the bits props (`id`, `data-aspect-ratio-root`, and the style `position: absolute; top: 0; right: 0; bottom: 0; left: 0`) merged with your `restProps` through `mergeProps`. Bits' keys win on conflict; your other style keys remain.

Data attribute: `data-aspect-ratio-root` (bits). No CSS variables.

## Recipes

Widescreen image that fills the box:

```svelte
<AspectRatio.Root ratio={16 / 9}>
  <img src="/hero.jpg" alt="Mountain lake at dawn" class="size-full object-cover" />
</AspectRatio.Root>
```

Square thumbnail with a border (`class` lands on the inner, absolutely positioned element, so the frame fills the box):

```svelte
<div class="w-40">
  <AspectRatio.Root ratio={1} class="neoretro-border rounded">
    <img src="/cover.jpg" alt="Album cover" class="rounded size-full object-cover" />
  </AspectRatio.Root>
</div>
```

Video embed (the iframe must fill the box):

```svelte
<AspectRatio.Root ratio={16 / 9}>
  <iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Demo video" class="size-full" allowfullscreen
  ></iframe>
</AspectRatio.Root>
```

Set the width from the outside by putting the root in a sized container:

```svelte
<div class="min-w-40 w-1/2">
  <AspectRatio.Root ratio={4 / 3}>
    <img src="/photo.jpg" alt="Harbour" class="size-full object-cover" />
  </AspectRatio.Root>
</div>
```

Render your own element through `child` (the `img` receives the box's props and styles):

```svelte
<AspectRatio.Root ratio={3 / 2}>
  {#snippet child({ props })}
    <img {...props} src="/chart.png" alt="Sales chart" class="size-full object-contain" />
  {/snippet}
</AspectRatio.Root>
```

Bind the inner element:

```svelte
<script lang="ts">
  let box: HTMLDivElement | null = $state(null);
</script>

<AspectRatio.Root bind:ref={box} ratio={1}>...</AspectRatio.Root>
```

## Styling and theming

- The wrapper sets no colour. For a framed box, put `neoretro-border` and `neoretro-shadow` on the root's `class` (they draw on the inner element) or on a wrapper around the root.
- Corners: `rounded` on the root clips only if the content is clipped too; the inner element is not `overflow: hidden` by the wrapper, so add `overflow-hidden` to the root if the media must be clipped.
- The root has no size of its own; its width is the width of its parent.
- No animation.

## Accessibility and keyboard

- The box has no role. Give the media its own accessible name: `alt` on an image, `title` on an iframe.
- Use `aria-hidden="true"` on the root when the media is decorative and the surrounding text already says what it is.
- The root is not focusable. Focus any interactive child (a link or button) as usual.

## Pitfalls

- **Ratio is a number, not a string.** `ratio="16/9"` is a type error. Write `ratio={16 / 9}`.
- **Content is absolutely positioned.** The inner element fills the sizing box (`position: absolute; inset: 0`). The media must use `size-full` or `h-full w-full` to fill it, or it will be sized by its own intrinsic size.
- **`class` lands on the inner element**, not on the sizing wrapper. A `class="w-1/2"` does not change the outer width; wrap the component to size it.
- **Bits' style keys win.** `position`, `top`, `right`, `bottom` and `left` are set by bits and override any `style` you pass. Other inline styles still merge.
- **`ratio={0}`** produces `padding-bottom: 0%`, collapsing the box. A negative `ratio` gives a negative padding, which CSS drops, so the box collapses too. There is no guard in the wrapper.
- **`ref` is the inner element**, not the outer one.
- No `color` or `size` props.

## Playground spec

```json
{
  "component": "aspect-ratio",
  "events": [],
  "parts": [
    {
      "part": "AspectRatio.Root",
      "props": [
        {
          "name": "ratio",
          "type": "number",
          "control": "number",
          "min": 0.1,
          "max": 10,
          "step": 0.05,
          "default": 1,
          "required": false,
          "bindable": false,
          "description": "Width divided by height. 16 / 9 is widescreen."
        },
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "default": "",
          "required": false,
          "bindable": false,
          "description": "Classes on the inner element (layout of the content box)."
        },
        {
          "name": "ref",
          "type": "HTMLDivElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Reference to the inner element."
        }
      ]
    }
  ],
  "presets": [
    { "name": "widescreen", "props": { "AspectRatio.Root": { "ratio": 1.7777777778 } } },
    { "name": "classic", "props": { "AspectRatio.Root": { "ratio": 1.3333333333 } } },
    { "name": "square", "props": { "AspectRatio.Root": { "ratio": 1 } } }
  ],
  "slots": [{ "name": "children", "part": "AspectRatio.Root", "sample": "16:9" }]
}
```
