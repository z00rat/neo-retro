---
name: hover-card
title: Hover Card
type: ui
category: overlays
import: '#lib/components/ui/hover-card/index.js'
source: src/lib/registry/ui/hover-card/
underlying: [bits-ui@2.24.4 LinkPreview]
---

# Hover Card

## Overview

A floating preview panel that opens when the pointer rests on a trigger (or the trigger receives keyboard focus), and closes when the pointer or focus leaves. The Neo-Retro wrapper is built on Bits UI `LinkPreview`, which renders the trigger as an anchor element. It adds the retro border, shadow and color system.

Use it for previews of a link destination (a profile, a package, a definition). Use `popover` for interactive content the user must click into (forms, actions). Use `tooltip` for short plain-text hints on buttons and icons.

## Install

```sh
bun x shadcn-svelte@latest add hover-card
```

Registry dependencies: none. npm dependencies: `bits-ui` (via registry).

## Quick start

```svelte
<script lang="ts">
  import * as HoverCard from '#lib/components/ui/hover-card/index.js';
</script>

<HoverCard.Root>
  <HoverCard.Trigger href="/users/ada">@ada</HoverCard.Trigger>
  <HoverCard.Content color="white">
    <p class="text-sm font-bold">Ada Lovelace</p>
    <p class="text-sm">Analytical engine notes.</p>
  </HoverCard.Content>
</HoverCard.Root>
```

`color` is required on `HoverCard.Content`. Pass `href` to `HoverCard.Trigger`: the trigger renders an anchor and is only keyboard-focusable when it has an `href` (or a `tabindex`), so the card can open for keyboard users (see Pitfalls).

## Anatomy

```
HoverCard.Root               (no DOM; provides LinkPreview context and a FloatingLayer)
├── HoverCard.Trigger        <a role="button" aria-haspopup="dialog">  (href recommended)
└── HoverCard.Content        <div> inside a Portal, plus a positioning wrapper <div>
HoverCard.Portal             (teleport; Content already portals itself via portalProps)
```

| Part    | Export names                  | Renders               | Required?               |
| ------- | ----------------------------- | --------------------- | ----------------------- |
| Root    | `Root`, `HoverCard`           | no element (context)  | no                      |
| Trigger | `Trigger`, `HoverCardTrigger` | `<a>` (or `child`)    | no (`href` recommended) |
| Content | `Content`, `HoverCardContent` | `<div>` in a Portal   | `color`                 |
| Portal  | `Portal`, `HoverCardPortal`   | teleport (no own DOM) | no                      |

Not wrapped: Bits `LinkPreview.ContentStatic` (no positioning), `LinkPreview.Arrow`. Not exported by this wrapper. Non-component exports: none.

## Neo-Retro API

### Root

| prop                   | type                      | default       | required | bindable | what it does                              |
| ---------------------- | ------------------------- | ------------- | -------- | -------- | ----------------------------------------- |
| `open`                 | `boolean`                 | `false`       | no       | yes      | Open state.                               |
| `onOpenChange`         | `(open: boolean) => void` | `noop` (Bits) | no       | no       | Fires on open/close. Passed to Bits.      |
| `onOpenChangeComplete` | `(open: boolean) => void` | `noop` (Bits) | no       | no       | Fires after the animation.                |
| `openDelay`            | `number`                  | `700`         | no       | no       | ms from pointer enter (or focus) to open. |
| `closeDelay`           | `number`                  | `300`         | no       | no       | ms from leave to close.                   |
| `disabled`             | `boolean`                 | `false`       | no       | no       | Prevents opening.                         |
| `children`             | snippet                   | none          | no       | no       | Trigger and Content.                      |

The wrapper destructures `open` and spreads all else to Bits `LinkPreview.Root`.

### Trigger

The wrapper declares `ref` only; everything else is a Bits prop or attribute passed through.

