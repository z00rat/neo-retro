---
name: tooltip
title: Tooltip
type: ui
category: overlays
import: '#lib/components/ui/tooltip/index.js'
source: src/lib/registry/ui/tooltip/
underlying: [bits-ui@2.24.4 Tooltip]
---

# Tooltip

## Overview

A short, non-interactive hint that appears when a trigger is hovered or focused. The Neo-Retro wrapper adds the retro border, shadow, color system and an arrow that matches the surface.

Use it for one-line labels on icon buttons and truncated text. Use `hover-card` for richer or linked previews, `popover` for interactive content, and `alert-dialog`/`dialog` for anything the user must act on. Tooltip content should not contain interactive controls.

## Install

```sh
bun x shadcn-svelte@latest add tooltip
```

Registry dependencies: none. npm dependencies: `bits-ui` (via registry).

## Quick start

```svelte
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
</script>

<Tooltip.Provider>
  <Tooltip.Root>
    <Tooltip.Trigger>
      {#snippet child({ props })}
        <Button {...props} variant="outline" size="icon" aria-label="Save">S</Button>
      {/snippet}
    </Tooltip.Trigger>
    <Tooltip.Content color="black">
      <p>Save changes</p>
    </Tooltip.Content>
  </Tooltip.Root>
</Tooltip.Provider>
```

`Tooltip.Provider` must be an ancestor of every `Tooltip.Root` (Root reads the provider context). `color` is required on `Tooltip.Content`.

## Anatomy

```
Tooltip.Provider                 (no DOM; shared delay and skip-delay state)
└── Tooltip.Root                 (no DOM; open state, one active trigger)
    ├── Tooltip.Trigger          <button data-tooltip-trigger>
    └── Tooltip.Content          <div> inside a Portal, plus positioning wrapper
        ├── your text
        └── arrow                <div> (rotated square; added by the wrapper)
Tooltip.Portal                   (teleport; Content already portals itself via portalProps)
```

| Part     | Export names (index.ts)       | Renders                         | Required?              |
| -------- | ----------------------------- | ------------------------------- | ---------------------- |
| Provider | `Provider`, `TooltipProvider` | no element (context)            | yes (ancestor of Root) |
| Root     | `Root`, `Tooltip`             | no element (context)            | no                     |
| Trigger  | `Trigger`, `TooltipTrigger`   | `<button>` (or `child`)         | no                     |
| Content  | `Content`, `TooltipContent`   | `<div>` in a Portal, with arrow | `color`                |
| Portal   | `Portal`, `TooltipPortal`     | teleport (no own DOM)           | no                     |

Not exported by `index.ts`: Bits `Tooltip.Arrow` (the wrapper renders its own arrow inside Content) and `Tooltip.ContentStatic`. `createTether` is a Bits helper and is not re-exported. Non-component exports: none.

## Neo-Retro API

### Provider

Passes all props to Bits `Tooltip.Provider` (no wrapper-specific props).

| prop                         | type      | default | required | bindable | what it does                                                                  |
| ---------------------------- | --------- | ------- | -------- | -------- | ----------------------------------------------------------------------------- |
| `delayDuration`              | `number`  | `700`   | no       | no       | ms before a tooltip opens on hover or pointer move. Root can override it.     |
| `skipDelayDuration`          | `number`  | `300`   | no       | no       | ms window in which moving to another trigger opens its tooltip with no delay. |
| `disableHoverableContent`    | `boolean` | `false` | no       | no       | Close when the pointer leaves the trigger, even if moving into the content.   |
| `disableCloseOnTriggerClick` | `boolean` | `false` | no       | no       | Keep the tooltip open when the trigger is clicked.                            |
| `disabled`                   | `boolean` | `false` | no       | no       | Disable all tooltips under this provider.                                     |
| `ignoreNonKeyboardFocus`     | `boolean` | `false` | no       | no       | Focus from a mouse click does not open the tooltip.                           |
| `children`                   | snippet   | none    | no       | no       | Roots.                                                                        |

### Root

