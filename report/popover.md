---
name: popover
title: Popover
type: ui
category: overlays
import: '#lib/components/ui/popover/index.js'
source: src/lib/registry/ui/popover/
underlying: [bits-ui@2.24.4 Popover]
---

# Popover

## Overview

A floating panel anchored to a trigger button. It opens on click (or on hover when enabled), is positioned by Floating UI, traps focus while open, and closes on Escape or outside click. The Neo-Retro wrapper adds the retro border, shadow, color system and a header/title/description layout.

Use it for small interactive panels: filters, a color picker, a short form, extra details. Use `hover-card` for read-only previews on hover, `dialog` for modal tasks that need the whole screen, `dropdown-menu` for action lists, and `tooltip` for one-line hints.

## Install

```sh
bun x shadcn-svelte@latest add popover
```

Registry dependencies: none. npm dependencies: `bits-ui` (via registry).

## Quick start

```svelte
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="outline">Open</Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content color="white" class="w-80">
    <Popover.Header>
      <Popover.Title>Dimensions</Popover.Title>
      <Popover.Description>Set the width of the canvas.</Popover.Description>
    </Popover.Header>
    <p class="mt-3 text-sm">Panel body</p>
  </Popover.Content>
</Popover.Root>
```

`color` is the only required prop on `Popover.Content`. `Popover.Root` needs no props.

## Anatomy

```
Popover.Root               (no DOM; provides context)
├── Popover.Trigger        <button aria-haspopup="dialog">
└── Popover.Content        <div role="dialog">  (portalled, positioned)
    ├── Popover.Header     <div>
    │   ├── Popover.Title       <div>
    │   └── Popover.Description <div>
    ├── your body
    └── Popover.Close      <button type="button">
Popover.Portal             (wraps Content to teleport it; Content already includes a Portal)
```

| Part        | Export names (index.ts)             | Renders                                                       | Required? |
| ----------- | ----------------------------------- | ------------------------------------------------------------- | --------- |
| Root        | `Root`, `Popover`                   | no element (context; `FloatingLayer`)                         | no        |
| Trigger     | `Trigger`, `PopoverTrigger`         | `<button>` (or `child`)                                       | no        |
| Content     | `Content`, `PopoverContent`         | `<div role="dialog">` inside a Portal, plus a wrapper `<div>` | `color`   |
| Portal      | `Portal`, `PopoverPortal`           | teleport (no own DOM)                                         | no        |
| Close       | `Close`, `PopoverClose`             | `<button type="button">`                                      | no        |
| Header      | `Header`, `PopoverHeader`           | `<div>`                                                       | no        |
| Title       | `Title`, `PopoverTitle`             | `<div>` (not a heading element)                               | no        |
| Description | `Description`, `PopoverDescription` | `<div>`                                                       | no        |

Not exported by the wrapper: Bits `Popover.ContentStatic`, `Popover.Overlay`, `Popover.Arrow`. Non-component exports: none (`index.ts` exports only the eight parts and their `Popover*` aliases).

## Neo-Retro API

### Root

| prop                   | type                      | default       | required | bindable | what it does                          |
| ---------------------- | ------------------------- | ------------- | -------- | -------- | ------------------------------------- |
| `open`                 | `boolean`                 | `false`       | no       | yes      | Open state. Bind for controlled use.  |
| `onOpenChange`         | `(open: boolean) => void` | `noop` (Bits) | no       | no       | Fires on every open/close.            |
| `onOpenChangeComplete` | `(open: boolean) => void` | `noop` (Bits) | no       | no       | Fires after the open/close animation. |
| `children`             | snippet                   | none          | no       | no       | Trigger and Content.                  |

The wrapper destructures only `open` and spreads the rest to Bits `Popover.Root`.

### Trigger

The wrapper declares only `ref`. Everything else is a Bits prop passed through.

| prop          | type                              | default    | required | bindable | what it does                                                               |
| ------------- | --------------------------------- | ---------- | -------- | -------- | -------------------------------------------------------------------------- |
| `ref`         | `HTMLButtonElement \| null`       | `null`     | no       | yes      | The button.                                                                |
| `openOnHover` | `boolean`                         | `false`    | no       | no       | Opens on pointer enter after `openDelay`; closes on leave with grace area. |
| `openDelay`   | `number`                          | `700`      | no       | no       | ms before hover opens. Only with `openOnHover`.                            |
| `closeDelay`  | `number`                          | `300`      | no       | no       | ms before hover closes. Only with `openOnHover`.                           |
| `disabled`    | `boolean`                         | `false`    | no       | no       | Disables the button and blocks opening.                                    |
| `type`        | `'button' \| 'submit' \| 'reset'` | `'button'` | no       | no       | Set by the wrapper.                                                        |
| `id`          | `string`                          | generated  | no       | no       | Trigger id.                                                                |
| `child`       | snippet `({ props })`             | none       | no       | no       | Replaces the `<button>`. Spread `props` onto your element (see Recipes).   |
| `children`    | snippet                           | none       | no       | no       | Button content.                                                            |

