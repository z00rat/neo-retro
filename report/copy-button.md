---
name: copy-button
title: Copy Button
type: block
category: actions
import: '#lib/components/copy-button.svelte'
source: src/lib/registry/blocks/copy-button.svelte
underlying: []
---

# Copy Button

## Overview

A `Button` that copies a fixed string to the clipboard and shows a short "copied" state for two seconds. Two looks: `icon` (a copy icon, switches to a check) and `text` ("Copy", then "Copied!").

It uses `navigator.clipboard.writeText`. No storage.

Use something else when:

- You need a plain button with a different action: use `button`.
- You need to copy from a `<pre>` with syntax highlighting: `code-block` with `copy` may fit.

## Install

`bun x shadcn-svelte@latest add copy-button`

- registryDependencies: `button`.
- npm devDependency: `@lucide/svelte` (the icons), listed in the `registry.json` entry.
- Import path: `#lib/components/copy-button.svelte`.

## Quick start

```svelte
<script lang="ts">
  import CopyButton from '#lib/components/copy-button.svelte';
</script>

<CopyButton value="https://example.com/invite/abc123" variant="icon" color="blue" />
<CopyButton value="Some text to copy" variant="text" color="green" size="sm" />
```

Required: `value`, `variant`, `color`.

## Anatomy

```
CopyButton
├── variant="icon"   → <Button size="icon" | "icon-sm"> with <CopyIcon> or <CheckIcon>
└── variant="text"   → <Button> with "Copy" or "Copied!"
```

| part                        | export names     | renders                          | required?                   |
| --------------------------- | ---------------- | -------------------------------- | --------------------------- |
| CopyButton (default export) | none             | one `Button` (native `<button>`) | `value`, `variant`, `color` |
| icon                        | `variant="icon"` | icon-only `Button`               |                             |
| text                        | `variant="text"` | text `Button`                    |                             |

No named exports.

## Neo-Retro API

### CopyButton

| prop                                           | type                                                              | default                                                    | required | bindable | what it does                                                   |
| ---------------------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------- | -------- | -------- | -------------------------------------------------------------- |
| `value`                                        | `string`                                                          | none                                                       | yes      | no       | Text written to the clipboard on click.                        |
| `variant`                                      | `'icon' \| 'text'`                                                | none (runtime: any value other than `'icon'` renders text) | yes      | no       | Icon or text look.                                             |
| `color`                                        | `Color` (`ButtonProps['color']`)                                  | none                                                       | yes      | no       | Button color (`data-color`).                                   |
| `size`                                         | `ButtonSize` (`'default' \| 'sm' \| 'lg' \| 'icon' \| 'icon-sm'`) | none                                                       | no       | no       | See "Size mapping" below.                                      |
| `class`                                        | `string`                                                          | none                                                       | no       | no       | Merged with `cn`. Icon variant adds `z-10` first. Layout only. |
| `onclick`                                      | `(e: MouseEvent) => void`                                         | none                                                       | no       | no       | Runs before the copy. `preventDefault()` cancels the copy.     |
| `noShadow`                                     | `boolean`                                                         | `false` (Button)                                           | no       | no       | Forwarded to Button via rest props.                            |
| `disabled`, `id`, `aria-*`, other button attrs |                                                                   |                                                            | no       | no       | Forwarded via rest props.                                      |

The type is `Omit<ButtonProps, 'children' | 'href' | 'color'> & { value; variant; color }`. `children` and `href` are not accepted. `ref` is in `ButtonProps` (rest props), but CopyButton does not declare it as bindable, so use the Button's own `ref` only through a local wrapper.

**Size mapping (icon variant)**: `size === 'sm' || size === 'icon-sm'` gives `icon-sm`; every other value (including `'default'`, `'lg'`, `undefined`) gives `icon`.

**Size mapping (text variant)**: `size` is passed straight to `Button`. `'icon'` and `'icon-sm'` make a square text button, which is rarely what you want.

Snippets: none. Data attributes: the Button sets `data-slot="button"`, `data-color`, `data-pressable`. There is no `data-*` for the copied state; only `aria-label` (icon) and the text change.

Copy behaviour (`copy` function):

1. Calls your `onclick(event)` first. If `event.defaultPrevented`, stops.
2. If `navigator.clipboard` is missing: `console.warn('Clipboard API not available')` and stop. No visible state change.
3. `await navigator.clipboard.writeText(value)`. On success: `copied = true`, reset after `2000` ms.
4. On failure: `console.error('Failed to copy text: ', err)`. No visible state change.

Copied state: `copied` (internal `$state`). The timer is not exposed and is cleared when the component unmounts.

## Underlying API

**No bits-ui primitive.** This is a native `<button>` via the local `Button` wrapper (which is plain HTML).

