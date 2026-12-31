---
name: collapsible
title: Collapsible
type: ui
category: layout
import: '#lib/components/ui/collapsible/index.js'
source: src/lib/registry/ui/collapsible/
underlying: [bits-ui@2.24.4 Collapsible]
---

# Collapsible

## Overview

A single region that shows or hides its content when a trigger is pressed. Use it for "show more" blocks, optional detail panels, or a list whose first items stay visible while the rest is hidden.

Use `Accordion` when there are several sibling panels that should behave as a group (with single or multiple open state). Use `Tabs` when the user switches between mutually exclusive panels.

## Install

`bun x shadcn-svelte@latest add collapsible`

No registry dependencies. No extra npm packages beyond `bits-ui`.

## Quick start

```svelte
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
</script>

<Collapsible.Root>
  <Collapsible.Trigger>
    {#snippet child({ props })}
      <Button {...props} color="cyan">Toggle details</Button>
    {/snippet}
  </Collapsible.Trigger>
  <Collapsible.Content class="pt-2">
    <p class="text-sm">Hidden details.</p>
  </Collapsible.Content>
</Collapsible.Root>
```

`Collapsible.Root` has no required props. The `child` snippet on `Trigger` avoids a `<button>` wrapping another `<button>` (see Pitfalls).

## Anatomy

```
Collapsible.Root      (div, data-collapsible-root, data-state)
├─ Collapsible.Trigger   (button by default; or your element via child)
└─ Collapsible.Content   (div, data-collapsible-content, hidden when closed)
```

| part    | export names                    | renders                                                 | required? |
| ------- | ------------------------------- | ------------------------------------------------------- | --------- |
| Root    | `Root`, `Collapsible`           | `div`                                                   | no        |
| Trigger | `Trigger`, `CollapsibleTrigger` | `button type="button"` (default) or the `child` element | no        |
| Content | `Content`, `CollapsibleContent` | `div`                                                   | no        |

`index.ts` exports `Root`, `Content`, `Trigger` and the aliases `Collapsible`, `CollapsibleContent`, `CollapsibleTrigger`. No non-component exports.

## Neo-Retro API

### Collapsible.Root

| prop                   | type                      | default   | required | bindable | what it does                                                                         |
| ---------------------- | ------------------------- | --------- | -------- | -------- | ------------------------------------------------------------------------------------ |
| `open`                 | `boolean`                 | `false`   | no       | yes      | Shown when true. Bound by the wrapper with `bind:open`.                              |
| `ref`                  | `HTMLDivElement \| null`  | `null`    | no       | yes      | Root element.                                                                        |
| `disabled`             | `boolean`                 | `false`   | no       | no       | Blocks toggling. Passed through to bits.                                             |
| `onOpenChange`         | `(open: boolean) => void` | `noop`    | no       | no       | Fired on user-initiated change (bits does not call it when you set `open` yourself). |
| `onOpenChangeComplete` | `(open: boolean) => void` | `noop`    | no       | no       | Fired after the change and its animation end.                                        |
| `id`                   | `string`                  | generated | no       | no       | Root id.                                                                             |
| `children`             | `Snippet`                 | none      | no       | no       | Content of the root.                                                                 |
| `child`                | `Snippet<[{ props }]>`    | none      | no       | no       | Render delegation for the root element.                                              |

Data attributes set: `data-slot="collapsible"` (wrapper), `data-state` (`open`/`closed`), `data-disabled` when disabled, `data-collapsible-root`.

Non-component exports: none.

### Collapsible.Trigger