Attributes Bits sets: `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls` (content id, only while open), `data-state`, `data-popover-trigger`, `disabled`.

### Content

| prop                | type                                      | default                               | required | bindable | what it does                                                                        |
| ------------------- | ----------------------------------------- | ------------------------------------- | -------- | -------- | ----------------------------------------------------------------------------------- |
| `color`             | `Color`                                   | none                                  | yes      | no       | Surface color. Sets `data-color`.                                                   |
| `noShadow`          | `boolean`                                 | `false`                               | no       | no       | Removes `neoretro-shadow`.                                                          |
| `sideOffset`        | `number`                                  | `4`                                   | no       | no       | Gap between trigger and panel, px (wrapper default; Bits default is 0).             |
| `align`             | `'start' \| 'center' \| 'end'`            | `'center'`                            | no       | no       | Alignment on the trigger edge.                                                      |
| `portalProps`       | `PortalProps`                             | none                                  | no       | no       | Forwarded to `Popover.Portal` (`to`, `disabled`).                                   |
| `side`              | `'top' \| 'bottom' \| 'left' \| 'right'`  | `'bottom'` (Bits, not set by wrapper) | no       | no       | Preferred side; flipped on collision.                                               |
| `forceMount`        | `boolean`                                 | `false`                               | no       | no       | Keeps the panel mounted while closed; you control visibility with `data-state`.     |
| `trapFocus`         | `boolean`                                 | `true`                                | no       | no       | Focus trap. Automatically disabled while open via hover before the user interacts.  |
| `preventScroll`     | `boolean`                                 | `false`                               | no       | no       | Prevents page scroll while open.                                                    |
| `customAnchor`      | `string \| HTMLElement \| null`           | `null`                                | no       | no       | Anchor other than the trigger; clicks in it do not close the panel.                 |
| `onOpenAutoFocus`   | `(e: Event) => void`                      | `noop`                                | no       | no       | Called on open focus. Call `e.preventDefault()` to skip focusing the first element. |
| `onCloseAutoFocus`  | `(e: Event) => void`                      | `noop`                                | no       | no       | Called when focus returns on close.                                                 |
| `onEscapeKeydown`   | `(e: KeyboardEvent) => void`              | `noop`                                | no       | no       | Escape handler; `preventDefault` keeps it open.                                     |
| `onInteractOutside` | `(e: PointerEvent) => void`               | `noop`                                | no       | no       | Outside pointer handler; `preventDefault` keeps it open.                            |
| `ref`               | `HTMLDivElement \| null`                  | `null`                                | no       | yes      | The content element (inside the wrapper div).                                       |
| `id`                | `string`                                  | generated                             | no       | no       | Content id (referenced by trigger `aria-controls`).                                 |
| `child`             | snippet `({ props, wrapperProps, open })` | none                                  | no       | no       | Replaces the content element. Spread `props` and `wrapperProps` yourself.           |
| `children`          | snippet                                   | none                                  | no       | no       | Panel body.                                                                         |

Class merged on the content: `mt-0.5 w-72 rounded neoretro-border neoretro-clr p-4`, slide-in per side (`data-[side=*]`), `neoretro-animate`, `z-50 origin-(--bits-popover-content-transform-origin) outline-none`, plus `neoretro-shadow` unless `noShadow`. The wrapper `<div>` (positioning) is set by Bits; do not style it.

Attributes: `data-slot="popover-content"`, `data-color`, Bits `role="dialog"`, `data-state`, `data-popover-content`, `tabindex="-1"`.

### Portal

Passes all props to Bits `Popover.Portal`: `to` (`Element | string`, default `document.body`), `disabled` (default `false`), `children`. Content already renders its own Portal (through `portalProps`); add a separate `Portal` only for custom teleport needs.

### Close

Props: `ref`, `id`, `child`, `children`, all other button attributes. Bits renders `<button type="button" data-popover-close>` and closes the popover on click and Enter/Space. No color.