| prop       | type                        | default   | required    | bindable | what it does                                                                                           |
| ---------- | --------------------------- | --------- | ----------- | -------- | ------------------------------------------------------------------------------------------------------ |
| `href`     | `string`                    | none      | recommended | no       | Anchor target. Without `href` (and without `tabindex`) the trigger is not keyboard-focusable.          |
| `ref`      | `HTMLAnchorElement \| null` | `null`    | no          | yes      | The anchor.                                                                                            |
| `id`       | `string`                    | generated | no          | no       | Trigger id.                                                                                            |
| `child`    | snippet `({ props })`       | none      | no          | no       | Replaces the anchor. Spread `props` onto your element.                                                 |
| `children` | snippet                     | none      | no          | no       | Trigger content.                                                                                       |
| `class`    | `string`                    | none      | no          | no       | Passed to the anchor as a plain attribute. There is no Neo-Retro class on the trigger (no focus ring). |

Attributes Bits sets: `role="button"`, `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls` (content id, set once it exists), `data-state` (`open` or `closed`), `data-link-preview-trigger`. Event handlers: `onpointerenter` (open after `openDelay`; touch ignored), `onpointerleave` (close when content not mounted or closed), `onfocus` (open only on focus-visible), `onblur` (start close). Bits sets no `tabindex`.

### Content

| prop                | type                                      | default                | required | bindable | what it does                                                            |
| ------------------- | ----------------------------------------- | ---------------------- | -------- | -------- | ----------------------------------------------------------------------- |
| `color`             | `Color`                                   | none                   | yes      | no       | Surface color; sets `data-color`. One of the 16 theme color names.      |
| `noShadow`          | `boolean`                                 | `false`                | no       | no       | Removes `neoretro-shadow`.                                              |
| `side`              | `'top' \| 'bottom' \| 'left' \| 'right'`  | `'bottom'` (wrapper)   | no       | no       | Side of the trigger. Bits default is `'top'`; the wrapper overrides it. |
| `sideOffset`        | `number`                                  | `4` (wrapper)          | no       | no       | Gap, px. Bits default `0`.                                              |
| `align`             | `'start' \| 'center' \| 'end'`            | `'center'`             | no       | no       | Alignment on the trigger edge.                                          |
| `alignOffset`       | `number`                                  | `0` (Bits)             | no       | no       | Passed through.                                                         |
| `avoidCollisions`   | `boolean`                                 | `true` (Bits)          | no       | no       | Flip and shift to stay in view.                                         |
| `collisionPadding`  | `number \| Partial<Record<Side, number>>` | `8` (wrapper)          | no       | no       | Padding from viewport edges. Bits default `0`.                          |
| `sticky`            | `'partial' \| 'always'`                   | `'partial'` (Bits)     | no       | no       | Anchor stickiness.                                                      |
| `hideWhenDetached`  | `boolean`                                 | `false` (Bits)         | no       | no       | Hide when the trigger is clipped.                                       |
| `arrowPadding`      | `number`                                  | `0` (Bits)             | no       | no       | Padding for an arrow.                                                   |
| `strategy`          | `'fixed' \| 'absolute'`                   | Bits default `'fixed'` | no       | no       | Not in the Bits content type, so not typed here. Leave unset.           |
| `customAnchor`      | `string \| HTMLElement \| null`           | `null` (Bits)          | no       | no       | Anchor other than the trigger.                                          |
| `forceMount`        | `boolean`                                 | `false` (Bits)         | no       | no       | Keeps the content mounted; control visibility with `data-state`.        |
| `portalProps`       | `PortalProps`                             | none                   | no       | no       | Forwarded to `HoverCard.Portal` (`to`, `disabled`).                     |
| `onInteractOutside` | `(e: PointerEvent) => void`               | `noop`                 | no       | no       | Called before the card closes; `preventDefault` keeps it open.          |
| `onEscapeKeydown`   | `(e: KeyboardEvent) => void`              | `noop`                 | no       | no       | Escape handler.                                                         |
| `ref`               | `HTMLDivElement \| null`                  | `null`                 | no       | yes      | The content element.                                                    |
| `child`             | snippet `({ props, wrapperProps, open })` | none                   | no       | no       | Replaces the content element.                                           |
| `children`          | snippet                                   | none                   | no       | no       | Card body.                                                              |

