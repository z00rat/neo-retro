---
name: alert-dialog
title: Alert Dialog
type: ui
category: overlays
import: '#lib/components/ui/alert-dialog/index.js'
source: src/lib/registry/ui/alert-dialog/
underlying: [bits-ui@2.24.4 AlertDialog]
---

# Alert Dialog

## Overview

A modal that asks the user to confirm or cancel an action. It uses the `alertdialog` role. Outside clicks do not dismiss it by default. Escape does.

Use it for destructive or irreversible actions (delete, discard, sign out) where the user must make an explicit choice.

Use something else when:

- The panel is a general-purpose modal with a form or content: use `dialog`.
- You want a ready-made confirm flow with no layout work: use the `confirm-dialog` block (it wraps this component).
- The panel slides in from an edge: use `sheet`.

Unlike `dialog`, the Root takes the three colors (`color`, `cancelColor`, `actionColor`) and passes them by context. Content, Cancel and Action read their colors from there.

## Install

`bun x shadcn-svelte@latest add alert-dialog`

- registryDependencies: `button` (Cancel and Action use `buttonVariants`).
- npm: none. `bits-ui` (`^2.24.4`) must already be installed in the consumer project.

## Quick start

```svelte
<script lang="ts">
  import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
  import { Button } from '#lib/components/ui/button/index.js';

  let open = $state(false);

  function remove() {
    // delete the item
    open = false;
  }
</script>

<AlertDialog.Root bind:open color="white" cancelColor="white" actionColor="red">
  <AlertDialog.Trigger>
    {#snippet child({ props })}
      <Button {...props} color="red">Delete</Button>
    {/snippet}
  </AlertDialog.Trigger>

  <AlertDialog.Content>
    <AlertDialog.Header>
      <AlertDialog.Title>Delete project?</AlertDialog.Title>
      <AlertDialog.Description>This cannot be undone.</AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action onclick={remove}>Delete</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
```

Required: `color`, `cancelColor`, `actionColor` on Root. Cancel, Action and Content must be rendered inside Root (they read context and throw if it is missing).

## Anatomy

```
AlertDialog.Root                 (no DOM; sets color context)
├── AlertDialog.Trigger          <button> or your child element
└── AlertDialog.Portal           (body-level)
    └── AlertDialog.Content      <div role="alertdialog">  (renders its own overlay)
        ├── AlertDialog.Overlay  <div>  (rendered by Content)
        ├── AlertDialog.Header   <div>
        │   ├── AlertDialog.Media        <div>  (optional icon box)
        │   ├── AlertDialog.Title        <div role="heading">
        │   └── AlertDialog.Description  <div>
        └── AlertDialog.Footer   <div>
            ├── AlertDialog.Cancel   <button>
            └── AlertDialog.Action   <button>
```

| part        | export names                            | renders                    | required?                             |
| ----------- | --------------------------------------- | -------------------------- | ------------------------------------- |
| Root        | `Root`, `AlertDialog`                   | no DOM; sets context       | `color`, `cancelColor`, `actionColor` |
| Trigger     | `Trigger`, `AlertDialogTrigger`         | `<button>` or `child`      | no                                    |
| Portal      | `Portal`, `AlertDialogPortal`           | portal container           | no                                    |
| Overlay     | `Overlay`, `AlertDialogOverlay`         | `<div>`                    | no; Content renders one               |
| Content     | `Content`, `AlertDialogContent`         | `<div role="alertdialog">` | no (no `color` prop)                  |
| Header      | `Header`, `AlertDialogHeader`           | `<div>`                    | no                                    |
| Media       | `Media`, `AlertDialogMedia`             | `<div>` icon box           | no                                    |
| Title       | `Title`, `AlertDialogTitle`             | `<div role="heading">`     | recommended                           |
| Description | `Description`, `AlertDialogDescription` | `<div>`                    | recommended                           |
| Footer      | `Footer`, `AlertDialogFooter`           | `<div>`                    | no                                    |
| Cancel      | `Cancel`, `AlertDialogCancel`           | `<button type="button">`   | no; closes the dialog                 |
| Action      | `Action`, `AlertDialogAction`           | `<button>`                 | no; does not close by itself          |

The package also exports the aliases `AlertDialog`, `AlertDialogTitle`, `AlertDialogAction`, and so on. It exports no types and no variants.

