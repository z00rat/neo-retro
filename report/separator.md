---
name: separator
title: Separator
type: ui
category: layout
import: '#lib/components/ui/separator/index.js'
source: src/lib/registry/ui/separator/
underlying: [bits-ui@2.24.4 Separator]
---

# Separator

## Overview

A thin rule that divides content, horizontal or vertical. It can carry a label in the middle (`children`), which splits the rule into two lines around the text.

Use it between sections of a card, between items of a menu, or between toolbar groups. Use `Card` or `Item` borders when the divider must frame a whole block. Use `Skeleton` for a loading block, not a divider.

## Install

`bun x shadcn-svelte@latest add separator`

Registry dependencies: none. npm dependencies: `bits-ui` (project dependency) and `tailwind-variants` (used for the variants).

## Quick start

```svelte
<script lang="ts">
  import * as Separator from '#lib/components/ui/separator/index.js';
</script>

<p>Above</p>
<Separator.Root />
<p>Below</p>
```

No prop is required. The default is a horizontal, 2 px, solid, black rule.

## Anatomy

```
Separator.Root           (div, data-slot="separator", data-color, data-orientation, data-separator-root)
└── (no children)        the rule is the root's own border

Separator.Root with children (flex container)
├── div                  (flex-1, the left line, data-color, data-orientation)
├── div                  (flex shrink-0, your label)
└── div                  (flex-1, the right line, data-color, data-orientation)
```

| part | export names (index.ts) | renders                     | required? |
| ---- | ----------------------- | --------------------------- | --------- |
| Root | `Root`, `Separator`     | `div` (bits Separator.Root) | no        |

`index.ts` exports `Root` and `Separator` only. The variant function `separatorVariants` and the types `SeparatorProps`, `SeparatorThickness` and `SeparatorStyle` are exported from `separator.svelte`, not from `index.ts`. Import them from `#lib/components/ui/separator/separator.svelte` if you need them.

## Neo-Retro API

### Separator.Root

Prop type: `SeparatorProps` = bits `SeparatorRootProps` without `color`, plus the wrapper's props.

| prop                   | type                                                                           | default        | required | bindable | what it does / why you would use it                                                                                           |
| ---------------------- | ------------------------------------------------------------------------------ | -------------- | -------- | -------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `orientation`          | `'horizontal' \| 'vertical'`                                                   | `'horizontal'` | no       | no       | Direction of the rule. Vertical needs a parent with a height.                                                                 |
| `color`                | `Color`                                                                        | `'black'`      | no       | no       | Line colour. Becomes `data-color`. Set `''` (empty string) for the `border-border` fallback.                                  |
| `thickness`            | `'xs' \| 'sm' \| 'md' \| 'lg'`                                                 | `'sm'`         | no       | no       | Line width: `xs` 1 px, `sm` 2 px, `md` 4 px, `lg` 8 px.                                                                       |
| `style`                | `'solid' \| 'dashed' \| 'dotted'`, or any CSS `style` value (string or object) | `'solid'`      | no       | no       | A line-style keyword sets the line variant. Any other value is set as the root's inline CSS `style` attribute (see Pitfalls). |
| `inlineStyle`          | `string`                                                                       | none           | no       | no       | Extra inline CSS, always applied. Combined with `style` when `style` is not a line keyword.                                   |
| `decorative`           | `boolean`                                                                      | `false`        | no       | no       | Passed to bits. `true` makes the rule `role="none"` and `aria-hidden="true"` (see Accessibility).                             |
| `children`             | `Snippet`                                                                      | none           | no       | no       | A label drawn between two lines.                                                                                              |
| `ref`                  | `HTMLDivElement \| null`                                                       | `null`         | no       | yes      | The root element.                                                                                                             |
| `id`                   | `string`                                                                       | generated      | no       | no       | Root id (passed to bits).                                                                                                     |
| `data-slot`            | `string`                                                                       | `'separator'`  | no       | no       | Replaces the slot name. `Item.Separator` sets `'item-separator'`.                                                             |
| `class`                | `string`                                                                       | none           | no       | no       | Without children: applied to the line (the root). With children: applied to the flex container. Layout only.                  |
| other `div` attributes | native                                                                         | none           | no       | no       | Spread onto the root.                                                                                                         |