| prop                         | type                                     | default              | required | bindable | what it does                                                   |
| ---------------------------- | ---------------------------------------- | -------------------- | -------- | -------- | -------------------------------------------------------------- |
| `open`                       | `boolean`                                | `false`              | no       | yes      | Open state.                                                    |
| `onOpenChange`               | `(open: boolean) => void`                | `noop`               | no       | no       | Fires on open/close.                                           |
| `onOpenChangeComplete`       | `(open: boolean) => void`                | `noop`               | no       | no       | Fires after the animation.                                     |
| `triggerId`                  | `string \| null`                         | `null`               | no       | yes      | Id of the active trigger (for controlled single-tooltip mode). |
| `delayDuration`              | `number`                                 | provider's (`700`)   | no       | no       | Overrides the provider delay.                                  |
| `disabled`                   | `boolean`                                | provider's (`false`) | no       | no       | Overrides the provider.                                        |
| `disableHoverableContent`    | `boolean`                                | provider's           | no       | no       | Overrides the provider.                                        |
| `disableCloseOnTriggerClick` | `boolean`                                | provider's           | no       | no       | Overrides the provider.                                        |
| `ignoreNonKeyboardFocus`     | `boolean`                                | provider's           | no       | no       | Overrides the provider.                                        |
| `tether`                     | `TooltipTether`                          | `undefined`          | no       | no       | Shared tether to connect detached triggers.                    |
| `children`                   | snippet `({ open, triggerId, payload })` | none                 | no       | no       | Render control; receives the active state.                     |

`skipDelayDuration` is not a Root prop; set it on the Provider.

### Trigger

Generic over the payload type `T` (`generics="T = never"`).

| prop       | type                              | default    | required | bindable | what it does                                                    |
| ---------- | --------------------------------- | ---------- | -------- | -------- | --------------------------------------------------------------- |
| `disabled` | `boolean`                         | `false`    | no       | no       | Disables this trigger (it stops opening and closes if open).    |
| `payload`  | `T`                               | none       | no       | no       | Payload for singleton tooltip roots.                            |
| `tether`   | `TooltipTether<T>`                | none       | no       | no       | Shared tether for detached triggers.                            |
| `tabindex` | `number`                          | `0`        | no       | no       | Focusability. Becomes `undefined` when the trigger is disabled. |
| `type`     | `'button' \| 'submit' \| 'reset'` | `'button'` | no       | no       | Set by the wrapper.                                             |
| `id`       | `string`                          | generated  | no       | no       | Trigger id (also used by `triggerId`).                          |
| `ref`      | `HTMLButtonElement \| null`       | `null`     | no       | yes      | The trigger.                                                    |
| `child`    | snippet `({ props })`             | none       | no       | no       | Replaces the `<button>`. Spread `props` onto your element.      |
| `children` | snippet                           | none       | no       | no       | Trigger content.                                                |

Class: `neoretro-focus` (merged with your `class` via `cn`). Attributes Bits sets: `aria-describedby` (content id while this trigger is open), `data-state` (`'delayed-open' | 'instant-open' | 'closed'`), `data-disabled`, `data-delay-duration`, `data-tooltip-trigger`.

### Content

