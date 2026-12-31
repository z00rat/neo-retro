---
name: input
title: Input
type: ui
category: forms
import: '#lib/components/ui/input/index.js'
source: src/lib/registry/ui/input/
underlying: []
---

# Input

## Overview

`Input` is a single-line text field styled with the Neo-Retro border, hard shadow, focus ring and
disabled treatment. It renders one native `<input>` element and adds no behavior of its own.

Use it for any single-line value: text, email, password, number, date, search, and file uploads
(`type="file"`). Use `Textarea` for multi-line text, `InputGroup` when an addon or button sits
inside the field border, and `InputOTP` for fixed-length one-time codes.

## Install

`bun x shadcn-svelte@latest add input`

Registry dependencies: none.
npm dependencies: none. The component uses the project's `cn` helper (`clsx`, `tailwind-merge`).

## Quick start

```svelte
<script lang="ts">
  import { Input } from '#lib/components/ui/input/index.js';
  import { Label } from '#lib/components/ui/label/index.js';

  let email = $state('');
</script>

<Label for="email">Email</Label>
<Input id="email" type="email" color="blue" placeholder="you@example.com" bind:value={email} />
```

`Input` has no required props. `color` is optional; without it the field uses `bg-background`
and `text-foreground`.

## Anatomy

```
Input.Root   -> <input>
```

| part         | export names            | renders   | required? |
| ------------ | ----------------------- | --------- | --------- |
| `Input.Root` | `Root`, `Input` (alias) | `<input>` | yes       |

## Neo-Retro API

Exports: `Root` (component), `Input` (same component, alias).

No types, variants or functions are exported. The `Props` and `InputType` types are local to the component.

### Input.Root

Props type: `WithElementRef<Omit<HTMLInputAttributes, 'type'> & ({ type: 'file'; files?: FileList | null } | { type?: InputType; files?: undefined })> & { noShadow?: boolean } & { color?: Color }`,
where `InputType = Exclude<HTMLInputTypeAttribute, 'file'>`.

| prop              | type                                                                   | default              | required | bindable | what it does / why you would use it                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------- | ---------------------------------------------------------------------- | -------------------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ref`             | `HTMLElement \| null`                                                  | `null`               | no       | yes      | The `<input>` element (`bind:this`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `value`           | from `HTMLInputAttributes` (Svelte types it as `any`)                  | `undefined`          | no       | yes      | Bound with `bind:value`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `files`           | `FileList \| null` (only when `type="file"`)                           | `undefined`          | no       | yes      | Bound with `bind:files`. Ignored on non-file types because the non-file branch does not bind it.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `type`            | `'file'` or `InputType` (any `HTMLInputTypeAttribute` except `'file'`) | none (native `text`) | no       | no       | Input type. `'file'` switches to the file branch, which adds `bind:files`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `color`           | `Color` (see `$colors`)                                                | `undefined`          | no       | no       | Sets `data-color` and switches to `neoretro-clr` (theme surface). Unset uses `bg-background text-foreground`.                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `noShadow`        | `boolean`                                                              | `false`              | no       | no       | `true` drops the `neoretro-shadow` class. Used by `InputGroupInput`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `class`           | `string`                                                               | none                 | no       | no       | Layout and sizing only (see Styling).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `data-slot`       | `string`                                                               | `"input"`            | no       | no       | Overrides the slot marker. `InputGroupInput` sets it to `input-group-control`.                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| (all other props) | every `HTMLInputAttributes` key                                        | native               | no       | no       | Forwarded to `<input>` via `{...restProps}`: `name`, `placeholder`, `disabled`, `readonly`, `required`, `min`, `max`, `step`, `pattern`, `minlength`, `maxlength`, `autocomplete`, `autocapitalize`, `autofocus`, `form`, `list`, `inputmode`, `size`, `accept` and `multiple` (file and email), `capture` (file), `alt`/`src`/`width`/`height` (image), `formaction`/`formenctype`/`formmethod`/`formnovalidate`/`formtarget` (submit and image), `popovertarget`/`popovertargetaction` (button), `aria-*`, `id`, and the `on*` handlers. |

Data attributes set on the element: `data-slot` (default `input`), `data-color` (only when `color` is set).

Color inheritance: the input has no child elements, so `color` applies only to this element.

No snippets (`children`, `child`) are accepted.

## Underlying API (none)

Plain HTML `<input>`. Every `HTMLInputAttributes` key passes through `{...restProps}` unchanged. The
wrapper fixes `class` (merged with `cn`), `data-slot`, `data-color`, and `bind:this` for `ref`. It
hides nothing except the `type` prop typing (file vs non-file).

Native attributes that matter (per MDN):

- `type`: sets the control and the attributes it supports. Unknown values fall back to `text`. `hidden`, `image`, `button`, `reset`, `submit`, `checkbox`, `radio` and `range` have their own rules. `datetime` is obsolete.
- Constraints: `required`, `min`/`max`/`step` (`date`, `month`, `week`, `time`, `datetime-local`, `number`, `range`; `step` defaults to 1 for `number` and `range`, and `step="any"` disables stepping), `minlength`/`maxlength` (UTF-16 code units; browsers stop typing at `maxlength`), `pattern` (MDN: wrapped as `^(?:pattern)$` and compiled with the `v` flag; ignored if invalid).
- Suggestions: `list` (id of a `<datalist>`; valid on text-like, date/time, `number`, `range`, `color`), `autocomplete`, `autocapitalize` (not for `url`, `email`, `password`), `inputmode`.
- Text: `placeholder` (not a label), `readonly` (focusable and submitted; not for `range`, `color`, `checkbox`, `radio`, buttons), `disabled` (not focusable and not submitted), `size` (visible width for text-like types), `name` (required for submission; the name also becomes a property of `form.elements`).
- Files: `accept`, `multiple`, `capture`. `files` is bound only in the file branch.
- Buttons: `formaction`, `formenctype`, `formmethod`, `formnovalidate`, `formtarget` (`image` and `submit`); `popovertarget`, `popovertargetaction` (`button`).
- Methods on the element (via `ref`): `select()`, `setSelectionRange()`, `setRangeText()`, `showPicker()`, `stepUp()`/`stepDown()`, `checkValidity()`, `reportValidity()`, `setCustomValidity()`.
- Styling hooks: `:valid`, `:invalid`, `:user-invalid`, `:placeholder-shown`, `:in-range`, `:out-of-range`, `:read-only`, `::placeholder`, `caret-color`, `field-sizing`.

The component does not style native `:invalid`. Only `aria-invalid="true"` drives `neoretro-invalid`.

## Recipes

**Controlled value**

```svelte
<script lang="ts">
  import { Input } from '#lib/components/ui/input/index.js';

  let name = $state('');