Classes without children (the root is the line): `shrink-0 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full`, the thickness and style variant classes, `border-clr`, and `className`.

Thickness classes (the border side follows `data-orientation`):

- `xs`: `border-t` (horizontal) or `border-l` (vertical), 1 px
- `sm`: `border-t-2` / `border-l-2`, 2 px (default)
- `md`: `border-t-4` / `border-l-4`, 4 px
- `lg`: `border-t-8` / `border-l-8`, 8 px

Style classes: `solid` is `border-solid`; `dashed` is `border-dashed bg-transparent`; `dotted` is `border-dotted bg-transparent`. A non-keyword `style` value gets the `solid` classes.

Classes with children (the root is a flex container): `flex items-center justify-center size-full` plus `flex-row gap-2` (horizontal) or `flex-col gap-2` (vertical), and `className`. The two lines are `flex-1` divs with the same thickness and style classes and `border-clr`. The label is a `flex shrink-0 items-center justify-center` div.

Data attributes: `data-slot="separator"` (or your `data-slot`), `data-color` (the wrapper); `data-orientation`, `data-separator-root`, `role`, `aria-orientation`, `aria-hidden` (bits).

## Underlying API (bits-ui 2.24.4 Separator)

| prop             | type                         | default        | wrapper                               | note                                                                        |
| ---------------- | ---------------------------- | -------------- | ------------------------------------- | --------------------------------------------------------------------------- |
| `orientation`    | `'horizontal' \| 'vertical'` | `'horizontal'` | passed, default `'horizontal'`        | Sets `aria-orientation` and `data-orientation`.                             |
| `decorative`     | `boolean`                    | `false`        | passed through `restProps`            | Sets `role="none"` and `aria-hidden="true"` when `true`.                    |
| `ref` (bindable) | `HTMLDivElement`             | `null`         | passed (`bind:ref`)                   |                                                                             |
| `id`             | `string`                     | generated      | passed through                        |                                                                             |
| `child`          | `Snippet<[{ props }]>`       | none           | passed through `restProps`            | With `child`, the wrapper's children layout is not rendered (see Pitfalls). |
| `children`       | `Snippet`                    | none           | rendered only in the non-child branch |                                                                             |

Attributes bits sets on the root: `role="separator"` (or `"none"` when `decorative`), `aria-orientation`, `aria-hidden="true"` (only when `decorative`), `data-orientation`, `data-separator-root`, `id`. The wrapper's `data-slot` and `data-color` are added on top.

No CSS variables are set by bits.

## Recipes

Horizontal rule between two sections:

```svelte
<section><h2>Account</h2></section>
<Separator.Root class="my-4" />
<section><h2>Billing</h2></section>
```

Vertical rule between toolbar buttons (the parent needs a height):

```svelte
<div class="h-8 gap-2 flex items-center">
  <button>Bold</button>
  <Separator.Root orientation="vertical" thickness="xs" />
  <button>Italic</button>
</div>
```

Labelled divider:

```svelte
<Separator.Root class="my-6">
  <span class="text-sm font-bold">OR</span>
</Separator.Root>
```

Dashed, coloured rule:

```svelte
<Separator.Root style="dashed" color="red" thickness="md" />
```

Dotted, thick, vertical, in a flex row:

```svelte
<div class="h-16 gap-4 flex">
  <Separator.Root orientation="vertical" style="dotted" thickness="lg" color="blue" />
</div>
```

Purely visual rule, hidden from screen readers (the rule carries no information):

```svelte
<Separator.Root decorative />
```

Using the variant function for a custom element:

```svelte
<script lang="ts">
  import { separatorVariants } from '#lib/components/ui/separator/separator.svelte';
</script>

<div class={separatorVariants({ thickness: 'md', style: 'dashed' })}></div>
```

Rule as the child of a custom element, through `child`:

