---
name: field
title: Field
type: ui
category: forms
import: '#lib/components/ui/field/index.js'
source: src/lib/registry/ui/field/
underlying: [bits-ui@2.24.4 Label, bits-ui@2.24.4 Separator]
---

# Field

## Overview

`Field` is a layout system for form controls. It groups a label, the control, a description and an
error message in a consistent stack, and handles vertical, horizontal and responsive arrangements.
It adds no state: you pass `data-invalid` and `data-disabled` yourself, and the parts style from them.

Use it for every form row. Use `Label` alone for a standalone label, and `Input` / `Textarea` for the
control itself. Use `FieldSet` and `FieldLegend` to group related fields (for example radio groups).

## Install

`bun x shadcn-svelte@latest add field`

Registry dependencies: `label`, `separator`.
npm dependencies: none listed. Through those dependencies the component imports
`bits-ui` (Label and Separator primitives) and the `clsx` and `tailwind-merge` helpers.

## Quick start

```svelte
<script lang="ts">
  import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
  } from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';

  let email = $state('');
  let error = $derived(email.includes('@') ? undefined : { message: 'Enter a valid email' });
</script>

<FieldSet>
  <FieldLegend>Account</FieldLegend>
  <FieldGroup>
    <Field data-invalid={!!error}>
      <FieldLabel for="email">Email</FieldLabel>
      <Input id="email" type="email" color="blue" aria-invalid={!!error} bind:value={email} />
      <FieldDescription>We never share your email.</FieldDescription>
      <FieldError errors={[error]} />
    </Field>
  </FieldGroup>
</FieldSet>
```

No prop is required on `Field`. `FieldError` renders nothing until it has messages or children.

## Anatomy

```
FieldSet            -> <fieldset>
  FieldLegend       -> <legend>
  FieldGroup        -> <div>  (container query root, @container/field-group)
    Field           -> <div role="group">
      FieldContent  -> <div>   (optional: groups title and description)
        FieldTitle  -> <div>
        FieldDescription -> <p>
      FieldLabel    -> <label> (Neo-Retro Label)
      control       -> Input / Textarea / InputOTP / ...
      FieldSeparator -> Separator (bits-ui Separator.Root)
      FieldError    -> <div role="alert">
```

| part                | export names                              | renders                            | required? |
| ------------------- | ----------------------------------------- | ---------------------------------- | --------- |
| `Field.Root`        | `Field`                                   | `<div role="group">`               | yes       |
| `Field.Set`         | `Set`, `FieldSet` (alias)                 | `<fieldset>`                       | no        |
| `Field.Legend`      | `Legend`, `FieldLegend` (alias)           | `<legend>`                         | no        |
| `Field.Group`       | `Group`, `FieldGroup` (alias)             | `<div>`                            | no        |
| `Field.Content`     | `Content`, `FieldContent` (alias)         | `<div>`                            | no        |
| `Field.Label`       | `Label`, `FieldLabel` (alias)             | `<label>` via Neo-Retro `Label`    | no        |
| `Field.Title`       | `Title`, `FieldTitle` (alias)             | `<div>`                            | no        |
| `Field.Description` | `Description`, `FieldDescription` (alias) | `<p>`                              | no        |
| `Field.Separator`   | `Separator`, `FieldSeparator` (alias)     | Neo-Retro `Separator`              | no        |
| `Field.Error`       | `Error`, `FieldError` (alias)             | `<div role="alert">` (conditional) | no        |

## Neo-Retro API

Exports from `index.ts`: `Field`, `Set`, `Legend`, `Group`, `Content`, `Label`, `Title`, `Description`,
`Separator`, `Error`, and the aliases `FieldSet`, `FieldLegend`, `FieldGroup`, `FieldContent`,
`FieldLabel`, `FieldTitle`, `FieldDescription`, `FieldSeparator`, `FieldError`.

No types, variants or functions are exported from `index.ts`. The orientation and variant literal
types are inline in each component.

