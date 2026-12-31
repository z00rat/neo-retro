---
name: confirm-dialog
title: Confirm Dialog
type: block
category: overlays
import: '#lib/components/confirm-dialog.svelte'
source: src/lib/registry/blocks/confirm-dialog.svelte
underlying: [bits-ui@2.24.4 AlertDialog]
---

# Confirm Dialog

## Overview

A ready-made confirm/cancel modal. It is one Svelte file that wraps `alert-dialog` with a title, description, Cancel and Confirm buttons, and an optional trigger. Use it when you need a confirm step and do not need custom layout.

Use something else when:

- You need custom content, footers, icons or async confirmation: compose `alert-dialog` directly.
- The dialog is a general modal: use `dialog`.
- You need a cookie or privacy notice: use `privacy-consent-banner`.

The block exports no named parts. You get one component, configured by props and an optional `children` snippet that renders the trigger.

## Install

`bun x shadcn-svelte@latest add confirm-dialog`

- registryDependencies: `alert-dialog` (which itself needs `button`).
- npm: none declared in `registry.json`. `bits-ui` (`^2.24.4`) must already be installed in the consumer project.
- Import path: `#lib/components/confirm-dialog.svelte` (block import rule). The block source is `src/lib/registry/blocks/confirm-dialog.svelte`.

## Quick start

```svelte
<script lang="ts">
  import ConfirmDialog from '#lib/components/confirm-dialog.svelte';
  import { Button } from '#lib/components/ui/button/index.js';

  let open = $state(false);
</script>

<ConfirmDialog
  bind:open
  title="Delete account?"
  description="This permanently removes your data."
  confirmText="Delete"
  color="white"
  actionColor="red"
  cancelColor="white"
  onConfirm={() => console.log('confirmed')}
>
  {#snippet children({ props })}
    <Button {...props} color="red">Delete account</Button>
  {/snippet}
</ConfirmDialog>
```

Required: `color`, `actionColor`, `cancelColor`. Everything else has a default.

## Anatomy

```
ConfirmDialog                    (block; renders AlertDialog.Root)
├── AlertDialog.Trigger          rendered only when children is given
│   └── your element (via children snippet, receives props)
└── AlertDialog.Content          <div role="alertdialog">
    ├── AlertDialog.Header
    │   ├── AlertDialog.Title       {title}
    │   └── AlertDialog.Description {description}  (omitted when empty)
    └── AlertDialog.Footer
        ├── AlertDialog.Cancel      {cancelText}
        └── AlertDialog.Action      {confirmText}
```

