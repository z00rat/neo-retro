---
name: button-group
title: Button Group
type: ui
category: actions
import: '#lib/components/ui/button-group/index.js'
source: src/lib/registry/ui/button-group/
underlying: [bits-ui@2.24.4 Separator]
---

# Button Group

## Overview

`ButtonGroup` joins several controls (usually `Button`) into one bordered strip. Neighboring controls
lose their inner corners and borders overlap by 2px, so the group reads as a single control. It also
provides `ButtonGroupText` (a static label cell) and `ButtonGroupSeparator` (a divider).

Use it for a row or column of related actions, such as a segmented toggle or a split button. Use
`Button` alone for a single action, `ToggleGroup` for stateful selection, and `InputGroup` when the
buttons sit inside an input's border.

## Install

`bun x shadcn-svelte@latest add button-group`

Registry dependencies: `separator`.
npm dependencies: none (`bits-ui` is used through the separator).

## Quick start

```svelte
<script lang="ts">
  import { ButtonGroup, ButtonGroupText } from '#lib/components/ui/button-group/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<ButtonGroup>
  <ButtonGroupText color="white">Sort</ButtonGroupText>
  <Button color="blue">Name</Button>
  <Button color="blue">Date</Button>
</ButtonGroup>
```

No props are required on `ButtonGroup.Root`. `ButtonGroupText` requires `color`.

## Anatomy

```
ButtonGroup.Root -> <div role="group">
  children: Button | ButtonGroupText | ButtonGroupSeparator | other controls
  ButtonGroup.Text      -> <div>  (or the child snippet's element)
  ButtonGroup.Separator -> Separator (bits-ui Separator.Root wrapper)
```

| part                    | export names                                | renders                                          | required? |
| ----------------------- | ------------------------------------------- | ------------------------------------------------ | --------- |
| `ButtonGroup.Root`      | `Root`, `ButtonGroup` (alias)               | `<div role="group">`                             | yes       |
| `ButtonGroup.Text`      | `Text`, `ButtonGroupText` (alias)           | `<div>` or `child` element                       | no        |
| `ButtonGroup.Separator` | `Separator`, `ButtonGroupSeparator` (alias) | Neo-Retro `Separator` (bits-ui `Separator.Root`) | no        |

## Neo-Retro API

Exports: `Root`, `Text`, `Separator`, `type ButtonGroupOrientation`, and the aliases
`ButtonGroup`, `ButtonGroupText`, `ButtonGroupSeparator`.

Types and functions:

- `type ButtonGroupOrientation = 'horizontal' | 'vertical'`.
- No functions or variants are exported.

### ButtonGroup.Root

Props type: `WithElementRef<HTMLAttributes<HTMLDivElement>> & { orientation?: ButtonGroupOrientation }`.

| prop              | type                                  | default        | required | bindable | what it does / why you would use it                                                                            |
| ----------------- | ------------------------------------- | -------------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------- |
| `ref`             | `HTMLElement \| null`                 | `null`         | no       | yes      | The group `<div>`.                                                                                             |
| `orientation`     | `'horizontal' \| 'vertical'`          | `'horizontal'` | no       | no       | Lays children in a row or column. Also sets `data-orientation` and changes which corners and borders collapse. |
| `class`           | `string`                              | none           | no       | no       | Layout only (e.g. `w-full`). The base class already sets `w-fit`.                                              |
| `children`        | `Snippet`                             | none           | no       | no       | Group members.                                                                                                 |
| (all other props) | `HTMLAttributes<HTMLDivElement>` keys | native         | no       | no       | Forwarded to the `<div>`: `id`, `aria-label`, `aria-labelledby`, `style`, `data-*`, `on*`.                     |

Data attributes set: `data-slot="button-group"`, `data-orientation` (the orientation value).
`role="group"` is set by the component.

Snippets: `children` only.

### ButtonGroup.Text

Props type: `WithElementRef<HTMLAttributes<HTMLDivElement>> & { color: Color; child?: Snippet<[{ props: Record<string, unknown> }]> }`.

