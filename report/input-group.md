---
name: input-group
title: Input Group
type: ui
category: forms
import: '#lib/components/ui/input-group/index.js'
source: src/lib/registry/ui/input-group/
underlying: []
---

# Input Group

## Overview

`InputGroup` puts one input or textarea, plus addons (text, icons, buttons, kbd) and buttons, inside a
single shared Neo-Retro border and shadow. The inner input drops its own border, so the whole group
looks like one field.

Use it for search bars with a button, prefixed or suffixed inputs (currency, URL scheme), and a
composer with a textarea and send button. Use `Input` or `Textarea` alone when there are no addons.

## Install

`bun x shadcn-svelte@latest add input-group`

Registry dependencies: `button`, `input`, `textarea`.
npm dependencies: none.

## Quick start

```svelte
<script lang="ts">
  import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
    InputGroupText,
  } from '#lib/components/ui/input-group/index.js';

  let query = $state('');
</script>

<InputGroup>
  <InputGroupAddon>
    <InputGroupText>Search</InputGroupText>
  </InputGroupAddon>
  <InputGroupInput placeholder="Find a page" bind:value={query} />
  <InputGroupAddon align="inline-end">
    <InputGroupButton color="blue">Go</InputGroupButton>
  </InputGroupAddon>
</InputGroup>
```

No prop is required on `InputGroup.Root`. `InputGroup.Button` requires `color`.

## Anatomy

```
InputGroup.Root    -> <div role="group">           (shared border, shadow, height)
  InputGroup.Addon -> <div role="group">           (align: inline-start | inline-end | block-start | block-end)
    InputGroup.Text    -> <span>
    InputGroup.Button  -> Button (<button>)
  InputGroup.Input   -> Input (<input>, no border)
  InputGroup.Textarea-> Textarea (<textarea>, no border)
```

| part                  | export names                             | renders                           | required? |
| --------------------- | ---------------------------------------- | --------------------------------- | --------- |
| `InputGroup.Root`     | `Root`, `InputGroup` (alias)             | `<div role="group">`              | yes       |
| `InputGroup.Addon`    | `Addon`, `InputGroupAddon` (alias)       | `<div role="group">`              | no        |
| `InputGroup.Button`   | `Button`, `InputGroupButton` (alias)     | `<button>` (Neo-Retro Button)     | no        |
| `InputGroup.Input`    | `Input`, `InputGroupInput` (alias)       | `<input>` (Neo-Retro Input)       | no        |
| `InputGroup.Text`     | `Text`, `InputGroupText` (alias)         | `<span>`                          | no        |
| `InputGroup.Textarea` | `Textarea`, `InputGroupTextarea` (alias) | `<textarea>` (Neo-Retro Textarea) | no        |

## Neo-Retro API

Exports: `Root`, `Addon`, `Button`, `Input`, `Text`, `Textarea`, and aliases
`InputGroup`, `InputGroupAddon`, `InputGroupButton`, `InputGroupInput`, `InputGroupText`,
`InputGroupTextarea`.

No types, variants or functions are exported. The `align` and `size` literal types
are inline in each component.

Important: the `Root` class selectors (`[&>input]`, `has-[>textarea]`) only match direct children.
Wrap a control in another element and the group's padding and border rules stop applying.

### InputGroup.Root

Props type: `WithElementRef<HTMLAttributes<HTMLDivElement>>`.

| prop              | type                                  | default | required | bindable | what it does / why you would use it                                                                                     |
| ----------------- | ------------------------------------- | ------- | -------- | -------- | ----------------------------------------------------------------------------------------------------------------------- |
| `ref`             | `HTMLElement \| null`                 | `null`  | no       | yes      | The group `<div>`.                                                                                                      |
| `class`           | `string`                              | none    | no       | no       | Layout only (e.g. `max-w-md`).                                                                                          |
| `children`        | `Snippet`                             | none    | no       | no       | Addons, controls, buttons.                                                                                              |
| (all other props) | `HTMLAttributes<HTMLDivElement>` keys | native  | no       | no       | Forwarded: `id`, `aria-*`, `data-*`, `on*`. A consumer `role` overrides `role="group"`, which is set before the spread. |