| prop                | type                                      | default                                           | required | bindable | what it does                                                                             |
| ------------------- | ----------------------------------------- | ------------------------------------------------- | -------- | -------- | ---------------------------------------------------------------------------------------- |
| `color`             | `Color`                                   | none                                              | yes      | no       | Surface color; sets `data-color` on the content and arrow. See `_shared.md`.             |
| `noShadow`          | `boolean`                                 | `false`                                           | no       | no       | Removes `neoretro-shadow`.                                                               |
| `side`              | `'top' \| 'bottom' \| 'left' \| 'right'`  | `'top'`                                           | no       | no       | Side of the trigger.                                                                     |
| `sideOffset`        | `number`                                  | `0`                                               | no       | no       | Gap, px. The class `m-1` adds a margin on top of it.                                     |
| `align`             | `'start' \| 'center' \| 'end'`            | `'center'`                                        | no       | no       | Alignment on the trigger edge.                                                           |
| `alignOffset`       | `number`                                  | `0` (Bits)                                        | no       | no       | Passed through.                                                                          |
| `arrowPadding`      | `number`                                  | `0`                                               | no       | no       | Padding for the arrow from the content corners.                                          |
| `avoidCollisions`   | `boolean`                                 | `true`                                            | no       | no       | Flip and shift to stay in the viewport.                                                  |
| `collisionPadding`  | `number \| Partial<Record<Side, number>>` | `0`                                               | no       | no       | Viewport edge padding.                                                                   |
| `sticky`            | `'partial' \| 'always'`                   | `'partial'`                                       | no       | no       | Anchor stickiness.                                                                       |
| `hideWhenDetached`  | `boolean`                                 | `false`                                           | no       | no       | Hide when the trigger is clipped.                                                        |
| `strategy`          | `'fixed' \| 'absolute'`                   | Bits default                                      | no       | no       | Positioning strategy.                                                                    |
| `customAnchor`      | `string \| HTMLElement \| null`           | the trigger (Bits: `customAnchor ?? triggerNode`) | no       | no       | Anchor other than the trigger.                                                           |
| `arrowClasses`      | `string`                                  | none                                              | no       | no       | Extra classes on the arrow's inner square (for example `bg-*`).                          |
| `portalProps`       | `PortalProps`                             | none                                              | no       | no       | Forwarded to `Tooltip.Portal` (`to`, `disabled`).                                        |
| `forceMount`        | `boolean`                                 | `false`                                           | no       | no       | Keeps mounted; control visibility with `data-state`.                                     |
| `onInteractOutside` | `(e: PointerEvent) => void`               | `noop`                                            | no       | no       | Called before close; `preventDefault` keeps it open.                                     |
| `onEscapeKeydown`   | `(e: KeyboardEvent) => void`              | `noop`                                            | no       | no       | Escape handler.                                                                          |
| `ref`               | `HTMLDivElement \| null`                  | `null`                                            | no       | yes      | The content element.                                                                     |
| `id`                | `string`                                  | generated                                         | no       | no       | Content id (referenced by trigger `aria-describedby`).                                   |
| `child`             | snippet `({ props, wrapperProps, open })` | none                                              | no       | no       | Replaces the content element. Pitfall: drops the text children and arrow (see Pitfalls). |
| `children`          | snippet                                   | none                                              | no       | no       | Tooltip text.                                                                            |

Class merged on the content: `m-1 rounded neoretro-border neoretro-clr px-3 py-1.5 text-sm`, slide-in per `data-[side]`, `neoretro-animate`, `z-50 origin-(--bits-tooltip-content-transform-origin)`, plus `neoretro-shadow` unless `noShadow`. Attributes: `data-slot="tooltip-content"`, `data-color`, Bits `data-state`, `data-tooltip-content`, `style="outline: none"`.

Arrow (rendered by the wrapper inside Content, not configurable except `arrowClasses`): outer `<div>` takes the popper transforms and `data-side`; inner square `size-2.5 rounded border-border neoretro-clr z-50 translate-y-[calc(-50%+1px)] rotate-45 border-r-2 border-b-2` with `data-color` and `data-side`.

### Portal

Passes all props to Bits `Tooltip.Portal`: `to` (`Element | string`, default `document.body`), `disabled` (`false`), `children`.

## Underlying API (bits-ui 2.24.4 Tooltip)

Bits parts: Provider, Root, Trigger, Content, ContentStatic, Arrow, Portal. Wrapper exposes Provider, Root, Trigger, Content, Portal.

**Provider** (`TooltipProviderProps`): `delayDuration` (`700`), `skipDelayDuration` (`300`), `disableHoverableContent` (`false`), `disableCloseOnTriggerClick` (`false`), `disabled` (`false`), `ignoreNonKeyboardFocus` (`false`), `children`. The provider also closes the open tooltip when an ancestor of its trigger scrolls.

**Root**: `open` (bindable, `false`), `triggerId` (bindable, `null`), `onOpenChange`, `onOpenChangeComplete`, `delayDuration` (undefined → provider), `disableHoverableContent`, `disableCloseOnTriggerClick`, `disabled`, `ignoreNonKeyboardFocus` (each undefined → provider), `tether`, `children` (`{ open, triggerId, payload }`). Root reads the provider context on creation, so a Provider ancestor is required.

**Trigger**

