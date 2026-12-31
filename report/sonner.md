---
name: sonner
title: Sonner (Toaster and toasts)
type: ui
category: feedback
import: '#lib/components/ui/sonner/index.js'
source: src/lib/registry/ui/sonner/
underlying:
  [svelte-sonner@1.2.3 Toaster, svelte-sonner@1.2.3 toast, svelte-sonner@1.2.3 ExternalToast, mode-watcher@1.1.0 mode]
---

# Sonner (Toaster and toasts)

## Overview

Non-blocking toast notifications. The Neo-Retro wrapper restyles the `svelte-sonner` Toaster with theme colors and the registry's border and shadow utilities, adds Lucide icons per toast type, and adds `toastWithColor` for a toast in one of the 16 palette colors.

Use it for short, transient messages (saved, failed, undo). Use a `Dialog` or `AlertDialog` when the user must decide before continuing. Use `Alert` for messages that stay on the page.

## Install

`bun x shadcn-svelte@latest add sonner`

Registry dependencies: none.
Dev dependencies (registry.json): `@lucide/svelte`, `mode-watcher`, `svelte-sonner`. The icons used are `circle-check`, `info`, `loader-2`, `octagon-x` and `triangle-alert`.

## Quick start

```svelte
<script lang="ts">
  import { Toaster, toastWithColor } from '#lib/components/ui/sonner/index.js';
  import { toast } from 'svelte-sonner';
</script>

<Toaster position="bottom-right" />

<button onclick={() => toastWithColor('green', 'Changes saved', { description: 'Your profile is up to date.' })}>
  Save
</button>
<button onclick={() => toast('Item archived')}>Archive</button>
```

Mount `<Toaster />` once, near the root. `index.ts` does not re-export `toast`: import it from `svelte-sonner`.

## Anatomy

```
Toaster (wrapper)
└── svelte-sonner Toaster
    └── section (aria-live="polite", aria-label "Notifications <hotkey>")
        └── ol per position (data-sonner-toaster, data-y-position, data-x-position, data-color, data-sonner-theme)
            └── li per toast (data-sonner-toast) with icon, title, description, action, cancel, close button
```

| Part           | Export names                | Renders                                                         | Required?          |
| -------------- | --------------------------- | --------------------------------------------------------------- | ------------------ |
| Toaster        | `Toaster`                   | svelte-sonner Toaster with Neo-Retro classes, styles, and icons | none               |
| toastWithColor | `toastWithColor` (function) | calls svelte-sonner `toast()`                                   | `color`, `message` |

`index.ts` exports exactly: `Toaster`, `toastWithColor`. Re-exports of `toast`, `ExternalToast`, and `ToasterProps` are not provided by this registry; import them from `svelte-sonner`.

## Neo-Retro API

### Toaster

Props type is `SonnerProps & { color?: Color }`, where `SonnerProps` is svelte-sonner's `ToasterProps` (full list in Underlying API). The wrapper destructures `color`, `class`, and `toastOptions`, and forwards everything else with `{...restProps}`.

| prop                                              | type                            | default                     | required | bindable | what it does                                                                                                                                                                                      |
| ------------------------------------------------- | ------------------------------- | --------------------------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `color`                                           | `Color` (`$colors`)             | `undefined`                 | no       | no       | Sets `data-color` on each toaster list. When set, the toast background is `var(--clr)` and text is `var(--on-clr)`. When unset, background is `--color-background` and text `--color-foreground`. |
| `class`                                           | `string`                        | none                        | no       | no       | Merged with `toaster group`, applied to the toaster lists. Layout only.                                                                                                                           |
| `toastOptions`                                    | `ToastOptions`                  | `{}`                        | no       | no       | Global toast defaults. Its `classes` are merged per key: each value is added after the wrapper's default for that key (merged with `cn`).                                                         |
| `style`                                           | `string`                        | wrapper's theme style       | no       | no       | Forwarded through `restProps`, so it replaces the wrapper's `--normal-*` theme style. See Pitfalls.                                                                                               |
| `theme`                                           | `'light' \| 'dark' \| 'system'` | wrapper sets `mode.current` | no       | no       | Forwarded through `restProps`. The wrapper passes `mode.current` (which can be `undefined`).                                                                                                      |
| `position`                                        | `Position`                      | `'bottom-right'`            | no       | no       | Forwarded (see Underlying API for all fields).                                                                                                                                                    |
| (all other `ToasterProps` and `HTMLOlAttributes`) |                                 |                             | no       |          | Forwarded through `restProps`.                                                                                                                                                                    |