### Field.Root

Props type: `WithElementRef<HTMLAttributes<HTMLDivElement>> & { orientation?: 'vertical' | 'horizontal' | 'responsive' }`.

| prop              | type                                         | default      | required | bindable | what it does / why you would use it                                                                                       |
| ----------------- | -------------------------------------------- | ------------ | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------- |
| `ref`             | `HTMLElement \| null`                        | `null`       | no       | yes      | The `<div>`.                                                                                                              |
| `orientation`     | `'vertical' \| 'horizontal' \| 'responsive'` | `'vertical'` | no       | no       | Stack vs row. `responsive` stacks and switches to a row inside a `FieldGroup` whose width passes `@md` (container query). |
| `class`           | `string`                                     | none         | no       | no       | Layout only.                                                                                                              |
| `children`        | `Snippet`                                    | none         | no       | no       | Field content.                                                                                                            |
| (all other props) | `HTMLAttributes<HTMLDivElement>` keys        | native       | no       | no       | Forwarded to the `<div>`: `id`, `data-invalid`, `data-disabled`, `aria-*`, `on*`.                                         |

Data attributes set: `data-slot="field"`, `data-orientation`, `role="group"`.
You must set `data-invalid` and `data-disabled` yourself. The styles read them (see Styling).

### Field.Set

Props type: `WithElementRef<HTMLFieldsetAttributes>`. Renders `<fieldset>`, `data-slot="field-set"`.
Props: `ref` (bindable), `children`, `class`, plus every `HTMLFieldsetAttributes` key (`disabled`,
`form`, `name`, `aria-*`, `on*`). The disabled state of a native `<fieldset disabled>` is not
mirrored into `data-disabled`.

### Field.Legend

Props type: `WithElementRef<HTMLAttributes<HTMLLegendElement>> & { variant?: 'legend' | 'label' }`.

| prop      | type                  | default    | what it does                                                        |
| --------- | --------------------- | ---------- | ------------------------------------------------------------------- |
| `variant` | `'legend' \| 'label'` | `'legend'` | `legend` is `text-base`; `label` is `text-sm`. Sets `data-variant`. |
| `ref`     | `HTMLElement \| null` | `null`     | Bound `<legend>`.                                                   |

Data attributes set: `data-slot="field-legend"`, `data-variant`. The class `mb-3 font-medium`.

### Field.Group

Props type: `WithElementRef<HTMLAttributes<HTMLDivElement>>`. Renders `<div>`, `data-slot="field-group"`.
Adds `@container/field-group` so `Field` with `orientation="responsive"` can use container queries.
Props: `ref`, `class`, `children`, native `div` attributes.

### Field.Content

Props type: `WithElementRef<HTMLAttributes<HTMLDivElement>>`. Renders `<div>`, `data-slot="field-content"`.
Groups title and description; `flex-1 flex-col`. Props: `ref`, `class`, `children`, native `div` attributes.

### Field.Label

Props type: `ComponentProps<typeof Label>` = Neo-Retro `Label.Root` props (Bits `LabelRootProps`).

| prop              | type                   | default | what it does            |
| ----------------- | ---------------------- | ------- | ----------------------- |
| `for`             | `string`               | none    | Id of the control.      |
| `ref`             | `HTMLElement \| null`  | `null`  | Bound `<label>`.        |
| `children`        | `Snippet`              | none    | Label text.             |
| `child`           | `Snippet<[{ props }]>` | none    | Bits render delegation. |
| (all other props) | `HTMLLabelAttributes`  | native  | Forwarded.              |

Renders the Neo-Retro `Label` (`data-slot="field-label"` overrides its `label` slot). Applies
`group-data-[disabled=true]/field:neoretro-disable`. Layout: `w-fit`, and when it wraps a `Field` child (`has-[>[data-slot=field]]`) it becomes a bordered card (`w-full`, `flex-col`, `neoretro-border`, `rounded`).

