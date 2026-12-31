---
name: privacy-consent-banner
title: Privacy Consent Banner
type: block
category: overlays
import: '#lib/components/privacy-consent-banner.svelte'
source: src/lib/registry/blocks/privacy-consent-banner.svelte
underlying: [bits-ui@2.24.4 AlertDialog]
---

# Privacy Consent Banner

## Overview

A blocking privacy and cookie consent dialog. It is an `alert-dialog` that opens by default and cannot be dismissed with Escape or an outside click. The user must choose Accept (closes it, calls `onAccept`) or Decline (calls `onDecline`, closes it, then goes back in history or to `about:blank`).

The block does not store consent. The consumer must persist the decision and control `open` on the next visit.

Use something else when:

- You need a confirm/cancel prompt for a normal action: use `confirm-dialog`.
- You need a dismissible modal: use `dialog`.
- You need a non-blocking notice: a toast or banner you build yourself.

## Install

`bun x shadcn-svelte@latest add privacy-consent-banner`

- registryDependencies: `alert-dialog` (which needs `button`).
- npm: none declared in `registry.json`. `bits-ui` (`^2.24.4`) must already be installed in the consumer project.
- Import path: `#lib/components/privacy-consent-banner.svelte`.

## Quick start

```svelte
<script lang="ts">
  import PrivacyConsentBanner from '#lib/components/privacy-consent-banner.svelte';

  let showBanner = $state(true);

  // Your own persistence. The block does not store anything.
  function saveConsent(value: 'accepted' | 'declined') {
    localStorage.setItem('consent', value);
  }
</script>

<PrivacyConsentBanner
  bind:open={showBanner}
  color="white"
  actionColor="green"
  cancelColor="white"
  onAccept={() => saveConsent('accepted')}
  onDecline={() => saveConsent('declined')}
/>
```

Required: `color`, `actionColor`, `cancelColor`. `open` defaults to `true`, so the banner shows on mount unless you pass `open={false}`. Read your own stored value and pass it in before mounting.

## Anatomy

```
PrivacyConsentBanner             (block; renders AlertDialog.Root, no trigger)
└── AlertDialog.Content          <div role="alertdialog">   escapeKeydownBehavior="ignore"
    ├── AlertDialog.Header
    │   ├── AlertDialog.Title       {title}
    │   └── AlertDialog.Description {description}
    └── AlertDialog.Footer
        ├── AlertDialog.Cancel      {declineText}   (declines; navigates)
        └── AlertDialog.Action      {acceptText}    (accepts; closes)
```

| part                                                        | export names | renders          | required?                             |
| ----------------------------------------------------------- | ------------ | ---------------- | ------------------------------------- |
| PrivacyConsentBanner (default export)                       | none         | the whole stack  | `color`, `actionColor`, `cancelColor` |
| Content, Header, Title, Description, Footer, Cancel, Action | internal     | see alert-dialog | fixed by the block                    |

The block exports no named symbols and has no trigger.

## Neo-Retro API

### PrivacyConsentBanner

| prop          | type         | default                                                                                                                                    | required | bindable | what it does                                                      |
| ------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | -------- | -------- | ----------------------------------------------------------------- |
| `open`        | `boolean`    | `true`                                                                                                                                     | no       | yes      | Whether the banner is shown. Set `false` after consent is stored. |
| `title`       | `string`     | `'Privacy Policy'`                                                                                                                         | no       | no       | Title text.                                                       |
| `description` | `string`     | `'By using this website, you agree to our Privacy Policy and the use of cookies to enhance your experience. You must accept to continue.'` | no       | no       | Body text. Always rendered (no `{#if}` in this block).            |
| `acceptText`  | `string`     | `'Accept'`                                                                                                                                 | no       | no       | Accept button label.                                              |
| `declineText` | `string`     | `'Decline'`                                                                                                                                | no       | no       | Decline (Cancel) button label.                                    |
| `color`       | `Color`      | none                                                                                                                                       | yes      | no       | Content surface color.                                            |
| `actionColor` | `Color`      | none                                                                                                                                       | yes      | no       | Accept button color.                                              |
| `cancelColor` | `Color`      | none                                                                                                                                       | yes      | no       | Decline button color.                                             |
| `onAccept`    | `() => void` | none                                                                                                                                       | no       | no       | Called after `open` is set to `false`.                            |
| `onDecline`   | `() => void` | none                                                                                                                                       | no       | no       | Called before the browser navigates away.                         |

No rest props, no trigger, no `children`. The block does not accept `class`, `noShadow`, `portalProps` or any bits prop.

Accept handler: sets `open = false`, then calls `onAccept`.

Decline handler: calls `onDecline`, sets `open = false`, then if `window.history.length > 2` calls `window.history.back()`, otherwise sets `window.location.href = 'about:blank'`.

Data attributes come from alert-dialog: `data-slot="alert-dialog-*"`, `data-alert-dialog-*`, `data-color`.

## Underlying API (bits-ui 2.24.4 AlertDialog)

The block passes `bind:open`, the three colors, and `escapeKeydownBehavior="ignore"` on Content. It sets `onclick` on Cancel and Action. Every other bits prop is default.