## Neo-Retro API

### AlertDialog.Root

| prop                   | type                      | default | required | bindable | what it does                                                                                                                 |
| ---------------------- | ------------------------- | ------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `open`                 | `boolean`                 | `false` | no       | yes      | Open state. Use `bind:open`, or a function binding (see Recipes).                                                            |
| `color`                | `Color`                   | none    | yes      | no       | Content color. Read through context.                                                                                         |
| `cancelColor`          | `Color`                   | none    | yes      | no       | Cancel button color. Read through context.                                                                                   |
| `actionColor`          | `Color`                   | none    | yes      | no       | Action button color. Read through context.                                                                                   |
| `onOpenChange`         | `(open: boolean) => void` | none    | no       | no       | Fires on changes bits makes (Escape, Cancel, outside click when enabled). Not fired when you set `open` yourself. Forwarded. |
| `onOpenChangeComplete` | `(open: boolean) => void` | none    | no       | no       | After animations. Forwarded.                                                                                                 |
| `children`             | `Snippet`                 | none    | no       | no       | Dialog contents.                                                                                                             |

The three colors are passed as getter functions into context, so changing them later updates the buttons. The wrapper does not forward them to bits.

### AlertDialog.Trigger

Wraps bits `AlertDialog.Trigger` (the same primitive as `Dialog.Trigger`). Props: `ref` (bindable), `type` (default `'button'`), `child` (`{ props }`), `children`, `id`, `disabled`, other button attrs. Attributes: `data-slot="alert-dialog-trigger"`, `data-alert-dialog-trigger`, `data-state`, `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls`. No color prop.

### AlertDialog.Portal

Forwards to bits `AlertDialog.Portal`: `to` (`Element | string`, default `document.body`; resolved through `BitsConfig.defaultPortalTo` when set), `disabled` (`false`), `children`. Content accepts the same props as `portalProps`.

### AlertDialog.Overlay

Props: `ref` (bindable), `forceMount` (default `false`), `class`, `child` (`{ props, open }`), `children` (`{ open }`), other div attrs. Classes: `neoretro-overlay`. Attributes: `data-slot="alert-dialog-overlay"`, `data-alert-dialog-overlay`, `data-state`, `data-starting-style`, `data-ending-style`, `data-nested`, `data-nested-open`. Content renders its own Overlay with no props.

### AlertDialog.Content

| prop                           | type                                                                         | default    | required | bindable | what it does                                                                                                                                       |
| ------------------------------ | ---------------------------------------------------------------------------- | ---------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `noShadow`                     | `boolean`                                                                    | `false`    | no       | no       | Drops `neoretro-shadow`.                                                                                                                           |
| `portalProps`                  | `Omit<PortalProps, 'children'>` (`to`, `disabled`)                           | none       | no       | no       | Passed to the wrapping portal.                                                                                                                     |
| `ref`                          | `HTMLDivElement \| null`                                                     | `null`     | no       | yes      | Content element.                                                                                                                                   |
| `class`                        | `string`                                                                     | none       | no       | no       | Layout only; merged with `cn`.                                                                                                                     |
| `children`                     | `Snippet` (no args)                                                          | none       | no       | no       | Body. Optional in this wrapper (unlike `dialog`).                                                                                                  |
| `escapeKeydownBehavior`        | `'close' \| 'ignore' \| 'defer-otherwise-close' \| 'defer-otherwise-ignore'` | `'close'`  | no       | no       | Forwarded.                                                                                                                                         |
| `onEscapeKeydown`              | `(e: KeyboardEvent) => void`                                                 | none       | no       | no       | `preventDefault()` cancels the close.                                                                                                              |
| `interactOutsideBehavior`      | same four values                                                             | `'ignore'` | no       | no       | Forwarded.                                                                                                                                         |
| `onInteractOutside`            | `(e: PointerEvent) => void`                                                  | none       | no       | no       | Runs only when the behavior is `close` or `defer-*`; `preventDefault()` cancels the close.                                                         |
| `onFocusOutside`               | `(e: FocusEvent) => void`                                                    | none       | no       | no       | Focus left the content.                                                                                                                            |
| `onOpenAutoFocus`              | `(e: Event) => void`                                                         | none       | no       | no       | Default: bits focuses the Content itself (after a tick), not the first control. `preventDefault()` cancels that and lets you focus something else. |
| `onCloseAutoFocus`             | `(e: Event) => void`                                                         | none       | no       | no       | Focus restoration on close. Default returns focus to the trigger.                                                                                  |
| `trapFocus`                    | `boolean`                                                                    | `true`     | no       | no       | Forwarded.                                                                                                                                         |
| `forceMount`                   | `boolean`                                                                    | `false`    | no       | no       | Keeps the Content mounted while closed. Visible without a `child` snippet (see Pitfalls).                                                          |
| `preventScroll`                | `boolean`                                                                    | `true`     | no       | no       | Forwarded.                                                                                                                                         |
| `preventBodyPointerEvents`     | `boolean`                                                                    | `true`     | no       | no       | Forwarded.                                                                                                                                         |
| `preventOverflowTextSelection` | `boolean`                                                                    | `true`     | no       | no       | Forwarded.                                                                                                                                         |
| `id`                           | `string`                                                                     | generated  | no       | no       | Forwarded.                                                                                                                                         |