### Field.Title

Props type: `WithElementRef<HTMLAttributes<HTMLDivElement>>`. `data-slot="field-title"`. Medium weight
`text-sm`; `group-data-[disabled=true]/field:neoretro-disable`. Props: `ref`, `class`, `children`, `div` attributes.

### Field.Description

Props type: `WithElementRef<HTMLAttributes<HTMLParagraphElement>>`. Renders `<p>`, `data-slot="field-description"`.
`text-sm`, `[&>a]:neoretro-link` (links inside get the Neo-Retro link style).
Props: `ref`, `class`, `children`, native `p` attributes.

### Field.Separator

Props type: `Omit<SeparatorPrimitive.RootProps, 'color' | 'style'> & { color?: Color; thickness?: 'xs' | 'sm' | 'md' | 'lg'; style?: 'solid' | 'dashed' | 'dotted' | SeparatorPrimitive.RootProps['style']; children?: Snippet }`).

| prop          | type                                            | default               | what it does                                                                                   |
| ------------- | ----------------------------------------------- | --------------------- | ---------------------------------------------------------------------------------------------- |
| `orientation` | `'horizontal' \| 'vertical'`                    | `'horizontal'` (Bits) | Line direction.                                                                                |
| `color`       | `Color`                                         | `'black'`             | Line color.                                                                                    |
| `thickness`   | `'xs' \| 'sm' \| 'md' \| 'lg'`                  | `'sm'`                | Line width.                                                                                    |
| `style`       | `'solid' \| 'dashed' \| 'dotted'`, or CSS style | `'solid'`             | Line style keyword. Any other value is set as the inline CSS `style` attribute (see Pitfalls). |
| `children`    | `Snippet`                                       | none                  | Centered text; the line splits around it.                                                      |
| `decorative`  | `boolean`                                       | `false`               | `true` gives `role="none"` and `aria-hidden`.                                                  |
| `ref`         | `HTMLElement \| null`                           | `null`                | See Pitfalls.                                                                                  |

Renders with `data-slot="field-separator"` and class `-mx-1 my-1`.

### Field.Error

Props type: `WithElementRef<HTMLAttributes<HTMLDivElement>> & { children?: Snippet; errors?: Array<{ message?: string } | undefined> }`.

| prop       | type                                       | default     | what it does                                                              |
| ---------- | ------------------------------------------ | ----------- | ------------------------------------------------------------------------- |
| `errors`   | `Array<{ message?: string } \| undefined>` | `undefined` | Error objects. Messages are de-duplicated (`Set`) and empty ones dropped. |
| `children` | `Snippet`                                  | none        | Custom content; when given, it replaces the messages.                     |
| `ref`      | `HTMLElement \| null`                      | `null`      | Bound `<div>`.                                                            |

Rendering rules:

- No `children` and no messages: renders nothing (no element at all).
- `children` given: renders the children.
- One unique message: renders the text.
- Several unique messages: renders a `<ul>` with one `<li>` per message.

Data attributes set: `data-slot="field-error"`, `role="alert"`. Class `text-sm font-bold text-red`.

## Underlying API (bits-ui 2.24.4 Label and Separator, plus native HTML)

- `Field.Label` renders Neo-Retro `Label`, which renders bits-ui `Label.Root`. Its props and data attributes are documented on the Label reference page. Summary: `ref`, `id` (generated), `for`, `child`, `children`, `style`, native `label` attributes; `data-label-root`; `onmousedown` (prevents double-click text selection).
- `Field.Separator` renders Neo-Retro `Separator`, which renders bits-ui `Separator.Root`. Bits props: `orientation` (default `horizontal`), `decorative` (default `false`), `child`, `id` (generated), `ref` (bindable), native `div` attributes. Bits sets `role` (`separator` or `none`), `aria-orientation`, `aria-hidden` (when decorative), `data-orientation`, `data-separator-root`.
- `Field.Set` renders a native `<fieldset>`: `disabled` disables every descendant control and removes them from submission, `form` associates it with a form by id, `name` names the group. The first `<legend>` child is its caption. `Field.Legend` renders a native `<legend>` (global attributes only).
- `Field.Label` takes native `for` (the id of the labelled control) and `form` (the form owner). `Field.Set` takes `form` and `name`.