Wrapper defaults that the consumer cannot change through props: the toast `class` names below, the `--normal-border` and `--border-radius: 4px` values, and the five icon snippets.

Wrapper `toastOptions.classes` defaults:

- `toast`: `neoretro-border! neoretro-shadow! focus-visible:outline-ring! focus-visible:outline-4! focus-visible:outline-offset-2! focus-visible:outline-solid! font-sans`
- `title`: `text-lg font-bold!`
- `description`: `!text-[var(--normal-text)] text-sm leading-snug`
- `actionButton`: `neoretro-border! rounded text-sm! font-bold!`
- `cancelButton`: `neoretro-border! rounded text-sm! font-bold! bg-(--normal-bg)! text-(--normal-text)!`
- `closeButton`: `neoretro-border! rounded! text-(--normal-text)!`

Icons (snippets, `size-4`): loading `Loader2Icon` with `animate-spin`, success `CircleCheckIcon`, error `OctagonXIcon`, info `InfoIcon`, warning `TriangleAlertIcon`. `closeIcon` is not overridden (svelte-sonner default).

Data attributes set on the toaster list by svelte-sonner: `data-sonner-toaster`, `data-sonner-theme` (resolved light or dark), `data-y-position`, `data-x-position`, and from the wrapper `data-color` (when `color` is set). Each toast gets `data-sonner-toast` and its own attributes from svelte-sonner.

Snippets (wrapper-defined, not consumer props): `loadingIcon`, `successIcon`, `errorIcon`, `infoIcon`, `warningIcon`.

### toastWithColor

`toastWithColor(color: Color, message: string, options: ExternalToast = {})` (`index.ts` 7-13). Calls svelte-sonner `toast(message, { ...options, style })`, where `style` is `options.style` followed by `--normal-bg: var(--color-<color>); --normal-text: var(--color-on-<color>);`. Returns the svelte-sonner toast id (`string | number`).

The palette names come from `$colors`. Output uses the palette variables `--color-<name>` and `--color-on-<name>` (for example `--color-red` and `--color-on-red`).

Because `toastWithColor` appends its own `style`, a `style` in `options` is kept but the color variables come after it, so a user `--normal-bg` in `options.style` is overridden.

### Non-component exports

None beyond `Toaster` and `toastWithColor`.

## Underlying API (svelte-sonner 1.2.3)

### ToasterProps (Toaster props, all forwarded through the wrapper)