Not accepted: `child`. No `color` prop: the color comes from Root context.

Attributes: `data-slot="alert-dialog-content"`, `data-color` (from context), `data-alert-dialog-content`, `data-state`, `data-nested`, `data-nested-open`, `data-starting-style`, `data-ending-style`. From bits: `role="alertdialog"`, `aria-modal="true"`, `tabindex="-1"`, `outline: none`, `aria-labelledby`, `aria-describedby`.

Classes: `gap-4 rounded neoretro-border neoretro-clr p-6 neoretro-animate sm:max-w-lg fixed inset-s-[50%] top-[50%] z-50 grid max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] translate-[-50%] overflow-y-auto`, plus `neoretro-shadow` unless `noShadow`. Note

### AlertDialog.Header

Plain `<div>`. Props: `ref`, `class`, `children`, HTML div attrs. Classes: `gap-2 sm:text-start flex flex-col text-center`. `data-slot="alert-dialog-header"`.

### AlertDialog.Media

Plain `<div>` for an icon. Props: `ref`, `class`, `children`, HTML div attrs. Classes: `neoretro-clr neoretro-border mb-2 size-16 rounded [&_svg:not([class*=size-])]:size-8 inline-flex items-center justify-center`. `data-slot="alert-dialog-media"`. No color prop: it inherits `--clr` from the nearest `data-color` ancestor, which is Content.

### AlertDialog.Title

Props: `ref` (bindable), `class`, `level` (bits; default `2`; sets `aria-level` only), `child`, `children`. Classes: `text-lg font-bold tracking-tight`. Attributes: `data-slot="alert-dialog-title"`, `data-alert-dialog-title`, `role="heading"`, `aria-level`, `id`.

### AlertDialog.Description

Props: `ref` (bindable), `class`, `child`, `children`. Classes: `text-sm`. Attributes: `data-slot="alert-dialog-description"`, `data-alert-dialog-description`, `id`.

### AlertDialog.Footer

Plain `<div>`. Classes: `gap-2 sm:flex-row sm:justify-end flex flex-col-reverse`. On narrow screens the column is reversed, so the last child (usually Action) appears first. `data-slot="alert-dialog-footer"`.

### AlertDialog.Cancel

| prop                 | type                              | default    | required | bindable | what it does                                                                       |
| -------------------- | --------------------------------- | ---------- | -------- | -------- | ---------------------------------------------------------------------------------- |
| `type`               | `"button" \| "submit" \| "reset"` | `'button'` | no       | no       | Set by the wrapper.                                                                |
| `ref`                | `HTMLButtonElement \| null`       | `null`     | no       | yes      |                                                                                    |
| `disabled`           | `boolean`                         | `false`    | no       | no       | Disables the button and the close.                                                 |
| `class`              | `string`                          | none       | no       | no       | Merged after `buttonVariants()`.                                                   |
| `onclick`            | `MouseEvent` handler              | none       | no       | no       | Runs before bits closes. `preventDefault()` stops the close (see Recipes).         |
| `onkeydown`          | `KeyboardEvent` handler           | none       | no       | no       | Runs first; if not prevented, the wrapper handles Enter/Space (see Accessibility). |
| `child` / `children` | `Snippet`                         | none       | no       | no       |                                                                                    |

