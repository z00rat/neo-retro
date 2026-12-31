---
name: textarea
title: Textarea
type: ui
category: forms
import: '#lib/components/ui/textarea/index.js'
source: src/lib/registry/ui/textarea/
underlying: []
---

# Textarea

## Overview

`Textarea` is a multi-line text field with the Neo-Retro border, hard shadow, focus ring and disabled
treatment. It renders one native `<textarea>` and adds no behavior.

Use it for free-form text longer than one line. Use `Input` for single-line values, and
`InputGroup` with `InputGroupTextarea` when the textarea must share a border with addons or buttons.

## Install

`bun x shadcn-svelte@latest add textarea`

Registry dependencies (from `registry.json`): none.
npm dependencies: none listed in `registry.json`. The component uses `#lib/utils` (which requires `clsx`
and `tailwind-merge`).

## Quick start

```svelte
<script lang="ts">
  import { Textarea } from '#lib/components/ui/textarea/index.js';

  let bio = $state('');
</script>

<Textarea color="cyan" placeholder="Tell us about yourself" bind:value={bio} />
```

No props are required. `color` is optional.

## Anatomy

```
Textarea.Root -> <textarea>
```

| part            | export names                                                     | renders      | required? |
| --------------- | ---------------------------------------------------------------- | ------------ | --------- |
| `Textarea.Root` | `Root` (default export of `textarea.svelte`), `Textarea` (alias) | `<textarea>` | yes       |

## Neo-Retro API

Exports from `index.ts`: `Root`, `Textarea` (alias). No types, variants or functions are exported.

### Textarea.Root

Props type: `WithoutChildren<WithElementRef<HTMLTextareaAttributes>> & { noShadow?: boolean; color?: Color }`.
`WithoutChildren` removes `children` from the type, so the component accepts no children.

| prop              | type                                                                          | default      | required | bindable | what it does / why you would use it                                                                                                                                                                                                                                    |
| ----------------- | ----------------------------------------------------------------------------- | ------------ | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ref`             | `HTMLElement \| null`                                                         | `null`       | no       | yes      | The `<textarea>` element (`bind:this`).                                                                                                                                                                                                                                |
| `value`           | `string` in practice (Svelte types it `string \| string[] \| number \| null`) | `undefined`  | no       | yes      | Bound with `bind:value`. Read and write it as a string.                                                                                                                                                                                                                |
| `color`           | `Color` (see `$colors`)                                                       | `undefined`  | no       | no       | Sets `data-color` and `neoretro-clr`. Unset uses `bg-background text-foreground`.                                                                                                                                                                                      |
| `noShadow`        | `boolean`                                                                     | `false`      | no       | no       | `true` drops `neoretro-shadow`. Used by `InputGroupTextarea`.                                                                                                                                                                                                          |
| `class`           | `string`                                                                      | none         | no       | no       | Layout and sizing only.                                                                                                                                                                                                                                                |
| `data-slot`       | `string`                                                                      | `"textarea"` | no       | no       | Overrides the slot marker. `InputGroupTextarea` sets `input-group-control`.                                                                                                                                                                                            |
| (all other props) | every `HTMLTextareaAttributes` key                                            | native       | no       | no       | Forwarded to `<textarea>`: `name`, `placeholder`, `rows`, `cols`, `disabled`, `readonly`, `required`, `minlength`, `maxlength`, `wrap`, `autocomplete`, `autocapitalize`, `autocorrect`, `autofocus`, `dirname`, `spellcheck`, `form`, `aria-*`, `id`, `on*` handlers. |

Data attributes set on the element: `data-slot` (default `textarea`), `data-color` (only when `color` is set).

Snippets: none. `children` is removed by the type.

## Underlying API (none)

Plain HTML `<textarea>`. Every `HTMLTextareaAttributes` key passes through `{...restProps}`. The
wrapper adds `class` (via `cn`), `data-slot`, `data-color`, and `bind:this` for `ref`. It hides nothing.

Native attributes that matter:

- `rows`: visible lines. Must be a positive integer. Default `2`.
- `cols`: visible width in average character widths. Default `20`. Needed for `wrap="hard"`.
- `wrap`: `soft` (default; line breaks are CR+LF, no extra breaks added), `hard` (the browser inserts breaks at `cols`; `cols` must be set), `off` (non-standard; no wrapping, horizontal scroll).
- `maxlength` / `minlength`: counted in UTF-16 code units. `maxlength` stops typing; `minlength` only fails constraint validation. Removing characters past `minlength` is allowed.
- `readonly` vs `disabled`: a `readonly` textarea is focusable and its value is submitted. A `disabled` one is neither focusable nor submitted.
- `required`, `placeholder` (not a label substitute), `autocomplete` (`on`, `off`, or autofill tokens), `autocapitalize`, `autocorrect`, `spellcheck` (`true`, `false`, `default`), `dirname`, `form`, `name`, `autofocus`.
- Styling hooks: `:valid` / `:invalid` / `:disabled` / `:read-only` pseudo-classes; `resize` CSS (enabled by default; the component sets none).

## Recipes

**Bound value with character count**

```svelte
<script lang="ts">
  import { Textarea } from '#lib/components/ui/textarea/index.js';

  let note = $state('');