Class merged: `w-64 rounded neoretro-border neoretro-clr p-4`, slide-in per `data-[side]`, `neoretro-animate`, `z-50 origin-(--bits-link-preview-content-transform-origin)`, plus `neoretro-shadow` unless `noShadow`. Attributes: `data-slot="hover-card-content"`, `data-color`, Bits `data-state`, `data-link-preview-content`.

Props the wrapper does not set but Bits fixes (you cannot change them): `trapFocus` is forced to `false`, `loop` is forced to `false`, and open/close autofocus handlers are forced to `preventDefault` (see Pitfalls).

### Portal

Passes all props to Bits `LinkPreview.Portal`: `to` (`Element | string`, default `document.body`), `disabled` (default `false`), `children`.

## Underlying API (bits-ui 2.24.4 LinkPreview)

Bits parts: Root, Trigger, Content, ContentStatic, Arrow, Portal. The wrapper exposes Root, Trigger, Content, Portal.

**Root**: `open` (bindable, `false`), `onOpenChange`, `onOpenChangeComplete`, `openDelay` (`700`), `closeDelay` (`300`), `disabled` (`false`), `children`. Provides `LinkPreviewRootState` and a `FloatingLayer`. `ignoreNonKeyboardFocus` is omitted from the wrapper's type.

**Trigger**: `ref` (bindable `HTMLAnchorElement`), `id`, `child` (`{ props }`), `children`, plus `HTMLAnchorElement` attributes (`href`, `target`, etc.). Bits sets no `tabindex` and no `href` default. Attributes: `role="button"` (set by Bits, overrides the link role), `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls`, `data-state`, `data-link-preview-trigger`.

**Content**

- Props: `side` (`'top'`), `sideOffset` (`0`), `align` (`'center'`), `alignOffset` (`0`), `avoidCollisions` (`true`), `arrowPadding` (`0`), `sticky` (`'partial'`), `hideWhenDetached` (`false`), `collisionPadding` (`0`), `customAnchor` (`null`), `onInteractOutside`, `onEscapeKeydown`, `forceMount` (`false`), `ref`, `id`, `child` (`{ props, wrapperProps, open }`), `children`.
- Typed by Bits (`LinkPreviewContentPropsWithoutHTML`) and forwarded through `restProps` to the popper layer, so these work: `collisionBoundary` (`[]`), `dir` (`'ltr'`), `interactOutsideBehavior` (`'close'`), `onFocusOutside`, `escapeKeydownBehavior` (`'close'`).
- Not in the Bits content type, so TypeScript rejects them on this wrapper: `strategy`, `updatePositionStrategy`, `trapFocus`, `preventScroll`, `onOpenAutoFocus`, `onCloseAutoFocus`. Do not rely on them.
- Forced by Bits (not overridable): `trapFocus={false}`, `loop={false}`, `preventScroll={false}`. `popperProps` set `onOpenAutoFocus` and `onCloseAutoFocus` to `preventDefault`.
- Attributes: `data-state`, `data-starting-style` / `data-ending-style` transition attributes, `data-link-preview-content`, `tabindex="-1"`, `id`. Content `onpointerenter` opens unless the event is touch. `onpointerdown` marks selection, and a text selection in the card keeps it open. `SafePolygon` closes on leave.
- CSS variables (floating helper): `--bits-link-preview-content-transform-origin`, `--bits-link-preview-content-available-width`, `--bits-link-preview-content-available-height`, `--bits-link-preview-anchor-width`, `--bits-link-preview-anchor-height`.
- Close rules: escape closes; outside interaction closes unless `onInteractOutside` calls `preventDefault`; text selection inside the card keeps it open.

**ContentStatic** (not wrapped): no floating positioning, so you place the card yourself.

**Arrow** (not wrapped): `width` (`8`), `height` (`8`), `ref`, `child`; attribute `data-link-preview-arrow`.

**Portal**: `to` (`document.body`), `disabled` (`false`), `children`.

