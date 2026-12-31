---
name: toggle-group
title: Toggle Group
type: ui
category: actions
import: '#lib/components/ui/toggle-group/index.js'
source: src/lib/registry/ui/toggle-group/
underlying: [bits-ui@2.24.4 ToggleGroup]
---

# Toggle Group

## Overview

A row (or column) of toggle buttons that share one value. Use `type="single"` for one selected option (text alignment, a view mode) and `type="multiple"` for several (formatting marks, filters).

Use `Toggle` for one independent on/off button. Use `RadioGroup` when the choice is a form field with a hidden input and labels. Use `Tabs` when each choice shows a different panel.

## Install

`bun x shadcn-svelte@latest add toggle-group`

`registry.json` entry `toggle-group`: `"registryDependencies": ["toggle"]`. The item re-uses `toggleVariants` from the `toggle` item, so `toggle` is installed with it.

## Quick start

```svelte
<script lang="ts">
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';

  let align = $state('left');
</script>

<ToggleGroup.Root type="single" bind:value={align} color="cyan">
  <ToggleGroup.Item value="left" aria-label="Align left">L</ToggleGroup.Item>
  <ToggleGroup.Item value="center" aria-label="Align center">C</ToggleGroup.Item>
  <ToggleGroup.Item value="right" aria-label="Align right">R</ToggleGroup.Item>
</ToggleGroup.Root>
```

Required on `Root`: `type` (bits) and `color` (wrapper). Required on `Item`: `value`.

## Anatomy

```
ToggleGroup.Root    (div role="group", data-slot="toggle-group", provides context "toggleGroup")
├─ ToggleGroup.Item (button, data-slot="toggle-group-item", reads context)
├─ ToggleGroup.Item
└─ ToggleGroup.Item
```

| part | export names              | renders                                         | required?       |
| ---- | ------------------------- | ----------------------------------------------- | --------------- |
| Root | `Root`, `ToggleGroup`     | `div role="group"`                              | `type`, `color` |
| Item | `Item`, `ToggleGroupItem` | `button type="button"` (or the `child` element) | `value`         |

`index.ts` exports `Root`, `Item`, `ToggleGroup`, `ToggleGroupItem`. No non-component exports (`toggleVariants` lives in the `toggle` item).

Item must be rendered inside Root. The item calls `getContext('toggleGroup')` and then the returned function; outside Root that is `undefined` and rendering throws (see Pitfalls).

## Neo-Retro API

### ToggleGroup.Root

| prop                 | type                                       | default                           | required | bindable | what it does                                                                                                       |
| -------------------- | ------------------------------------------ | --------------------------------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------ |
| `type`               | `'single' \| 'multiple'`                   | none                              | yes      | no       | Passed to bits. Decides whether `value` is a string or `string[]`.                                                 |
| `value`              | `string` (single) or `string[]` (multiple) | `""` or `[]` (set when undefined) | no       | yes      | Pressed item value(s).                                                                                             |
| `onValueChange`      | `(value) => void`                          | `noop`                            | no       | no       | Fired on change.                                                                                                   |
| `color`              | `Color`                                    | none                              | yes      | no       | Pressed color for every item (via context).                                                                        |
| `size`               | `'default' \| 'sm' \| 'lg'`                | `'default'`                       | no       | no       | Item size, passed to every item via context.                                                                       |
| `noShadow`           | `boolean`                                  | `false` (context)                 | no       | no       | Removes item shadows. Items can override it.                                                                       |
| `orientation`        | `'horizontal' \| 'vertical'`               | `'horizontal'`                    | no       | no       | Layout and arrow axis. Sets `data-orientation`.                                                                    |
| `spacing`            | `number`                                   | `0`                               | no       | no       | Gap between items, in quarter-rem units: `gap: spacing * 0.25rem`. At `0`, items are joined with negative margins. |
| `disabled`           | `boolean`                                  | `false`                           | no       | no       | Disables all items.                                                                                                |
| `loop`               | `boolean`                                  | `true`                            | no       | no       | Wrap arrow navigation.                                                                                             |
| `rovingFocus`        | `boolean`                                  | `true`                            | no       | no       | Arrow-key roving focus. When false, Tab moves between items.                                                       |
| `id`                 | `string`                                   | generated                         | no       | no       | Root id.                                                                                                           |
| `ref`                | `HTMLDivElement \| null`                   | `null`                            | no       | yes      | Root element.                                                                                                      |
| `children` / `child` | snippet                                    | none                              | no       | no       | Items / render delegation.                                                                                         |

Attributes set: `data-slot="toggle-group"`, `data-size`, `data-spacing`, `data-orientation`, `data-toggle-group-root`, `style="gap: ..."` when `spacing > 0`. Context `toggleGroup` is a getter returning `{ size, noShadow, color, orientation, spacing }`.