**Root**: `open` (bindable), `onOpenChange` and `onOpenChangeComplete` not passed.

**Content**: `escapeKeydownBehavior="ignore"` (set by the block). `interactOutsideBehavior` defaults to `'ignore'` (AlertDialog). `trapFocus` `true`, `preventScroll` `true`, `preventBodyPointerEvents` `true`. No `onEscapeKeydown` or `onInteractOutside` passed.

**Cancel**: the block's `onclick` calls `e.preventDefault()` and then `handleDecline()`, which sets `open = false`. Because the bits handler runs only if the event is not default-prevented, bits' own close does not run; the block closes the dialog through `open`.

**Action**: the block's `onclick` sets `open = false` and calls `onAccept`. bits' Action does not close by itself.

**Data attributes and CSS variables**: as in `alert-dialog`.

## Recipes

**Persist and reopen.** Read stored consent on load. Set `showBanner` from it before the component renders. Use `open={!hasConsent()}` rather than the default `true`.

**Load analytics only after accept.** Start the analytics library inside `onAccept`. The block does not import any analytics code.

**Decline behavior.** The block calls `onDecline`, closes the banner, then goes back in history (or to `about:blank`). Put any clean-up in `onDecline`. It runs before navigation, so anything async will not finish.

**Custom copy.** `title`, `description`, `acceptText`, `declineText`. The description is required text; the block always renders it.

## Styling and theming

- **Colors.** `color` (surface), `actionColor` (Accept), `cancelColor` (Decline).
- **Shadows.** Content keeps `neoretro-shadow`. No `noShadow` prop.
- **Size and layout.** Fixed by alert-dialog (`sm:max-w-lg`, `p-6`, `gap-4`). No `class` prop.
- **Overlay.** `neoretro-overlay` (`bg-black/50`, `backdrop-blur-xs`). The overlay blocks the page; users cannot interact with it until they choose.

## Accessibility and keyboard

- Role `alertdialog`, `aria-modal="true"`, labelled by the title, described by the description.
- Focus is trapped inside (AlertDialog default). Tab order follows DOM order: Decline, then Accept.
- Escape is ignored (`escapeKeydownBehavior="ignore"`). An outside click is ignored (AlertDialog default). The user must use one of the two buttons.
- Enter or Space on Decline runs the decline handler once.
- The consumer supplies the policy text and links. The block renders plain text; there is no link slot.

## Pitfalls

- **No storage.** The block does not persist consent. If you do not store it, the banner shows on every page load.
- **Blocking by design.** Escape and outside clicks are ignored. A user who never clicks a button cannot reach the page behind it.
- **Decline closes the banner before navigating.** Decline sets `open = false` first, so the banner closes even when the back navigation stays inside the app and does not unload the page.
- **`window.history.length > 2` is a heuristic.** Its behavior depends on the browser and how the user arrived.
- **`e.preventDefault()` stops bits' own close.** Without it, bits' Cancel also closes the dialog. The block's `open = false` closes it either way.
- **`description` is always rendered.** It has no `{#if}`; an empty string leaves an empty description element.
- **`open` defaults to `true`.** A consumer that forgets `bind:open` shows the banner on every mount.
- **Required colors.** `color`, `actionColor`, `cancelColor` have no defaults.

## Playground spec

```json
{
  "component": "privacy-consent-banner",
  "events": [
    { "name": "onAccept", "part": "PrivacyConsentBanner", "signature": "() => void" },
    { "name": "onDecline", "part": "PrivacyConsentBanner", "signature": "() => void" }
  ],
  "parts": [
    {
      "part": "PrivacyConsentBanner",
      "props": [
        {
          "name": "open",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": true,
          "description": "Whether the banner is shown. Bindable."
        },
        {
          "name": "title",
          "type": "string",
          "control": "text",
          "default": "Privacy Policy",
          "required": false,
          "bindable": false,
          "description": "Title text."
        },
        {
          "name": "description",
          "type": "string",
          "control": "text",
          "default": "By using this website, you agree to our Privacy Policy and the use of cookies to enhance your experience. You must accept to continue.",
          "required": false,
          "bindable": false,
          "description": "Body text (always rendered)."
        },
        {
          "name": "acceptText",
          "type": "string",
          "control": "text",
          "default": "Accept",
          "required": false,
          "bindable": false,
          "description": "Accept button label."
        },
        {
          "name": "declineText",
          "type": "string",
          "control": "text",
          "default": "Decline",
          "required": false,
          "bindable": false,
          "description": "Decline button label."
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
          "description": "Accept button color."
        },
        {
          "name": "cancelColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Decline button color."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": { "PrivacyConsentBanner": { "color": "white", "actionColor": "green", "cancelColor": "white" } }
    },
    {
      "name": "custom-copy",
      "props": {
        "PrivacyConsentBanner": {
          "title": "Privacy Policy Agreement",
          "description": "We require you to agree to our Privacy Policy and the use of cookies to serve personalized content before proceeding.",
          "acceptText": "Agree and Continue",
          "declineText": "Decline and Exit",
          "color": "white",
          "actionColor": "green",
          "cancelColor": "white"
        }
      }
    }
  ],
  "slots": []
}
```