```svelte
<Separator.Root>
  {#snippet child({ props })}
    <hr {...props} class="border-clr border-t-2" />
  {/snippet}
</Separator.Root>
```

## Styling and theming

- The line colour is `border-clr` on the element with `data-color`. The default colour is `black`. Change it with `color`, not with `class`.
- Thickness and style come from `thickness` and `style`. Do not set the border width with `class`; the variant classes and `tailwind-merge` can disagree.
- `class` sets layout: width, height, margin. For a vertical separator use `class="h-*"` on a parent, not on the line.
- The rule has no shadow.

## Accessibility and keyboard

- `role="separator"` is set by bits, so a screen reader announces the divider. Use `decorative` for a rule that only adds visual rhythm.
- **Decorative hides the label.** `decorative` sets `aria-hidden="true"` on the root. With `children`, that hides the label text from assistive technology too. Use `decorative` only when there are no children, or when the label is also said elsewhere.
- The separator is not focusable and takes no keyboard input.
- With `orientation="vertical"`, `aria-orientation` is set to `vertical`, which helps screen readers when the rule separates items in a row.

## Pitfalls

- **`style` takes two kinds of value.** `'solid'`, `'dashed'` and `'dotted'` select the line variant and are not written to the element. Any other value is passed to the root as its inline CSS `style`, with the line drawn as `solid`. `inlineStyle` is added to that inline `style`. Use `class` for layout.
- **`color` defaults to `black`.** The fallback branch (`border-border`) runs only when `color` is an empty string, because `undefined` takes the default. A default separator is always `border-clr`.
- **Children replace the line.** With children, `thickness` and `style` are applied to the two line divs, and the root's classes change to a flex row or column.
- **`child` loses the children layout.** With `child`, bits renders only your element with the root props. The label and the two lines are not rendered.
- **`decorative` and children.** See Accessibility: `aria-hidden` hides the label.
- **`index.ts` does not export `separatorVariants` or the types.** Import them from `separator.svelte`.
- **`class` placement differs by mode.** Without children it is on the line; with children it is on the flex container.
- **Vertical separators need a height.** `h-full` only works inside a parent with a set height.
- Upstream shadcn-svelte uses a plain `Separator` with `orientation` and `class`. The `thickness`, `style`, `color` and labelled-children variants are specific to this registry.

## Playground spec

```json
{
  "component": "separator",
  "events": [],
  "parts": [
    {
      "part": "Separator.Root",
      "props": [
        {
          "name": "orientation",
          "type": "'horizontal' | 'vertical'",
          "control": "select",
          "options": ["horizontal", "vertical"],
          "default": "horizontal",
          "required": false,
          "bindable": false,
          "description": "Direction of the rule. Vertical needs a parent with a height."
        },
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": "black",
          "required": false,
          "bindable": false,
          "description": "Line colour."
        },
        {
          "name": "thickness",
          "type": "'xs' | 'sm' | 'md' | 'lg'",
          "control": "select",
          "options": ["xs", "sm", "md", "lg"],
          "default": "sm",
          "required": false,
          "bindable": false,
          "description": "Line width: 1, 2, 4 or 8 px."
        },
        {
          "name": "style",
          "type": "'solid' | 'dashed' | 'dotted'",
          "control": "select",
          "options": ["solid", "dashed", "dotted"],
          "default": "solid",
          "required": false,
          "bindable": false,
          "description": "Line style keyword. Any other value is set as inline CSS."
        },
        {
          "name": "decorative",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Hide the rule from assistive technology (also hides a label)."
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
      "name": "plain",
      "props": { "Separator.Root": { "orientation": "horizontal", "thickness": "sm", "style": "solid" } }
    },
    { "name": "dashed-red", "props": { "Separator.Root": { "style": "dashed", "color": "red", "thickness": "md" } } },
    { "name": "vertical", "props": { "Separator.Root": { "orientation": "vertical", "thickness": "xs" } } }
  ],
  "slots": [{ "name": "children", "part": "Separator.Root", "sample": "OR" }]
}
```