Closes the dialog (bits `handleClose`). Color: `data-color` from `cancelColor`. Classes: `buttonVariants()` (default size, shadow on) plus `class`. Attributes: `data-slot="alert-dialog-cancel"`, `data-alert-dialog-cancel`, `data-color`, `data-pressable`, `tabindex="0"`.

### AlertDialog.Action

| prop                 | type                        | default | required | bindable | what it does                                                                            |
| -------------------- | --------------------------- | ------- | -------- | -------- | --------------------------------------------------------------------------------------- |
| `ref`                | `HTMLButtonElement \| null` | `null`  | no       | yes      |                                                                                         |
| `class`              | `string`                    | none    | no       | no       | Merged after `buttonVariants()`.                                                        |
| `disabled`           | `boolean`                   | none    | no       | no       | Not handled by bits Action; reaches the `<button>` as an HTML attribute via rest props. |
| `onclick`            | `MouseEvent` handler        | none    | no       | no       | Your action. Does not close the dialog.                                                 |
| `child` / `children` | `Snippet`                   | none    | no       | no       |                                                                                         |

Color: `data-color` from `actionColor`. Attributes: `data-slot="alert-dialog-action"`, `data-alert-dialog-action`, `data-color`, `data-pressable`. There is no `type` default, so inside a `<form>` it submits. Any other attribute, such as `data-agent-confirm`, reaches the button through rest props.

### Non-component exports

None. No helpers, variants or types are exported. Use `buttonVariants` from `#lib/components/ui/button/index.js` if you want to style a custom element to look like Cancel or Action.

## Underlying API (bits-ui 2.24.4 AlertDialog)

**Root**: `open` (bindable, `false`), `onOpenChange`, `onOpenChangeComplete`, `children`. Wrapper passes these through, plus its own `color`, `cancelColor`, `actionColor`, which it does not pass to bits. Context variant: `alert-dialog`.

**Trigger**: same as Dialog Trigger (`ref` bindable, `child`, `children`, `id`, `disabled`). Data: `data-alert-dialog-trigger`.

**Portal**: `to` (default `document.body`; `BitsConfig.defaultPortalTo` applies), `disabled` (`false`), `children`. A missing string selector throws in dev and renders nothing in production.

**Overlay**: `ref` (bindable), `forceMount` (`false`), `child` (`props`, `open`), `children` (`open`). Data: `data-alert-dialog-overlay`.

**Content**: `ref` (bindable), `child` (`props`, `open`), `children`, `id`, `forceMount` (`false`), `onEscapeKeydown`, `escapeKeydownBehavior` (`'close'`), `onInteractOutside`, `interactOutsideBehavior` (`'ignore'`), `onFocusOutside`, `onOpenAutoFocus` (default: focus the Content node), `onCloseAutoFocus`, `trapFocus` (`true`), `preventScroll` (`true`), `preventBodyPointerEvents` (`true`), `preventOverflowTextSelection` (`true`), other div attrs. Data: `data-alert-dialog-content`. The primitive adds `role="alertdialog"`, `tabindex="-1"`, `outline: none`.

- `onInteractOutside` runs when the outside interaction completes (pointer up, mouse up, or touch end).

**Title / Description**: as Dialog Title and Description, with `data-alert-dialog-title` and `data-alert-dialog-description`.

**Cancel** (bits `AlertDialogCancelState`): `ref` (bindable), `id`, `disabled` (`false`, also sets the native `disabled`), `child`, `children`. Its `onclick` calls `handleClose` when the button is primary (`button <= 0`). Its `onkeydown` handles Space and Enter by calling `preventDefault()` and closing. Data: `data-alert-dialog-cancel`, `tabindex="0"`.

**Action** (bits `DialogActionState`): `ref` (bindable), `id`, `child`, `children`. It has no click or key handler and does not close. Data: `data-alert-dialog-action`.

**Agent API**: bits 2.24.4 registers the AlertDialog root with its agent hook. Actions: `open()`, `close()`, `setOpen(open)`, `press(label)`. `press` checks for `data-agent-confirm` on the matching Action or Cancel and waits for approval before running it. This wrapper passes `data-agent-confirm` through rest props on Action. The wrapper does not change the agent behavior.