</script>

<Textarea maxlength={280} bind:value={note} /><p class="text-sm">{note.length}/280</p>
```

**Fixed height, no manual resize**

```svelte
<Textarea rows={6} class="resize-none" />
```

`min-h-20` is the default minimum height. `rows` sets the visible rows. Resizing is native (the
component does not set `resize`).

**Invalid state**

```svelte
<Textarea color="red" aria-invalid="true" aria-describedby="note-error" bind:value={note} />
```

**Disabled**

```svelte
<Textarea disabled placeholder="Read only for now" />
```

## Styling and theming

- `color` switches the surface to the theme color (`data-color` + `neoretro-clr`), as for `Input`.
- Border: `neoretro-border`. Shadow: `neoretro-shadow` (unless `noShadow`). Corners: `rounded`.
- Padding `px-3 py-2`, text `text-sm`, minimum height `min-h-20`, full width `w-full`.
- Focus: `focus-visible:neoretro-focus`. Disabled: `disabled:neoretro-disable`. Invalid: `neoretro-invalid` on `aria-invalid="true"`.
- Placeholder: `placeholder:text-current/50`.
- `class` is for layout and sizing only.
- No CSS variables are declared here.
- Animations: none.

## Accessibility and keyboard

- No ARIA is added. Label with `Label` (`for`/`id`) or a wrapping `<label>`, and supply `aria-describedby` for hints and errors.
- `placeholder` is not a label. It disappears once the user types and is not reliably announced. Use a `Label`.
- Keyboard: native text editing; Enter inserts a newline. Tab moves focus.
- Focus ring is shown on `:focus-visible`.

## Pitfalls

- The type removes `children`, but a `textarea` cannot take children anyway; use `value` or `bind:value`.
- Default resize is native (the component sets no `resize-*` class). `InputGroupTextarea` sets `resize-none`.
- No `rows` default is set by the component; the native default applies (`rows` 2, `cols` 20). Set `rows` for a consistent height, since `min-h-20` is the only height floor.
- `readonly` still submits the value and stays focusable; use it instead of `disabled` when the user should read and copy the text.
- `maxlength`: by default browsers stop the user at the limit. Constraint validation applies when the user changes the value, so a value set by script can exceed the limit without being flagged. Count with `value.length`, which is in UTF-16 code units.
- Differences from shadcn-svelte: the Neo-Retro `color` and `noShadow` props.

## Playground spec

```json
{
  "component": "textarea",
  "events": [
    {
      "name": "oninput",
      "part": "Textarea.Root",
      "signature": "(event: Event & { currentTarget: EventTarget & HTMLTextAreaElement }) => void"
    }
  ],
  "parts": [
    {
      "part": "Textarea.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Surface color. Sets data-color and neoretro-clr."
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
          "name": "value",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Bound text value."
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
          "name": "rows",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 20,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Visible rows (native attribute)."
        },
        {
          "name": "maxlength",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 1000,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Native maximum length."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Native disabled state."
        },
        {
          "name": "cols",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 120,
          "step": 1,
          "default": 20,
          "required": false,
          "bindable": false,
          "description": "Visible width in average character widths (native). Needed for wrap hard."
        },
        {
          "name": "wrap",
          "type": "'soft' | 'hard' | 'off'",
          "control": "select",
          "options": ["soft", "hard", "off"],
          "default": "soft",
          "required": false,
          "bindable": false,
          "description": "Line wrapping and submitted line breaks (native). off is non-standard."
        },
        {
          "name": "minlength",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 1000,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Minimum length for constraint validation (native)."
        },
        {
          "name": "spellcheck",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Spell-checking on or off (native global attribute)."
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
          "name": "aria-invalid",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Shows the invalid style. Set by the consumer."
        },
        {
          "name": "ref",
          "type": "HTMLElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Bound <textarea> element."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "Textarea.Root": { "placeholder": "Write something", "color": "white" } } },
    { "name": "note", "props": { "Textarea.Root": { "rows": 4, "maxlength": 280, "color": "yellow" } } }
  ],
  "slots": []
}
```