**Icons: `@lucide/svelte` 1.96.0 (`CopyIcon` from `@lucide/svelte/icons/copy`, `CheckIcon` from `@lucide/svelte/icons/check`).** The block passes only `class="size-4"`.

**Clipboard API.** `writeText(text)` returns a Promise that resolves once the system clipboard is updated. The Clipboard API is available only in secure contexts.

Browser APIs used: `navigator.clipboard.writeText`, `setTimeout`, `clearTimeout`, `console`.

The `Button` wrapper's props (`href` switches it to an `<a>`; `noShadow`; `size`; `color`) pass through unchanged. The copy button removes `href` from its type. The native attributes that matter are `type` (Button defaults it to `button`), `disabled`, `aria-label`, `id`.

## Recipes

**Copy a URL (icon).** `<CopyButton value={url} variant="icon" color="blue" />`. Put it next to the text it copies.

**Copy a paragraph (text).** `<CopyButton value={paragraph} variant="text" color="green" />`.

**Small icon button.** `size="sm"` (or `"icon-sm"`) on the icon variant maps to `icon-sm`.

**Log or track before copying.** `onclick={() => track('copy')}`. The copy still runs.

**Cancel the copy from outside.** `onclick={(e) => { if (!allowed) e.preventDefault(); }}`. `copy` returns early because `defaultPrevented` is true.

**Override the label.** `aria-label="Copy invite link"` on the icon variant. The rest props spread after the source's `aria-label`, so your label wins. The `Copied` state is lost for screen readers in that case (see Accessibility).

**Layout.** Pass `class="shrink-0"` (or any layout class) to keep it from squeezing next to long text. The icon variant also gets `z-10`.

## Styling and theming

- **Color.** `color` (required). Any of the 16 color names. Becomes `data-color` on the Button; `neoretro-clr` resolves the theme variables.
- **Shadow.** Default Button shadow. `noShadow` removes it.
- **Size.** `size` as described above; `'lg'` gives a normal-size text button on the text variant and a default-size icon on the icon variant.
- **Icons.** `size-4` on the icon, from the Button's `[&_svg]:size-4` base class.
- **Classes.** Layout only (`class`). Do not use it for colors, borders or shadows.
- **Animation.** None. The swap from copy to check is an instant `{#if}`.

## Accessibility and keyboard

- Native `<button>`: Enter and Space click it. Focus ring from the Button (`neoretro-focus`).
- Icon variant: `aria-label` is `'Copy'`, then `'Copied'` after a successful copy. Assistive technology reads the label change only if it is announced. There is no `aria-live` region, so the change may not be announced.
- Text variant: the visible text changes to "Copied!", which screen readers will read on the next focus or query. No live region.
- The consumer supplies: a sensible `aria-label` for the icon variant if the default "Copy" is not specific enough.

## Pitfalls

- **`variant` is required but has no default.** At runtime, any value other than `'icon'` renders the text variant.
- **Size on the text variant is not mapped.** `size="icon"` on text gives a square text button.
- **Silent failure.** If the Clipboard API is missing or the write fails, the button shows no feedback. Only the console logs it. Add your own feedback in `onclick` if you need it.
- **Clipboard needs a secure context.** `navigator.clipboard` and `Clipboard.writeText()` work only in secure contexts (HTTPS, and localhost in practice). On plain HTTP the `copy` function takes the warn path and nothing visible happens (see Pitfalls: silent failure).
- **`ref` is not bindable on CopyButton.** It flows to the Button through rest props, so you cannot `bind:ref` on `CopyButton`.
- **Overlapping clicks.** Rapid clicks reset the timer (`clearTimeout`) before setting a new one, so the "Copied" state lasts two seconds from the last click.
- **`class` on the icon variant gets `z-10` first.** A consumer override with `z-*` wins through `cn`. Keep this in mind for stacking.

## Playground spec

```json
{
  "component": "copy-button",
  "events": [{ "name": "onclick", "part": "CopyButton", "signature": "(e: MouseEvent) => void" }],
  "parts": [
    {
      "part": "CopyButton",
      "props": [
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Text copied to the clipboard."
        },
        {
          "name": "variant",
          "type": "'icon' | 'text'",
          "control": "select",
          "options": ["icon", "text"],
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Icon or text look."
        },
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Button color."
        },
        {
          "name": "size",
          "type": "ButtonSize",
          "control": "select",
          "options": ["default", "sm", "lg", "icon", "icon-sm"],
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Button size. Mapped on the icon variant."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Removes the Button shadow."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disables the button."
        },
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Layout classes only."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "icon",
      "props": { "CopyButton": { "value": "https://example.com/", "variant": "icon", "color": "blue" } }
    },
    {
      "name": "text",
      "props": { "CopyButton": { "value": "Lorem ipsum dolor sit amet.", "variant": "text", "color": "green" } }
    }
  ],
  "slots": []
}
```