**Data attributes shared**: `data-state`, `data-starting-style`, `data-ending-style`, `data-nested`, `data-nested-open`. **CSS variables**: `--bits-dialog-depth`, `--bits-dialog-nested-count`. **Methods**: none exposed.

**Snippet props**: Trigger `child` gets `{ props }`. Content and Overlay `child` get `{ props, open }`. Overlay `children` gets `{ open }`.

## Recipes

**Async confirm (Action stays open until work finishes).** Action does not close on its own. Set `open = false` yourself after the work:

```svelte
<AlertDialog.Action
  disabled={busy}
  onclick={async () => {
    busy = true;
    await deleteItem();
    busy = false;
    open = false;
  }}
>
  Delete
</AlertDialog.Action>
```

**Keep open on Cancel (rare).** `onclick={(e) => e.preventDefault()}` on Cancel stops bits from closing it, because bits' handler is skipped when `defaultPrevented` is set. The Enter/Space path goes through the same handler, so it stays open too.

**Run code on Cancel.** `onclick={() => onCancel()}` on Cancel. Bits still closes after your handler, because you did not call `preventDefault()`.

**Block Escape.** `escapeKeydownBehavior="ignore"` on Content. Outside click is already ignored by default.

**Allow outside click dismissal.** `interactOutsideBehavior="close"` on Content.

**Focus a specific control on open.** `onOpenAutoFocus={(e) => { e.preventDefault(); input?.focus(); }}` on Content (the default focuses the Content itself). Always focus something inside the dialog.

**Focus a stable control on close.** If closing removes the trigger, `onCloseAutoFocus` with `preventDefault()` and then focus a control that stays on the page.

**Icon header.** Put an icon in `AlertDialog.Media` above the Title inside Header. Media inherits the color from Content.

**Destructive color mix.** Root `color="white" cancelColor="white" actionColor="red"`. Each part gets its own `data-color`.

**Agent-confirmed action.** `<AlertDialog.Action data-agent-confirm ...>` so an agent's `press` waits for approval before running the action.

**Controlled open.** `let open = $state(false)` with `bind:open` on Root, or a function binding `bind:open={getOpen, setOpen}`. The setter runs when bits wants to change state.

**Transitions.** Svelte transitions need the bits primitive with `forceMount` and a `child` snippet, not this wrapper. See the Dialog component's Transitions recipe.

## Styling and theming

- **Colors.** Root's `color` (Content surface), `cancelColor`, `actionColor`. Each takes a `Color` name and becomes `data-color` on the matching part; `[data-color]` sets `--clr` and `--on-clr`.
- **Shadows.** Content has `neoretro-shadow` unless `noShadow`. Cancel and Action use `buttonVariants()` with the default `noShadow=false`, so they have the shadow too.
- **Size.** Cancel and Action use the default button size (`buttonVariants()` with no arguments). These parts have no `size` prop; use `class` only for layout.
- **Layout.** Content: `sm:max-w-lg`, `w-full`, `max-w-[calc(100%-2rem)]`, `p-6`, `gap-4`. Footer's button order reverses on narrow screens (`flex-col-reverse`).
- **Animation.** `neoretro-animate` on Content (`zoom-in-95` / `zoom-out-95`, `duration-200`). Overlay: `neoretro-overlay` fade. Both need `tw-animate-css`.
- **CSS variables.** `--clr`, `--on-clr`, `--bits-dialog-depth`, `--bits-dialog-nested-count`.

## Accessibility and keyboard

- **Role.** `alertdialog` with `aria-modal="true"`. Content has `tabindex="-1"` so it can take focus.
- **Name and description.** `aria-labelledby` points at Title; `aria-describedby` at Description. Always render both.
- **Focus.** Trapped (`trapFocus` default `true`). On open, focus goes to the Content node (bits default). On close, focus returns to the trigger.
- **Escape.** Closes by default (`escapeKeydownBehavior="close"`).
- **Outside pointer.** Ignored by default. Pointer clicks on the overlay do nothing.
- **Cancel with Enter or Space.** bits cancels the native click on Enter and Space and closes itself. The wrapper runs your `onkeydown` first; if it was not prevented, it calls `preventDefault()` and `currentTarget.click()`, so your `onclick` runs and the dialog closes once.
- **Action.** Native button: Enter and Space click it. It has no keyboard workaround because bits does not handle keys on Action.
- **Consumer must supply:** Title, Description, and a Cancel path. There is no Close part.