### Header, Title, Description

All three are plain `<div>`s with `WithElementRef<HTMLAttributes<HTMLDivElement>>` (`ref`, `class`, `children`, plus `div` attributes).

- `Header`: class `gap-1 text-sm flex flex-col`.
- `Title`: class `text-lg font-bold tracking-tight`. Renders `<div>`, not a heading element. Use `class` for weight; use your own element if you need a real heading.
- `Description`: class `text-sm`.

## Underlying API (bits-ui 2.24.4 Popover)

Bits parts: Root, Trigger, Content, ContentStatic, Overlay, Close, Arrow, Portal. Wrapper exposes Root, Trigger, Content, Portal, Close, plus Neo-Retro Header, Title and Description. ContentStatic, Overlay and Arrow are not wrapped.

**Root**: `open` (bindable, `false`), `onOpenChange`, `onOpenChangeComplete`, `children`. Provides `PopoverRootState` and a `FloatingLayer`.

**Trigger**

- `openOnHover` (default `false`), `openDelay` (default `700`), `closeDelay` (default `300`), `disabled` (default `false`), `type` (`'button'`), `id`, `ref` (bindable), `child` (`{ props }`), `children`.
- Event handlers set: `onclick` (toggle; focuses the trigger first if nothing is focused), `onkeydown` (Enter or Space toggles, `preventDefault`), `onpointerenter` / `onpointerleave` (hover logic; touch ignored).
- Attributes: `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls` (only while open), `data-state`, `data-popover-trigger`, `disabled`.

**Content**

- Props: `side` (`'bottom'`), `sideOffset` (`0`; wrapper: `4`), `align` (`'center'`), `alignOffset` (`0`), `arrowPadding` (`0`), `avoidCollisions` (`true`), `collisionBoundary` (`undefined`), `collisionPadding` (`0`; wrapper: `8`), `sticky` (`'partial'`), `hideWhenDetached` (`false`), `updatePositionStrategy` (`'optimized'`), `strategy` (`'fixed'`), `preventScroll` (`false`), `customAnchor` (`null`), `trapFocus` (`true`), `preventOverflowTextSelection` (`true`), `forceMount` (`false`), `dir` (`'ltr'`), `interactOutsideBehavior` and `escapeKeydownBehavior` (`'close'`), `onInteractOutside`, `onFocusOutside`, `onEscapeKeydown`, `onOpenAutoFocus`, `onCloseAutoFocus`, `ref`, `id`, `child` (`{ wrapperProps, props, open }`), `children`.
- Behavior: `role="dialog"` (overridable), `tabindex="-1"`, `data-state`, transition attributes, `style` `pointer-events: auto; contain: layout style`. `onInteractOutside` closes unless the pointer is on the trigger or inside `customAnchor`. Escape closes. Focus trap is off while the popover is open via hover and the user has not interacted.
- CSS variables: `--bits-popover-content-transform-origin`, `--bits-popover-content-available-width`, `--bits-popover-content-available-height`, `--bits-popover-anchor-width`, `--bits-popover-anchor-height`.
- Hover-open grace area: `SafePolygon` closes the hover-opened panel when the pointer leaves the trigger/content path without interaction.

**Close**: `ref`, `id`, `child`, `children`. Attributes `data-popover-close`, `type="button"`. Click, Enter and Space close.

**Portal**: `to` (`document.body`), `disabled` (`false`), `children`.

**Not wrapped**

- `ContentStatic`: same behavior without Floating UI positioning; props include `trapFocus`, `preventScroll` (`false`), `forceMount`, `dir`.
- `Overlay`: `forceMount`, `ref`, `child`; attributes `data-popover-overlay`, `data-state`, and `pointer-events: auto`.
- `Arrow`: `width` (`8`), `height` (`8`), `ref`, `child`; attribute `data-popover-arrow`. Not exported by the wrapper.

Methods: none exposed on the root.

## Recipes

**Controlled open state**

```svelte
<script lang="ts">
  import * as Popover from '#lib/components/ui/popover/index.js';

  let open = $state(false);
</script>

<Popover.Root bind:open>
  <Popover.Trigger>Toggle</Popover.Trigger>
  <Popover.Content color="white">
    <Popover.Close>Done</Popover.Close>
  </Popover.Content>
</Popover.Root>
```

**Trigger as another component (child snippet)**

```svelte
<Popover.Trigger>
  {#snippet child({ props })}
    <Button {...props} variant="outline">Filters</Button>
  {/snippet}
</Popover.Trigger>
```