Data attributes set: `data-slot="input-group"`, `role="group"`, `group/input-group` class (a Tailwind named group).

Fixed classes: `h-10`, `neoretro-shadow`, `neoretro-border`, `bg-background text-foreground`, `flex w-full items-center relative`. A textarea child switches the height to `auto` (`has-[>textarea]:h-auto`). Error state: `has-[[data-slot][aria-invalid=true]]:border-red` (a child with `data-slot` and `aria-invalid="true"` turns the border red).

### InputGroup.Addon

Props type: `WithElementRef<HTMLAttributes<HTMLDivElement>> & { align?: 'inline-start' | 'inline-end' | 'block-start' | 'block-end' }`.

| prop              | type                                                             | default          | required | bindable | what it does / why you would use it                                                                                                               |
| ----------------- | ---------------------------------------------------------------- | ---------------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `align`           | `'inline-start' \| 'inline-end' \| 'block-start' \| 'block-end'` | `'inline-start'` | no       | no       | Placement. `inline-*` puts the addon beside the input; `block-*` puts it on a row above or below (the group becomes a column). Sets `data-align`. |
| `ref`             | `HTMLElement \| null`                                            | `null`           | no       | yes      | The addon `<div>`.                                                                                                                                |
| `class`           | `string`                                                         | none             | no       | no       | Layout only.                                                                                                                                      |
| `children`        | `Snippet`                                                        | none             | no       | no       | Text, icons, buttons, kbd.                                                                                                                        |
| (all other props) | `HTMLAttributes<HTMLDivElement>` keys                            | native           | no       | no       | Forwarded. Your `onclick` runs before the built-in focus behavior, which is skipped if you call `preventDefault()` (see Pitfalls).                |

Data attributes set: `data-slot="input-group-addon"`, `data-align`, `role="group"`.

Built-in behavior: clicking the addon focuses the first `input` or `textarea` found by
`querySelector` in the addon's parent element (the `InputGroup` root when the addon is a direct child),
unless the click landed on a `<button>` (`closest('button')`). Clicks on other addon content, such as
`InputGroupText` or `Kbd`, also focus the field. A consumer `onclick` runs first; if it calls `e.preventDefault()`, the focus step is skipped.

### InputGroup.Button

Props type: `Omit<ComponentProps<typeof Button>, 'href' | 'size'> & { size?: 'xs' | 'sm' | 'icon-xs' | 'icon-sm'; color: Color }`.

| prop              | type                                              | default                         | required | bindable | what it does / why you would use it                                                               |
| ----------------- | ------------------------------------------------- | ------------------------------- | -------- | -------- | ------------------------------------------------------------------------------------------------- |
| `color`           | `Color`                                           | none                            | **yes**  | no       | Surface color (forwarded to `Button`).                                                            |
| `size`            | `'xs' \| 'sm' \| 'icon-xs' \| 'icon-sm'`          | `'xs'`                          | no       | no       | Height and padding (see below). Sets `data-size`. The Neo-Retro `Button` `size` is not forwarded. |
| `type`            | `'button' \| 'submit' \| 'reset'`                 | `'button'`                      | no       | no       | Native type.                                                                                      |
| `noShadow`        | `boolean`                                         | `true` (set before `restProps`) | no       | no       | Overridable: a consumer `noShadow` overrides the default.                                         |
| `ref`             | `HTMLElement \| null`                             | `null`                          | no       | yes      | The `<button>`.                                                                                   |
| `class`           | `string`                                          | none                            | no       | no       | Merged last, so it overrides the size classes.                                                    |
| `children`        | `Snippet`                                         | none                            | no       | no       | Button content.                                                                                   |
| (all other props) | Neo-Retro `Button` props (`HTMLButtonAttributes`) | native                          | no       | no       | Forwarded: `disabled`, `name`, `value`, `form`, `aria-*`, `on*`.                                  |

Size classes:

- `xs` (default): `h-6 gap-1 px-2`, svg `size-3.5`.
- `sm`: `h-8 gap-1.5 px-2.5`.
- `icon-xs`: `size-6 p-0`.
- `icon-sm`: `size-8 p-0`.

Data attributes set (through `Button`): `data-slot="button"`, `data-color`, `data-pressable`, and this component's `data-size`.

### InputGroup.Input

Props type: `ComponentProps<typeof Input>` (Neo-Retro `Input` props, including `color`, `type`, `noShadow`, `files`).

| prop              | type                                                                      | default                     | required | bindable | what it does / why you would use it                                |
| ----------------- | ------------------------------------------------------------------------- | --------------------------- | -------- | -------- | ------------------------------------------------------------------ |
| `value`           | from `HTMLInputAttributes`                                                | `undefined`                 | no       | yes      | Bound with `bind:value`.                                           |
| `files`           | `FileList \| null`                                                        | `undefined`                 | no       | yes      | Bound, but only meaningful for `type="file"` (see Pitfalls).       |
| `ref`             | `HTMLElement \| null`                                                     | `null`                      | no       | yes      | The `<input>`.                                                     |
| `noShadow`        | `boolean`                                                                 | `true` (set before `props`) | no       | no       | Overridable.                                                       |
| `data-slot`       | `string`                                                                  | `"input-group-control"`     | no       | no       | Overridable.                                                       |
| `class`           | `string`                                                                  | none                        | no       | no       | Merged after `rounded flex-1 border-0 bg-transparent shadow-none`. |
| (all other props) | Neo-Retro `Input` props (`color`, `type`, `placeholder`, `disabled`, ...) | native                      | no       | no       | Forwarded.                                                         |

### InputGroup.Textarea

Props type: `ComponentProps<typeof Textarea>` (Neo-Retro `Textarea` props).

| prop              | type                                                             | default                     | required | bindable | what it does / why you would use it                                            |
| ----------------- | ---------------------------------------------------------------- | --------------------------- | -------- | -------- | ------------------------------------------------------------------------------ |
| `value`           | `string`                                                         | `undefined`                 | no       | yes      | Bound with `bind:value`.                                                       |
| `ref`             | `HTMLElement \| null`                                            | `null`                      | no       | yes      | The `<textarea>`.                                                              |
| `noShadow`        | `boolean`                                                        | `true` (set before `props`) | no       | no       | Overridable.                                                                   |
| `data-slot`       | `string`                                                         | `"input-group-control"`     | no       | no       | Overridable.                                                                   |
| `class`           | `string`                                                         | none                        | no       | no       | Merged after `py-3 flex-1 resize-none border-none bg-transparent shadow-none`. |
| (all other props) | Neo-Retro `Textarea` props (`color`, `rows`, `placeholder`, ...) | native                      | no       | no       | Forwarded.                                                                     |

### InputGroup.Text

Props type: `WithElementRef<HTMLAttributes<HTMLSpanElement>>`. Renders `<span>`. No `data-slot`.
Classes: `gap-2 text-sm flex items-center`, svg `size-4`, `pointer-events-none`. Props: `ref`, `class`,
`children`, native `span` attributes.

## Underlying API (none; Neo-Retro components)

Plain `div` / `span` wrappers plus Neo-Retro components:

- `InputGroup.Button` renders Neo-Retro `Button`. Its `size`, `href`, and `data-size` are handled here, not by `Button`.
- `InputGroup.Input` renders Neo-Retro `Input`, with `noShadow` defaulting to `true`.
- `InputGroup.Textarea` renders Neo-Retro `Textarea`, with `noShadow` defaulting to `true`.

No Bits UI primitives are used, and no events, methods or CSS variables are added beyond those.

## Recipes

**Prefix and suffix text**

```svelte
<InputGroup>
  <InputGroupAddon>
    <InputGroupText>https://</InputGroupText>
  </InputGroupAddon>
  <InputGroupInput placeholder="example.com" />
  <InputGroupAddon align="inline-end">
    <InputGroupText>.com</InputGroupText>
  </InputGroupAddon>
</InputGroup>
```