## Pitfalls

- Cancel, Action and Content read context and throw if used outside `AlertDialog.Root`. Always nest them under Root.
- Root requires all three colors. Passing `color` to `AlertDialog.Content` is a type error (no such prop); the color comes from Root.
- `AlertDialog.Action` does not close the dialog. If you forget to set `open = false`, the dialog stays open.
- `AlertDialog.Action` has no `type` default, so inside a `<form>` it submits. Set `type="button"` when you do not want a submit.
- **`forceMount` keeps the content visible while closed** (no `child` snippet, no `hidden` attribute).
- `Content` `children` is optional here (unlike `dialog`).
- The footer reverses on mobile: the Action button is the first thing users see on narrow screens. Check your ordering.
- `Media` has no color prop. It inherits from Content.

## Playground spec

```json
{
  "component": "alert-dialog",
  "events": [
    { "name": "onOpenChange", "part": "AlertDialog.Root", "signature": "(open: boolean) => void" },
    { "name": "onOpenChangeComplete", "part": "AlertDialog.Root", "signature": "(open: boolean) => void" },
    { "name": "onEscapeKeydown", "part": "AlertDialog.Content", "signature": "(e: KeyboardEvent) => void" },
    { "name": "onInteractOutside", "part": "AlertDialog.Content", "signature": "(e: PointerEvent) => void" },
    { "name": "onFocusOutside", "part": "AlertDialog.Content", "signature": "(e: FocusEvent) => void" },
    { "name": "onOpenAutoFocus", "part": "AlertDialog.Content", "signature": "(e: Event) => void" },
    { "name": "onCloseAutoFocus", "part": "AlertDialog.Content", "signature": "(e: Event) => void" },
    { "name": "onclick", "part": "AlertDialog.Cancel", "signature": "(e: MouseEvent) => void" },
    { "name": "onclick", "part": "AlertDialog.Action", "signature": "(e: MouseEvent) => void" }
  ],
  "parts": [
    {
      "part": "AlertDialog.Root",
      "props": [
        {
          "name": "open",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": true,
          "description": "Open state. Bindable."
        },
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Content surface color."
        },
        {
          "name": "cancelColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Cancel button color."
        },
        {
          "name": "actionColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Action button color."
        }
      ]
    },
    {
      "part": "AlertDialog.Content",
      "props": [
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
          "default": "ignore",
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
          "description": "Trap focus inside the dialog."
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
          "name": "preventBodyPointerEvents",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Set body pointer-events none while open."
        },
        {
          "name": "preventOverflowTextSelection",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Keep text selection inside the dialog."
        },
        {
          "name": "forceMount",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Keep mounted while closed (stays visible without a child snippet)."
        },
        {
          "name": "portalProps",
          "type": "Omit<PortalProps, 'children'>",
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
      "part": "AlertDialog.Title",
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
          "description": "aria-level of the title (no visual change)."
        }
      ]
    },
    {
      "part": "AlertDialog.Cancel",
      "props": [
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disables the Cancel button."
        }
      ]
    },
    {
      "part": "AlertDialog.Action",
      "props": [
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disables the Action button (HTML attribute)."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": { "AlertDialog.Root": { "color": "white", "cancelColor": "white", "actionColor": "red" } }
    },
    {
      "name": "locked",
      "props": {
        "AlertDialog.Root": { "color": "yellow", "cancelColor": "white", "actionColor": "green" },
        "AlertDialog.Content": { "escapeKeydownBehavior": "ignore" }
      }
    }
  ],
  "slots": [
    { "name": "children", "part": "AlertDialog.Content", "sample": "Dialog body" },
    { "name": "children", "part": "AlertDialog.Title", "sample": "Delete project?" },
    { "name": "children", "part": "AlertDialog.Description", "sample": "This cannot be undone." },
    { "name": "children", "part": "AlertDialog.Cancel", "sample": "Cancel" },
    { "name": "children", "part": "AlertDialog.Action", "sample": "Delete" }
  ]
}
```