| prop                                                                              | type                                                                                                            | default                                                                        | notes                                                             |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| `id`                                                                              | `string`                                                                                                        | none                                                                           | Matches `toast(..., { toasterId })`.                              |
| `invert`                                                                          | `boolean`                                                                                                       | `false`                                                                        | Opposite theme for toasts.                                        |
| `theme`                                                                           | `'light' \| 'dark' \| 'system'`                                                                                 | `'light'`                                                                      | Wrapper passes `mode.current`.                                    |
| `position`                                                                        | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right' \| 'top-center' \| 'bottom-center'`               | `'bottom-right'`                                                               |                                                                   |
| `hotkey`                                                                          | `string[]`                                                                                                      | `['altKey', 'KeyT']`                                                           | Moves focus to the toaster. Label text in the section aria-label. |
| `richColors`                                                                      | `boolean`                                                                                                       | `false`                                                                        | Colorful success and error states.                                |
| `expand`                                                                          | `boolean`                                                                                                       | `false`                                                                        | Toasts expanded by default.                                       |
| `duration`                                                                        | `number`                                                                                                        | `4000`                                                                         | ms.                                                               |
| `gap`                                                                             | `number`                                                                                                        | `14`                                                                           | px, when expanded.                                                |
| `visibleToasts`                                                                   | `number`                                                                                                        | `3`                                                                            |                                                                   |
| `closeButton`                                                                     | `boolean`                                                                                                       | `false`                                                                        | Close button on all toasts (on hover).                            |
| `toastOptions`                                                                    | `ToastOptions`                                                                                                  | `{}`                                                                           |                                                                   |
| `offset`                                                                          | `string \| number \| { top?, right?, bottom?, left? }`                                                          | `'24px'`                                                                       |                                                                   |
| `mobileOffset`                                                                    | same                                                                                                            | `'16px'`                                                                       |                                                                   |
| `pauseWhenPageIsHidden`                                                           | `boolean`                                                                                                       | `false`                                                                        |                                                                   |
| `dir`                                                                             | `'ltr' \| 'rtl' \| 'auto'`                                                                                      | `'auto'`                                                                       |                                                                   |
| `swipeDirections`                                                                 | `('top' \| 'right' \| 'bottom' \| 'left')[]`                                                                    | `undefined` (the toast's own edges, e.g. `bottom-right` swipes down and right) | Pass an explicit array to change it.                              |
| `containerAriaLabel`                                                              | `string`                                                                                                        | `'Notifications'`                                                              |                                                                   |
| `closeButtonAriaLabel`                                                            | `string`                                                                                                        | `'Close toast'`                                                                |                                                                   |
| `successIcon`, `infoIcon`, `warningIcon`, `errorIcon`, `loadingIcon`, `closeIcon` | `Snippet \| null`                                                                                               | svelte-sonner icons                                                            | Wrapper overrides the first five; `closeIcon` is not overridden.  |
| events                                                                            | `onblur`, `onfocus`, `onmouseenter`, `onmousemove`, `onmouseleave`, `ondragend`, `onpointerdown`, `onpointerup` | none                                                                           | Wired to the list (`ol`).                                         |
| (rest)                                                                            | `HTMLOlAttributes`                                                                                              |                                                                                | Forwarded to the list `ol`.                                       |

### ToastOptions (`toastOptions` on Toaster)

`class`, `descriptionClass`, `style` (string), `cancelButtonStyle`, `actionButtonStyle`, `duration`, `unstyled`, `classes` (`ToastClasses`), `closeButtonAriaLabel`, `closeButton`.

### ToastClasses

`toast`, `title`, `description`, `loader`, `closeButton`, `cancelButton`, `actionButton`, `icon`, `content`, and per-type keys `normal`, `action`, `success`, `info`, `warning`, `error`, `loading`, `default`.

### ExternalToast (second argument of toast functions)

`Omit<ToastT, 'id' | 'type' | 'title' | 'promise' | 'updated'> & { id?: number | string }`. Fields, with ToastT types:

- `description` (`string | AnyComponent`), `icon` (`AnyComponent | null`), `component`, `componentProps`
- `action` (`ToastAction | AnyComponent`), `cancel` (`ToastAction | AnyComponent`)
- `onDismiss(toast)`, `onAutoClose(toast)`
- `duration` (ms), `delete` (boolean), `dismiss` (boolean), `important` (boolean)
- `richColors`, `invert`, `closeButton`, `dismissible` (`dismissable` is deprecated)
- `class`, `style` (string), `classes` (`ToastClasses`), `descriptionClass`, `unstyled`
- `cancelButtonStyle`, `actionButtonStyle`
- `position` (`Position`), `toasterId` (string)

`ToastAction = { label: string | AnyComponent; onClick: MouseEventHandler<HTMLButtonElement>; actionButtonStyle?: string }`.

### toast API (`toast` export; `toast-state.svelte.d.ts`)

Not re-exported by this registry; import from `svelte-sonner`.

- `toast(message: string | Component, data?: ExternalToast): string | number`
- `toast.success(message, data?)`, `toast.info(...)`, `toast.warning(...)`, `toast.error(...)`, `toast.message(...)`, `toast.loading(...)`: same signature, return `string | number`
- `toast.custom(component, data?)`: renders a custom Svelte component
- `toast.promise(promise | () => Promise, data?: PromiseData)`: returns `string | number | undefined`. `PromiseData` has `loading`, `success(data)`, `error(error)` messages (string or function returning string or component) and `finally()`
- `toast.dismiss(id?)`: dismiss one or all toasts; returns `string | number | undefined`
- `toast.getActiveToasts(): ToastT[]`
- `useSonner(): SonnerState` (`get toasts(): ToastT[]`), exported from `svelte-sonner`
- `Icon`, `Loader` components also exported by svelte-sonner (not used by the wrapper)

## Recipes

**Colored toast**

```ts
import { toastWithColor } from '#lib/components/ui/sonner/index.js';

toastWithColor('red', 'Upload failed', { description: 'Check your connection and try again.' });
```

**Plain toast with action**

```ts
import { toast } from 'svelte-sonner';

toast('Item archived', {
  action: { label: 'Undo', onClick: () => restore() },
});
```

**Promise with loading, success, error**

```ts
import { toast } from 'svelte-sonner';

toast.promise(save(), {
  loading: 'Saving...',
  success: 'Saved',
  error: (err) => `Could not save: ${String(err)}`,
});
```

**Dismiss one toast or all**

```ts
const id = toast('Working...', { duration: Infinity });
toast.dismiss(id);
toast.dismiss();
```

**Custom component inside a toast**

```ts
import { toast } from 'svelte-sonner';

import MyBanner from './my-banner.svelte';

toast.custom(MyBanner, { componentProps: { title: 'Heads up' } });
```

**Global defaults and a second Toaster**

```svelte
<Toaster position="top-center" toastOptions={{ duration: 6000 }} />
<Toaster id="bottom" position="bottom-left" />
```

Target the second toaster with `toast('Saved', { toasterId: 'bottom' })`.

**Light and dark follow the app theme**
Nothing to configure. The wrapper passes `mode.current` (mode-watcher) as `theme`. Do not also pass `theme`, or yours wins.

**Action and cancel buttons**

```ts
toast('Item archived', {
  action: { label: 'Undo', onClick: () => restore(), actionButtonStyle: 'min-width: 4rem' },
  cancel: { label: 'Dismiss', onClick: () => {} }, // a second button; its click closes the toast
  duration: 8000,
});
```

`action` and `cancel` take `ToastAction` objects or a component (`ToastT.action`, `ToastT.cancel`).

**Per-toast styling**

```ts
toast('Saved', {
  class: 'my-toast', // on the toast <li>
  style: '--normal-bg: var(--color-green)', // inline style (last wins, see toastWithColor)
  descriptionClass: 'opacity-80',
  classes: { title: 'uppercase' }, // merged over the Toaster's classes for this toast
  cancelButtonStyle: 'color: red',
  closeButton: true, // this toast only
});
```

Use `toastOptions` on the Toaster for the same keys on every toast. Per-toast `classes` are added next to the Toaster's and the wrapper's classes (merged with `cn`), so use a Tailwind `!` modifier when you need to override a wrapper class.

**Update a toast in place**

```ts
import { toast } from 'svelte-sonner';

const id = toast.loading('Uploading...');
toast.success('Uploaded', { id }); // same id: the existing toast is updated
```

Passing an existing, not-dismissed id updates that toast. If the old toast was already dismissed, the call creates a new one.

**Icon, callbacks, and per-toast flags**

```ts
import BellIcon from '@lucide/svelte/icons/bell';
import { toast } from 'svelte-sonner';

toast('New message', {
  icon: BellIcon, // replaces the type icon
  richColors: true, // colorful state for this toast only
  invert: true, // opposite theme for this toast
  important: true, // aria-live "assertive"
  dismissible: false, // no close button, no swipe dismissal
  unstyled: false,
  onDismiss: (t) => console.log('dismissed', t.id), // close button or swipe
  onAutoClose: (t) => console.log('timed out', t.id),
});
```

`description` takes a string or a Svelte component (`ToastT.description`).

**Per-toast position and target toaster**

```ts
toast('Top notice', { position: 'top-center' }); // the Toaster renders this position too
toast('Bottom-left notice', { toasterId: 'bottom' }); // needs <Toaster id="bottom" />
```

A toast with `position` adds that position to the rendered list.

**Read the visible toasts**

```ts
import { toast, useSonner } from 'svelte-sonner';

const sonner = useSonner(); // inside a component under <Toaster>
$effect(() => console.log(sonner.toasts.length));
const active = toast.getActiveToasts(); // plain array, not reactive
```

`useSonner()` only works where the Toaster context exists (the wrapper's `Toaster` sets it).

**Keep the theme colors but change the close button**

```svelte
<Toaster closeButton toastOptions={{ classes: { closeButton: 'rounded-full!' } }} />
```

User `classes` are added after the wrapper's default for the same key (merged with `cn`), so both apply.

## Styling and theming

- The default background is `--color-background` and text `--color-foreground`, which follows the active theme. With `color` on the Toaster, background and text switch to `--clr` and `--on-clr` for that color (the `data-color` family).
- Borders use `neoretro-border!`, shadows `neoretro-shadow!`, and border color `var(--color-border)` (black).
- `--border-radius: 4px` is set on the toaster for svelte-sonner's own radius.
- Focus ring on a toast is `focus-visible:outline-ring` with a 4 px solid outline.
- Font: `font-sans` on each toast.
- Motion: svelte-sonner's own enter and exit animations (not overridden). `animate-spin` on the loading icon.
- `class` on the Toaster applies to the toaster lists (layout: spacing, width), not to each toast. Use `toastOptions.class` for per-toast classes.
- Do not override colors with `class`; use `color` on the Toaster or `toastWithColor`.

## Accessibility and keyboard

- The container is a `section` with `aria-live="polite"` and `aria-relevant="additions text"`. New toasts are announced politely.
- `containerAriaLabel` (default `Notifications`) plus the hotkey label (`alt+T` by default) is the section's accessible name.
- Hotkey (default Alt+T) moves focus into the toaster. Escape (when focus is inside the toaster) only collapses an expanded stack; it does not dismiss a toast. The close button (when `closeButton` is on) dismisses a toast, and `dismissible: false` on a toast removes its close and swipe dismissal.
- Close button has `closeButtonAriaLabel` (default `Close toast`).
- Give action buttons clear labels. Keep important messages in a longer `duration` or with `duration: Infinity` plus an explicit dismiss.
- Pause-on-hover and focus behavior is svelte-sonner's own; the Toaster wires `onmouseenter`, `onfocus` and related handlers.

## Pitfalls

- **A consumer `style` replaces the theme style.** The wrapper's theme style is set before the forwarded props, so a consumer `style` string overwrites the `--normal-bg`, `--normal-text`, `--normal-border`, and `--border-radius` values. Pass CSS variables through `toastOptions.style` or `toastWithColor` instead, or re-declare the variables in your `style`.
- **`theme` from restProps overrides mode-watcher.** Passing `theme` wins over `mode.current`. `mode.current` can be `undefined` before mode-watcher resolves; svelte-sonner then uses its own `'light'` default.
- **`toastWithColor` color variables come last.** A user `--normal-bg` in `options.style` is overridden (see Neo-Retro API).
- **`toast` is not re-exported.** Import it from `svelte-sonner`; `index.ts` does not provide it.
- **`color` options are the 16 palette names only** (`$colors`). `inverse` and `*-inverse` names are not accepted by `Color`.
- **`dismiss` and `delete` are internal flags.** They appear in `ToastT` but are set by svelte-sonner when a toast is dismissed. Do not set them yourself. `dismissable` is deprecated: use `dismissible`.
- **Only one default `<Toaster>` without an `id`.** Toasts without `toasterId` render in the toaster without an `id`. Two unnamed Toasters will both render the same toasts.
- **Differences from shadcn-svelte:** shadcn-svelte's Sonner wrapper uses `--normal-bg` from its own theme. This registry uses palette `data-color`, the `toastWithColor` helper, and `neoretro-*` utilities. The `toastWithColor` function does not exist in shadcn-svelte.

## Playground spec

```json
{
  "component": "sonner",
  "events": [
    { "name": "onfocus", "part": "Toaster", "signature": "(event: FocusEvent) => void" },
    { "name": "onblur", "part": "Toaster", "signature": "(event: FocusEvent) => void" },
    { "name": "onmouseenter", "part": "Toaster", "signature": "(event: MouseEvent) => void" },
    { "name": "onmouseleave", "part": "Toaster", "signature": "(event: MouseEvent) => void" },
    { "name": "onmousemove", "part": "Toaster", "signature": "(event: MouseEvent) => void" },
    { "name": "onpointerdown", "part": "Toaster", "signature": "(event: PointerEvent) => void" },
    { "name": "onpointerup", "part": "Toaster", "signature": "(event: PointerEvent) => void" },
    { "name": "ondragend", "part": "Toaster", "signature": "(event: DragEvent) => void" }
  ],
  "parts": [
    {
      "part": "Toaster",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Palette color for the toast background and text. Unset uses the page colors."
        },
        {
          "name": "position",
          "type": "Position",
          "control": "select",
          "options": ["top-left", "top-right", "bottom-left", "bottom-right", "top-center", "bottom-center"],
          "default": "bottom-right",
          "required": false,
          "bindable": false,
          "description": "Screen corner or edge."
        },
        {
          "name": "richColors",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "More colorful success and error states."
        },
        {
          "name": "expand",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Toasts expanded by default."
        },
        {
          "name": "closeButton",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Show a close button on every toast."
        },
        {
          "name": "invert",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Opposite theme for toasts."
        },
        {
          "name": "duration",
          "type": "number",
          "control": "number",
          "min": 500,
          "max": 20000,
          "step": 500,
          "default": 4000,
          "required": false,
          "bindable": false,
          "description": "Default toast duration in ms."
        },
        {
          "name": "gap",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 40,
          "step": 1,
          "default": 14,
          "required": false,
          "bindable": false,
          "description": "Gap between expanded toasts in px."
        },
        {
          "name": "visibleToasts",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 9,
          "step": 1,
          "default": 3,
          "required": false,
          "bindable": false,
          "description": "Visible toasts before stacking."
        },
        {
          "name": "offset",
          "type": "string | number | object",
          "control": "text",
          "default": "24px",
          "required": false,
          "bindable": false,
          "description": "Edge offset (string or number; object form is json-only)."
        },
        {
          "name": "mobileOffset",
          "type": "string | number | object",
          "control": "text",
          "default": "16px",
          "required": false,
          "bindable": false,
          "description": "Edge offset on mobile."
        },
        {
          "name": "dir",
          "type": "'ltr' | 'rtl' | 'auto'",
          "control": "select",
          "options": ["ltr", "rtl", "auto"],
          "default": "auto",
          "required": false,
          "bindable": false,
          "description": "Text direction."
        },
        {
          "name": "pauseWhenPageIsHidden",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Pause timers while the tab is hidden."
        },
        {
          "name": "containerAriaLabel",
          "type": "string",
          "control": "text",
          "default": "Notifications",
          "required": false,
          "bindable": false,
          "description": "Accessible name of the toaster section."
        },
        {
          "name": "closeButtonAriaLabel",
          "type": "string",
          "control": "text",
          "default": "Close toast",
          "required": false,
          "bindable": false,
          "description": "Close button label."
        },
        {
          "name": "id",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Toaster id for toasterId targeting."
        },
        {
          "name": "hotkey",
          "type": "string[]",
          "control": "json",
          "default": ["altKey", "KeyT"],
          "required": false,
          "bindable": false,
          "description": "Keys that focus the toaster."
        },
        {
          "name": "toastOptions",
          "type": "ToastOptions",
          "control": "json",
          "default": {},
          "required": false,
          "bindable": false,
          "description": "Defaults for all toasts. Replaces the wrapper's style only if passed as style."
        },
        {
          "name": "swipeDirections",
          "type": "SwipeDirection[]",
          "control": "json",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Allowed swipe-to-dismiss directions."
        },
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Extra classes on the toaster list (layout only)."
        },
        {
          "name": "style",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Overrides the wrapper's theme style when set. Use with care."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": {
        "Toaster": {
          "position": "bottom-right",
          "richColors": false,
          "closeButton": false,
          "visibleToasts": 3,
          "duration": 4000
        }
      }
    },
    {
      "name": "colored",
      "props": {
        "Toaster": {
          "color": "blue",
          "position": "top-center",
          "closeButton": true
        }
      }
    }
  ],
  "slots": []
}
```