- `disabled` (`false`), `payload`, `tether`, `tabindex` (`0`; `undefined` when disabled), `type` (`'button'`), `id`, `ref` (bindable), `child` (`{ props }`), `children`.
- Event handlers: `onpointerenter` (opens after the delay, or immediately if skip window is active; touch ignored), `onpointermove` (opens once per enter), `onpointerleave` (closes unless moving to a sibling trigger within the skip window), `onpointerdown` (closes the open tooltip on any button unless `disableCloseOnTriggerClick`; cancels a pending open), `onfocus` (opens immediately; ignored after touch; respects `ignoreNonKeyboardFocus`), `onblur` (closes), `onclick` (closes unless `disableCloseOnTriggerClick`).
- Attributes: `id`, `aria-describedby` (content id while active), `data-state`, `data-disabled`, `data-delay-duration`, `data-tooltip-trigger`, `tabindex`, `disabled`.

**Content**

- Props: `side` (`'top'`), `sideOffset` (`0`), `align` (`'center'`), `avoidCollisions` (`true`), `arrowPadding` (`0`), `sticky` (`'partial'`), `strategy` (`'fixed'`), `hideWhenDetached` (`false`), `customAnchor` (`customAnchor ?? triggerNode`), `collisionPadding` (`0`), `onInteractOutside`, `onEscapeKeydown`, `forceMount` (`false`), `ref`, `child` (`{ wrapperProps, props, open }`), `children`.
- Not destructured by Bits but forwarded in `restProps` to the floating layer, so they work: `collisionBoundary` (`[]`), `updatePositionStrategy` (`'optimized'`), `interactOutsideBehavior` (`'close'`), `escapeKeydownBehavior` (`'close'`), `onFocusOutside`, `dir` (`'ltr'`), `preventOverflowTextSelection` (`true`).
- `preventScroll`: not settable. It is omitted from the Content type and forced to `false`.
- Forced: `trapFocus={false}`, `loop={false}`; `popperProps` set `onOpenAutoFocus` and `onCloseAutoFocus` to `preventDefault`. `onInteractOutside` skips closing when the pointer is on the trigger and `disableCloseOnTriggerClick` is set; Escape closes.
- `SafePolygon` keeps the tooltip open while the pointer moves toward the content (`transitIntentTimeout` 180 ms), unless `disableHoverableContent`.
- Attributes: `data-state` (`delayed-open` / `instant-open` / `closed`), `data-disabled`, transition attributes, `data-tooltip-content`, `style: outline none`.
- CSS variables (floating helper): `--bits-tooltip-content-transform-origin`, `--bits-tooltip-content-available-width`, `--bits-tooltip-content-available-height`, `--bits-tooltip-anchor-width`, `--bits-tooltip-anchor-height`.

**Arrow** (not exported by the wrapper): `width` (`8`), `height` (`8`), `ref`, `child`; attributes `data-arrow`, `data-tooltip-arrow`, `data-side`. Floating layer arrow.

**ContentStatic** (not wrapped): non-positioned version with `forceMount`, `dir`, `trapFocus`, and the same Escape and outside handlers.

**Portal**: `to` (`document.body`), `disabled` (`false`), `children`.

Methods: none exposed. `createTether` (Bits) connects detached triggers via `tether`.

## Recipes

**Provider once for the app**

```svelte
<!-- +layout.svelte -->
<script lang="ts">
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';

  let { children } = $props();
</script>

<Tooltip.Provider delayDuration={500} skipDelayDuration={200}>
  {@render children()}
</Tooltip.Provider>
```

**Icon button with label (child snippet)**

```svelte
<Tooltip.Root>
  <Tooltip.Trigger>
    {#snippet child({ props })}
      <Button {...props} size="icon" variant="ghost" aria-label="Delete">X</Button>
    {/snippet}
  </Tooltip.Trigger>
  <Tooltip.Content color="black">Delete item</Tooltip.Content>
</Tooltip.Root>
```

**Controlled open**

```svelte
<script lang="ts">
  let open = $state(false);
</script>

<Tooltip.Root bind:open>
  <Tooltip.Trigger>Hover</Tooltip.Trigger>
  <Tooltip.Content color="black">Text</Tooltip.Content>
</Tooltip.Root>
```

