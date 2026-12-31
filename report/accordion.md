---
name: accordion
title: Accordion
type: ui
category: layout
import: '#lib/components/ui/accordion/index.js'
source: src/lib/registry/ui/accordion/
underlying: [bits-ui@2.24.4 Accordion]
---

# Accordion

## Overview

A vertically (or horizontally) stacked set of collapsible panels. Each item has a heading-level button (trigger) that opens or closes its panel (content). Use it for FAQs, grouped settings, or long forms split into sections.

Use `Collapsible` instead when there is a single show/hide region with no siblings. Use `Tabs` when the user switches between panels that replace one another rather than stacking.

## Install

`bun x shadcn-svelte@latest add accordion`

Registry dependencies: none. npm dependencies: `bits-ui`, plus `@lucide/svelte` (the trigger chevron).

## Quick start

```svelte
<script lang="ts">
  import * as Accordion from '#lib/components/ui/accordion/index.js';
</script>

<Accordion.Root type="single" triggerColor="cyan" contentColor="white">
  <Accordion.Item value="one">
    <Accordion.Trigger>What is it?</Accordion.Trigger>
    <Accordion.Content>A stacked set of panels.</Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="two">
    <Accordion.Trigger>Is it themed?</Accordion.Trigger>
    <Accordion.Content>Yes, through the color props.</Accordion.Content>
  </Accordion.Item>
</Accordion.Root>
```

Required on `Accordion.Root`: `type`, `triggerColor`, `contentColor`.

## Anatomy

```
Accordion.Root                 (div, role per bits: none, data-accordion-root)
└─ Accordion.Item              (div, one per panel)
   ├─ Accordion.Header         (div role="heading", aria-level, wraps the trigger)
   │  └─ Accordion.Trigger     (button, opens/closes, chevron icon appended)
   └─ Accordion.Content        (div, the panel body, wrapped in an inner div with the 2px divider and p-4)
```

| part    | export names                             | renders                                           | required?                                 |
| ------- | ---------------------------------------- | ------------------------------------------------- | ----------------------------------------- |
| Root    | `Root`, `Accordion`                      | `div` (bits `Accordion.Root`)                     | `type`, `triggerColor`, `contentColor`    |
| Item    | `Item`, `AccordionItem`                  | `div`                                             | no (`value` falls back to a generated id) |
| Header  | not exported (rendered inside `Trigger`) | `div role="heading"`                              | n/a                                       |
| Trigger | `Trigger`, `AccordionTrigger`            | `button type="button"` plus `ChevronDownIcon` svg | no                                        |
| Content | `Content`, `AccordionContent`            | `div` with an inner `div.neoretro-border-t.p-4`   | no                                        |

The package exports `Root`, `Content`, `Item`, `Trigger` and the aliases `Accordion`, `AccordionContent`, `AccordionItem`, `AccordionTrigger`. `Header` is not exported, so the heading wrapper cannot be changed from outside.

## Neo-Retro API

### Accordion.Root

| prop            | type                                                                         | default                            | required | bindable | what it does                                                                                         |
| --------------- | ---------------------------------------------------------------------------- | ---------------------------------- | -------- | -------- | ---------------------------------------------------------------------------------------------------- |
| `type`          | `'single' \| 'multiple'`                                                     | none                               | yes      | no       | Whether one or many items can be open. Passed to bits unchanged.                                     |
| `value`         | `string` (single) or `string[]` (multiple)                                   | `""` for single, `[]` for multiple | no       | yes      | Open item value(s). Bound via `bind:value`.                                                          |
| `onValueChange` | `(value: string) => void` (single) or `(value: string[]) => void` (multiple) | none                               | no       | no       | Fired when the open set changes. Passed through `restProps`.                                         |
| `triggerColor`  | `Color`                                                                      | none                               | yes      | no       | Sets context `accordionTriggerColor`, read by every `Trigger`. Becomes `data-color` on each trigger. |
| `contentColor`  | `Color`                                                                      | none                               | yes      | no       | Sets context `accordionContentColor`, read by every `Content`. Becomes `data-color` on each content. |
| `ref`           | `HTMLDivElement \| null`                                                     | `null`                             | no       | yes      | Root element reference.                                                                              |
| `disabled`      | `boolean`                                                                    | `false`                            | no       | no       | Passed through to bits. Disables all items.                                                          |
| `loop`          | `boolean`                                                                    | `true`                             | no       | no       | Keyboard navigation wraps.                                                                           |
| `orientation`   | `'vertical' \| 'horizontal'`                                                 | `'vertical'`                       | no       | no       | Sets `data-orientation` and which arrow keys move focus.                                             |
| `id`            | `string`                                                                     | generated                          | no       | no       | Root id.                                                                                             |
| `children`      | `Snippet`                                                                    | none                               | no       | no       | Items.                                                                                               |
| `child`         | `Snippet<[{ props }]>`                                                       | none                               | no       | no       | Render delegation (bits).                                                                            |

