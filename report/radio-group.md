---
name: radio-group
title: Radio Group
type: ui
category: forms
import: '#lib/components/ui/radio-group/index.js'
source: src/lib/registry/ui/radio-group/
underlying: [bits-ui@2.24.4 RadioGroup]
---

# Radio Group

## Overview

A set of mutually exclusive options where exactly one can be chosen. Use it in forms when the options are few and should all be visible at once (plan, payment method, size).

Use `Select` when there are many options. Use `ToggleGroup type="single"` when the choice is a toolbar-style control that sits outside a form. Use `Checkbox` when several options may be chosen.

## Install

`bun x shadcn-svelte@latest add radio-group`

`registry.json` entry `radio-group`: `"registryDependencies": []`. Bits-ui provides the behavior.

## Quick start

```svelte
<script lang="ts">
  import { Label } from '#lib/components/ui/label/index.js';
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';

  let plan = $state('free');
</script>

<RadioGroup.Root bind:value={plan} color="cyan" name="plan">
  <div class="gap-2 flex items-center">
    <RadioGroup.Item value="free" id="plan-free" />
    <Label for="plan-free">Free</Label>
  </div>
  <div class="gap-2 flex items-center">
    <RadioGroup.Item value="pro" id="plan-pro" />
    <Label for="plan-pro">Pro</Label>
  </div>
</RadioGroup.Root>
```

Required on `Root`: `color`. Required on `Item`: `value`. Use `Label` with `for` pointing at each item `id`; the item renders no text.

## Anatomy

```
RadioGroup.Root       (div role="radiogroup", class "gap-2 grid", context "radioGroupColor")
├─ RadioGroup.Item    (button role="radio", circular, no built-in dot)
├─ RadioGroup.Item
└─ <input type="hidden"> (only when name is set; rendered by bits)
```

| part | export names             | renders                             | required? |
| ---- | ------------------------ | ----------------------------------- | --------- |
| Root | `Root`, `RadioGroup`     | `div role="radiogroup"`             | `color`   |
| Item | `Item`, `RadioGroupItem` | `button type="button" role="radio"` | `value`   |

`index.ts` exports `Root`, `Item`, `RadioGroup`, `RadioGroupItem`. No non-component exports. `RadioGroupInput` (bits internal hidden input) is not exported by the registry.

## Neo-Retro API

### RadioGroup.Root

| prop                 | type                                  | default      | required | bindable | what it does                                                                                             |
| -------------------- | ------------------------------------- | ------------ | -------- | -------- | -------------------------------------------------------------------------------------------------------- |
| `value`              | `string`                              | `""`         | no       | yes      | Selected item value. Bound with `bind:value`.                                                            |
| `color`              | `Color`                               | none         | yes      | no       | Checked color for every item. Stored in context `radioGroupColor` and read by each item as `data-color`. |
| `onValueChange`      | `(value: string) => void`             | `noop`       | no       | no       | Fired on selection change.                                                                               |
| `name`               | `string`                              | `undefined`  | no       | no       | Form name. Setting it renders a hidden input.                                                            |
| `required`           | `boolean`                             | `false`      | no       | no       | Marks the group required. Set `name` too so the hidden input is submitted.                               |
| `disabled`           | `boolean`                             | `false`      | no       | no       | Disables all items.                                                                                      |
| `readonly`           | `boolean`                             | `false`      | no       | no       | Items can be focused but not changed.                                                                    |
| `autocomplete`       | `HTMLInputAttributes['autocomplete']` | `"off"`      | no       | no       | Forwarded to the hidden input.                                                                           |
| `orientation`        | `'vertical' \| 'horizontal'`          | `'vertical'` | no       | no       | Arrow key axis and `data-orientation`.                                                                   |
| `loop`               | `boolean`                             | `true`       | no       | no       | Arrow navigation wraps.                                                                                  |
| `id`                 | `string`                              | generated    | no       | no       | Root id.                                                                                                 |
| `ref`                | `HTMLDivElement \| null`              | `null`       | no       | yes      | Root element.                                                                                            |
| `children` / `child` | snippet                               | none         | no       | no       | Items / render delegation.                                                                               |

Attributes: `data-slot="radio-group"`. Bits sets `role="radiogroup"`, `aria-required`, `aria-disabled`, `aria-readonly`, `data-disabled`, `data-readonly`, `data-orientation`, `data-radio-group-root`.

Classes: `gap-2 grid` plus caller `class`. Note the default is a vertical `grid` stack with `gap-2`.