| part                                                              | export names                     | renders                    | required?                             |
| ----------------------------------------------------------------- | -------------------------------- | -------------------------- | ------------------------------------- |
| ConfirmDialog (default export)                                    | none (the file's default export) | the whole stack            | `color`, `actionColor`, `cancelColor` |
| Trigger                                                           | internal                         | `<button>` or your element | only when `children` is passed        |
| Content / Header / Title / Description / Footer / Cancel / Action | internal                         | see alert-dialog           | fixed by the block                    |

The block exports no named symbols. The parts above are internal to the block and are not reachable from the consumer.

## Neo-Retro API

### ConfirmDialog

| prop          | type                                            | default                           | required | bindable | what it does                                                                 |
| ------------- | ----------------------------------------------- | --------------------------------- | -------- | -------- | ---------------------------------------------------------------------------- |
| `open`        | `boolean`                                       | `false`                           | no       | yes      | Open state. Use `bind:open`.                                                 |
| `title`       | `string`                                        | `'Are you sure?'`                 | no       | no       | Title text.                                                                  |
| `description` | `string`                                        | `'This action cannot be undone.'` | no       | no       | Description text. An empty string hides the description element.             |
| `cancelText`  | `string`                                        | `'Cancel'`                        | no       | no       | Cancel button label.                                                         |
| `confirmText` | `string`                                        | `'Confirm'`                       | no       | no       | Confirm (Action) button label.                                               |
| `color`       | `Color`                                         | none                              | yes      | no       | Content surface color (`AlertDialog.Root color`).                            |
| `actionColor` | `Color`                                         | none                              | yes      | no       | Confirm button color.                                                        |
| `cancelColor` | `Color`                                         | none                              | yes      | no       | Cancel button color.                                                         |
| `onConfirm`   | `() => void`                                    | none                              | no       | no       | Called after `open` is set to `false`.                                       |
| `onCancel`    | `() => void`                                    | none                              | no       | no       | Called on Cancel click or Escape.                                            |
| `children`    | `Snippet<[{ props: Record<string, unknown> }]>` | none                              | no       | no       | Trigger. Spread `props` on your element. Without it, no trigger is rendered. |

The type has no rest props. The block does not accept `class`, `noShadow`, `portalProps`, `forceMount`, or any bits prop. To change those, compose `alert-dialog`.

Snippet: `children({ props })` is rendered inside `AlertDialog.Trigger`'s `child` snippet, so `props` contains the bits trigger attributes (`id`, `aria-haspopup`, `aria-expanded`, `aria-controls`, `data-dialog-trigger`, `onclick`, `onkeydown`, `data-state`). Your element must spread them, or the dialog will not open from it.

Data attributes on the rendered elements come from alert-dialog: `data-slot="alert-dialog-*"` and `data-alert-dialog-*`.

## Underlying API (bits-ui 2.24.4 AlertDialog)

The block passes only `bind:open` and the three colors to `AlertDialog.Root`. It sets `onEscapeKeydown` on Content and `onclick` on Cancel and Action. It takes no rest props, so no other bits prop can reach the primitives. Everything else is at its bits default.

**Root**: `open` (bindable, `false`), `onOpenChange`, `onOpenChangeComplete`, `children`. Block passes `open`, `color`, `actionColor`, `cancelColor` (the last three go to the alert-dialog wrapper, not bits). `onOpenChange` is not passed, so it fires only for changes bits makes; the block's own `open = false` assignments do not go through it.

**Trigger**: `ref`, `child` (`{ props }`), `children`, `id`, `disabled`. Block uses `child` through its own `children` snippet. Rendered only when `children` is passed.

**Portal**: not rendered by the block. `AlertDialog.Content` wraps itself in a portal to `document.body` (bits default; `BitsConfig.defaultPortalTo` applies if set above the block).

**Overlay**: rendered by Content with no props (`neoretro-overlay`). Not configurable from the block.

**Content**: block passes `onEscapeKeydown` (calls `onCancel`, then bits closes because the block does not call `preventDefault()`). Everything else default: `escapeKeydownBehavior` `'close'`, `interactOutsideBehavior` `'ignore'` (AlertDialog default), `onOpenAutoFocus` (bits default: focus the Content), `onCloseAutoFocus` (bits default: focus the trigger), `trapFocus` `true`, `preventScroll` `true`, `preventBodyPointerEvents` `true`, `preventOverflowTextSelection` `true`, `forceMount` `false`.

**Title / Description**: rendered by the block. Title always renders (even with `title=""`). Description renders only when `description` is truthy. bits defaults: `level` `2`, `id` generated.

**Cancel**: `onclick` is the block's (sets `open = false`, calls `onCancel`).

**Action**: `onclick` is the block's (sets `open = false`, calls `onConfirm`). bits' Action does not close by itself.

**Data attributes and CSS variables**: as in `alert-dialog` (`data-alert-dialog-*`, `--bits-dialog-depth`, `--bits-dialog-nested-count`).

Reference: https://bits-ui.com/docs/components/alert-dialog/llms.txt.

## Recipes

**Basic confirm.** Bind `open`, pass `onConfirm`, and render the trigger through `children`.

**Trigger outside the block.** Omit `children`, then open with `open = true`:

```svelte
<Button onclick={() => (open = true)} color="red">Delete</Button>
<ConfirmDialog bind:open color="white" actionColor="red" cancelColor="white" onConfirm={remove} />
```

**Learn about cancel.** `onCancel` runs on Cancel click and on Escape. It does not run on an outside pointer click (the AlertDialog default ignores it).

**Hide the description.** `description=""`.

**Custom labels.** `title="Discard changes?"`, `cancelText="Keep editing"`, `confirmText="Discard"`.

**Reacting to close.** The block sets `open = false` itself when Confirm is clicked, before `onConfirm`. Do not rely on `onOpenChange` (not exposed by the block).

**Async confirmation (not supported).** `onConfirm` runs after `open` is already `false`, so the dialog has closed before your async work finishes. For a busy state or validation, copy the block and use `alert-dialog` directly (see its Recipes).

## Styling and theming

- **Colors.** `color` (surface), `actionColor` (Confirm), `cancelColor` (Cancel). The 16 color names. Each becomes `data-color` on the matching element.
- **Shadows.** Content keeps `neoretro-shadow`. The block cannot turn it off (no `noShadow`).
- **Size and layout.** Fixed by alert-dialog: `sm:max-w-lg`, `w-full`, `p-6`, `gap-4`. The block does not accept `class`.
- **Animation.** `neoretro-animate` on Content, `neoretro-overlay` fade on the overlay.

## Accessibility and keyboard

- Role `alertdialog`, `aria-modal="true"`, labelled by the title, described by the description when present.
- Focus is trapped. Escape calls `onCancel` and closes. Outside clicks are ignored.
- Cancel and Action are native buttons with alert-dialog's keyboard handling (Enter and Space on Cancel go through the wrapper's workaround).
- The consumer supplies `title` and `description` text. The block does not add an icon or extra ARIA.