Data attributes set on root: `data-slot="accordion"`, `data-orientation`, `data-disabled` when disabled, `data-accordion-root`. Class: `flex flex-col` plus the caller's `class`.

Context keys (internal): `accordionTriggerColor`, `accordionContentColor` (both getters returning the color).

### Accordion.Item

| prop                 | type                     | default             | required | bindable | what it does                                                                          |
| -------------------- | ------------------------ | ------------------- | -------- | -------- | ------------------------------------------------------------------------------------- |
| `value`              | `string`                 | generated unique id | no       | no       | Identity used by the root's `value`. Set it explicitly if you control the open state. |
| `disabled`           | `boolean`                | `false`             | no       | no       | Disables this item.                                                                   |
| `ref`                | `HTMLDivElement \| null` | `null`              | no       | yes      | Element reference.                                                                    |
| `id`                 | `string`                 | generated           | no       | no       |                                                                                       |
| `child` / `children` | snippet                  | none                | no       | no       | Render delegation / children.                                                         |

Sets `data-slot="accordion-item"`. Classes: `group neoretro-shadow neoretro-border first:rounded-t last:rounded-b not-first:-mt-0.5 relative rounded-none`. Bits sets `data-state` (`open`/`closed`), `data-disabled`, `data-orientation`.

### Accordion.Trigger

| prop       | type                         | default        | required | bindable | what it does                                                                                   |
| ---------- | ---------------------------- | -------------- | -------- | -------- | ---------------------------------------------------------------------------------------------- |
| `level`    | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `3`            | no       | no       | Sets `aria-level` and `data-heading-level` on the `Header`. Use it to match your page outline. |
| `ref`      | `HTMLButtonElement \| null`  | `null`         | no       | yes      | Button reference.                                                                              |
| `disabled` | `boolean`                    | `false` (bits) | no       | no       | Forwarded through `restProps`.                                                                 |
| `tabindex` | `number`                     | `0` (bits)     | no       | no       | Forwarded through `restProps`.                                                                 |
| `children` | `Snippet`                    | none           | no       | no       | Label content. The chevron is always appended after children.                                  |
| `child`    | `Snippet`                    | none           | no       | no       | Not accepted. The wrapper always renders its own `button` and chevron.                         |

Renders `Header` (div `class="flex"`, `aria-level` from `level`) containing the `button`. Sets `data-slot="accordion-trigger"`, `data-color` (from `triggerColor`). Classes include `neoretro-focus neoretro-clr p-4 text-sm font-bold ... [&[data-state=open]>svg]:rotate-180` (chevron rotates when open). `class` is merged with `cn`.

The chevron is `@lucide/svelte` `ChevronDownIcon` with `data-slot="accordion-trigger-icon"` and `class="size-6 pointer-events-none shrink-0 transition-transform duration-200"`.

### Accordion.Content