The Field parts themselves are plain HTML. Nothing is hidden; the wrappers only set `data-slot`, classes and `bind:this`.

## Recipes

**Horizontal checkbox-style row** (control and label side by side)

```svelte
<Field orientation="horizontal">
  <Checkbox id="news" />
  <FieldLabel for="news">Newsletter</FieldLabel>
</Field>
```

`Checkbox` is a separate registry item (not documented here). `orientation="horizontal"` makes the row
flex with items centered; the field label takes `flex-auto` through a `*:data-[slot=field-label]` rule.

**Responsive layout inside a group**

```svelte
<FieldGroup>
  <Field orientation="responsive">
    <FieldLabel for="first">First name</FieldLabel>
    <Input id="first" />
  </Field>
  <Field orientation="responsive">
    <FieldLabel for="last">Last name</FieldLabel>
    <Input id="last" />
  </Field>
</FieldGroup>
```

Below the `@md` container width each Field stacks; above it, the label and control sit in a row.

**Invalid field with several messages**

```svelte
<Field data-invalid={true}>
  <FieldLabel for="pw">Password</FieldLabel>
  <Input id="pw" type="password" color="red" aria-invalid="true" />
  <FieldError errors={[{ message: 'At least 8 characters' }, { message: 'Needs a number' }]} />
</Field>
```

**Custom error content**

```svelte
<FieldError>
  {#snippet children()}<span>Too many attempts. Try again later.</span>{/snippet}
</FieldError>
```

**Disabled field**

```svelte
<Field data-disabled="true">
  <FieldLabel for="team">Team</FieldLabel>
  <Input id="team" disabled />
</Field>
```

`data-disabled="true"` on the `Field` dims `FieldLabel` and `FieldTitle` (`group-data-[disabled=true]/field`).

**Divider with text**

```svelte
<FieldSeparator>or</FieldSeparator>
```

## Styling and theming

- Field: `gap-3`, `w-full`, `flex-col` (vertical), row layouts for horizontal and responsive. Child widths `*:w-full` in vertical mode.
- Invalid: `data-[invalid=true]:text-red` on `Field`. Set `data-invalid`; the color only changes the text color of the Field's own content. Control borders still come from the control (`aria-invalid` on `Input`).
- Disabled: `group-data-[disabled=true]/field:neoretro-disable` on `FieldLabel` and `FieldTitle`. Set `data-disabled="true"` on the `Field`.
- Legend: `mb-3 font-medium`; `text-base` for `variant="legend"`, `text-sm` for `variant="label"`.
- Description: `text-sm`, links get `neoretro-link`.
- Error: `text-sm font-bold text-red`.
- Separator: `-mx-1 my-1`; line color is `Color` (default `black`).
- Colors: `text-red` is the Neo-Retro red text class. No color prop exists on `Field` itself.
- `class` is for layout and spacing only.
- No animations.

## Accessibility and keyboard

- `Field` is `role="group"`. Give it an accessible name if it has no visible legend (or put it inside a `FieldSet` with a `FieldLegend`).
- `FieldError` is `role="alert"`: screen readers announce it when it appears. It renders nothing when empty, so it appears and disappears from the DOM.
- Connect the label to the control with `for` / `id`. Connect the description and error to the control with `aria-describedby`; the components do not do this automatically.
- `aria-invalid` on the control is not set by `Field`. Set it yourself.
- `FieldSeparator` is `role="separator"` unless `decorative`.
- `FieldSet` and `FieldLegend` are the native pair. A `legend` names the group for screen readers, so use it instead of a heading inside a `label`.
- Keyboard: none of its own. Focus stays with the control.