**Composer: textarea with a send button below**

```svelte
<script lang="ts">
  let message = $state('');
</script>

<InputGroup>
  <InputGroupTextarea placeholder="Ask a question" bind:value={message} />
  <InputGroupAddon align="block-end">
    <InputGroupText>{message.length} chars</InputGroupText>
    <InputGroupButton color="green" size="sm" class="ms-auto">Send</InputGroupButton>
  </InputGroupAddon>
</InputGroup>
```

**Icon button inside the input**

```svelte
<script lang="ts">
  import MinusIcon from '@lucide/svelte/icons/minus';
</script>

<InputGroup>
  <InputGroupInput placeholder="Filter" />
  <InputGroupAddon align="inline-end">
    <InputGroupButton size="icon-xs" color="white" aria-label="Clear filter">
      <MinusIcon />
    </InputGroupButton>
  </InputGroupAddon>
</InputGroup>
```

**Keyboard shortcut hint** (uses Kbd)

```svelte
<InputGroup>
  <InputGroupInput placeholder="Search" />
  <InputGroupAddon align="inline-end">
    <Kbd color="white">/</Kbd>
  </InputGroupAddon>
</InputGroup>
```

**Invalid group**

```svelte
<InputGroup>
  <InputGroupInput aria-invalid="true" placeholder="Email" />
</InputGroup>
```

The root's `has-[[data-slot][aria-invalid=true]]:border-red` turns the border red when a child with `data-slot` has `aria-invalid="true"`. `InputGroupInput` has `data-slot="input-group-control"`, so the rule matches.

**Clicking the addon focuses the input**

```svelte
<InputGroupAddon>
  <InputGroupText>@</InputGroupText>
</InputGroupAddon>
```

Clicking the `@` focuses the input. A consumer `onclick` on the addon keeps this behavior; call `e.preventDefault()` in it to skip the focus.

## Styling and theming

- The group owns the border and shadow (`neoretro-border`, `neoretro-shadow`, `rounded`) and the background (`bg-background`). Children are borderless and transparent.
- Focus: the group root sets `outline-none`; it has no focus ring of its own. The inner control keeps its `focus-visible:neoretro-focus` (from Input or Textarea), so the focus outline appears on the inner field.
- Addon padding: `ps-3` for `inline-start`, `pe-3` for `inline-end`. Block addons: `px-3 pt-3` (block-start) or `px-3 pb-3` (block-end). The group's input gets `pb-3` when a `block-start` addon is present and `pt-3` when a `block-end` addon is present.
- Addon buttons get negative inline margins (`has-[>button]:ms-[-0.45rem]`), kbd gets `has-[>kbd]:ms-[-0.35rem]`, to sit flush against the edge.
- Disabled addon: `group-data-[disabled=true]/input-group:neoretro-disable`. Set `data-disabled="true"` on the group to dim addons.
- Colors: the group has no color prop. Buttons carry their own `color`. The input and textarea use `bg-transparent`.
- `class` is for layout and sizing only (`max-w-*`, `flex-1`, margins). Do not use it to override the border or shadow.

## Accessibility and keyboard

- The group and addons are `role="group"`. Give the group an `aria-label` when it has no visible label.
- The inner control keeps its native keyboard behavior. Tab moves through the addon buttons and the control in DOM order.
- Icon-only buttons need `aria-label`.
- Clicking an addon focuses the control (no keyboard equivalent is added).
- Invalid state is announced only if you set `aria-invalid` on the control. The border color alone is not an accessible signal.

## Pitfalls