| prop       | type                        | default                                                                                          | required | bindable | what it does                                                                                                                                                                                                                        |
| ---------- | --------------------------- | ------------------------------------------------------------------------------------------------ | -------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tabindex` | `number`                    | `-1` when `child` is not set and the trigger contains a focusable element; `undefined` otherwise | no       | no       | Wrapper override; a `tabindex` you pass wins. With no `child`, a trigger that wraps focusable content gets `tabindex=-1`, so that content is the tab stop. A trigger with no focusable content keeps the `button` in the tab order. |
| `child`    | `Snippet<[{ props }]>`      | none                                                                                             | no       | no       | Your element receives the trigger props (id, aria-controls, aria-expanded, data-state, onclick, onkeydown).                                                                                                                         |
| `ref`      | `HTMLButtonElement \| null` | `null`                                                                                           | no       | yes      | Element reference.                                                                                                                                                                                                                  |
| `children` | `Snippet`                   | none                                                                                             | no       | no       | Content inside the default `button`.                                                                                                                                                                                                |
| `disabled` | `boolean`                   | `false` (bits)                                                                                   | no       | no       | Forwarded through `restProps`.                                                                                                                                                                                                      |

Sets `data-slot="collapsible-trigger"`.

### Collapsible.Content

| prop               | type                         | default | required | bindable | what it does                                                                                       |
| ------------------ | ---------------------------- | ------- | -------- | -------- | -------------------------------------------------------------------------------------------------- |
| `forceMount`       | `boolean`                    | `false` | no       | no       | Keep the content in the DOM while closed. Needed for Svelte transitions or JS animation libraries. |
| `hiddenUntilFound` | `boolean`                    | `false` | no       | no       | Uses `hidden="until-found"` so browser find can expand it.                                         |
| `ref`              | `HTMLDivElement \| null`     | `null`  | no       | yes      | Element reference.                                                                                 |
| `children`         | `Snippet`                    | none    | no       | no       | Body.                                                                                              |
| `child`            | `Snippet<[{ open, props }]>` | none    | no       | no       | Render delegation.                                                                                 |

Sets `data-slot="collapsible-content"`. Classes: `data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down overflow-hidden` plus caller `class`.

## Underlying API (bits-ui 2.24.4 Collapsible)

### Root

| prop                   | type             | default   | bindable | wrapper                                 |
| ---------------------- | ---------------- | --------- | -------- | --------------------------------------- |
| `open`                 | `boolean`        | `false`   | yes      | Bound with `bind:open`.                 |
| `onOpenChange`         | `(open) => void` | `noop`    | no       | Passed through.                         |
| `onOpenChangeComplete` | `(open) => void` | `noop`    | no       | Passed through.                         |
| `disabled`             | `boolean`        | `false`   | no       | Passed through.                         |
| `id`                   | `string`         | generated | no       | Passed through.                         |
| `ref`                  | `HTMLDivElement` | `null`    | yes      | Bound.                                  |
| `child` / `children`   | snippets         | none      | no       | Passed through. Snippet props: `props`. |

Data attributes: `data-state`, `data-disabled`, `data-collapsible-root`.

### Trigger

| prop                 | type                | default   | bindable | wrapper         |
| -------------------- | ------------------- | --------- | -------- | --------------- |
| `disabled`           | `boolean`           | `false`   | no       | Passed through. |
| `id`                 | `string`            | generated | no       | Passed through. |
| `ref`                | `HTMLButtonElement` | `null`    | yes      | Bound.          |
| `child` / `children` | snippets            | none      | no       | Passed through. |

Renders `button` with `type="button"`, `disabled`, `aria-controls` (set to the content id), `aria-expanded`, `data-state`, `data-disabled`, `data-collapsible-trigger`. Handlers: `onclick`, `onkeydown` (Enter and Space toggle).

### Content

| prop                             | type      | default | notes                    |
| -------------------------------- | --------- | ------- | ------------------------ |
| `forceMount`                     | `boolean` | `false` | Renders when `forceMount |     | root.open`. |
| `hiddenUntilFound`               | `boolean` | `false` |                          |
| `id`, `ref`, `child`, `children` |           |         |                          |

Child snippet args: `{ open: boolean, props }`. Attributes: `hidden` (`true`, `"until-found"` or undefined), `data-state`, `data-disabled`, `data-starting-style`, `data-ending-style`, `style` with `--bits-collapsible-content-height` and `--bits-collapsible-content-width`, `data-collapsible-content`.

## Recipes

**Controlled open state**

```svelte
<script lang="ts">
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';

  let open = $state(false);
</script>

<Collapsible.Root bind:open>
  <Collapsible.Trigger>...</Collapsible.Trigger>
  <Collapsible.Content>...</Collapsible.Content>