## Pitfalls

- The block has no rest props. `class`, `noShadow`, `portalProps` and the other alert-dialog props cannot be passed.
- `onConfirm` runs after the dialog closes. Async work is not tracked; there is no pending state.
- Without `children` and without `bind:open={true}`, nothing can open the dialog.
- The trigger snippet must spread `props`. A trigger that ignores them renders but never opens the dialog.
- Escape calls `onCancel` and then closes. Clicking Cancel calls `onCancel` once and closes once.
- An empty `description` at mount removes the description element, and with it `aria-describedby`; the title stays. If `description` changes from text to `""` while the dialog is open, `aria-describedby` can point at a missing element, because bits does not clear its stored description id when the Description unmounts.
- `color`, `actionColor` and `cancelColor` are required by the type and have no defaults.
- Nothing in the block is passed to a bits Portal or Overlay, so `portalProps`, `forceMount`, `noShadow` and `class` cannot be set. Compose `alert-dialog` for those.

## Playground spec

```json
{
  "component": "confirm-dialog",
  "events": [
    { "name": "onConfirm", "part": "ConfirmDialog", "signature": "() => void" },
    { "name": "onCancel", "part": "ConfirmDialog", "signature": "() => void" }
  ],
  "parts": [
    {
      "part": "ConfirmDialog",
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
          "name": "title",
          "type": "string",
          "control": "text",
          "default": "Are you sure?",
          "required": false,
          "bindable": false,
          "description": "Title text."
        },
        {
          "name": "description",
          "type": "string",
          "control": "text",
          "default": "This action cannot be undone.",
          "required": false,
          "bindable": false,
          "description": "Description text; empty hides it."
        },
        {
          "name": "cancelText",
          "type": "string",
          "control": "text",
          "default": "Cancel",
          "required": false,
          "bindable": false,
          "description": "Cancel button label."
        },
        {
          "name": "confirmText",
          "type": "string",
          "control": "text",
          "default": "Confirm",
          "required": false,
          "bindable": false,
          "description": "Confirm button label."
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
          "name": "actionColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Confirm button color."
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
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "destructive",
      "props": {
        "ConfirmDialog": {
          "title": "Delete account?",
          "description": "This permanently removes your data.",
          "confirmText": "Delete",
          "color": "white",
          "actionColor": "red",
          "cancelColor": "white"
        }
      }
    },
    {
      "name": "neutral",
      "props": {
        "ConfirmDialog": {
          "title": "Are you sure?",
          "description": "",
          "color": "white",
          "actionColor": "green",
          "cancelColor": "white"
        }
      }
    }
  ],
  "slots": [{ "name": "children", "part": "ConfirmDialog", "sample": "Delete account" }]
}
```