**Hover to open with delays**

```svelte
<Popover.Trigger openOnHover openDelay={300} closeDelay={150}>Hover me</Popover.Trigger>
```

**Keep focus out of the first field** (for example a read-only details panel)

```svelte
<Popover.Content color="white" onOpenAutoFocus={(e) => e.preventDefault()}>...</Popover.Content>
```

**Keep open on outside click inside another element**

```svelte
<Popover.Content color="white" customAnchor="#toolbar">...</Popover.Content>
```

**Prevent Escape from closing** (for example while a save is pending)

```svelte
<Popover.Content
  color="white"
  onEscapeKeydown={(e) => {
    if (saving) e.preventDefault();
  }}
>
  ...
</Popover.Content>
```

**Full custom panel markup (child snippet)**

```svelte
<Popover.Content color="white">
  {#snippet child({ props, wrapperProps, open })}
    <div {...wrapperProps}>
      <section {...props} class={[props.class, 'w-96']}>
        {#if open}Panel{/if}
      </section>
    </div>
  {/snippet}
</Popover.Content>
```

Note: with `child`, the wrapper's own class merge does not run; put Neo-Retro classes on your element yourself.

**Form inside a popover with close button**

```svelte
<Popover.Content color="white">
  <Popover.Header>
    <Popover.Title>Edit</Popover.Title>
  </Popover.Header>
  <form>...</form>
  <Popover.Close>Cancel</Popover.Close>
</Popover.Content>
```

**Alignment and offset**

```svelte
<Popover.Content color="white" side="top" align="start" sideOffset={8}>...</Popover.Content>
```

**Backdrop** — the wrapper does not export `Popover.Overlay`. The Bits overlay (props `forceMount`, `ref`, `child`; `data-popover-overlay`) can be imported from `bits-ui` directly and placed in a `Popover.Portal` next to the content,.

**Lock page scroll** — `<Popover.Content color="white" preventScroll={true}>` (Bits Content prop, passed through).

**Stop flip and shift** — `<Popover.Content color="white" avoidCollisions={false}>`. To keep edges clear without disabling collision handling, raise `collisionPadding` (the wrapper already uses `8`) or set `collisionBoundary={element}`.

**Transition with forceMount** (Bits transitions pattern; the wrapper forwards `forceMount` and `child`)

```svelte
<script lang="ts">
  import { fly } from 'svelte/transition';
</script>

<Popover.Content color="white" forceMount>
  {#snippet child({ wrapperProps, props, open })}
    {#if open}
      <div {...wrapperProps}>
        <div
          {...props}
          data-color="white"
          class="w-72 rounded neoretro-border neoretro-clr neoretro-shadow p-4"
          transition:fly={{ y: 8, duration: 180 }}
        >
          Panel body
        </div>
      </div>
    {/if}
  {/snippet}
</Popover.Content>
```

Because `child` replaces the default markup, the wrapper's classes are not applied, so the Neo-Retro classes are repeated on the inner element (see the note under "Full custom panel markup").

**Portal into another element** — `<Popover.Content color="white" portalProps={{ to: '#dialog-root' }}>`.

**Ignore outside clicks** — `<Popover.Content color="white" interactOutsideBehavior="ignore">`.

## Styling and theming

- `color` (Content) sets `data-color`; `neoretro-clr` and `neoretro-border` use theme variables. Do not override with `class`.
- `noShadow` removes the shadow. Shadow is always on otherwise.
- Corners: `rounded` on the content.
- `class` on Content: layout only (`w-72` is the default width; override with `w-80`, etc.). Padding `p-4` is also default; `class="p-0"` overrides it.
- Animation: `neoretro-animate` (open zoom-in-95, close zoom-out-95, duration 200) plus per-side slide classes keyed on `data-side`.
- CSS variables: `--bits-popover-content-transform-origin`, `--bits-popover-content-available-height`, `--bits-popover-anchor-width`, `--bits-popover-anchor-height`.
- Focus ring: the Close button and any inputs you place get your own focus styles; the content itself has `outline-none`.

## Accessibility and keyboard

- Trigger: `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls` (set while open).
- Content: `role="dialog"`. Bits does not set `aria-labelledby` or `aria-describedby`; add them yourself (`aria-labelledby` pointing at the `Popover.Title` id, which you must set via `id`).
- Keys: Enter or Space on the trigger toggles; Escape closes (`escapeKeydownBehavior`); Tab moves focus inside the trap while open; clicking outside closes (`interactOutsideBehavior`). Enter and Space on `Popover.Close` close.
- Focus: on open the first tabbable element is focused (trap on). For hover-open without interaction, the trap and autofocus are skipped.
- The user must supply: a visible name for the trigger (text or `aria-label`), focus targets inside the panel, and an accessible name for the dialog when there is no title (`aria-label` on Content).