| prop              | type                                  | default | required | bindable | what it does / why you would use it                                                                                                                                                                        |
| ----------------- | ------------------------------------- | ------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ref`             | `HTMLElement \| null`                 | `null`  | no       | yes      | The text element, in both branches. With `child`, it is set through an attachment on the element your snippet renders (see Pitfalls).                                                                      |
| `color`           | `Color`                               | none    | **yes**  | no       | Sets `data-color` and `neoretro-clr`.                                                                                                                                                                      |
| `child`           | `Snippet<[{ props }]>`                | none    | no       | no       | Render delegation. Receives `props` containing the rest props, merged `class`, `data-color`, `data-slot="button-group-text"` and an attachment that binds `ref`. Children are not rendered in this branch. |
| `class`           | `string`                              | none    | no       | no       | Merged after the base classes.                                                                                                                                                                             |
| `children`        | `Snippet`                             | none    | no       | no       | Text content in the default branch.                                                                                                                                                                        |
| (all other props) | `HTMLAttributes<HTMLDivElement>` keys | native  | no       | no       | Forwarded to the `<div>` (default branch) or to `props` (child branch).                                                                                                                                    |

Data attributes set: `data-slot="button-group-text"`, `data-color`.

### ButtonGroup.Separator

Props type: `ComponentProps<typeof Separator>`, which is the Neo-Retro `SeparatorProps`:
`Omit<SeparatorPrimitive.RootProps, 'color' | 'style'> & { color?: Color; thickness?: 'xs' | 'sm' | 'md' | 'lg'; style?: 'solid' | 'dashed' | 'dotted' | SeparatorPrimitive.RootProps['style']; children?: Snippet }`.

| prop          | type                                            | default        | required | bindable | what it does / why you would use it                                        |
| ------------- | ----------------------------------------------- | -------------- | -------- | -------- | -------------------------------------------------------------------------- |
| `ref`         | `HTMLElement \| null`                           | `null`         | no       | yes      | The separator `<div>`; `bind:ref` works.                                   |
| `orientation` | `'horizontal' \| 'vertical'`                    | `'vertical'`   | no       | no       | Vertical by default, since a horizontal group divides with vertical lines. |
| `color`       | `Color`                                         | `'black'`      | no       | no       | Line color.                                                                |
| `thickness`   | `'xs' \| 'sm' \| 'md' \| 'lg'`                  | `'sm'`         | no       | no       | Line width.                                                                |
| `style`       | `'solid' \| 'dashed' \| 'dotted'`, or CSS style | `'solid'`      | no       | no       | Line style keyword. Any other value is set as inline CSS (see Pitfalls).   |
| `decorative`  | `boolean`                                       | `false` (bits) | no       | no       | `true` gives `role="none"` and `aria-hidden="true"`.                       |
| `child`       | `Snippet<[{ props }]>`                          | none           | no       | no       | Bits render delegation (passed through).                                   |
| `children`    | `Snippet`                                       | none           | no       | no       | Center content of a labelled divider.                                      |
| `class`       | `string`                                        | none           | no       | no       | Merged; the group component sets `data-slot="button-group-separator"`.     |

Data attributes set by the group wrapper: `data-slot="button-group-separator"`, `orientation`.
Set by the Separator wrapper: `data-slot` (overridden here), `data-color`, `data-orientation`.
Set by Bits: `role`, `aria-orientation`, `aria-hidden` (when decorative), `data-orientation`, `data-separator-root`.

## Underlying API (bits-ui 2.24.4 Separator, through the Neo-Retro separator)

`ButtonGroup.Separator` renders the Neo-Retro `Separator`, which renders bits-ui `Separator.Root`.
Bits props (`SeparatorRootProps`):

| prop          | type                                  | default                                                         | bindable | wrapper behavior                                                                                                                                                                              |
| ------------- | ------------------------------------- | --------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `orientation` | `'horizontal' \| 'vertical'`          | `'horizontal'` in Bits; `'vertical'` in `ButtonGroup.Separator` | no       | Passed through. The group wrapper sets `vertical` by default.                                                                                                                                 |
| `decorative`  | `boolean`                             | `false`                                                         | no       | Passed through. `true` sets `role="none"` and `aria-hidden="true"`.                                                                                                                           |
| `child`       | `Snippet<[{ props }]>`                | none                                                            | no       | Passed through.                                                                                                                                                                               |
| `children`    | `Snippet`                             | none                                                            | no       | Bits renders `children` inside its `<div>`, but the Neo-Retro Separator destructures `children` and renders its own three-part block (line, content, line). The Bits path is never used here. |
| `id`          | `string`                              | generated                                                       | no       | Passed through.                                                                                                                                                                               |
| `ref`         | `HTMLElement \| null`                 | `null`                                                          | yes      | Forwarded via `bind:ref`.                                                                                                                                                                     |
| (HTML)        | `HTMLAttributes<HTMLDivElement>` keys | native                                                          | no       | Passed through.                                                                                                                                                                               |

Bits sets `role` (`separator` or `none`), `aria-orientation`, `aria-hidden` (only when decorative),
`data-orientation`, `data-separator-root`. No events, CSS variables or methods beyond these.

The Neo-Retro Separator never hides a Bits prop. The group wrapper only overrides `orientation`
(default `vertical`) and `data-slot`.

## Recipes

**Horizontal toolbar**

```svelte
<ButtonGroup aria-label="Text alignment">
  <Button color="white" aria-label="Align left">L</Button>
  <Button color="white" aria-label="Align center">C</Button>
  <Button color="white" aria-label="Align right">R</Button>