Classes: `rounded flex w-fit items-center *:relative *:focus-visible:z-20` and, depending on `spacing` and `orientation`, either `flex-col` (vertical + spacing) or the joined-border selectors `[&>*:not(:first-child)]:-ml-0.5 ...` (horizontal) or `[&>*:not(:first-child)]:-mt-0.5 flex-col ...` (vertical, no spacing).

Non-component exports: none.

### ToggleGroup.Item

| prop       | type                            | default           | required | bindable | what it does                 |
| ---------- | ------------------------------- | ----------------- | -------- | -------- | ---------------------------- |
| `value`    | `string`                        | none              | yes      | no       | Identity in the group.       |
| `disabled` | `boolean`                       | `false`           | no       | no       | Disables this item.          |
| `size`     | `'default' \| 'sm' \| 'lg'`     | from root context | no       | no       | Overrides the group size.    |
| `noShadow` | `boolean`                       | from root context | no       | no       | Overrides the group setting. |
| `type`     | `'button'`                      | `'button'`        | no       | no       | Set by bits.                 |
| `ref`      | `HTMLButtonElement \| null`     | `null`            | no       | yes      | Element reference.           |
| `children` | `Snippet<[{ pressed }]>`        | none              | no       | no       | Label/icon.                  |
| `child`    | `Snippet<[{ props, pressed }]>` | none              | no       | no       | Render delegation.           |

Attributes: `data-slot="toggle-group-item"`, `data-size`, `data-pressable`, `data-color` (from context), `data-spacing` (from context). Classes: the pressed styles, `toggleVariants({ size, noShadow })`, and `w-full` when orientation is vertical.

Non-component exports: none. (The `toggleVariants` used here comes from the `toggle` item.)

## Underlying API (bits-ui 2.24.4 ToggleGroup)

### Root

| prop                             | type                         | default        | bindable | wrapper                                                                          |
| -------------------------------- | ---------------------------- | -------------- | -------- | -------------------------------------------------------------------------------- |
| `type`                           | `'single' \| 'multiple'`     | none           | no       | Passed through. Bits reads it once, so changing `type` at runtime has no effect. |
| `value`                          | `string` / `string[]`        | `""` / `[]`    | yes      | Bound.                                                                           |
| `onValueChange`                  | `OnChangeFn`                 | `noop`         | no       | Passed.                                                                          |
| `disabled`                       | `boolean`                    | `false`        | no       | Passed.                                                                          |
| `loop`                           | `boolean`                    | `true`         | no       | Passed.                                                                          |
| `orientation`                    | `'horizontal' \| 'vertical'` | `'horizontal'` | no       | Passed.                                                                          |
| `rovingFocus`                    | `boolean`                    | `true`         | no       | Passed.                                                                          |
| `id`, `ref`, `child`, `children` |                              |                |          | Passed.                                                                          |

Attributes: `role="group"`, `data-orientation`, `data-disabled`, `data-toggle-group-root`, `id`.

### Item

| prop                             | type       | default    | notes                                                                     |
| -------------------------------- | ---------- | ---------- | ------------------------------------------------------------------------- |
| `value`                          | `string`   | required   | Passed.                                                                   |
| `disabled`                       | `boolean`  | `false`    | Passed.                                                                   |
| `type`                           | `'button'` | `'button'` | Bits default; the wrapper does not set it.                                |
| `id`, `ref`, `child`, `children` |            |            | `children` receives `{ pressed }`. `child` receives `{ props, pressed }`. |

Attributes: `id`, `role` (`radio` in single mode, undefined in multiple), `tabindex` (roving), `data-orientation`, `data-disabled`, `data-state` (`on`/`off`), `data-value`, `aria-pressed` (multiple mode) or `aria-checked` (single mode, `true`/`false`/`mixed`), `disabled` (when disabled), `data-toggle-group-item`. Handlers: `onclick`, `onkeydown`.

Keyboard: Enter and Space toggle an item. With `rovingFocus` on, arrow keys follow `orientation`, Home moves to the first item, End to the last, and `loop` wraps. With `rovingFocus` off, the handler returns early and Tab moves between items.

Item `role` and ARIA are mode-dependent: single mode sets `role="radio"` and `aria-checked`; multiple mode sets no role and sets `aria-pressed`.

## Recipes

**Single selection**

```svelte
<ToggleGroup.Root type="single" bind:value color="cyan">...</ToggleGroup.Root>
```

**Multiple selection**

```svelte
<ToggleGroup.Root type="multiple" bind:value={formats} color="magenta">
  <ToggleGroup.Item value="bold" aria-label="Bold"><BoldIcon /></ToggleGroup.Item>
  <ToggleGroup.Item value="italic" aria-label="Italic"><ItalicIcon /></ToggleGroup.Item>
</ToggleGroup.Root>
```

Note: `formats` must be `string[]` when `type="multiple"`.

**Vertical list with gaps**

