---
name: button
title: Button
type: ui
category: actions
import: '#lib/components/ui/button/index.js'
source: src/lib/registry/ui/button/
underlying: []
---

# Button

## Overview

`Button` renders a native `<button>`, or an `<a>` when `href` is set, with the Neo-Retro border,
hard shadow, press animation, focus ring and disabled treatment. Its size and shadow come from a
`tailwind-variants` recipe (`buttonVariants`), which you can also apply to other elements.

Use `Button` for actions. Use an `<a>` through `Button` with `href` for navigation. Use
`ButtonGroup` to join several buttons, and `InputGroupButton` for buttons inside an input's border.

## Install

`bun x shadcn-svelte@latest add button`

Registry dependencies: none.
npm dependencies: `tailwind-variants` (`^4.2.2`), used by `buttonVariants`.

## Quick start

```svelte
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button color="green" onclick={() => console.log('saved')}>Save</Button>
```

`color` is required by the type. Omitting it is a TypeScript error (the runtime still renders).

## Anatomy

```
Button.Root -> <button>        (default, type="button")
            -> <a>             (when href is set)
  children (text, icons, any content)
```

| part             | export names                | renders                   | required? |
| ---------------- | --------------------------- | ------------------------- | --------- |
| `Button.Root`    | `Root`, `Button` (alias)    | `<button>` or `<a>`       | yes       |
| `buttonVariants` | `buttonVariants` (function) | class string (no element) | no        |

## Neo-Retro API

Exports:

- `Root`, `Button` (component; `Button` is an alias of `Root`).
- `buttonVariants`: the `tailwind-variants` function `tv({...})`. Call it with `{ size, noShadow }` and pass the result to `class`.
- `type Props` and `type ButtonProps`: both are `ButtonProps` (see below).
- `type ButtonSize`: `VariantProps<typeof buttonVariants>['size']`.

`ButtonNoshadow` is not re-exported from the index; it is declared in the component file.

### buttonVariants(props)

Signature (tailwind-variants recipe): `buttonVariants({ size?: ButtonSize; noShadow?: boolean | 'true' | 'false' }) => string`.

- `size` values: `default` (`h-10 px-4 py-2`), `sm` (`h-9 px-3`), `lg` (`h-11 px-8`), `icon` (`size-10`), `icon-sm` (`size-8 p-0`).
- `noShadow` true: empty string; false: `neoretro-shadow`.
- Defaults: `size: 'default'`, `noShadow: false`.
- Base classes always applied: `neoretro-clr neoretro-border aria-disabled:neoretro-disable disabled:neoretro-disable data-disabled:neoretro-disable neoretro-focus rounded cursor-pointer disabled:cursor-not-allowed data-disabled:cursor-not-allowed aria-disabled:cursor-not-allowed select-none inline-flex items-center justify-center whitespace-nowrap text-sm font-bold ring-offset-white transition-all gap-2 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 relative`.

The size set is intentionally limited: `xs`, `icon-xs` and `icon-lg` are not provided, including when syncing with upstream shadcn-svelte.

### Button.Root

Props type:
`WithElementRef<HTMLButtonAttributes> & WithElementRef<HTMLAnchorAttributes> & { color: Color; size?: ButtonSize; noShadow?: ButtonNoshadow }`.