</script>

<Input color="green" bind:value={name} /><p>Hello {name}</p>
```

**Invalid state with a message**

```svelte
<Input color="red" aria-invalid={!!error} aria-describedby="email-error" bind:value={email} />
```

`neoretro-invalid` draws a red line-through and red decoration when `aria-invalid="true"`. Set
`aria-invalid` yourself; the component never sets it.

**File upload with bound FileList**

```svelte
<script lang="ts">
  import { Input } from '#lib/components/ui/input/index.js';

  let files = $state<FileList | null>(null);
</script>

<Input type="file" accept="image/*" color="yellow" bind:files />
```

**Without the shadow (inside a bordered container)**

```svelte
<Input noShadow class="border-0" placeholder="Search" />
```

Use `noShadow` for the shadow. Do not use `class` to remove borders (see Styling).

**Native form submission**: pass `name` and `required`; the component does not wrap a `<form>`.

**Suggestions from a datalist** (MDN `list`; the browser decides how the suggestions look)

```svelte
<Input list="fruits" placeholder="Pick a fruit" color="green" bind:value={fruit} />
<datalist id="fruits">
  <option value="Apple"></option>
  <option value="Banana"></option>
</datalist>
```

**Number with a range** (MDN: `step` defaults to 1, so decimals fail validation unless you set `step`)

```svelte
<Input type="number" min={0} max={10} step={0.5} color="cyan" bind:value={qty} />
```

**Custom validation message** (MDN pattern: clear the custom error on every change, or the field never submits)

```svelte
<script lang="ts">
  let el: HTMLInputElement | null = $state(null);
  function check() {
    if (!el) return;
    el.setCustomValidity(el.value === '' ? 'Enter your name.' : '');
  }
</script>

<Input bind:ref={el} required color="red" oninput={check} oninvalid={check} />
```

**Show the browser date or time picker from a button**

```svelte
<script lang="ts">
  let el: HTMLInputElement | null = $state(null);
</script>