</Collapsible.Root>
```

**Start open**

```svelte
<Collapsible.Root open>...</Collapsible.Root>
```

**React to changes**

```svelte
<Collapsible.Root onOpenChange={(o) => console.log('open', o)} onOpenChangeComplete={(o) => console.log('settled', o)}>
```

**Trigger that is a styled button (recommended)**

```svelte
<Collapsible.Trigger>
  {#snippet child({ props })}
    <Button {...props} color="red">More</Button>
  {/snippet}
</Collapsible.Trigger>
```

**Keep content mounted (e.g. for a transition library)**

```svelte
<Collapsible.Content forceMount>
  {#snippet child({ props, open })}
    {#if open}
      <div {...props} transition:slide={{ duration: 200 }}>...</div>
    {/if}
  {/snippet}
</Collapsible.Content>
```

`forceMount` keeps the element in the DOM and removes the `hidden` attribute while closed, so the `{#if open}` block (or CSS) is what hides it. Without `child`, a `forceMount` content stays visible when closed.

**Find-in-page can expand the content**

```svelte
<Collapsible.Content hiddenUntilFound>...</Collapsible.Content>
```

**Disabled**

```svelte
<Collapsible.Root disabled>...</Collapsible.Root>
```

## Styling and theming

- The wrapper sets no colors. `Collapsible.Trigger` has no color prop. When you render a themed element through `child`, set its color there (for example `Button`'s `color`). Use `class` on Root, Trigger and Content for layout only.
- `neoretro-border` / `neoretro-shadow` are not applied by the wrapper; apply them on your own elements.
- Animation: `animate-collapsible-up` / `animate-collapsible-down` come from `tw-animate-css`. Bits sets `--bits-collapsible-content-height` and `--bits-collapsible-content-width` for height/width animations.
- Use `class` on `Content` for padding (`pt-2`). Put borders on an element inside it, with `neoretro-border`.

## Accessibility and keyboard

- Trigger is a `button` with `aria-expanded` and `aria-controls` pointing at the content id (bits). With `child`, your element gets the same attributes.
- Keys: Enter and Space toggle the trigger.
- Default trigger with plain text (no `child`, no focusable content): the button is in the tab order, so Tab reaches it and Enter or Space toggles it. If the trigger wraps focusable content, the wrapper sets `tabindex=-1` on the button so that content is the tab stop.
- Consumer must supply: a visible label for the trigger, and for a `child` trigger, a focusable element.

## Pitfalls

- Nested interactive content: with no `child`, the wrapper renders a `<button>` around `children`. If you put a `Button` inside, you get a `<button>` inside a `<button>`, which is invalid HTML. Use the `child` snippet instead.
- Tab stop depends on the content: without `child`, the wrapper sets `tabindex=-1` on the button only when it contains a focusable element, so that element is the tab stop. With `child`, the wrapper sets `tabindex` to `undefined`, so your element is the tab stop. A `tabindex` you pass overrides both.
- `onOpenChange` is not called when you set `open` in code; it is called only for user toggles.
- Differences from shadcn-svelte: the wrapper adds `tabindex` logic and does not add color props.

## Playground spec

```json
{
  "component": "collapsible",
  "events": [
    { "name": "onOpenChange", "part": "Collapsible.Root", "signature": "(open: boolean) => void" },
    { "name": "onOpenChangeComplete", "part": "Collapsible.Root", "signature": "(open: boolean) => void" }
  ],
  "parts": [
    {
      "part": "Collapsible.Root",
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
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Block toggling."
        }
      ]
    },
    {
      "part": "Collapsible.Trigger",
      "props": [
        {
          "name": "tabindex",
          "type": "number",
          "control": "number",
          "min": -1,
          "max": 0,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Wrapper default is -1 without child when the trigger contains a focusable element; otherwise unset."
        }
      ]
    },
    {
      "part": "Collapsible.Content",
      "props": [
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
          "name": "hiddenUntilFound",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Use hidden=until-found."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "Collapsible.Root": { "open": false } } },
    { "name": "open", "props": { "Collapsible.Root": { "open": true } } }
  ],
  "slots": [
    { "name": "children", "part": "Collapsible.Trigger", "sample": "Toggle content" },
    { "name": "children", "part": "Collapsible.Content", "sample": "Hidden content." }
  ]
}
```