| prop               | type                         | default | required | bindable | what it does                                                                            |
| ------------------ | ---------------------------- | ------- | -------- | -------- | --------------------------------------------------------------------------------------- |
| `forceMount`       | `boolean`                    | `false` | no       | no       | Keep the panel in the DOM when closed.                                                  |
| `hiddenUntilFound` | `boolean`                    | `false` | no       | no       | Uses `hidden="until-found"` so browser find can open the panel. Overrides `forceMount`. |
| `ref`              | `HTMLDivElement \| null`     | `null`  | no       | yes      | Element reference.                                                                      |
| `children`         | `Snippet`                    | none    | no       | no       | Panel body. Rendered inside `div.neoretro-border-t.p-4`.                                |
| `child`            | `Snippet<[{ open, props }]>` | none    | no       | no       | Not accepted by this wrapper.                                                           |

Sets `data-slot="accordion-content"`, `data-color` (from `contentColor`). Classes: `neoretro-clr text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden rounded-none group-last:rounded-b-[calc(var(--radius)-2px)]`.

### Non-component exports

None. The package exports components and aliases only.

## Underlying API (bits-ui 2.24.4 Accordion)

### Accordion.Root

| prop                 | type                                                       | default         | bindable | wrapper behavior                                        |
| -------------------- | ---------------------------------------------------------- | --------------- | -------- | ------------------------------------------------------- |
| `type`               | `'single' \| 'multiple'`                                   | none (required) | no       | Passed through.                                         |
| `value`              | `string` / `string[]`                                      | `""` / `[]`     | yes      | Wrapper binds it.                                       |
| `onValueChange`      | `OnChangeFn<string>` / `OnChangeFn<string[]>`              | `noop`          | no       | Passed through.                                         |
| `disabled`           | `boolean`                                                  | `false`         | no       | Passed through.                                         |
| `loop`               | `boolean`                                                  | `true`          | no       | Passed through (wrapper also defaults `true`).          |
| `orientation`        | `'vertical' \| 'horizontal'`                               | `'vertical'`    | no       | Passed through.                                         |
| `id`                 | `string`                                                   | generated       | no       | Passed through.                                         |
| `ref`                | `HTMLDivElement`                                           | `null`          | yes      | Bound via `bind:ref`.                                   |
| `child` / `children` | snippets                                                   | none            | no       | `children` rendered; `child` removed from wrapper type. |
| data attributes      | `data-orientation`, `data-disabled`, `data-accordion-root` |                 |          | Set by bits.                                            |

### Accordion.Item

| prop                 | type             | default                 | bindable | wrapper         |
| -------------------- | ---------------- | ----------------------- | -------- | --------------- |
| `value`              | `string`         | `defaultId` (generated) | no       | Passed through. |
| `disabled`           | `boolean`        | `false`                 | no       | Passed through. |
| `id`                 | `string`         | generated               | no       | Passed through. |
| `ref`                | `HTMLDivElement` | `null`                  | yes      | Bound.          |
| `child` / `children` | snippets         | none                    | no       | Passed through. |

Data attributes: `data-state` (`open`/`closed`), `data-disabled`, `data-orientation`, `data-accordion-item`.

### Accordion.Header (not exported by the registry)

| prop                             | type   | default | notes                                                             |
| -------------------------------- | ------ | ------- | ----------------------------------------------------------------- |
| `level`                          | `1..6` | `2`     | Wrapper always passes `level` (default 3).                        |
| `id`, `ref`, `child`, `children` |        |         | Wrapper does not pass them; the header is fixed inside `Trigger`. |

Renders `div` with `role="heading"`, `aria-level`, `data-heading-level`, `data-state`, `data-orientation`, `data-accordion-header`.

### Accordion.Trigger

| prop                 | type                | default   | notes                                              |
| -------------------- | ------------------- | --------- | -------------------------------------------------- |
| `disabled`           | `boolean`           | `false`   | Sets `disabled`, `aria-disabled`, `data-disabled`. |
| `tabindex`           | `number`            | `0`       |                                                    |
| `id`                 | `string`            | generated |                                                    |
| `ref`                | `HTMLButtonElement` | `null`    | Bindable.                                          |
| `child` / `children` | snippets            | none      | Wrapper renders children inside the chevron row.   |