**Position and offset**

```svelte
<Tooltip.Content color="black" side="right" align="start" sideOffset={8}>Right side</Tooltip.Content>
```

**Keyboard-only opening** — `<Tooltip.Provider ignoreNonKeyboardFocus>`.

**Keep open while clicking the trigger** — `<Tooltip.Provider disableCloseOnTriggerClick>`.

**Disable one trigger**

```svelte
<Tooltip.Trigger disabled>Locked</Tooltip.Trigger>
```

**Extra arrow classes** — `arrowClasses` adds classes to the arrow's inner square; use a utility your theme defines (the arrow already takes `data-color`, so the surface color applies by default).

```svelte
<Tooltip.Content color="blue" arrowClasses="shadow-none">Blue hint</Tooltip.Content>
```

**Controlled active trigger** — bind `open` and `triggerId` on the Root together with a `tether` (the wrapper forwards both through `restProps`).

```svelte
<script lang="ts">
  import { Tooltip as TooltipPrimitive } from 'bits-ui';

  const setupTether = TooltipPrimitive.createTether<{ title: string }>();
  let open = $state(false);
  let triggerId = $state<string | null>(null);
</script>

<Tooltip.Root tether={setupTether} bind:open bind:triggerId>
  {#snippet children({ payload })}
    <Tooltip.Portal>
      <Tooltip.Content color="black">{payload?.title ?? ''}</Tooltip.Content>
    </Tooltip.Portal>
  {/snippet}
</Tooltip.Root>
```

Triggers join the tether with `<Tooltip.Trigger tether={setupTether} payload={{ title: 'Members' }} id="setup-members">`. Set `triggerId` to the trigger's `id` and `open = true` to show a tip from code.

**Detached triggers (one tooltip for many buttons)** — same pattern without `bind:open`. Note that `Tooltip.Content` with `payload` must sit inside `Tooltip.Portal` in the Root snippet.

**Hover-only tips on touch** — not supported. Touch does not open tooltips; use `popover` for touch-triggered info.

## Styling and theming

- `color` (Content) sets `data-color` on the content and arrow. `neoretro-clr` and `neoretro-border` read theme variables. Do not override with `class`.
- `noShadow` removes the shadow.
- Corners: `rounded`. Padding: `px-3 py-1.5`. Text: `text-sm`.
- The arrow inner square uses `border-border` (border color) and `border-r-2 border-b-2`; use `arrowClasses` for extras only.
- Trigger: `neoretro-focus` for focus-visible.
- Animation: `neoretro-animate` (zoom-in-95 / zoom-out-95, duration 200) plus `data-[side]` slide classes.
- CSS variables: `--bits-tooltip-content-transform-origin`, `--bits-tooltip-content-available-height`, `--bits-tooltip-anchor-width`, `--bits-tooltip-anchor-height`.
- `class` on Content and Trigger: layout only.

## Accessibility and keyboard

- Trigger: `aria-describedby` points at the content while open. The tooltip text is available to screen readers only while open. For icon-only triggers, you must still give the trigger an accessible name (`aria-label`); a tooltip is not a name.
- Content: no `role` is set by the wrapper; the text is read through `aria-describedby`.
- Focus opens the tooltip (immediately, unless `ignoreNonKeyboardFocus`); blur closes it. Escape closes (`escapeKeydownBehavior`). Click and pointerdown close it unless `disableCloseOnTriggerClick`.
- Tooltips do not take focus (`onOpenAutoFocus` is `preventDefault`).
- The user must supply: an accessible name for the trigger, short plain text (no interactive controls), and `disabled` triggers that still explain why (use a different pattern if the reason matters).

## Pitfalls