Non-component exports: none.

### RadioGroup.Item

| prop       | type                        | default   | required | bindable | what it does                               |
| ---------- | --------------------------- | --------- | -------- | -------- | ------------------------------------------ |
| `value`    | `string`                    | none      | yes      | no       | Identity; must be unique within the group. |
| `disabled` | `boolean`                   | `false`   | no       | no       | Disables this item.                        |
| `id`       | `string`                    | generated | no       | no       | Target for `<Label for>`.                  |
| `ref`      | `HTMLButtonElement \| null` | `null`    | no       | yes      | Element reference.                         |

The wrapper type removes `children` and `child` (`WithoutChildrenOrChild`), so the public type does not allow content inside an item. Bits would render children if you pass them at runtime, but the registry does not type-support that.

Attributes set by the wrapper: `data-slot="radio-group-item"`, `data-color` (from context).

Classes: `peer relative after:absolute after:-inset-x-3 after:-inset-y-1 size-4 neoretro-border focus-visible:neoretro-focus disabled:neoretro-disable disabled:border-current aria-invalid:border-red data-[state=checked]:bg-clr data-[state=checked]:text-on-clr data-[state=checked]:selection:bg-on-clr data-[state=checked]:selection:text-clr aspect-square cursor-pointer rounded-full bg-transparent`. Unchecked items are transparent for every color; the checked fill comes from `data-[state=checked]:bg-clr`.

Non-component exports: none.

## Underlying API (bits-ui 2.24.4 RadioGroup)

### Root

| prop                             | type                         | default      | bindable | wrapper                          |
| -------------------------------- | ---------------------------- | ------------ | -------- | -------------------------------- |
| `value`                          | `string`                     | `""`         | yes      | Bound.                           |
| `onValueChange`                  | `(value: string) => void`    | `noop`       | no       | Passed.                          |
| `disabled`                       | `boolean`                    | `false`      | no       | Passed.                          |
| `required`                       | `boolean`                    | `false`      | no       | Passed.                          |
| `name`                           | `string`                     | `undefined`  | no       | Passed. Drives the hidden input. |
| `loop`                           | `boolean`                    | `true`       | no       | Passed.                          |
| `orientation`                    | `'vertical' \| 'horizontal'` | `'vertical'` | no       | Passed.                          |
| `readonly`                       | `boolean`                    | `false`      | no       | Passed.                          |
| `autocomplete`                   | `string`                     | `"off"`      | no       | Passed.                          |
| `id`, `ref`, `child`, `children` |                              |              |          | Passed; `ref` bound.             |

Attributes: `role="radiogroup"`, `aria-required` (`"true"`/`"false"`), `aria-disabled`, `aria-readonly` (`"true"` only when readonly), `data-readonly`, `data-disabled`, `data-orientation`, `data-radio-group-root`.

Bits also renders `RadioGroupInput` after the group. It renders `HiddenInput` with `name`, `value`, `required`, `disabled`, `autocomplete` and `onfocus` only when `name` is defined.

### Item

| prop                 | type      | default  | notes                                |
| -------------------- | --------- | -------- | ------------------------------------ |
| `value`              | `string`  | required |                                      |
| `disabled`           | `boolean` | `false`  |                                      |
| `id`, `ref`          |           |          |                                      |
| `child` / `children` | snippets  | none     | Snippet args `{ checked: boolean }`. |

Attributes: `id`, `type="button"`, `role="radio"`, `aria-checked` (`true`/`false`/`mixed`), `data-state` (`checked`/`unchecked`), `data-value`, `data-orientation`, `data-disabled`, `data-readonly`, `disabled` (when disabled), `tabindex` (roving), `data-radio-group-item`. Handlers: `onclick`, `onfocus`, `onkeydown`.

Selection on keyboard: items select on focus during keyboard navigation; pointer focus waits for a click.

Keys:

- Space: selects the focused item (unless readonly).
- Arrow keys: Up/Down and Left/Right both move focus, whatever `orientation` is. Moving focus also selects the new item (`onfocus`).
- Home and End: move to the first and last item.
- `loop` wraps.
- Enter: bits has no Enter handler. The native `button` turns Enter into a `click`, and `onclick` selects the item.

## Recipes

**Bind to form state**

```svelte
<RadioGroup.Root bind:value={size} color="cyan" name="size" required>...</RadioGroup.Root>
```

Use `name` with `required` for native form submission. Without `name`, nothing is submitted.

