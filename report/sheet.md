---
name: sheet
title: Sheet
type: ui
category: overlays
import: '#lib/components/ui/sheet/index.js'
source: src/lib/registry/ui/sheet/
underlying: [bits-ui@2.24.4 Dialog]
---

# Sheet

## Overview

A modal panel that slides in from one edge of the viewport (`top`, `right`, `bottom`, or `left`). It is built on the bits-ui `Dialog` primitive, not a separate Sheet component. bits-ui has no Sheet. Behaviour (focus trap, Escape, outside-click to close) is the same as `dialog`. Only the layout and animation differ.

Use it for side navigation, filters, or a detail panel that should sit beside the page.

Use something else when:

- The content is a centered modal: use `dialog`.
- The user must confirm a destructive action: use `alert-dialog` or the `confirm-dialog` block.
- The panel is small and anchored to a trigger: use `popover`.

## Install

`bun x shadcn-svelte@latest add sheet`

- registryDependencies: `button` (the footer's Cancel uses the Close part, which uses `buttonVariants`).
- npm: none declared in `registry.json`. `bits-ui` (`^2.24.4`) must already be installed in the consumer project. The `animate-in` / `slide-in-*` classes need `tw-animate-css`.

## Quick start

```svelte
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Sheet from '#lib/components/ui/sheet/index.js';

  let open = $state(false);
</script>

<Sheet.Root bind:open>
  <Sheet.Trigger>
    {#snippet child({ props })}
      <Button {...props} color="cyan">Open menu</Button>
    {/snippet}
  </Sheet.Trigger>

  <Sheet.Content color="white" side="left">
    <Sheet.Header>
      <Sheet.Title>Menu</Sheet.Title>
      <Sheet.Description>Choose a page.</Sheet.Description>
    </Sheet.Header>
    <nav>Links go here.</nav>
    <Sheet.Footer closeColor="red" />
  </Sheet.Content>
</Sheet.Root>
```

Required on `Sheet.Content`: `color` and `children`.

## Anatomy

```
Sheet.Root                       (no DOM)
├── Sheet.Trigger                <button> or your child element
└── Sheet.Portal                 (body-level)
    └── Sheet.Content            <div>  (data-side = top|right|bottom|left; renders its own overlay)
        ├── Sheet.Overlay        <div>  (rendered by Content)
        ├── Sheet.Header         <div>
        │   ├── Sheet.Title      <div role="heading">
        │   └── Sheet.Description <div>
        ├── (your body)
        └── Sheet.Footer         <div>
            └── Sheet.Close      <button> "Cancel" (unless `showCloseButton={false}`)
```

| part        | export names                      | renders                  | required?                |
| ----------- | --------------------------------- | ------------------------ | ------------------------ |
| Root        | `Root`, `Sheet`                   | no DOM                   | no                       |
| Trigger     | `Trigger`, `SheetTrigger`         | `<button>` or `child`    | no                       |
| Portal      | `Portal`, `SheetPortal`           | portal container         | no                       |
| Overlay     | `Overlay`, `SheetOverlay`         | `<div>`                  | no; Content renders one  |
| Content     | `Content`, `SheetContent`         | `<div>` in the portal    | yes: `color`, `children` |
| Header      | `Header`, `SheetHeader`           | `<div>`                  | no                       |
| Title       | `Title`, `SheetTitle`             | `<div role="heading">`   | recommended              |
| Description | `Description`, `SheetDescription` | `<div>`                  | recommended              |
| Footer      | `Footer`, `SheetFooter`           | `<div>` + built-in Close | no                       |
| Close       | `Close`, `SheetClose`             | `<button type="button">` | no                       |

The index exports the aliases `Sheet`, `SheetClose`, `SheetTrigger`, `SheetPortal`, `SheetOverlay`, `SheetContent`, `SheetHeader`, `SheetFooter`, `SheetTitle`, `SheetDescription`. No types, no variants.

## Neo-Retro API

### Sheet.Root

| prop                   | type                      | default | required | bindable | what it does                             |
| ---------------------- | ------------------------- | ------- | -------- | -------- | ---------------------------------------- |
| `open`                 | `boolean`                 | `false` | no       | yes      | Open state. Use `bind:open`.             |
| `onOpenChange`         | `(open: boolean) => void` | none    | no       | no       | Fires on user-driven changes. Forwarded. |
| `onOpenChangeComplete` | `(open: boolean) => void` | none    | no       | no       | After animations. Forwarded.             |
| `children`             | `Snippet`                 | none    | no       | no       | Contents.                                |

Root sets the bits variant to `dialog`, so all data attributes are `data-dialog-*`, not `data-sheet-*`.

### Sheet.Trigger

Props: `ref` (bindable), `type` (default `'button'`), `child` (`{ props }`), `children`, `id`, `disabled`, other button attrs. Attributes: `data-slot="sheet-trigger"`, `data-dialog-trigger`, `data-state`, `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls`. No color prop.

### Sheet.Portal

Forwards to bits `Dialog.Portal`: `to` (default `document.body`), `disabled` (`false`), `children`. Content accepts the same as `portalProps`.

### Sheet.Overlay

Props: `ref` (bindable), `forceMount` (`false`), `class`, `child` (`{ props, open }`), `children` (`{ open }`), other div attrs. Classes: `neoretro-overlay`. Attributes: `data-slot="sheet-overlay"`, `data-dialog-overlay`, `data-state`, `data-starting-style`, `data-ending-style`, `data-nested`, `data-nested-open`.

### Sheet.Content

| prop                            | type                                         | default       | required | bindable | what it does                                                                                                                                                                                                                                                                                  |
| ------------------------------- | -------------------------------------------- | ------------- | -------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `color`                         | `Color`                                      | none          | yes      | no       | Surface color; sets `data-color`.                                                                                                                                                                                                                                                             |
| `side`                          | `'top' \| 'right' \| 'bottom' \| 'left'`     | `'right'`     | no       | no       | Edge the panel attaches to. Sets `data-side` and layout classes.                                                                                                                                                                                                                              |
| `children`                      | `Snippet` (no args)                          | none          | yes      | no       | Body.                                                                                                                                                                                                                                                                                         |
| `noShadow`                      | `boolean`                                    | `false`       | no       | no       | Drops `neoretro-shadow`.                                                                                                                                                                                                                                                                      |
| `portalProps`                   | `PortalProps` (`to`, `disabled`, `children`) | none          | no       | no       | Passed to the wrapping portal.                                                                                                                                                                                                                                                                |
| `ref`                           | `HTMLDivElement \| null`                     | `null`        | no       | yes      |                                                                                                                                                                                                                                                                                               |
| `class`                         | `string`                                     | none          | no       | no       | Layout only.                                                                                                                                                                                                                                                                                  |
| all bits `Dialog.Content` props | see Underlying API                           | bits defaults | no       | no       | Forwarded via rest props (`escapeKeydownBehavior`, `interactOutsideBehavior`, `onEscapeKeydown`, `onInteractOutside`, `onFocusOutside`, `onOpenAutoFocus`, `onCloseAutoFocus`, `trapFocus`, `forceMount`, `preventScroll`, `preventBodyPointerEvents`, `preventOverflowTextSelection`, `id`). |

Not accepted: `child` (removed from the type).

Attributes: `data-slot="sheet-content"`, `data-color`, `data-side`, `data-dialog-content`, `data-state`, `data-nested`, `data-nested-open`, `data-starting-style`, `data-ending-style`. From bits: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby`.

Classes always applied: `gap-4 rounded neoretro-border neoretro-clr ease-in-out data-[state=closed]:animate-out data-[state=open]:animate-in fixed z-50 flex max-h-dvh flex-col overflow-y-auto transition duration-200`, plus `neoretro-shadow` unless `noShadow`.

Side-specific classes:

| side              | classes added                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `top`             | `inset-x-0 top-0 data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top h-auto`                         |
| `right` (default) | `inset-y-0 right-0 data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm h-full w-3/4` |
| `bottom`          | `inset-x-0 bottom-0 data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom h-auto`                |
| `left`            | `inset-y-0 left-0 data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm h-full w-3/4`    |

Color inheritance: `data-color` on Content sets `--clr` and `--on-clr` for the subtree.

### Sheet.Header

Plain `<div>`. Props: `ref`, `class`, `children`, HTML div attrs. Classes: `gap-1.5 p-4 flex flex-col`. `data-slot="sheet-header"`.

### Sheet.Title

Props: `ref` (bindable), `class`, `level` (bits; default `2`), `child`, `children`. Classes: `text-lg font-bold tracking-tight`. Attributes: `data-slot="sheet-title"`, `data-dialog-title`, `role="heading"`, `aria-level`, `id`.

### Sheet.Description

Props: `ref` (bindable), `class`, `child`, `children`. Classes: `text-sm`. Attributes: `data-slot="sheet-description"`, `data-dialog-description`, `id`.

### Sheet.Footer

| prop              | type                     | default | required | bindable | what it does                                                                  |
| ----------------- | ------------------------ | ------- | -------- | -------- | ----------------------------------------------------------------------------- |
| `showCloseButton` | `boolean`                | `true`  | no       | no       | Renders the built-in Cancel `Sheet.Close`.                                    |
| `closeColor`      | `Color \| null`          | `'red'` | no       | no       | Color of the built-in Cancel button. `null` gives Cancel no color of its own. |
| `ref`             | `HTMLDivElement \| null` | `null`  | no       | yes      |                                                                               |
| `class`           | `string`                 | none    | no       | no       | Merged after `gap-2 p-4 mt-auto flex flex-col`.                               |
| `children`        | `Snippet`                | none    | no       | no       | Rendered after the Cancel button.                                             |

The built-in Cancel is `<Close color={closeColor}>Cancel</Close>` and renders when `showCloseButton` is true (the default). Pass `showCloseButton={false}` to hide it and render your own buttons through `children`. Attributes: `data-slot="sheet-footer"`.

### Sheet.Close

| prop                           | type                              | default    | required | bindable | what it does                                        |
| ------------------------------ | --------------------------------- | ---------- | -------- | -------- | --------------------------------------------------- |
| `color`                        | `Color`                           | none       | no       | no       | Button color (`data-color`). Optional.              |
| `type`                         | `"button" \| "submit" \| "reset"` | `'button'` | no       | no       | Set by the wrapper.                                 |
| `ref`                          | `HTMLButtonElement \| null`       | `null`     | no       | yes      |                                                     |
| `class`                        | `string`                          | none       | no       | no       | Merged after `buttonVariants()` and `neoretro-clr`. |
| `onkeydown`                    | `KeyboardEvent` handler           | none       | no       | no       | Runs first; see Accessibility.                      |
| `child` / `children`           | `Snippet`                         | none       | no       | no       |                                                     |
| `disabled`, other button attrs |                                   |            | no       | no       | Forwarded via rest props.                           |

Attributes: `data-slot="sheet-close"`, `data-dialog-close`, `data-color`, `data-pressable`, `data-state`, `tabindex="0"`.

### Non-component exports

None. `index.ts` exports components and aliases only.

## Underlying API (bits-ui 2.24.4 Dialog)

Sheet uses `Dialog as SheetPrimitive` for Root, Trigger, Portal, Overlay, Content, Title, Description and Close. Sheet itself has no bits-ui docs page.

**Root**: `open` (bindable, `false`), `onOpenChange`, `onOpenChangeComplete`, `children`. Wrapper passes all.

**Trigger**: `ref` (bindable), `child`, `children`, `id`, `disabled` (`false`), button attrs. Passed through.

**Portal**: `to` (`document.body`), `disabled` (`false`), `children`. Passed through.

**Overlay**: `ref` (bindable), `forceMount` (`false`), `child` (`props`, `open`), `children` (`open`). Passed through, but Content renders the overlay with no props.

**Content**: `ref` (bindable), `child`, `children`, `id`, `forceMount` (`false`), `onEscapeKeydown`, `escapeKeydownBehavior` (`'close'`), `onInteractOutside`, `interactOutsideBehavior` (`'close'`, dialog default, not overridden here), `onFocusOutside`, `onOpenAutoFocus`, `onCloseAutoFocus`, `trapFocus` (`true`), `preventScroll` (`true`), `preventBodyPointerEvents` (`true`), `preventOverflowTextSelection` (`true`), other div attrs. Wrapper passes all except `child`.

- `onOpenAutoFocus` default (bits Dialog): focus the first focusable element. `onCloseAutoFocus` default: focus returns to the trigger.
- `forceMount` without a `child` snippet renders the panel and overlay while closed, with no `hidden` attribute. See Pitfalls.

**Title / Description**: as for `Dialog`. Data: `data-dialog-title`, `data-dialog-description`.

**Close**: `ref` (bindable), `child`, `children`, `disabled` (`false`), `id`. Closes on primary click; Space and Enter close via the bits key handler (the wrapper also adds its own; see Accessibility).

**Data attributes** (root variant `dialog`): `data-dialog-trigger`, `data-dialog-overlay`, `data-dialog-content`, `data-dialog-title`, `data-dialog-description`, `data-dialog-close`. Shared: `data-state`, `data-starting-style`, `data-ending-style`, `data-nested`, `data-nested-open`.

**CSS variables**: `--bits-dialog-depth`, `--bits-dialog-nested-count`.

**Snippet props**: Trigger `child` gets `{ props }`. Content and Overlay `child` get `{ props, open }`. Overlay `children` gets `{ open }`. Content `children` gets none.

**Methods**: none exposed.

## Recipes

**Controlled open state.** `let open = $state(false);` with `bind:open` on Root.

**Choose the edge.** `<Sheet.Content color="white" side="bottom">` for a bottom sheet on mobile.

**Responsive side.** Compute `side` from a media query in your own code and pass it. The wrapper has no built-in breakpoint switch.

**Open without a trigger.** Put a `Button` with `onclick={() => (open = true)}` next to the Root.

**Custom close.** Use `Sheet.Close` directly in the body. It renders a `<button>` with the given color, so no `child` snippet is needed:

```svelte
<Sheet.Close color="green">Apply filters</Sheet.Close>
```

To render your own element instead, use a `child` snippet and spread `props` on it, as with `Dialog.Close`.

**Close after async work.** A Close click closes immediately. For a confirm step that waits, use `alert-dialog` instead, or set `open = false` yourself after the work and remove the Close button's default behavior with `onclick={(e) => e.preventDefault()}`.

**Hide the built-in Cancel.** The footer's Cancel always renders in typed code (see Pitfalls). Omit `Sheet.Footer` and add your own Close buttons.

**Block Escape or outside click.** `escapeKeydownBehavior="ignore"` and/or `interactOutsideBehavior="ignore"` on Content (both forwarded).

**Non-default portal target.** `portalProps={{ to: '#drawer-root' }}` on Content.

## Styling and theming

- **Color.** `color` on `Sheet.Content` (required). Footer Cancel uses `closeColor` (default `red`).
- **Shadow.** `neoretro-shadow` unless `noShadow` on Content. Close buttons keep the default shadow from `buttonVariants()`.
- **Size.** Left and right panels: `w-3/4`, `sm:max-w-sm`, `h-full`. Top and bottom: `h-auto`, full width. Use `class` to override width or height, e.g. `class="w-[30rem]"`.
- **Border and corners.** `neoretro-border` and `rounded` are fixed.
- **Animation.** Open and close use Tailwind `animate-in`, `animate-out`, and `slide-in-from-*` / `slide-out-to-*` on `data-state`. Duration `duration-200`, `ease-in-out`. These classes need `tw-animate-css`. The overlay is the `neoretro-overlay` fade.
- **CSS variables.** `--clr`, `--on-clr`, `--bits-dialog-depth`, `--bits-dialog-nested-count`.

## Accessibility and keyboard

- **Role.** `role="dialog"`, `aria-modal="true"`. Labelled by Title, described by Description.
- **Focus trap.** On by default. Tab loops inside the panel.
- **Escape.** Closes unless `escapeKeydownBehavior` says otherwise.
- **Outside pointer.** Closes by default, because Sheet does not set `interactOutsideBehavior`.
- **Close with Enter or Space.** The Close wrapper runs `onkeydown` first. If not prevented, it calls `preventDefault()` and `currentTarget.click()`, so your `onclick` runs and closing happens once.
- **Consumer must supply:** a Title, a Description (recommended), and a close path (the footer or a Close).

## Pitfalls

- The `Sheet.Footer` Cancel text is fixed at `Cancel`. Hide it with `showCloseButton={false}`, the same as `Dialog.Footer`.
- **`forceMount` keeps the panel visible while closed.** Without a `child` snippet, bits renders the Content and Overlay unconditionally and adds no `hidden` attribute or closed-state style.
- `Sheet.Content` requires `color`. Omitting it leaves `data-color` unset, so the surface loses its theme color.
- `Sheet.Content` `children` is a Snippet with no arguments.
- The `child` snippet is not available on `Sheet.Content`.
- `side` changes both the slide direction and the size classes.
- `sm:max-w-sm` applies to left and right; on small screens these panels are 75% of the viewport (`w-3/4`).
- `data-*` attributes are `data-dialog-*` (not `data-sheet-*`). Target `[data-dialog-content]` in CSS, or `[data-slot="sheet-content"]`.

## Playground spec

```json
{
  "component": "sheet",
  "events": [
    { "name": "onOpenChange", "part": "Sheet.Root", "signature": "(open: boolean) => void" },
    { "name": "onOpenChangeComplete", "part": "Sheet.Root", "signature": "(open: boolean) => void" },
    { "name": "onEscapeKeydown", "part": "Sheet.Content", "signature": "(e: KeyboardEvent) => void" },
    { "name": "onInteractOutside", "part": "Sheet.Content", "signature": "(e: PointerEvent) => void" },
    { "name": "onFocusOutside", "part": "Sheet.Content", "signature": "(e: FocusEvent) => void" },
    { "name": "onOpenAutoFocus", "part": "Sheet.Content", "signature": "(e: Event) => void" },
    { "name": "onCloseAutoFocus", "part": "Sheet.Content", "signature": "(e: Event) => void" }
  ],
  "parts": [
    {
      "part": "Sheet.Root",
      "props": [
        {
          "name": "open",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": true,
          "description": "Open state. Bindable."
        }
      ]
    },
    {
      "part": "Sheet.Content",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Surface color; sets data-color."
        },
        {
          "name": "side",
          "type": "'top' | 'right' | 'bottom' | 'left'",
          "control": "select",
          "options": ["top", "right", "bottom", "left"],
          "default": "right",
          "required": false,
          "bindable": false,
          "description": "Edge the panel attaches to."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Removes the neo-retro shadow."
        },
        {
          "name": "escapeKeydownBehavior",
          "type": "EscapeBehaviorType",
          "control": "select",
          "options": ["close", "ignore", "defer-otherwise-close", "defer-otherwise-ignore"],
          "default": "close",
          "required": false,
          "bindable": false,
          "description": "How Escape is handled."
        },
        {
          "name": "interactOutsideBehavior",
          "type": "InteractOutsideBehaviorType",
          "control": "select",
          "options": ["close", "ignore", "defer-otherwise-close", "defer-otherwise-ignore"],
          "default": "close",
          "required": false,
          "bindable": false,
          "description": "How outside pointer interaction is handled."
        },
        {
          "name": "trapFocus",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Trap focus inside the panel."
        },
        {
          "name": "preventScroll",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Lock body scroll while open."
        },
        {
          "name": "forceMount",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Keep mounted while closed."
        },
        {
          "name": "portalProps",
          "type": "PortalProps",
          "control": "json",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Passed to the portal (to, disabled)."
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
    },
    {
      "part": "Sheet.Title",
      "props": [
        {
          "name": "level",
          "type": "1 | 2 | 3 | 4 | 5 | 6",
          "control": "number",
          "min": 1,
          "max": 6,
          "step": 1,
          "default": 2,
          "required": false,
          "bindable": false,
          "description": "aria-level of the title."
        }
      ]
    },
    {
      "part": "Sheet.Footer",
      "props": [
        {
          "name": "closeColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": "red",
          "required": false,
          "bindable": false,
          "description": "Color of the built-in Cancel button."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "Sheet.Content": { "color": "white", "side": "right" } } },
    { "name": "bottom", "props": { "Sheet.Content": { "color": "cyan", "side": "bottom" } } },
    { "name": "left-no-shadow", "props": { "Sheet.Content": { "color": "white", "side": "left", "noShadow": true } } }
  ],
  "slots": [
    { "name": "children", "part": "Sheet.Content", "sample": "Panel body" },
    { "name": "children", "part": "Sheet.Title", "sample": "Menu" },
    { "name": "children", "part": "Sheet.Description", "sample": "Choose a page." }
  ]
}
```