- `Tooltip.Provider` is required. `Tooltip.Root` reads the provider context on creation; without an ancestor provider it fails.
- `Content` `child` (wrapper): the wrapper does not destructure `child`, so `child` goes into `restProps` and Bits renders your `child` instead of its default content. That drops the text `children` and the wrapper's arrow. Use the default markup, or include your own arrow and children in the snippet.
- `skipDelayDuration` belongs on the Provider, not on Root (Root does not accept it).
- `Content.preventScroll` is not settable: it is omitted from the Content type and forced to `false`.
- Tooltips are for hover and focus only. Touch does not open them, so do not put required information only in a tooltip.
- `Tooltip.createTether` is a Bits export (`bits-ui`), not re-exported by this wrapper's `index.ts`. Import it from `bits-ui` when using tethers.
- `child` on `Tooltip.Content` is a floating-content child: use the two-level `wrapperProps` / `props` structure and keep the arrow in your markup if you still want it.
- `Tooltip.Trigger` `class` is merged with `neoretro-focus`; passing `neoretro-focus` again is harmless.
- `disableCloseOnTriggerClick` on Root overrides the Provider only when set (undefined falls back to provider).
- A disabled trigger ignores hover and focus and closes an open tooltip.
- Tooltips should not contain links or buttons; users cannot reach content that closes on pointer leave (`disableHoverableContent` default `false` keeps it open while moving into it, but this is a hover-only path).
- Differences from shadcn-svelte: the Provider is required in this wrapper (shadcn's is too); `color` is required on Content; the arrow is built in and styled with `arrowClasses`; `Arrow` is not exported.

## Playground spec

```json
{
  "component": "tooltip",
  "events": [
    { "name": "onOpenChange", "part": "Tooltip.Root", "signature": "(open: boolean) => void" },
    { "name": "onOpenChangeComplete", "part": "Tooltip.Root", "signature": "(open: boolean) => void" },
    { "name": "onInteractOutside", "part": "Tooltip.Content", "signature": "(event: PointerEvent) => void" },
    { "name": "onEscapeKeydown", "part": "Tooltip.Content", "signature": "(event: KeyboardEvent) => void" }
  ],
  "parts": [
    {
      "part": "Tooltip.Provider",
      "props": [
        {
          "name": "delayDuration",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 2000,
          "step": 50,
          "default": 700,
          "required": false,
          "bindable": false,
          "description": "Hover delay before opening, ms."
        },
        {
          "name": "skipDelayDuration",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 2000,
          "step": 50,
          "default": 300,
          "required": false,
          "bindable": false,
          "description": "Window for instant open after closing, ms."
        },
        {
          "name": "disableHoverableContent",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Close when leaving the trigger even toward the content."
        },
        {
          "name": "disableCloseOnTriggerClick",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Keep open when the trigger is clicked."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable all tooltips under this provider."
        },
        {
          "name": "ignoreNonKeyboardFocus",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Mouse focus does not open."
        }
      ]
    },
    {
      "part": "Tooltip.Root",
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
          "name": "delayDuration",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 2000,
          "step": 50,
          "default": 700,
          "required": false,
          "bindable": false,
          "description": "Overrides provider delay."
        },
        {
          "name": "disableHoverableContent",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Close as the pointer moves toward the content."
        },
        {
          "name": "disableCloseOnTriggerClick",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Keep open when the trigger is pressed."
        },
        {
          "name": "ignoreNonKeyboardFocus",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Focus that is not keyboard focus does not open it."
        }
      ]
    },
    {
      "part": "Tooltip.Trigger",
      "props": [
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable this trigger."
        }
      ]
    },
    {
      "part": "Tooltip.Content",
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
          "default": "top",
          "required": false,
          "bindable": false,
          "description": "Side of the trigger."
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
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Gap from trigger, px."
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
          "name": "arrowClasses",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Extra classes on the arrow square."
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
          "name": "collisionPadding",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 32,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Viewport edge padding for collisions, px."
        },
        {
          "name": "avoidCollisions",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Flip and shift to stay in view."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": { "Tooltip.Provider": { "delayDuration": 700 }, "Tooltip.Content": { "color": "black" } }
    },
    {
      "name": "fast",
      "props": {
        "Tooltip.Provider": { "delayDuration": 150, "skipDelayDuration": 100 },
        "Tooltip.Content": { "color": "black", "side": "right" }
      }
    }
  ],
  "slots": [
    { "name": "children", "part": "Tooltip.Trigger", "sample": "Hover me" },
    { "name": "children", "part": "Tooltip.Content", "sample": "Tooltip text" }
  ]
}
```