## Pitfalls

- `Popover.Title` renders a `<div>`, so it is not a heading to assistive tech. Add `role="heading" aria-level="2"` or use `child`-style markup if you need a heading.
- `Popover.Title` and `Popover.Description` are not linked to the dialog automatically.
- `side` is not set by the wrapper, so Bits' default `'bottom'` applies .
- `sideOffset` default differs: wrapper `4`, Bits `0`. The wrapper value wins.
- `collisionPadding` default differs: wrapper `8`, Bits `0`. The wrapper value wins.
- `preventScroll` is `false` by default in both the wrapper (not set) and Bits.
- With `openOnHover`, focus trap and autofocus are disabled until the user interacts. Keyboard users can still open it with Enter or Space.
- With `child`, the wrapper's `class` merge is skipped; your element must carry the Neo-Retro classes if you want them.
- The Content `class` `mt-0.5` adds a small top margin; combine with your own `mt-*` carefully.
- Differences from shadcn-svelte: `color` is required on Content; `Header`, `Title` and `Description` are Neo-Retro additions with fixed classes; `Popover.Overlay`, `ContentStatic` and `Arrow` are not exported.
- `child` on `Popover.Content` is a floating-content child: it needs the two-level `wrapperProps` / `props` structure (see Recipes), and children outside the snippet are ignored.
- A custom `id` must be passed to the component, not set on the child element, or the trigger's `aria-controls` will not match.

## Playground spec

```json
{
  "component": "popover",
  "events": [
    { "name": "onOpenChange", "part": "Popover.Root", "signature": "(open: boolean) => void" },
    { "name": "onOpenChangeComplete", "part": "Popover.Root", "signature": "(open: boolean) => void" },
    { "name": "onInteractOutside", "part": "Popover.Content", "signature": "(event: PointerEvent) => void" },
    { "name": "onEscapeKeydown", "part": "Popover.Content", "signature": "(event: KeyboardEvent) => void" },
    { "name": "onOpenAutoFocus", "part": "Popover.Content", "signature": "(event: Event) => void" },
    { "name": "onCloseAutoFocus", "part": "Popover.Content", "signature": "(event: Event) => void" }
  ],
  "parts": [
    {
      "part": "Popover.Root",
      "props": [
        {
          "name": "open",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": true,
          "description": "Open state."
        }
      ]
    },
    {
      "part": "Popover.Trigger",
      "props": [
        {
          "name": "openOnHover",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Open on pointer hover."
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
          "description": "Hover open delay, ms."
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
          "description": "Hover close delay, ms."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable the trigger."
        }
      ]
    },
    {
      "part": "Popover.Content",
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
          "description": "Side of the trigger (Bits default, not set by the wrapper)."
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
          "name": "trapFocus",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Trap focus while open."
        },
        {
          "name": "preventScroll",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Prevent page scroll while open."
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
        },
        {
          "name": "escapeKeydownBehavior",
          "type": "'close' | 'ignore' | 'defer-otherwise-close' | 'defer-otherwise-ignore'",
          "control": "select",
          "options": ["close", "ignore", "defer-otherwise-close", "defer-otherwise-ignore"],
          "default": "close",
          "required": false,
          "bindable": false,
          "description": "What Escape does while open."
        }
      ]
    },
    {
      "part": "Popover.Header",
      "props": []
    },
    {
      "part": "Popover.Title",
      "props": []
    },
    {
      "part": "Popover.Description",
      "props": []
    }
  ],
  "presets": [
    { "name": "default", "props": { "Popover.Content": { "color": "white" } } },
    {
      "name": "hover",
      "props": { "Popover.Trigger": { "openOnHover": true, "openDelay": 300 }, "Popover.Content": { "color": "white" } }
    }
  ],
  "slots": [
    { "name": "children", "part": "Popover.Trigger", "sample": "Open" },
    { "name": "children", "part": "Popover.Content", "sample": "Panel body" },
    { "name": "children", "part": "Popover.Title", "sample": "Dimensions" },
    { "name": "children", "part": "Popover.Description", "sample": "Set the width." },
    { "name": "children", "part": "Popover.Close", "sample": "Done" }
  ]
}
```