## Pitfalls

- `data-invalid` and `data-disabled` are not set by the components. Forgetting them leaves the Field and label unstyled.
- `FieldSeparator` does not declare `ref` as `$bindable`. It passes `restProps` (including `ref`) to the Neo-Retro Separator, which does bind it. Use `ref={...}` (one-way) if you need the element.
- `FieldSeparator`'s `style` prop takes two kinds of value. `solid`, `dashed` and `dotted` set the line variant. Any other value (a CSS string or object) is set as the inline `style` attribute of the separator.
- `FieldError` with `errors` containing only `undefined` or objects without `message` renders nothing.
- `FieldError` with `children` renders even when `errors` is empty. Passing an empty snippet still counts as content (`!!children`).
- `orientation="responsive"` needs a `FieldGroup` ancestor (`@container/field-group`). Without it the responsive classes never match and the field stays vertical on small widths.
- `FieldLabel` with a `Field` child changes layout (card style). Do not nest a `Field` inside a label unless you want that.
- `FieldLegend` `variant` changes text size only; semantic `legend` is always used.
- `FieldSet` has no built-in disabled wiring; use the native `disabled` attribute on the `fieldset`, and set `data-disabled` on `Field` if you want the label styles.
- Differences from shadcn-svelte: `variant` on legend and `FieldError` `errors` shape are Neo-Retro APIs; the separator is the Neo-Retro `Separator`.

## Playground spec

```json
{
  "component": "field",
  "events": [],
  "parts": [
    {
      "part": "Field.Root",
      "props": [
        {
          "name": "orientation",
          "type": "'vertical' | 'horizontal' | 'responsive'",
          "control": "select",
          "options": ["vertical", "horizontal", "responsive"],
          "default": "vertical",
          "required": false,
          "bindable": false,
          "description": "Stack, row, or responsive layout (responsive needs a FieldGroup ancestor)."
        },
        {
          "name": "data-invalid",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Styles the Field text red. Set by the consumer."
        },
        {
          "name": "data-disabled",
          "type": "'true' | undefined",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Dims FieldLabel and FieldTitle. Set by the consumer as data-disabled=\"true\"."
        }
      ]
    },
    {
      "part": "Field.Legend",
      "props": [
        {
          "name": "variant",
          "type": "'legend' | 'label'",
          "control": "select",
          "options": ["legend", "label"],
          "default": "legend",
          "required": false,
          "bindable": false,
          "description": "Text size: legend is text-base, label is text-sm."
        }
      ]
    },
    {
      "part": "Field.Label",
      "props": [
        {
          "name": "for",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Id of the labelled control."
        }
      ]
    },
    {
      "part": "Field.Error",
      "props": [
        {
          "name": "errors",
          "type": "Array<{ message?: string } | undefined>",
          "control": "json",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Error objects; unique messages are shown."
        }
      ]
    },
    {
      "part": "Field.Separator",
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
          "default": "horizontal",
          "required": false,
          "bindable": false,
          "description": "Divider direction."
        }
      ]
    },
    {
      "part": "Field.Description",
      "props": []
    }
  ],
  "presets": [
    { "name": "vertical", "props": { "Field.Root": { "orientation": "vertical" }, "Field.Label": { "for": "email" } } },
    {
      "name": "invalid",
      "props": {
        "Field.Root": { "orientation": "vertical", "data-invalid": true },
        "Field.Error": { "errors": [{ "message": "Required" }] }
      }
    },
    { "name": "divider", "props": { "Field.Separator": { "color": "blue", "thickness": "md" } } }
  ],
  "slots": [
    { "name": "children", "part": "Field.Label", "sample": "Email" },
    { "name": "children", "part": "Field.Description", "sample": "We never share your email." },
    { "name": "children", "part": "Field.Separator", "sample": "or" }
  ]
}
```
