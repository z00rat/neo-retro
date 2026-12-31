---
name: dialog
title: Dialog
type: ui
category: overlays
import: '#lib/components/ui/dialog/index.js'
source: src/lib/registry/ui/dialog/
underlying: [bits-ui@2.24.4 Dialog]
---

# Dialog

## Overview

A modal dialog: a portaled panel over a dim overlay, with focus trapped inside, Escape to close, and a close button in the footer. The wrapper is a thin Neo-Retro layer over the bits-ui `Dialog` primitive. Every bits-ui Dialog prop that reaches the wrapper through rest props works; the wrapper only adds color, shadow, layout classes, `data-slot` attributes, and a built-in Cancel button in the footer.

Use it for a focused task that the user must finish or dismiss (edit a form, show details).

Use something else when:

- The action is destructive and needs a confirm/cancel pair: use `alert-dialog`, or the `confirm-dialog` block.
- The panel slides in from an edge: use `sheet`.
- The content is small and anchored to a trigger, not modal: use `popover`.
- You need Svelte transitions (`transition:fly`) on the panel: this wrapper cannot render a `child` snippet, so compose the bits primitives yourself (see Recipes).

## Install

`bun x shadcn-svelte@latest add dialog`

- registryDependencies: `button` (the footer's Cancel button).
- npm: none declared in `registry.json`. `bits-ui` (`^2.24.4` in this repo's `package.json`) must already be installed in the consumer project.
- Animations use `tw-animate-css`.

## Quick start

```svelte
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';

  let open = $state(false);
</script>

<Dialog.Root bind:open>
  <Dialog.Trigger>
    {#snippet child({ props })}
      <Button {...props} color="blue">Edit profile</Button>
    {/snippet}
  </Dialog.Trigger>

  <Dialog.Content color="white">
    <Dialog.Header>
      <Dialog.Title>Edit profile</Dialog.Title>
      <Dialog.Description>Make changes, then close.</Dialog.Description>
    </Dialog.Header>
    <p>Form fields go here.</p>
    <Dialog.Footer closeColor="red" />
  </Dialog.Content>
</Dialog.Root>
```

Required on `Dialog.Content`: `color` and `children`. Without a `Dialog.Title`, the content has no accessible name.

## Anatomy

```
Dialog.Root                      (no DOM)
├── Dialog.Trigger               <button>  (or your child element via child snippet)
└── Dialog.Portal                (renders into document.body)
    └── Dialog.Content           <div role="dialog">   (always wraps an overlay)
        ├── Dialog.Overlay       <div>  (rendered by Content, not by you)
        ├── Dialog.Header        <div>
        │   ├── Dialog.Title     <div role="heading">
        │   └── Dialog.Description  <div>
        ├── (your body)
        └── Dialog.Footer        <div>
            └── Cancel button    <button> "Cancel" (unless showCloseButton={false})
```

| part        | export names                       | renders                                  | required?                               |
| ----------- | ---------------------------------- | ---------------------------------------- | --------------------------------------- |
| Root        | `Root`, `Dialog`                   | no DOM (bits Root)                       | no; `children` only                     |
| Trigger     | `Trigger`, `DialogTrigger`         | `<button>` or your `child` element       | no                                      |
| Portal      | `Portal`, `DialogPortal`           | portal container in `document.body`      | no; `Content` already portals           |
| Overlay     | `Overlay`, `DialogOverlay`         | `<div>`                                  | no; `Content` renders one with no props |
| Content     | `Content`, `DialogContent`         | `<div role="dialog">` inside the portal  | yes: `color`, `children`                |
| Header      | `Header`, `DialogHeader`           | `<div>`                                  | no                                      |
| Title       | `Title`, `DialogTitle`             | `<div role="heading">`                   | recommended (accessible name)           |
| Description | `Description`, `DialogDescription` | `<div>`                                  | recommended (accessible description)    |
| Footer      | `Footer`, `DialogFooter`           | `<div>` + built-in Cancel (a bits Close) | no                                      |
| Close       | `Close`, `DialogClose`             | `<button type="button">`                 | no                                      |

The index also exports the aliases `Dialog` (Root), `DialogTitle`, and so on. The index exports no types and no variants. Prop types are available as `DialogPrimitive.*Props` from `bits-ui`.

## Neo-Retro API

### Dialog.Root

| prop                   | type                      | default | required | bindable | what it does                                                                                                                           |
| ---------------------- | ------------------------- | ------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `open`                 | `boolean`                 | `false` | no       | yes      | Open state. Use `bind:open`, or a function binding (see Recipes).                                                                      |
| `onOpenChange`         | `(open: boolean) => void` | none    | no       | no       | Fires on changes bits makes (Escape, outside click, Close, Trigger). Not fired when you set `open` yourself. Forwarded via rest props. |
| `onOpenChangeComplete` | `(open: boolean) => void` | none    | no       | no       | Fires after open/close animations finish. Forwarded.                                                                                   |
| `children`             | `Snippet`                 | none    | no       | no       | Dialog contents.                                                                                                                       |

### Dialog.Trigger

| prop                     | type                              | default    | required | bindable | what it does                                   |
| ------------------------ | --------------------------------- | ---------- | -------- | -------- | ---------------------------------------------- |
| `ref`                    | `HTMLButtonElement \| null`       | `null`     | no       | yes      | Trigger element.                               |
| `type`                   | `"button" \| "submit" \| "reset"` | `'button'` | no       | no       | Set by the wrapper.                            |
| `disabled`               | `boolean`                         | `false`    | no       | no       | Forwarded to bits; blocks opening.             |
| `child`                  | `Snippet<[{ props }]>`            | none       | no       | no       | Render your own element; spread `props` on it. |
| `children`               | `Snippet`                         | none       | no       | no       | Content of the default `<button>`.             |
| `id`, other button attrs |                                   | none       | no       | no       | Forwarded via rest props.                      |

Attributes set by bits: `data-dialog-trigger`, `data-state` (`open`/`closed`), `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls`. The wrapper sets `data-slot="dialog-trigger"`. There is no color prop; style the trigger yourself (e.g. `<Button {...props} color="blue">`).

### Dialog.Portal

Forwards everything to bits `Dialog.Portal`: `to` (`Element | string`, default `document.body`; a string is a query selector), `disabled` (default `false`; when true the content renders where it is in the DOM), `children`. `Dialog.Content` already wraps itself in a portal and accepts the same props as `portalProps`. Use `Dialog.Portal` directly only for a custom portal target that differs per dialog. For an app-wide target use `BitsConfig` (see Recipes).

### Dialog.Overlay

| prop                 | type                     | default | required | bindable | what it does                                                                                      |
| -------------------- | ------------------------ | ------- | -------- | -------- | ------------------------------------------------------------------------------------------------- |
| `ref`                | `HTMLDivElement \| null` | `null`  | no       | yes      | Overlay element.                                                                                  |
| `forceMount`         | `boolean`                | `false` | no       | no       | Render even when closed. Without a `child` snippet the overlay then stays visible (see Pitfalls). |
| `class`              | `string`                 | none    | no       | no       | Merged after `neoretro-overlay`. Layout only.                                                     |
| `child` / `children` | `Snippet`                | none    | no       | no       | `child` gets `{ props, open }`; `children` gets `{ open }`.                                       |

Classes: `neoretro-overlay` (fixed full-screen, `bg-black/50`, `backdrop-blur-xs`, `z-50`, `animate-in fade-in-0` / `animate-out fade-out-0` on `data-state`, `duration-200`). Attributes: `data-slot="dialog-overlay"`, `data-dialog-overlay`, `data-state`, `data-starting-style`, `data-ending-style`, `data-nested`, `data-nested-open`.

`Dialog.Content` renders its overlay with no props, so you cannot pass overlay props through `Content`. To customize the overlay, compose the primitives yourself.

### Dialog.Content

| prop                           | type                                                                         | default   | required | bindable | what it does                                                                                                                |
| ------------------------------ | ---------------------------------------------------------------------------- | --------- | -------- | -------- | --------------------------------------------------------------------------------------------------------------------------- |
| `color`                        | `Color`                                                                      | none      | yes      | no       | Surface color. Becomes `data-color`; theme CSS variables follow it.                                                         |
| `children`                     | `Snippet` (no args)                                                          | none      | yes      | no       | Body. The wrapper calls it with no arguments.                                                                               |
| `noShadow`                     | `boolean`                                                                    | `false`   | no       | no       | Drops `neoretro-shadow` when `true`.                                                                                        |
| `portalProps`                  | `DialogPortalProps` (`to`, `disabled`, `children`)                           | none      | no       | no       | Passed to the `Dialog.Portal` that wraps Content. `{ disabled: true }` keeps it in place (see Recipes).                     |
| `ref`                          | `HTMLDivElement \| null`                                                     | `null`    | no       | yes      | Content element.                                                                                                            |
| `class`                        | `string`                                                                     | none      | no       | no       | Layout only. Merged with `cn`, so later classes win.                                                                        |
| `escapeKeydownBehavior`        | `'close' \| 'ignore' \| 'defer-otherwise-close' \| 'defer-otherwise-ignore'` | `'close'` | no       | no       | Escape handling. Forwarded to the escape layer.                                                                             |
| `onEscapeKeydown`              | `(e: KeyboardEvent) => void`                                                 | none      | no       | no       | Runs before close; `preventDefault()` cancels the close.                                                                    |
| `interactOutsideBehavior`      | same four values                                                             | `'close'` | no       | no       | Pointer outside the panel. Forwarded to the dismissible layer.                                                              |
| `onInteractOutside`            | `(e: PointerEvent) => void`                                                  | none      | no       | no       | `preventDefault()` cancels the close.                                                                                       |
| `onFocusOutside`               | `(e: FocusEvent) => void`                                                    | none      | no       | no       | Focus left the content.                                                                                                     |
| `onOpenAutoFocus`              | `(e: Event) => void`                                                         | none      | no       | no       | `preventDefault()` replaces bits' default (focus the first focusable element).                                              |
| `onCloseAutoFocus`             | `(e: Event) => void`                                                         | none      | no       | no       | Focus restoration on close. `preventDefault()` replaces the default (focus returns to the trigger).                         |
| `trapFocus`                    | `boolean`                                                                    | `true`    | no       | no       | Trap Tab inside the panel.                                                                                                  |
| `forceMount`                   | `boolean`                                                                    | `false`   | no       | no       | Keep the Content mounted while closed. See Pitfalls.                                                                        |
| `preventScroll`                | `boolean`                                                                    | `true`    | no       | no       | Lock body scroll while open.                                                                                                |
| `preventBodyPointerEvents`     | `boolean`                                                                    | `true`    | no       | no       | Sets `pointer-events: none` on `body` while open. With `false` and a rendered overlay, the overlay blocks the page instead. |
| `preventOverflowTextSelection` | `boolean`                                                                    | `true`    | no       | no       | Keeps text selection inside the panel.                                                                                      |
| `id`                           | `string`                                                                     | generated | no       | no       | Forwarded.                                                                                                                  |

Attributes set: `data-slot="dialog-content"`, `data-color`, `data-dialog-content`, `data-state`, `data-nested`, `data-nested-open`, `data-starting-style`, `data-ending-style`. From bits: `role="dialog"`, `aria-modal="true"`, `aria-labelledby` (the Title's id), `aria-describedby` (the Description's id). Inline style set by bits: `pointer-events: auto`, `contain: layout style`, `--bits-dialog-depth`, `--bits-dialog-nested-count`. A consumer `style` is merged with bits' style object, and bits' keys win for the keys it sets.

Classes (fixed by the wrapper): `gap-4 rounded neoretro-border neoretro-clr p-6 neoretro-animate sm:max-w-lg fixed top-[50%] left-[50%] z-50 grid max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] translate-[-50%] overflow-y-auto` plus `neoretro-shadow` unless `noShadow`.

Color inheritance: `data-color` on Content sets `--clr` and `--on-clr`. Descendants inherit those variables, so Header, Title, Description and body text follow the Content color. Footer's Cancel button has its own `closeColor`.

The `child` snippet is removed from the type (`WithoutChildrenOrChild`), so Content always renders its own `<div>`.

### Dialog.Title

| prop                 | type                         | default | required | bindable | what it does                                           |
| -------------------- | ---------------------------- | ------- | -------- | -------- | ------------------------------------------------------ |
| `level`              | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `2`     | no       | no       | Sets `aria-level` only; does not change size.          |
| `ref`                | `HTMLDivElement \| null`     | `null`  | no       | yes      | Title element.                                         |
| `class`              | `string`                     | none    | no       | no       | Merged after `text-lg font-bold tracking-tight`.       |
| `child` / `children` | `Snippet`                    | none    | no       | no       | Render your own element with `child` (spread `props`). |

Attributes: `data-slot="dialog-title"`, `data-dialog-title`, `role="heading"`, `aria-level`, `id`.

### Dialog.Description

| prop                 | type                     | default | required | bindable | what it does            |
| -------------------- | ------------------------ | ------- | -------- | -------- | ----------------------- |
| `ref`                | `HTMLDivElement \| null` | `null`  | no       | yes      | Description element.    |
| `class`              | `string`                 | none    | no       | no       | Merged after `text-sm`. |
| `child` / `children` | `Snippet`                | none    | no       | no       | As for Title.           |

Attributes: `data-slot="dialog-description"`, `data-dialog-description`, `id`.

### Dialog.Header

Plain `<div>`. Props: `ref` (bindable), `class`, `children`, and all `HTMLAttributes<HTMLDivElement>`. Classes: `gap-2 sm:text-left flex flex-col text-center`. `data-slot="dialog-header"`.

### Dialog.Footer

| prop              | type                     | default | required | bindable | what it does                                                   |
| ----------------- | ------------------------ | ------- | -------- | -------- | -------------------------------------------------------------- |
| `showCloseButton` | `boolean`                | `true`  | no       | no       | Renders the built-in Cancel `Dialog.Close`.                    |
| `closeColor`      | `Color`                  | `'red'` | no       | no       | Color of the built-in Cancel button.                           |
| `ref`             | `HTMLDivElement \| null` | `null`  | no       | yes      | Footer element.                                                |
| `class`           | `string`                 | none    | no       | no       | Merged after `gap-2 sm:flex-row sm:justify-end flex flex-col`. |
| `children`        | `Snippet`                | none    | no       | no       | Rendered after the Cancel button.                              |

The built-in button is a bits `Dialog.Close` wrapping a `Button` (`class="sm:w-auto w-full"`) with the fixed text `Cancel`. You cannot change its text except by setting `showCloseButton={false}` and writing your own Close. It is not the wrapper's `Dialog.Close`, so it has no `data-slot="dialog-close"`.

Attributes: `data-slot="dialog-footer"`. Also accepts all `HTMLAttributes<HTMLDivElement>`.

### Dialog.Close

| prop                                   | type                              | default    | required | bindable | what it does                                                                                             |
| -------------------------------------- | --------------------------------- | ---------- | -------- | -------- | -------------------------------------------------------------------------------------------------------- |
| `type`                                 | `"button" \| "submit" \| "reset"` | `'button'` | no       | no       | Set by the wrapper.                                                                                      |
| `ref`                                  | `HTMLButtonElement \| null`       | `null`     | no       | yes      | Close element.                                                                                           |
| `disabled`                             | `boolean`                         | `false`    | no       | no       | Forwarded to bits; disables the close.                                                                   |
| `child` / `children`                   | `Snippet`                         | none       | no       | no       | Custom element via `child` (spread `props`).                                                             |
| `onkeydown`                            | `KeyboardEvent` handler           | none       | no       | no       | Runs first. If it does not call `preventDefault()`, the wrapper handles Enter/Space (see Accessibility). |
| `onclick`, `class`, other button attrs |                                   |            | no       | no       | Forwarded. A consumer `onclick` runs before bits closes the dialog.                                      |

Attributes: `data-slot="dialog-close"`, `data-dialog-close`, `data-state`, `tabindex="0"`.

### Non-component exports

None. `index.ts` exports only components and their aliases. There are no helpers, variants or stores.

## Underlying API (bits-ui 2.24.4 Dialog)

Reference: https://bits-ui.com/docs/components/dialog/llms.txt. Every wrapper passes unknown props through rest props to the bits component, so the options below reach the primitive unless noted.

**Root** (`Dialog.Root`): `open` (bindable, default `false`), `onOpenChange`, `onOpenChangeComplete`, `children`. The wrapper forwards all of these. `onOpenChange` runs inside the bindable setter, so it fires only for changes bits makes.

**Trigger**: `ref` (bindable), `child` (`props`), `children`, `id`, `disabled` (default `false`), other button attrs. Wrapper: passes all, sets `type="button"`.

**Portal**: `to` (`Element | string`, default `document.body`; resolved through `BitsConfig.defaultPortalTo` when set), `disabled` (default `false`), `children`. A string selector that matches nothing throws in dev (`Target element "..." not found`). In production the portal renders nothing, so the panel silently never appears. Wrapper: passes all.

**Overlay**: `ref` (bindable), `forceMount` (default `false`), `child` (`props` and `open`), `children` (`open`), other div attrs. Wrapper: passes all, but `Content` never passes any.

**Content**: `ref` (bindable), `child` (`props` and `open`), `children`, `id`, `forceMount` (`false`), `onEscapeKeydown`, `escapeKeydownBehavior` (`'close'`), `onInteractOutside`, `interactOutsideBehavior` (`'close'`), `onFocusOutside`, `onOpenAutoFocus`, `onCloseAutoFocus`, `trapFocus` (`true`), `preventScroll` (`true`), `preventBodyPointerEvents` (`true`), `preventOverflowTextSelection` (`true`), other div attrs. Wrapper: passes all except `child`, which the type removes.

- `onInteractOutside` runs when the outside interaction completes (pointer up, mouse up, or touch end; dismissal waits for the click on touch and mouse).
- `preventBodyPointerEvents`: `false` lets a rendered overlay block the page, and elements stacked above it (toasts, a header with higher `z-index`) keep receiving pointer events.

**Title**: `level` (default `2`), `ref` (bindable), `child`, `children`. Wrapper: passes all.

**Description**: `ref` (bindable), `child`, `children`. Wrapper: passes all.

**Close**: `ref` (bindable), `child`, `children`, `disabled` (`false`), `id`. Its `onclick` calls `root.handleClose()` when the button is primary (`button <= 0`). Its `onkeydown` handles Space and Enter by calling `preventDefault()` and closing. Because bits merges handlers with `composeHandlers`, a consumer handler that calls `preventDefault()` on the event also stops bits' handler from running (for both `onclick` and `onkeydown`).

**Data attributes** (root variant `dialog`): `data-dialog-trigger`, `data-dialog-overlay`, `data-dialog-content`, `data-dialog-title`, `data-dialog-description`, `data-dialog-close`. Shared: `data-state` (`open`/`closed`), `data-starting-style`, `data-ending-style`, `data-nested`, `data-nested-open`.

**CSS variables**: `--bits-dialog-depth`, `--bits-dialog-nested-count` (set on Content and Overlay).

**Snippet props**: Trigger `child` gets `{ props }`. Content and Overlay `child` get `{ props, open }`. Overlay `children` gets `{ open }`. Content `children` gets nothing.

**Agent hook**: bits 2.24.4 registers every Dialog root with an agent hook. Its actions are `open`, `close`, `setOpen(open)` and `press(label)`, and its state is `open`, `text` (Title and Description, when open) and `buttons` (labels inside Content, when open). This wrapper does not change it.

**Methods**: none exposed on the wrapper.

## Recipes

**Controlled open state.** `let open = $state(false);` then `<Dialog.Root bind:open>`. Close from code with `open = false`.

**Function binding.** `<Dialog.Root bind:open={getOpen, setOpen}>` gives full control over reads and writes. The setter runs when bits wants to change state, so you can refuse a close there.

**Open without a trigger.** `<Button onclick={() => (open = true)} color="blue">Open</Button>` next to the Root. Do not render `Dialog.Trigger` in that case.

**Close button inside your body.** Use `Dialog.Close` with a `child` snippet:

```svelte
<Dialog.Close>
  {#snippet child({ props })}
    <Button {...props} color="green">Save</Button>
  {/snippet}
</Dialog.Close>
```

**Hide the built-in Cancel, add your own.** `<Dialog.Footer showCloseButton={false}>` followed by your own buttons.

**Form submit, then close.** Put a `<form>` inside Content. Use `Button type="submit"` for submit. Set `open = false` after the async work finishes, because a submit button does not close the dialog by itself:

```svelte
<form
  onsubmit={async (e) => {
    e.preventDefault();
    await save();
    open = false;
  }}
>
  <Button type="submit" color="green">Save</Button>
</form>
```

`onOpenChange` does not fire when you set `open` yourself, so run related reset logic where you set it.

**Dialog inside a form.** The Portal moves Content out of the form's DOM, so a submit inside it cannot reach the form. Keep the content in place: `<Dialog.Content color="white" portalProps={{ disabled: true }}>`.

**Non-default portal target for one dialog.** `<Dialog.Content color="white" portalProps={{ to: '#modal-root' }}>`. The selector must exist when the dialog opens; in production a missing target renders nothing.

**App-wide portal target.** Wrap the app in `<BitsConfig defaultPortalTo="#modal-root">` (bits `BitsConfig`). Every Portal in the scope uses it, including this wrapper's Dialog.

**Focus a field on open.** Cancel the default with `onOpenAutoFocus`, then focus your element:

```svelte
let nameInput = $state<HTMLInputElement>();
<Dialog.Content color="white" onOpenAutoFocus={(e) => { e.preventDefault(); nameInput?.focus(); }}>
  <input bind:this={nameInput} />
</Dialog.Content>
```

**Focus a logical element on close.** If closing also removes the trigger (for example after deleting a row), `onCloseAutoFocus` with `preventDefault()` stops focus returning to a removed element. Focus a control that stays on the page instead, such as the next row's action or an Add button. Test cancel (focus returns to the trigger) and delete (focus moves to your target) with the keyboard.

**Block Escape.** `escapeKeydownBehavior="ignore"`. Or `onEscapeKeydown={(e) => e.preventDefault()}`, which the wrapper does not special-case.

**Escape and nested dialogs.** `'defer-otherwise-close'` hands Escape to an ancestor Bits component with the same prop, and closes this dialog if there is none. `'defer-otherwise-ignore'` does the same but ignores the key when there is no ancestor.

**Block outside-click dismissal.** `interactOutsideBehavior="ignore"`.

**Run a check before closing.** `onInteractOutside={(e) => { if (dirty) e.preventDefault(); }}`. Same for `onEscapeKeydown`.

**Keep the page clickable under the overlay.** `preventBodyPointerEvents={false}` on Content. Use it on large pages where restyling every element on open is costly, or when toasts must stay clickable. The overlay still blocks the page.

**Allow body scroll.** `preventScroll={false}`. Enabling this may affect focus and accessibility.

**Disable the focus trap (not recommended).** `trapFocus={false}`. You must then manage focus yourself.

**Transitions (Svelte `transition:`).** The wrapper's `Dialog.Content` cannot render a `child` snippet. Use the bits primitive with `forceMount` and `child` instead:

```svelte
<script lang="ts">
  import { Dialog } from 'bits-ui';
  import { fly } from 'svelte/transition';
</script>

<Dialog.Content forceMount>
  {#snippet child({ props, open })}
    {#if open}
      <div {...props} transition:fly>...</div>
    {/if}
  {/snippet}
</Dialog.Content>
```

Keep the wrapper's classes by passing them to the `div` yourself, or skip this and keep the CSS `neoretro-animate` transitions.

**Nested dialogs.** Nest a `Dialog.Root` inside the parent Content. bits tracks `data-nested`, `data-nested-open` and `--bits-dialog-depth`. The wrapper's Content renders its own overlay, so a nested overlay stacks on the parent one. Hiding a nested overlay with `data-nested:hidden` requires composing `Dialog.Overlay` yourself.

**Responsive width.** Pass `class="max-w-md"` on Content. `cn` (tailwind-merge) replaces the base `max-w-[calc(100%-2rem)]`, but `sm:max-w-lg` stays unless you also pass an `sm:max-w-*` class.

**Respond to close events.** `<Dialog.Root bind:open onOpenChange={(o) => console.log(o)}>`. `onOpenChange` does not fire when you set `open` yourself.

## Styling and theming

- **Color.** `color` on `Dialog.Content` (required) sets `data-color`, which sets `--clr` and `--on-clr` for the subtree. Allowed values: the 16 color names. The Footer's Cancel uses `closeColor` (default `red`).
- **Shadow.** `neoretro-shadow` by default. `noShadow` removes it on Content. Footer's Cancel button keeps its default shadow (`Button` has `noShadow=false`).
- **Border and corners.** `neoretro-border` (2px border) and `rounded` are fixed. Do not override with `class`.
- **Size.** Default `sm:max-w-lg`, `w-full`, `max-w-[calc(100%-2rem)]`, `max-h-[calc(100dvh-2rem)]`, `p-6`, `gap-4`. Use `class` for width and layout only.
- **Animation.** `neoretro-animate` on Content: `zoom-in-95` / `zoom-out-95` on open/close, `duration-200`. Overlay (`neoretro-overlay`): `fade-in-0` / `fade-out-0`, `duration-200`. Both are driven by `data-state` and need `tw-animate-css`.
- **Overlay.** `neoretro-overlay` (`bg-black/50`, `backdrop-blur-xs`, `z-50`). Not themeable through `color`.
- **CSS variables.** `--clr`, `--on-clr` (theme colors), `--bits-dialog-depth`, `--bits-dialog-nested-count`.

## Accessibility and keyboard

- **Focus trap.** On by default (`trapFocus`). Tab and Shift+Tab loop within the content.
- **Escape.** Closes unless `escapeKeydownBehavior` says otherwise.
- **Outside pointer.** Closes by default (`interactOutsideBehavior="close"`). Unlike AlertDialog, this wrapper does not set `ignore`.
- **Roles and names.** `role="dialog"`, `aria-modal="true"`, `aria-labelledby` and `aria-describedby` point at Title and Description. Your app must render `Dialog.Title`; without it there is no accessible name.
- **Close with Enter or Space.** bits cancels the native click for Enter and Space on Close. The Close runs your `onkeydown` first; if it was not prevented, it calls `preventDefault()` and `currentTarget.click()`, so your `onclick` runs and the dialog closes once.
- **Focus on open and close.** Bits' FocusScope handles it (`onOpenAutoFocus`, `onCloseAutoFocus`).
- **Consumer must supply:** a Title, a Description (recommended), and a visible way to close (Footer or Close).

## Pitfalls

- `color` is required on `Dialog.Content`. Omitting it leaves `data-color` unset, so the theme color is lost (TypeScript flags it).
- **`forceMount` keeps the panel visible while closed.** Without a `child` snippet bits renders the Content and Overlay unconditionally and adds no `hidden` attribute or closed-state style, so both stay on screen. Use it only with the `child` pattern from Recipes.
- **Nested overlays stack.** Each Content renders its own overlay with no way to hide it through this wrapper. Compose the primitives to hide a nested overlay.
- **Missing portal target fails silently in production.** A `portalProps.to` or `BitsConfig.defaultPortalTo` selector that matches nothing throws only in dev. In production the dialog never appears.
- Content always renders an overlay with no props. You cannot pass `class` or `forceMount` to it through `Dialog.Content`.
- `Dialog.Footer` Cancel text is fixed at `Cancel`. `closeColor` is typed as `Color`, so the Cancel cannot be hidden except with `showCloseButton={false}`.
- The `child` snippet is not available on `Dialog.Content`, so Svelte transitions on the panel need the composed pattern in Recipes. `Dialog.Overlay` does accept `child` (its bits type keeps it), but `Dialog.Content` always renders its own overlay with no props, so you cannot swap that one.
- `Dialog.Content` `children` is typed as a Snippet with no arguments. Do not write `{#snippet children({ open })}`.
- Trigger has no color; `Dialog.Trigger` styled bare renders an unstyled `<button>`.
- A `type="submit"` button inside a form in Content does not close the dialog by itself. Close with `Dialog.Close` or set `open = false` in your submit handler.

## Playground spec

```json
{
  "component": "dialog",
  "events": [
    { "name": "onOpenChange", "part": "Dialog.Root", "signature": "(open: boolean) => void" },
    { "name": "onOpenChangeComplete", "part": "Dialog.Root", "signature": "(open: boolean) => void" },
    { "name": "onEscapeKeydown", "part": "Dialog.Content", "signature": "(e: KeyboardEvent) => void" },
    { "name": "onInteractOutside", "part": "Dialog.Content", "signature": "(e: PointerEvent) => void" },
    { "name": "onFocusOutside", "part": "Dialog.Content", "signature": "(e: FocusEvent) => void" },
    { "name": "onOpenAutoFocus", "part": "Dialog.Content", "signature": "(e: Event) => void" },
    { "name": "onCloseAutoFocus", "part": "Dialog.Content", "signature": "(e: Event) => void" }
  ],
  "parts": [
    {
      "part": "Dialog.Root",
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
      "part": "Dialog.Content",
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
          "description": "Trap focus inside the content."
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
          "type": "DialogPortalProps",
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
      "part": "Dialog.Title",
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
      "part": "Dialog.Trigger",
      "props": [
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Prevents opening from the trigger."
        }
      ]
    },
    {
      "part": "Dialog.Footer",
      "props": [
        {
          "name": "showCloseButton",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Show the built-in Cancel button."
        },
        {
          "name": "closeColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": "red",
          "required": false,
          "bindable": false,
          "description": "Color of the Cancel button."
        }
      ]
    },
    {
      "part": "Dialog.Overlay",
      "props": [
        {
          "name": "forceMount",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Render while closed."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "Dialog.Content": { "color": "white" } } },
    {
      "name": "no-footer-close",
      "props": { "Dialog.Content": { "color": "white" }, "Dialog.Footer": { "showCloseButton": false } }
    },
    {
      "name": "locked",
      "props": {
        "Dialog.Content": { "color": "yellow", "escapeKeydownBehavior": "ignore", "interactOutsideBehavior": "ignore" }
      }
    }
  ],
  "slots": [
    { "name": "children", "part": "Dialog.Content", "sample": "Dialog body" },
    { "name": "children", "part": "Dialog.Title", "sample": "Edit profile" },
    { "name": "children", "part": "Dialog.Description", "sample": "Make changes, then close." }
  ]
}
```