Renders `button type="button"`. Attributes: `id`, `disabled`, `aria-expanded`, `aria-disabled`, `data-state`, `data-disabled`, `data-orientation`, `tabindex`, `data-accordion-trigger`. Handlers: `onclick`, `onkeydown` (Enter and Space toggle; arrow keys, Home and End move focus through the roving focus group). Trigger has no `value` prop; it uses its `Item`'s value.

### Accordion.Content

| prop                             | type      | default | notes                                                 |
| -------------------------------- | --------- | ------- | ----------------------------------------------------- |
| `forceMount`                     | `boolean` | `false` | Renders when `forceMount` is set or the item is open. |
| `hiddenUntilFound`               | `boolean` | `false` | Sets `hidden` to `"until-found"` when closed.         |
| `id`, `ref`, `child`, `children` |           |         |                                                       |

Snippet args for `child`: `{ open: boolean, props }`. Attributes: `hidden` (`true` / `"until-found"` / undefined), `data-state`, `data-disabled`, `data-orientation`, `data-starting-style`, `data-ending-style`, `style` with `--bits-accordion-content-height` and `--bits-accordion-content-width` (px), `data-accordion-content`.

Wrapper passes through everything except `forceMount` and `hiddenUntilFound`, which it accepts and forwards.

## Recipes

**Controlled single open item**

```svelte
<script lang="ts">
  import * as Accordion from '#lib/components/ui/accordion/index.js';

  let open = $state('one');
</script>

<Accordion.Root type="single" bind:value={open} triggerColor="cyan" contentColor="white">
  <!-- items -->
</Accordion.Root>
<p>Open: {open}</p>
```

**Multiple open items**

```svelte
<Accordion.Root type="multiple" value={['one', 'two']} onValueChange={(v) => console.log(v)} triggerColor="cyan" contentColor="white">
```

`type="multiple"` takes `string[]`. `onValueChange` receives the new array.

**Keep a panel mounted (for transitions)**

```svelte
<Accordion.Content forceMount>
  {#snippet child({ props, open })}
    {#if open}
      <div {...props} transition:slide={{ duration: 300 }}>
        <div class="pb-4">Panel body</div>
      </div>
    {/if}
  {/snippet}
</Accordion.Content>
```

`forceMount` keeps the content element in the DOM and removes the `hidden` attribute while closed. Nothing hides the closed panel except your own `#if open` block or CSS. Without the `child` snippet, a `forceMount` panel stays visible when closed.

**Find closed text with the browser (Ctrl+F)**: use `hiddenUntilFound` on the content. Bits sets `hidden="until-found"` while closed and opens the item when the browser finds a match (the `beforematch` event). `hiddenUntilFound` overrides `forceMount`.

**Searchable hidden content**

```svelte
<Accordion.Content hiddenUntilFound>...</Accordion.Content>
```

**Heading level**

```svelte
<Accordion.Trigger level={2}>Section title</Accordion.Trigger>
```

**Disabled item**

```svelte
<Accordion.Item value="locked" disabled>
  <Accordion.Trigger>Locked</Accordion.Trigger>
  <Accordion.Content>...</Accordion.Content>
</Accordion.Item>
```

**Render the trigger as a custom element**: not supported by this wrapper. Use the bits `Accordion` primitive directly if you need it.

## Styling and theming

- Colors: `triggerColor` and `contentColor` are `Color` names. They set `data-color` on the trigger and content, which `[data-color]` CSS resolves into `--clr` and `--on-clr`. The trigger has `neoretro-clr` (`bg-clr text-on-clr`), so its background is the trigger color. The content also gets `neoretro-clr`.
- Item border and shadow: `neoretro-shadow neoretro-border`. Adjacent items overlap by 2px (`not-first:-mt-0.5`).
- `class` is for layout only (`w-full`, `max-w-md`, and so on). Do not override color, border or shadow with `class`.
- Animations: content uses `animate-accordion-up` and `animate-accordion-down`, from `tw-animate-css`.
- Focus ring: `neoretro-focus` on the trigger.
- Disabled: `aria-disabled:neoretro-disable` on the trigger.
- CSS variables: bits sets `--bits-accordion-content-height` and `--bits-accordion-content-width` on the content style, for animations.