Methods: none exposed.

## Recipes

**Preview on a link**

```svelte
<HoverCard.Root openDelay={400} closeDelay={200}>
  <HoverCard.Trigger href="/packages/bits-ui">bits-ui</HoverCard.Trigger>
  <HoverCard.Content color="white" side="top">
    <p class="text-sm">Headless Svelte primitives.</p>
  </HoverCard.Content>
</HoverCard.Root>
```

**Controlled open**

```svelte
<script lang="ts">
  let open = $state(false);
</script>

<HoverCard.Root bind:open>
  <HoverCard.Trigger href="/x">x</HoverCard.Trigger>
  <HoverCard.Content color="white">...</HoverCard.Content>
</HoverCard.Root>
```

**Trigger as a styled element (child snippet)**

```svelte
<HoverCard.Trigger href="/users/ada">
  {#snippet child({ props })}
    <a {...props} class="neoretro-focus underline">@ada</a>
  {/snippet}
</HoverCard.Trigger>
```

**Keyboard-only opening**: no option needed. The trigger already opens on focus-visible focus only, so Tab opens the card and a mouse click does not.

**Disable the card for a case**

```svelte
<HoverCard.Root disabled={!isPreviewable}>...</HoverCard.Root>
```

**Prevent closing on an interior click** (keeps the card open for copy actions)

```svelte
<HoverCard.Content color="white" onInteractOutside={(e) => e.preventDefault()}>...</HoverCard.Content>
```

**Anchor the card to another element**: `<HoverCard.Content color="white" customAnchor="#author-row">` (string selector or `HTMLElement`, Bits prop passed through).

**Place the card on the left with more offset**

```svelte
<HoverCard.Content color="white" side="left" sideOffset={12}>...</HoverCard.Content>
```

**Keep mounted for custom transitions**

```svelte
<HoverCard.Content color="white" forceMount>
  {#snippet child({ props, wrapperProps, open })}
    <div {...wrapperProps}>
      <div {...props} class={[props.class, 'transition-opacity', open ? 'opacity-100' : 'opacity-0']}>...</div>
    </div>
  {/snippet}
</HoverCard.Content>
```

Note: with `child`, the wrapper's Neo-Retro classes are not applied by the wrapper; `props` from Bits carries no Neo-Retro classes, so the card loses its border and shadow in this form unless you add them.

## Styling and theming

- `color` (Content) sets `data-color`; `neoretro-clr` and `neoretro-border` read theme variables. Do not override with `class`.
- `noShadow` removes the shadow.
- Corners: `rounded`.
- Width: `w-64` default; override via `class="w-80"` (merged with `cn`).
- Padding: `p-4` default; override via `class="p-3"`.
- Animation: `neoretro-animate` plus `data-[side]` slide classes; the content origin uses `--bits-link-preview-content-transform-origin`.
- The Trigger has no Neo-Retro classes; add `neoretro-focus` for a visible focus ring on keyboard focus, and your own text style.

## Accessibility and keyboard

- Trigger: Bits sets `role="button"` on the `<a>`, plus `aria-haspopup="dialog"` and `aria-expanded`. The link role is therefore replaced. If the trigger is a navigation link, keep `href` and say so in the accessible name.
- Opening: pointer enter (after `openDelay`), or keyboard focus (focus-visible only). Mouse focus does not open the card.
- Closing: pointer leave (after `closeDelay`), blur, Escape (`escapeKeydownBehavior`), or outside interaction.
- Content: `tabindex="-1"`; no focus trap; the card does not take focus when it opens.
- The user must supply: an accessible name for the trigger (its text), a meaningful `href`, and content that does not rely on hover alone (put critical information in the link text or in a page location too).

## Pitfalls