| prop              | type                                                            | default                                                                    | required | bindable | what it does / why you would use it                                                                                                                                        |
| ----------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ref`             | `HTMLElement \| null`                                           | `null`                                                                     | no       | yes      | The rendered `<button>` or `<a>` (`bind:this`).                                                                                                                            |
| `color`           | `Color` (see `$colors`)                                         | none                                                                       | **yes**  | no       | Sets `data-color` and the `neoretro-clr` surface. The type requires it.                                                                                                    |
| `size`            | `'default' \| 'sm' \| 'lg' \| 'icon' \| 'icon-sm'`              | `'default'` (via `buttonVariants`)                                         | no       | no       | Height and padding. `icon` is square `size-10`; `icon-sm` is `size-8`.                                                                                                     |
| `noShadow`        | `boolean`                                                       | `false`                                                                    | no       | no       | `true` removes the hard shadow and press animation (`neoretro-shadow` is absent).                                                                                          |
| `href`            | `string`                                                        | `undefined`                                                                | no       | no       | When truthy, renders `<a>` instead of `<button>`.                                                                                                                          |
| `type`            | `'button' \| 'submit' \| 'reset'` (from `HTMLButtonAttributes`) | `'button'` (wrapper default; the native default is `submit` inside a form) | no       | no       | Applied only in the `<button>` branch. The wrapper default means a bare `Button` inside a `<form>` does not submit; pass `type="submit"`.                                  |
| `disabled`        | `boolean`                                                       | `undefined`                                                                | no       | no       | On `<button>`: native `disabled`, plus `aria-disabled="true"`. On `<a>`: removes `href`, sets `role="link"`, `tabindex="-1"`, `aria-disabled="true"`, and drops `onclick`. |
| `class`           | `string`                                                        | none                                                                       | no       | no       | Merged with the `buttonVariants` output. Layout only (see Styling).                                                                                                        |
| `children`        | `Snippet`                                                       | none                                                                       | no       | no       | Button content: text, icons, anything. Rendered with `{@render children?.()}`.                                                                                             |
| (all other props) | `HTMLButtonAttributes` and `HTMLAnchorAttributes` keys          | native                                                                     | no       | no       | Forwarded via `{...restProps}` to whichever element renders: `form`, `name`, `value`, `formaction`, `target`, `rel`, `download`, `aria-*`, `id`, `on*`.                    |

Data attributes set: `data-slot="button"`, `data-color` (from `color`), `data-pressable` (boolean
attribute, always present). `data-pressable` drives the press animation in `neoretro-shadow`
(`data-pressable:not-disabled:not-aria-disabled:not-data-disabled:active:...`).

Snippets: `children` only. There is no `child` snippet.

Color inheritance: the button is the colored element itself. Child elements do not receive `color`;
they take the button's `--on-clr` text color through normal CSS inheritance.

## Underlying API (none)

Plain HTML `<button>` / `<a>`. The wrapper adds `class` (the `buttonVariants` output merged with your `class`),
`data-slot`, `data-color`, `data-pressable`, `aria-disabled`, and `bind:this`.

Native attributes that matter (MDN `element/button`):

- Button branch: `type` (`submit` default in a form, `reset`, `button`), `name`, `value`, `disabled`, `autofocus`, `form` (form owner by id, which lets a button sit outside its form).
- Submit behaviour (only with a form owner): `formaction`, `formenctype` (`multipart/form-data` for file inputs), `formmethod` (`get`, `post`, `dialog`), `formnovalidate`, `formtarget`. Without a form owner, `formaction` does nothing (MDN).
- Declarative commands (no script): `command` with `commandfor` (an id). Values: `show-modal`, `close`, `request-close` (dialogs), `show-popover`, `hide-popover`, `toggle-popover` (popovers), and custom `--name` values that dispatch a `CommandEvent`. `value` sets the dialog `returnValue` for `close` and `request-close`.
- Popover shorthand: `popovertarget` (id) with `popovertargetaction` (`toggle` default, `show`, `hide`).
- `interestfor` is experimental and non-standard.
- Anchor branch (`href` set): `href`, `target`, `rel`, `download`, `hreflang`, `media`, `ping`, `referrerpolicy`. `type` is taken by the wrapper and not forwarded to `<a>`.
- Accessible name: a button needs text. An icon-only button needs `aria-label`. Toggle state uses `aria-pressed`, not `aria-checked` (MDN).

## Recipes

**Submit a form**

```svelte
<form method="post">
  <Button type="submit" color="blue">Send</Button>
</form>
```

**Link styled as a button**

```svelte
<Button href="/docs" color="cyan" size="sm">Read the docs</Button>
```

**Icon-only button** (give it an accessible name)

```svelte
<script lang="ts">
  import MinusIcon from '@lucide/svelte/icons/minus';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button size="icon" color="red" aria-label="Remove item">
  <MinusIcon />
</Button>
```

**Disabled link** (rendered as a link with `aria-disabled`; `href` is removed)

```svelte
<Button href="/export" color="yellow" disabled>Export</Button>
```

**Without the hard shadow**

```svelte
<Button noShadow color="white">Flat</Button>
```

**Reuse the recipe on a non-button element**

```svelte
<script lang="ts">
  import { buttonVariants } from '#lib/components/ui/button/index.js';
</script>

<span class={buttonVariants({ size: 'sm' })} data-color="magenta">Tag</span>
```

Set `data-color` yourself on any element that uses `buttonVariants` directly; `neoretro-clr`
depends on it.

**Open a dialog without script** (declarative `command`; the target dialog needs `id="confirm"`)

```svelte
<Button color="blue" command="show-modal" commandfor="confirm">Open</Button>

<dialog id="confirm">
  <p>Delete this item?</p>
  <Button color="red" command="close" commandfor="confirm" value="delete">Delete</Button>
  <Button color="white" command="close" commandfor="confirm" value="cancel">Cancel</Button>
</dialog>
```

`command` and `commandfor` pass through `restProps` to the `<button>`. The `value` on a `close` button becomes the dialog's `returnValue`. This uses the native `<dialog>`, not the Neo-Retro Dialog component.

**Popover toggle without script**

```svelte
<Button color="cyan" popovertarget="tips" popovertargetaction="toggle">Tips</Button>
<div id="tips" popover>Press Tab to move focus.</div>
```

**Toggle button** (state is `aria-pressed`, per MDN)

```svelte
<script lang="ts">
  let on = $state(false);
</script>

<Button color="green" aria-pressed={on} onclick={() => (on = !on)}>{on ? 'On' : 'Off'}</Button>
```

**Pass `bind:ref`**

```svelte
<script lang="ts">
  let el: HTMLElement | null = $state(null);
</script>