**Horizontal layout**

```svelte
<RadioGroup.Root orientation="horizontal" class="grid-flow-col" color="green">...</RadioGroup.Root>
```

Use `class` for layout (grid, flow). `orientation` changes arrow keys; it does not change the CSS layout by itself.

**Readonly**

```svelte
<RadioGroup.Root readonly value="pro" color="blue">...</RadioGroup.Root>
```

Readonly keeps focus and arrow navigation but blocks changes.

**Disabled group or item**

```svelte
<RadioGroup.Root disabled color="red">...</RadioGroup.Root>
<RadioGroup.Item value="x" disabled id="x" />
```

**Change handler**

```svelte
<RadioGroup.Root onValueChange={(v) => save(v)} color="magenta">...</RadioGroup.Root>
```

**Labels**

```svelte
<div class="gap-2 flex items-center">
  <RadioGroup.Item value="a" id="a" />
  <Label for="a">Option A</Label>
</div>
```

## Styling and theming

- `color` is set on Root and read by each item through context. Checked items use `bg-clr` and `text-on-clr`, resolved by `[data-color]` in the theme styles.
- Unchecked items use `bg-transparent` for every color, so the surface behind the group shows through.
- Shape: round (`rounded-full`, `aspect-square`), `size-4`. Border `neoretro-border`, focus `neoretro-focus`, disabled `disabled:neoretro-disable disabled:border-current` (the outline takes the surrounding text color), invalid `aria-invalid:border-red`.
- There is no inner dot. The checked state is shown only by the filled background.
- `class` on Item is for layout (margin, size override with `size-*` is possible but changes the look). Do not change colors through `class`.

## Accessibility and keyboard

- Root role `radiogroup` with `aria-required`, `aria-disabled`, `aria-readonly`. Item role `radio` with `aria-checked`.
- Keys: Space selects the focused item. Arrow keys move focus (both axes, whatever `orientation` is) and select the new item. Home and End jump to the ends. Enter selects through the native button click. `loop` wraps.
- Focus: roving tabindex (one tab stop in the group, managed by bits).
- Consumer must supply: a label per item (`<Label for={id}>`), a group label (`aria-label` or `aria-labelledby` on Root, not set by the wrapper), and `aria-invalid` on items when showing errors (the class responds to `aria-invalid`).

## Pitfalls

- Item cannot contain children in the public type (`WithoutChildrenOrChild`). Put the label next to the item and link them with `id`.
- No visible dot: the checked state is only a fill (`checked` background). Make sure the fill is enough for your design, or pass your own markup through a wrapper component.
- `name` controls the hidden input: without `name`, bits renders no hidden input and the value does not reach a native form submit.
- `value` default is `""`. An empty string does not match any item, so no item is checked initially.

- `value` on Item is required and must be unique per group.
- Differences from shadcn-svelte: adds required `color`, neo-retro styles, and no item indicator (shadcn renders a `Circle` icon inside the item).

## Playground spec

```json
{
  "component": "radio-group",
  "events": [{ "name": "onValueChange", "part": "RadioGroup.Root", "signature": "(value: string) => void" }],
  "parts": [
    {
      "part": "RadioGroup.Root",
      "props": [
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": "",
          "required": false,
          "bindable": true,
          "description": "Selected value."
        },
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Checked color."
        },
        {
          "name": "name",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Form name; renders a hidden input when set."
        },
        {
          "name": "required",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Required for form submission."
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
          "name": "readonly",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Focusable but not changeable."
        },
        {
          "name": "orientation",
          "type": "'vertical' | 'horizontal'",
          "control": "select",
          "options": ["vertical", "horizontal"],
          "default": "vertical",
          "required": false,
          "bindable": false,
          "description": "Arrow key axis."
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
          "name": "autocomplete",
          "type": "string",
          "control": "text",
          "default": "off",
          "required": false,
          "bindable": false,
          "description": "Hidden input autocomplete."
        },
        {
          "name": "onValueChange",
          "type": "(value: string) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Fired on selection change."
        }
      ]
    },
    {
      "part": "RadioGroup.Item",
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
          "name": "id",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Id for a Label."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "RadioGroup.Root": { "value": "", "color": "cyan", "orientation": "vertical" } } },
    {
      "name": "form-field",
      "props": { "RadioGroup.Root": { "value": "", "color": "magenta", "name": "plan", "required": true } }
    }
  ],
  "slots": []
}
```