- Without `href` (and without `tabindex`) the anchor is not keyboard-focusable, so keyboard users cannot open the card. The Neo-Retro trigger does not set `tabindex`. Always pass `href`, or add `tabindex="0"` yourself.
- Bits forces `trapFocus={false}` and `loop={false}` on Content; the Neo-Retro wrapper cannot override them.
- The consumer's `onOpenAutoFocus` and `onCloseAutoFocus` are overridden by the content state's `popperProps` (both call `preventDefault`). Passing them has no effect.
- Defaults differ between Bits and the wrapper: `side` (`'top'` in Bits, `'bottom'` in the wrapper), `sideOffset` (`0` in Bits, `4` in the wrapper), `collisionPadding` (`0` in Bits, `8` in the wrapper). The wrapper values apply.
- `Trigger` has no Neo-Retro focus styling; add `neoretro-focus`.
- With `child` on Content, the wrapper's classes are not applied to your element; add them yourself.
- Differences from shadcn-svelte: `color` is required on Content; `noShadow`, `portalProps` and `Portal` are Neo-Retro additions.

## Playground spec

```json
{
  "component": "hover-card",
  "events": [
    { "name": "onOpenChange", "part": "HoverCard.Root", "signature": "(open: boolean) => void" },
    { "name": "onOpenChangeComplete", "part": "HoverCard.Root", "signature": "(open: boolean) => void" },
    { "name": "onInteractOutside", "part": "HoverCard.Content", "signature": "(event: PointerEvent) => void" },
    { "name": "onEscapeKeydown", "part": "HoverCard.Content", "signature": "(event: KeyboardEvent) => void" }
  ],
  "parts": [
    {
      "part": "HoverCard.Root",
      "props": [
        {
          "name": "open",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": true,
          "description": "Open state."
        },
        {
          "name": "openDelay",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 2000,
          "step": 50,
          "default": 700,
          "required": false,
          "bindable": false,
          "description": "Open delay, ms."
        },
        {
          "name": "closeDelay",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 2000,
          "step": 50,
          "default": 300,
          "required": false,
          "bindable": false,
          "description": "Close delay, ms."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Prevent opening."
        }
      ]
    },
    {
      "part": "HoverCard.Trigger",
      "props": [
        {
          "name": "href",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Anchor target; needed for keyboard focus."
        }
      ]
    },
    {
      "part": "HoverCard.Content",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Surface color."
        },
        {
          "name": "side",
          "type": "'top' | 'bottom' | 'left' | 'right'",
          "control": "select",
          "options": ["top", "bottom", "left", "right"],
          "default": "bottom",
          "required": false,
          "bindable": false,
          "description": "Side of the trigger (wrapper default)."
        },
        {
          "name": "align",
          "type": "'start' | 'center' | 'end'",
          "control": "select",
          "options": ["start", "center", "end"],
          "default": "center",
          "required": false,
          "bindable": false,
          "description": "Alignment on the trigger edge."
        },
        {
          "name": "sideOffset",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 32,
          "step": 1,
          "default": 4,
          "required": false,
          "bindable": false,
          "description": "Gap from trigger, px."
        },
        {
          "name": "alignOffset",
          "type": "number",
          "control": "number",
          "min": -32,
          "max": 32,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Offset along the alignment axis, px."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Remove the shadow."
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
          "name": "avoidCollisions",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Flip and shift to stay in view."
        },
        {
          "name": "interactOutsideBehavior",
          "type": "'close' | 'ignore' | 'defer-otherwise-close' | 'defer-otherwise-ignore'",
          "control": "select",
          "options": ["close", "ignore", "defer-otherwise-close", "defer-otherwise-ignore"],
          "default": "close",
          "required": false,
          "bindable": false,
          "description": "What an outside pointer interaction does."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": { "HoverCard.Trigger": { "href": "/users/ada" }, "HoverCard.Content": { "color": "white" } }
    },
    {
      "name": "quick",
      "props": {
        "HoverCard.Root": { "openDelay": 200, "closeDelay": 100 },
        "HoverCard.Trigger": { "href": "/users/ada" },
        "HoverCard.Content": { "color": "white", "side": "top" }
      }
    }
  ],
  "slots": [
    { "name": "children", "part": "HoverCard.Trigger", "sample": "@ada" },
    { "name": "children", "part": "HoverCard.Content", "sample": "Preview body" }
  ]
}
```