<Input type="date" bind:ref={el} color="yellow" />
<button type="button" onclick={() => el?.showPicker()}>Open picker</button>
```

`showPicker()` needs a user activation, which a click provides.

## Styling and theming

- `color` (`Color`, one of the 16 theme color names) switches the surface to the theme color: `data-color` plus `neoretro-clr` (`bg-clr text-on-clr`). Without `color`, the field is `bg-background text-foreground` and the selection colors are inverted.
- Border: `neoretro-border` (2px `border-border`). Shadow: `neoretro-shadow` (unless `noShadow`).
- Corners: `rounded`. Height `h-10`, padding `px-3 py-2`, `text-sm`.
- Focus: `focus-visible:neoretro-focus` (outline in `ring` color, offset 2, z-10).
- Disabled: `disabled:neoretro-disable` (line-through, `cursor-not-allowed`, `contrast-75`, `saturate-75`).
- Invalid: `neoretro-invalid`, active on `aria-invalid="true"`.
- Placeholder: `placeholder:text-current/50`.
- `class` is for layout and sizing (`w-*`, `max-w-*`, margins). Do not use it for colors, borders, shadows or corners.
- No CSS variables are declared by this component; it reads `--clr`, `--on-clr`, theme `--color-border`, `--shadow-shadow`.
- Animations: none.

## Accessibility and keyboard

- The component adds no ARIA. Label the field with `Label` (`for` + matching `id`) or wrap it in a `<label>`, and supply `aria-describedby` for hints and errors.
- `aria-invalid` is visual only. Set it yourself; the field gets the red line-through, but screen readers only hear it when the attribute is present (it is still passed through).
- Keyboard: native text editing. Tab moves focus; the focus ring is visible on `:focus-visible` only.
- The file branch is the native file picker. Keyboard activation is native.

## Pitfalls

- `files` is bound only in the `type="file"` branch. Using `bind:files` with a non-file type does nothing.
- `pattern` is anchored by the browser (MDN wraps it as `^(?:...)$`). Do not write anchors yourself, and do not expect a partial match to pass.
- Browser validation is not styled. The component styles only `aria-invalid="true"`, so a field that is `:invalid` by native rules (for example `required` and empty) looks normal until you set `aria-invalid`.
- `placeholder` is not a label (MDN). It disappears once the user types; use `Label` for the name.
- `noShadow` is a component prop, not a variant class. Passing `class="shadow-none"` does not match the shadow guarantee; use `noShadow`.
- Differences from shadcn-svelte: `noShadow` and `color` are Neo-Retro props. `color` is optional here (Button and Kbd require it).
- Nothing is validated or required by the component; `required` and `pattern` are native constraints only.

## Playground spec

```json
{
  "component": "input",
  "events": [
    {
      "name": "oninput",
      "part": "Input.Root",
      "signature": "(event: Event & { currentTarget: EventTarget & HTMLInputElement }) => void"
    },
    {
      "name": "onchange",
      "part": "Input.Root",
      "signature": "(event: Event & { currentTarget: EventTarget & HTMLInputElement }) => void"
    }
  ],
  "parts": [
    {
      "part": "Input.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Surface color. Sets data-color and neoretro-clr. Unset uses background and foreground."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Removes the hard shadow."
        },
        {
          "name": "type",
          "type": "InputType",
          "control": "select",
          "options": [
            "text",
            "email",
            "password",
            "number",
            "search",
            "tel",
            "url",
            "date",
            "time",
            "datetime-local",
            "month",
            "week",
            "file"
          ],
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Native input type. 'file' enables the files binding. Other HTMLInputTypeAttribute values are also valid."
        },
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Bound field value."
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
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Native disabled state, shows the disabled style."
        },
        {
          "name": "required",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Native required constraint."
        },
        {
          "name": "readonly",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Native read-only state."
        },
        {
          "name": "name",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Form field name."
        },
        {
          "name": "aria-invalid",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Shows the invalid style (red line-through). Set by the consumer."
        },
        {
          "name": "min",
          "type": "number | string",
          "control": "number",
          "min": 0,
          "max": 100,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Lowest allowed value for number, range and date types (native)."
        },
        {
          "name": "max",
          "type": "number | string",
          "control": "number",
          "min": 0,
          "max": 100,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Highest allowed value for number, range and date types (native)."
        },
        {
          "name": "step",
          "type": "number | 'any'",
          "control": "number",
          "min": 0,
          "max": 10,
          "step": 0.1,
          "default": 1,
          "required": false,
          "bindable": false,
          "description": "Allowed increment for number, range and date types (native). Browser default is 1 for number and range."
        },
        {
          "name": "minlength",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 100,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Minimum length for text-like types (native)."
        },
        {
          "name": "maxlength",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 200,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Maximum length for text-like types (native, UTF-16 units)."
        },
        {
          "name": "pattern",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Regex the value must match for text-like types (native, implicitly anchored)."
        },
        {
          "name": "autocomplete",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Autofill hint (native), for example email or one-time-code."
        },
        {
          "name": "list",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Id of a datalist that supplies suggestions (native)."
        },
        {
          "name": "files",
          "type": "FileList | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Bound FileList; only meaningful with type file."
        },
        {
          "name": "ref",
          "type": "HTMLElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Bound <input> element."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "Input.Root": { "placeholder": "Type here", "color": "white" } } },
    {
      "name": "email",
      "props": { "Input.Root": { "type": "email", "placeholder": "you@example.com", "color": "blue" } }
    },
    { "name": "file", "props": { "Input.Root": { "type": "file", "color": "yellow" } } }
  ],
  "slots": []
}
```
