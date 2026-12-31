---
name: errors
title: Errors
type: ui
category: feedback
import: '#lib/components/ui/errors/index.js'
source: src/lib/registry/ui/errors/
underlying: []
---

# Errors

## Overview

A full-screen error page in the Neo-Retro "test card" style: SMPTE-like color bars behind a large black button that shows the error message. Clicking it (or activating it with the keyboard) calls `history.back()`. On hover or keyboard focus the message gives way to a back arrow.

Use it as the SvelteKit `+error.svelte` page or as a fallback for unrecoverable errors. Use `Alert` for an inline error inside a form or card, and `Sonner` for a transient failure message.

## Install

`bun x shadcn-svelte@latest add errors`

Registry dependencies: none. npm dependencies: `@lucide/svelte` (listed under `devDependencies` in `registry.json`; icon `arrow-left`).

## Quick start

```svelte
<script lang="ts">
  import { Errors } from '#lib/components/ui/errors/index.js';
</script>

<Errors message="Not found" />
```

SvelteKit error page:

```svelte
<script lang="ts">
  import { Errors } from '#lib/components/ui/errors/index.js';

  import { page } from '$app/state';
</script>

<Errors message={page.error?.message ?? 'An error occurred while loading the page.'} />
```

## Anatomy

```
Errors (div, bg-black, min-h-screen, full width, centered column)
├── color bars (absolute, inset-0, z-0)
│   ├── row 1 (84% height): white, yellow, cyan, green, magenta, red, blue
│   ├── row 2 (8% height): blue, black, magenta, black, cyan, black, white
│   └── row 3 (8% height): bright-black, black, white, bright-black, bright-white, black
└── content (relative z-20, centered)
    └── button (onclick history.back, neoretro-focus, bg-black, neoretro-border)
        ├── span (message text, truncate, uppercase, font-mono, bold)
        │   ├── span (message; hidden on hover and focus-visible)
        │   └── ArrowLeft icon (size 16; shown on hover and focus-visible)
        └── span.sr-only "Go back"
```

| Part   | Export names | Renders                              | Required?                      |
| ------ | ------------ | ------------------------------------ | ------------------------------ |
| Errors | `Errors`     | `div` with color bars and a `button` | none (`message` has a default) |

`index.ts` exports only `Errors`.

## Neo-Retro API

### Errors

| prop      | type     | default            | required | bindable | what it does                                                                          |
| --------- | -------- | ------------------ | -------- | -------- | ------------------------------------------------------------------------------------- |
| `message` | `string` | `'System Failure'` | no       | no       | Text shown in the button. Long text is truncated with an ellipsis (`truncate` class). |

No other props are accepted. The type is `{ message?: string }`; extra attributes are not forwarded (there is no `...restProps` spread).

Events: none exposed. The button's `onclick` is fixed to `history.back()`.

Snippets: none.

Data attributes set: none.

Color: the color bars use Tailwind palette classes (`bg-white`, `bg-yellow`, `bg-cyan`, `bg-green`, `bg-magenta`, `bg-red`, `bg-blue`, `bg-black`, `bg-bright-black`, `bg-bright-white`). These resolve to the active theme's palette through `@theme inline`, so they change with the theme. The text uses `text-on-black`.

### Non-component exports

None.

## Underlying API

None. The component is plain HTML (`div`, `button`, `span`) with Tailwind utilities and one `@lucide/svelte` icon (`ArrowLeft`, `size-16`). Native attributes that matter on the button: `type` is not set, so it defaults to `submit`, which has no effect outside a form. Consider the native focus and hover behavior as the component's own.

## Recipes

**Custom message from a thrown error (SvelteKit)**

```svelte
<script lang="ts">
  import { Errors } from '#lib/components/ui/errors/index.js';

  import { page } from '$app/state';
</script>

<Errors message={page.status === 404 ? 'Not found' : 'Something broke'} />
```

**Fallback for a boundary you write yourself**

```svelte
<script lang="ts">
  import { Errors } from '#lib/components/ui/errors/index.js';

  let { error }: { error: unknown } = $props();
</script>

<Errors message={error instanceof Error ? error.message : 'Unknown error'} />
```

**Short labels work best**

```svelte
<Errors message="Offline" />
```

The title is `text-3xl` to `text-6xl` and truncates at the button width (`max-w-[95vw]`). Keep messages short.

## Styling and theming

- The page fills the viewport (`min-h-screen`, `w-full`, `overflow-hidden`). It does not accept `class`, so change the layout by wrapping it.
- The button uses `neoretro-border` (2px black border) and `neoretro-focus` (focus ring). It has `rounded` and `p-4 md:p-6`.
- The title scales: `text-3xl`, `sm:text-4xl`, `md:text-5xl`, `lg:text-6xl`, `font-black font-mono uppercase`.
- Color bars use palette classes, so they follow the theme. The bottom row and the bars have no `data-color` attributes.
- Do not change colors with `class` on the button. Colors follow the theme.
- No animations. The message and arrow swap is a display toggle (`hidden` / `inline-block`).

## Accessibility and keyboard

- Activate with Enter or Space (native button). Activation calls `history.back()`.
- Focus is shown with the `neoretro-focus` outline. Focus-visible also reveals the arrow.
- Accessible name: the message text plus the sr-only "Go back". The message and "Go back" are both in the button, so the name combines them.
- The page has no `role="alert"` and no `aria-live`. Screen readers may not announce it on load. Add a live region in the page that renders this component if the announcement matters.
- The page does not move focus on mount. The button is the first focusable element in most layouts.
- Color contrast: the message is `text-on-black` on `bg-black`. The bars are behind it with `z-0`. The bars are decorative; they have no text.

## Pitfalls

- **`history.back()` does nothing when there is no history.** Direct page loads or the first page of a tab have no back entry, so the click appears to do nothing. The component offers no fallback link.
- **Long messages are cut off.** `truncate` (overflow hidden, ellipsis) on the message `span` hides everything past the button width. Full text is not reachable on screen. The `message` is not repeated anywhere else.
- **The message is shown only as large text.** Stack traces and long server messages are unsuitable.
- **No `class`, no `...restProps`.** Extra attributes (for example `id`, `data-testid`) are silently dropped because the component does not spread them.
- **Only one action.** The page always offers back navigation. Retry or home links must be added by a wrapper.
- **Hover-only reveal.** The arrow shows on hover and focus, but touch devices have no hover; users see only the message.
- Differences from shadcn-svelte: this is a Neo-Retro-specific error screen.

## Playground spec

```json
{
  "component": "errors",
  "events": [],
  "parts": [
    {
      "part": "Errors",
      "props": [
        {
          "name": "message",
          "type": "string",
          "control": "text",
          "default": "System Failure",
          "required": false,
          "bindable": false,
          "description": "Text shown in the button. Truncated when too long."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "Errors": { "message": "System Failure" } } },
    { "name": "not-found", "props": { "Errors": { "message": "Not found" } } }
  ],
  "slots": []
}
```