</ButtonGroup>
```

**Vertical stack**

```svelte
<ButtonGroup orientation="vertical">
  <Button color="green">Up</Button>
  <Button color="red">Down</Button>
</ButtonGroup>
```

**Split button with a divider**

```svelte
<script lang="ts">
  import MinusIcon from '@lucide/svelte/icons/minus';
</script>

<ButtonGroup>
  <Button color="blue">Save</Button>
  <ButtonGroupSeparator color="blue" />
  <Button color="blue" size="icon" aria-label="More save options">
    <MinusIcon />
  </Button>
</ButtonGroup>
```

**Labelled divider**

```svelte
<ButtonGroup>
  <Button color="white">Prev</Button>
  <ButtonGroupSeparator>
    {#snippet children()}<span class="text-xs">of 10</span>{/snippet}
  </ButtonGroupSeparator>
  <Button color="white">Next</Button>
</ButtonGroup>
```

**Render `ButtonGroupText` as a `<label>`** with `child`

```svelte
<ButtonGroupText color="yellow">
  {#snippet child({ props })}
    <label {...props} for="qty">Quantity</label>
  {/snippet}
</ButtonGroupText>
```

**Decorative divider** (hidden from assistive tech)

```svelte
<ButtonGroupSeparator decorative />
```

## Styling and theming

- The group has no color of its own. Each member sets its color (`Button` `color`, `ButtonGroupText` `color`).
- Group base: `rounded`, `w-fit`, `items-stretch`, `flex`. Children are `relative` and get `focus-visible:z-20`.
- Horizontal: members after the first lose their left corners and border overlap (`-ml-0.5`); members before the last lose their right corners (`rounded-e-none`).
- Vertical: `flex-col`, members after the first overlap by `-mt-0.5`, corners collapse top and bottom.
- Text cells: `neoretro-shadow neoretro-border neoretro-clr` (color-filled cell, shadow, 2px border), `px-4 text-sm font-medium`.
- Separator: `self-stretch`, `mx-px` (horizontal group) or `my-px` (vertical group).
- `class` is for layout only. Do not use it for member colors or borders.
- Focus: each `Button` uses `neoretro-focus`; the group raises the focused child with `z-20`.
- No animations beyond the members' own.

## Accessibility and keyboard

- The group is `role="group"`. Give it `aria-label` (or `aria-labelledby`) when it has no visible heading.
- Tab moves between members; each member is a native control. No arrow-key roving focus is implemented.
- `ButtonGroupSeparator` is `role="separator"` with `aria-orientation`. Set `decorative` for purely visual dividers.
- `ButtonGroupText` renders a `<div>`; it carries no role. Use `child` to render a semantic element when the text labels a control.

## Pitfalls

- `ButtonGroupText` requires `color` (type). Missing it is a type error.
- `ButtonGroupText` with `child`: `ref` is bound through an attachment on the element the snippet renders. Spread `props` onto that element so the attachment is applied; `bind:ref` then holds the element and resets to `null` when it unmounts.
- In the `child` branch, `children` are not rendered. Put content inside the child element.
- `ButtonGroupSeparator` defaults to `vertical`. Set `orientation="horizontal"` inside a vertical group.
- `color` on `ButtonGroupSeparator` defaults to `black`, not to `currentColor`.
- `style` on `ButtonGroupSeparator` takes two kinds of value. `solid`, `dashed` and `dotted` set the line variant. Any other value (a CSS string or object) is set as the separator's inline `style` attribute.
- The group's corner rules target direct children (`[&>*:not(:first-child)]`). Wrap a member in an extra element and the corners stop collapsing.
- `has-[select[aria-hidden=true]:last-child]` and `[data-slot=select-trigger]` rules are built in for select triggers; other custom controls rely only on the generic child rules.
- Differences from shadcn-svelte: `color` required on `ButtonGroupText`; Neo-Retro separator defaults (`black`, `sm`).

## Playground spec

```json
{
  "component": "button-group",
  "events": [],
  "parts": [
    {
      "part": "ButtonGroup.Root",
      "props": [
        {
          "name": "orientation",
          "type": "ButtonGroupOrientation",
          "control": "select",
          "options": ["horizontal", "vertical"],
          "default": "horizontal",
          "required": false,
          "bindable": false,
          "description": "Row or column layout; sets data-orientation and corner rules."
        },
        {
          "name": "aria-label",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Accessible name for the group."
        },
        {
          "name": "ref",
          "type": "HTMLElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Bound group element."
        }
      ]
    },
    {
      "part": "ButtonGroup.Text",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Surface color of the text cell."
        }
      ]
    },
    {
      "part": "ButtonGroup.Separator",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": "black",
          "required": false,
          "bindable": false,
          "description": "Divider color."
        },
        {
          "name": "thickness",
          "type": "'xs' | 'sm' | 'md' | 'lg'",
          "control": "select",
          "options": ["xs", "sm", "md", "lg"],
          "default": "sm",
          "required": false,
          "bindable": false,
          "description": "Divider width."
        },
        {
          "name": "style",
          "type": "'solid' | 'dashed' | 'dotted'",
          "control": "select",
          "options": ["solid", "dashed", "dotted"],
          "default": "solid",
          "required": false,
          "bindable": false,
          "description": "Divider line style keyword. Other values are set as inline CSS."
        },
        {
          "name": "orientation",
          "type": "'horizontal' | 'vertical'",
          "control": "select",
          "options": ["horizontal", "vertical"],
          "default": "vertical",
          "required": false,
          "bindable": false,
          "description": "Divider direction."
        },
        {
          "name": "decorative",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Hides the divider from assistive tech (role none, aria-hidden)."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "horizontal",
      "props": { "ButtonGroup.Root": { "orientation": "horizontal" }, "ButtonGroup.Text": { "color": "white" } }
    },
    { "name": "vertical", "props": { "ButtonGroup.Root": { "orientation": "vertical" } } }
  ],
  "slots": [
    { "name": "children", "part": "ButtonGroup.Root", "sample": "Group" },
    { "name": "children", "part": "ButtonGroup.Text", "sample": "Sort" }
  ]
}
```