## Accessibility and keyboard

- Trigger is a `button` with `aria-expanded` and `aria-disabled` (bits). It does not set `aria-controls`. Header is a `role="heading"` with `aria-level`.
- Keys: Enter and Space toggle the focused item; Arrow keys move between triggers when `orientation` matches (up/down for vertical, left/right for horizontal); `loop` wraps; Home moves to the first trigger and End to the last.
- Focus: each trigger is a tab stop (`tabindex=0`); roving focus is handled by bits.
- Consumer must supply: a meaningful text label for each trigger, an appropriate `level` for the page outline, and unique `value` per item if you control the state.

## Pitfalls

- Required colors: omitting `triggerColor` or `contentColor` is a type error. The wrapper stores them in context and does not fall back to a default.
- Closed content gets `hidden` once its exit animation finishes, so closing animations work without `forceMount`.
- Items without `value` get a generated id, so `value` on the root will not match them. Set `value` explicitly.
- `child` on `Trigger` and `Content` is not available, so custom rendering is not possible through the registry.
- Header not exported: heading markup is fixed; you cannot pass attributes to the `role="heading"` wrapper.
- Differences from shadcn-svelte: shadcn uses `Accordion.Trigger` with its own header; this version adds required `triggerColor` and `contentColor`, a neo-retro border/shadow style, and `level` for heading semantics.

## Playground spec

```json
{
  "component": "accordion",
  "events": [{ "name": "onValueChange", "part": "Accordion.Root", "signature": "(value: string | string[]) => void" }],
  "parts": [
    {
      "part": "Accordion.Root",
      "props": [
        {
          "name": "type",
          "type": "'single' | 'multiple'",
          "control": "select",
          "options": ["single", "multiple"],
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Single or multiple open items."
        },
        {
          "name": "value",
          "type": "string | string[]",
          "control": "json",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Open item value(s)."
        },
        {
          "name": "triggerColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Trigger surface color."
        },
        {
          "name": "contentColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Content surface color."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable all items."
        },
        {
          "name": "loop",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Wrap keyboard navigation."
        },
        {
          "name": "orientation",
          "type": "'vertical' | 'horizontal'",
          "control": "select",
          "options": ["vertical", "horizontal"],
          "default": "vertical",
          "required": false,
          "bindable": false,
          "description": "Arrow key axis."
        },
        {
          "name": "onValueChange",
          "type": "(value) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Fired on open set change."
        }
      ]
    },
    {
      "part": "Accordion.Item",
      "props": [
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Item identity."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable this item."
        }
      ]
    },
    {
      "part": "Accordion.Trigger",
      "props": [
        {
          "name": "level",
          "type": "1 | 2 | 3 | 4 | 5 | 6",
          "control": "select",
          "options": ["1", "2", "3", "4", "5", "6"],
          "default": 3,
          "required": false,
          "bindable": false,
          "description": "aria-level of the heading wrapper."
        }
      ]
    },
    {
      "part": "Accordion.Content",
      "props": [
        {
          "name": "forceMount",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Keep closed content mounted."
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
    {
      "name": "default",
      "props": { "Accordion.Root": { "type": "single", "triggerColor": "cyan", "contentColor": "white" } }
    },
    {
      "name": "multiple",
      "props": { "Accordion.Root": { "type": "multiple", "triggerColor": "magenta", "contentColor": "white" } }
    }
  ],
  "slots": [
    { "name": "children", "part": "Accordion.Trigger", "sample": "Section title" },
    { "name": "children", "part": "Accordion.Content", "sample": "Panel body text." }
  ]
}
```