- Passing `onclick` to `InputGroupAddon` does not replace the click-to-focus handler. Your handler runs first, and the focus still happens unless it calls `e.preventDefault()`.
- `InputGroupInput` binds `files` with a cast, so a non-file input never updates it. The cast hides that `files` only works for `type="file"`. Pass `type="file"` if you need `files`; the Input file branch then binds it (see the Input component).
- `noShadow` on `InputGroupButton`, `InputGroupInput`, and `InputGroupTextarea` is a default set before `{...restProps}`. A consumer can override it, which re-adds a shadow inside the group. Keep the default.
- `data-slot` on `InputGroupInput` and `InputGroupTextarea` is overridable. The group's invalid rule matches any element with a `data-slot` attribute, so overriding it does not break the rule.
- `InputGroupButton` never forwards its `size` to Neo-Retro `Button`, so `Button`'s own sizes (`default`, `sm`, `lg`, `icon`, `icon-sm`) are not used. Its own sizes are `xs`, `sm`, `icon-xs`, `icon-sm`; passing `size="default"` or `"lg"` is a type error.
- `InputGroupButton` requires `color` (type). Missing it renders an unthemed button.
- The `[&>input]` and `[&>textarea]` rules apply only to direct children. Wrapping the input in a `div` removes padding and border overrides.
- `InputGroupText` renders a `<span>`; it has no `data-slot`, so the group's `has-[>...]` rules do not match it. Its own classes add `pointer-events-none` on svg children only, so the text itself still receives clicks (and the addon focus handler runs).
- `InputGroupInput` with `color` adds `neoretro-clr` (a background color) alongside `bg-transparent`.
- Differences from shadcn-svelte: `color` required on `InputGroupButton`; Neo-Retro size set (`xs`, `sm`, `icon-xs`, `icon-sm`); `noShadow` defaults.

## Playground spec

```json
{
  "component": "input-group",
  "events": [
    {
      "name": "oninput",
      "part": "InputGroup.Input",
      "signature": "(event: Event & { currentTarget: EventTarget & HTMLInputElement }) => void"
    }
  ],
  "parts": [
    {
      "part": "InputGroup.Root",
      "props": [
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Layout classes only, for example max-w-md."
        }
      ]
    },
    {
      "part": "InputGroup.Addon",
      "props": [
        {
          "name": "align",
          "type": "'inline-start' | 'inline-end' | 'block-start' | 'block-end'",
          "control": "select",
          "options": ["inline-start", "inline-end", "block-start", "block-end"],
          "default": "inline-start",
          "required": false,
          "bindable": false,
          "description": "Addon placement; block-* stacks the group vertically."
        }
      ]
    },
    {
      "part": "InputGroup.Button",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Button surface color."
        },
        {
          "name": "size",
          "type": "'xs' | 'sm' | 'icon-xs' | 'icon-sm'",
          "control": "select",
          "options": ["xs", "sm", "icon-xs", "icon-sm"],
          "default": "xs",
          "required": false,
          "bindable": false,
          "description": "Button size."
        },
        {
          "name": "type",
          "type": "'button' | 'submit' | 'reset'",
          "control": "select",
          "options": ["button", "submit", "reset"],
          "default": "button",
          "required": false,
          "bindable": false,
          "description": "Native button type."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Disables the button."
        }
      ]
    },
    {
      "part": "InputGroup.Input",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Surface color passed to the Neo-Retro Input."
        },
        {
          "name": "type",
          "type": "InputType",
          "control": "select",
          "options": ["text", "email", "password", "number", "search", "url", "tel"],
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Native input type (file is not offered here)."
        },
        {
          "name": "placeholder",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Placeholder text."
        },
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Bound value."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Native disabled state."
        }
      ]
    },
    {
      "part": "InputGroup.Textarea",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Surface color passed to the Neo-Retro Textarea."
        },
        {
          "name": "placeholder",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Placeholder text."
        },
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Bound value."
        },
        {
          "name": "rows",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 12,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Visible rows."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "search",
      "props": {
        "InputGroup.Input": { "placeholder": "Search", "type": "search" },
        "InputGroup.Button": { "color": "blue", "size": "xs" }
      }
    },
    {
      "name": "composer",
      "props": {
        "InputGroup.Textarea": { "placeholder": "Message", "rows": 3 },
        "InputGroup.Button": { "color": "green", "size": "sm" }
      }
    }
  ],
  "slots": [
    { "name": "children", "part": "InputGroup.Text", "sample": "https://" },
    { "name": "children", "part": "InputGroup.Button", "sample": "Go" }
  ]
}
```