<Button color="black" bind:ref={el}>Focus me</Button>
```

## Styling and theming

- `color` (`Color`, see `$colors`) sets `data-color`. Base class `neoretro-clr` maps it to `--clr` (background) and `--on-clr` (text). Changing the theme changes the button.
- Border: `neoretro-border`. Shadow: `neoretro-shadow` (unless `noShadow`). Press: the shadow shifts by `--spacing-boxShadowX` and `--spacing-boxShadowY` and disappears on `:active`.
- Focus: `neoretro-focus` (outline in `ring`, offset 2, z-10 on focus-visible).
- Disabled: `disabled:neoretro-disable`, `aria-disabled:neoretro-disable`, `data-disabled:neoretro-disable` (line-through, `cursor-not-allowed`, `contrast-75`, `saturate-75`).
- Typography: `text-sm font-bold whitespace-nowrap`.
- Corners: `rounded`.
- Icons: `[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:pointer-events-none`. Override size with a `size-*` class on the svg.
- `class` is for layout and sizing only (width, margins). Do not override colors, borders, shadows or corners.
- Animations: `transition-all` on the base. No keyframe animation.

## Accessibility and keyboard

- Native `<button>`: Enter and Space activate. `<a>` with `href`: Enter activates.
- Disabled `<button>`: not focusable (native `disabled`), `aria-disabled="true"` also set.
- Disabled `<a>`: `tabindex="-1"` and `role="link"` keep it out of tab order but it is still announced; `aria-disabled="true"` is set.
- Icon-only buttons: supply `aria-label` (the component does not generate one).
- Focus ring: `:focus-visible` only.

## Pitfalls

- `color` is required in the type. Passing none is a type error. Without `color` there is no `data-color`, so the `[data-color]` rules that define `--clr` never match and `neoretro-clr` has no surface color to read.
- `type` defaults to `button` only for the `<button>` branch. Setting `href` ignores `type`.
- `href` with a falsy value (`''`) renders a `<button>`, not a link.
- Inside a `<form>`, a bare `Button` has `type="button"` from the wrapper, so it does not submit. Pass `type="submit"` for a submit button.
- A disabled link removes `href` and `onclick`, so it cannot navigate. It keeps `role="link"`, `tabindex="-1"` and `aria-disabled="true"`, which screen readers still announce.
- `size` values `xs`, `icon-xs`, `icon-lg` are intentionally absent. `InputGroupButton` provides its own sizes.
- `buttonVariants` does not set `data-color`; the caller must.
- Declarative `command`, `popovertarget` and `form` attributes reach the element through `restProps` and type-check.
- `index.ts` has named exports only (no default export). `Props` and `ButtonProps` are the same type.
- Differences from shadcn-svelte: `color` prop (required), `noShadow` prop, sizes without `xs` / `icon-xs` / `icon-lg`.

## Playground spec

```json
{
  "component": "button",
  "events": [
    {
      "name": "onclick",
      "part": "Button.Root",
      "signature": "(event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement }) => void"
    }
  ],
  "parts": [
    {
      "part": "Button.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Surface color. Required by the type."
        },
        {
          "name": "size",
          "type": "ButtonSize",
          "control": "select",
          "options": ["default", "sm", "lg", "icon", "icon-sm"],
          "default": "default",
          "required": false,
          "bindable": false,
          "description": "Height and padding variant."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Removes the hard shadow and press animation."
        },
        {
          "name": "type",
          "type": "'button' | 'submit' | 'reset'",
          "control": "select",
          "options": ["button", "submit", "reset"],
          "default": "button",
          "required": false,
          "bindable": false,
          "description": "Native type; applies to the <button> branch only."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Disables the button; on a link, removes href and sets aria-disabled."
        },
        {
          "name": "href",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "When set, renders an <a> instead of a <button>."
        },
        {
          "name": "name",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Native name (button branch)."
        },
        {
          "name": "command",
          "type": "string",
          "control": "select",
          "options": ["show-modal", "close", "request-close", "show-popover", "hide-popover", "toggle-popover"],
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Declarative command (native), used with commandfor. Button branch."
        },
        {
          "name": "commandfor",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Id of the element the command controls (native)."
        },
        {
          "name": "form",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Id of the form this button submits (native)."
        },
        {
          "name": "autofocus",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Focus on page load (native). Only one element per page."
        },
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Native value (button branch)."
        },
        {
          "name": "children",
          "type": "Snippet",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Button label. Rendered as the children snippet."
        },
        {
          "name": "ref",
          "type": "HTMLElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Bound element (button or a)."
        }
      ]
    }
  ],
  "presets": [
    { "name": "primary", "props": { "Button.Root": { "color": "blue", "size": "default" } } },
    { "name": "danger", "props": { "Button.Root": { "color": "red", "size": "lg" } } },
    { "name": "icon", "props": { "Button.Root": { "color": "yellow", "size": "icon" } } }
  ],
  "slots": [{ "name": "children", "part": "Button.Root", "sample": "Click me" }]
}
```