```svelte
<ToggleGroup.Root type="single" orientation="vertical" spacing={2} color="blue">...</ToggleGroup.Root>
```

`spacing={2}` gives `gap: 0.5rem`. Spacing also switches the joined-border classes off.

**Per-item override**

```svelte
<ToggleGroup.Item value="danger" size="lg" noShadow>Delete</ToggleGroup.Item>
```

**Pressed-aware label**

```svelte
<ToggleGroup.Item value="grid">
  {#snippet children({ pressed })}
    {pressed ? 'Grid on' : 'Grid'}
  {/snippet}
</ToggleGroup.Item>
```

**Disabled group and disabled item**

```svelte
<ToggleGroup.Root type="single" disabled color="red">...</ToggleGroup.Root>
<ToggleGroup.Item value="x" disabled>X</ToggleGroup.Item>
```

**Change callback**

```svelte
<ToggleGroup.Root type="single" onValueChange={(v) => save(v)} color="green">...</ToggleGroup.Root>
```

## Styling and theming

- `color` on Root becomes `data-color` on each item (through context). Pressed items use `bg-clr` and `text-on-clr`, resolved by `[data-color]` in `tailwind.css`.
- Joined mode (`spacing=0`): item borders overlap; the first and last item get rounded corners on the outer edges.
- Spaced mode (`spacing > 0`): items are separate boxes, each with its own border and shadow.
- `size` and `noShadow` come from the group and can be overridden per item.
- `class` on Root is for layout (`w-full`, `justify-between`). On items, use layout classes only. The root `style` prop replaces the spacing gap; see Pitfalls.

## Accessibility and keyboard

- Root `role="group"`. Single mode items use `role="radio"` with `aria-checked`; multiple mode items use `aria-pressed`.
- Keys: Enter and Space toggle the focused item. With `rovingFocus` (default), arrows follow `orientation`, and Home and End jump to the first and last item (bits roving focus group).
- Consumer must supply: `aria-label` on icon-only items and a label for the group (for example `aria-label` on Root).

## Pitfalls

- `Item` outside `Root`: `getContext('toggleGroup')` returns `undefined`, then `getToggleGroup()` throws. Always put items inside Root.
- Root `style` overrides spacing: Root sets `style={spacing > 0 ? gap : undefined}` before `{...restProps}`, so passing your own `style` drops the gap. Use `class` (for example `gap-2`) when spacing is set, or pass `spacing` instead.
- `spacing` is not a CSS length: `spacing={2}` is `0.5rem`.
- `type` changes the value shape. `bind:value` must be `string` for `single` and `string[]` for `multiple`.
- `value` on the Item is required; it's `$bindable` in the wrapper but not used as a binding, so setting it from the parent only passes the value.
- Differences from shadcn-svelte: adds required `color`, `spacing`, `noShadow`, and neo-retro border and shadow styling. Size values are `default`, `sm`, `lg` (no `xs`, `icon` variant).

## Playground spec

```json
{
  "component": "toggle-group",
  "events": [
    { "name": "onValueChange", "part": "ToggleGroup.Root", "signature": "(value: string | string[]) => void" }
  ],
  "parts": [
    {
      "part": "ToggleGroup.Root",
      "props": [
        {
          "name": "type",
          "type": "'single' | 'multiple'",
          "control": "select",
          "options": ["single", "multiple"],
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Selection mode."
        },
        {
          "name": "value",
          "type": "string | string[]",
          "control": "json",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Pressed value(s)."
        },
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Pressed color for all items."
        },
        {
          "name": "size",
          "type": "'default' | 'sm' | 'lg'",
          "control": "select",
          "options": ["default", "sm", "lg"],
          "default": "default",
          "required": false,
          "bindable": false,
          "description": "Item size."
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
          "name": "spacing",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 12,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Gap in quarter rem."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Remove item shadows."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable all items."
        },
        {
          "name": "loop",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Wrap arrow navigation."
        },
        {
          "name": "rovingFocus",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Arrow-key roving focus."
        },
        {
          "name": "onValueChange",
          "type": "(value) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Fired on change."
        }
      ]
    },
    {
      "part": "ToggleGroup.Item",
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
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable this item."
        },
        {
          "name": "size",
          "type": "'default' | 'sm' | 'lg'",
          "control": "select",
          "options": ["default", "sm", "lg"],
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Overrides group size."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Overrides group noShadow."
        }
      ]
    }
  ],
  "presets": [
    { "name": "single-joined", "props": { "ToggleGroup.Root": { "type": "single", "color": "cyan", "spacing": 0 } } },
    {
      "name": "multiple-spaced",
      "props": { "ToggleGroup.Root": { "type": "multiple", "color": "magenta", "spacing": 2 } }
    }
  ],
  "slots": [{ "name": "children", "part": "ToggleGroup.Item", "sample": "Left" }]
}
```
