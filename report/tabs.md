---
name: tabs
title: Tabs
type: ui
category: navigation
import: '#lib/components/ui/tabs/index.js'
source: src/lib/registry/ui/tabs/
underlying: [bits-ui@2.24.4 Tabs]
---

# Tabs

## Overview

A set of triggers in a tab list, each showing one panel at a time. Use it to switch between related views of the same thing (settings sections, chart modes, views of one record).

Use `Accordion` when the panels should stack and be read in sequence. Use `ToggleGroup` when the choice is a setting rather than a panel. Use `Collapsible` for a single show/hide region.

## Install

`bun x shadcn-svelte@latest add tabs`

`registry.json` entry `tabs`: `"registryDependencies": []`.

## Quick start

```svelte
<script lang="ts">
  import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Tabs.Root value="account" activeColor="cyan" inactiveColor="white">
  <Tabs.List>
    <Tabs.Trigger value="account">Account</Tabs.Trigger>
    <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="account">Account settings.</Tabs.Content>
  <Tabs.Content value="billing">Billing settings.</Tabs.Content>
</Tabs.Root>
```

Required on `Tabs.Root`: `activeColor` and `inactiveColor` (both `Color`). `Tabs.Trigger` and `Tabs.Content` require `value`.

## Anatomy

```
Tabs.Root                 (div, data-slot="tabs", w-full, context "tabsState")
├─ Tabs.List              (div role="tablist")
│  ├─ Tabs.Trigger        (button role="tab")
│  └─ Tabs.Trigger
├─ Tabs.Content           (div role="tabpanel")
└─ Tabs.Content
```

| part    | export names             | renders                           | required?                      |
| ------- | ------------------------ | --------------------------------- | ------------------------------ |
| Root    | `Root`, `Tabs`           | `div`                             | `activeColor`, `inactiveColor` |
| List    | `List`, `TabsList`       | `div role="tablist"`              | no                             |
| Trigger | `Trigger`, `TabsTrigger` | `button type="button" role="tab"` | `value`                        |
| Content | `Content`, `TabsContent` | `div role="tabpanel"`             | `value`                        |

`index.ts` exports `Root`, `Content`, `List`, `Trigger` and aliases `Tabs`, `TabsContent`, `TabsList`, `TabsTrigger`. No non-component exports.

## Neo-Retro API

### Tabs.Root

| prop                 | type                         | default        | required | bindable | what it does                                                                           |
| -------------------- | ---------------------------- | -------------- | -------- | -------- | -------------------------------------------------------------------------------------- |
| `value`              | `string`                     | `""`           | no       | yes      | Active tab value. Wrapper binds with `bind:value`.                                     |
| `activeColor`        | `Color`                      | none           | yes      | no       | Color of the active trigger. Read from context by each trigger as `data-active-color`. |
| `inactiveColor`      | `Color`                      | none           | yes      | no       | Color of inactive triggers. Read as `data-inactive-color`.                             |
| `onValueChange`      | `(value: string) => void`    | `noop`         | no       | no       | Fired when the active value changes.                                                   |
| `orientation`        | `'horizontal' \| 'vertical'` | `'horizontal'` | no       | no       | Sets `data-orientation` and arrow-key axis.                                            |
| `loop`               | `boolean`                    | `true`         | no       | no       | Keyboard navigation wraps.                                                             |
| `activationMode`     | `'automatic' \| 'manual'`    | `'automatic'`  | no       | no       | Automatic: focus activates the tab. Manual: Enter/Space/click activates it.            |
| `disabled`           | `boolean`                    | `false`        | no       | no       | Disables all triggers.                                                                 |
| `id`                 | `string`                     | generated      | no       | no       | Root id.                                                                               |
| `ref`                | `HTMLDivElement \| null`     | `null`         | no       | yes      | Root element.                                                                          |
| `children` / `child` | snippet                      | none           | no       | no       | Content / render delegation.                                                           |

Context: sets `tabsState` with getters `activeColor`, `inactiveColor` and `activeValue`. Classes: `w-full` plus caller `class`. Attributes: `data-slot="tabs"`, `data-orientation`, `data-tabs-root`.

### Tabs.List

No props of its own beyond `ref`, `child`, `children` and HTML `div` attributes. Classes: `h-11 rounded pr-1 pb-1 [&>*:not(:first-child)]:-ml-0.5 flex w-full items-stretch *:relative *:focus-visible:z-20 [&>*:not(:first-child)]:rounded-s-none [&>*:not(:last-child)]:rounded-e-none`. Sets `data-slot="tabs-list"`. Adjacent triggers join into one segmented bar.

### Tabs.Trigger

| prop                 | type                              | default                                                | required | bindable | what it does                                           |
| -------------------- | --------------------------------- | ------------------------------------------------------ | -------- | -------- | ------------------------------------------------------ |
| `value`              | `string`                          | none                                                   | yes      | no       | The tab this trigger controls.                         |
| `disabled`           | `boolean`                         | `false`                                                | no       | no       | Disables this trigger.                                 |
| `type`               | `'button' \| 'submit' \| 'reset'` | `'button'` (bits default; the wrapper does not set it) | no       | no       | Button type. Passed through `restProps` if you set it. |
| `ref`                | `HTMLButtonElement \| null`       | `null`                                                 | no       | yes      | Element reference.                                     |
| `children` / `child` | snippet                           | none                                                   | no       | no       | Label / render delegation.                             |

Sets `data-slot="tabs-trigger"`, `data-active-color` and `data-inactive-color` from context. Classes switch on `data-[state=active]` and `data-[state=inactive]` to use `bg-clr-active text-on-clr-active` and `bg-clr-inactive text-on-clr-inactive`. Border `neoretro-border`, focus `neoretro-focus`.

### Tabs.Content

| prop                 | type                     | default    | required | bindable | what it does                    |
| -------------------- | ------------------------ | ---------- | -------- | -------- | ------------------------------- |
| `value`              | `string`                 | none       | yes      | no       | The tab this panel belongs to.  |
| `tabindex`           | `number`                 | `0` (bits) | no       | no       | Panel tab stop.                 |
| `ref`                | `HTMLDivElement \| null` | `null`     | no       | yes      | Element reference.              |
| `children` / `child` | snippet                  | none       | no       | no       | Panel body / render delegation. |

Sets `data-slot="tabs-content"`. Classes: `neoretro-focus mt-2` plus caller `class`.

Non-component exports: none.

## Underlying API (bits-ui 2.24.4 Tabs)

### Root

| prop                             | type                         | default        | bindable | wrapper                               |
| -------------------------------- | ---------------------------- | -------------- | -------- | ------------------------------------- |
| `value`                          | `string`                     | `""` (wrapper) | yes      | Bound.                                |
| `onValueChange`                  | `(value: string) => void`    | `noop`         | no       | Wrapper passes it to the bits setter. |
| `orientation`                    | `'horizontal' \| 'vertical'` | `'horizontal'` | no       | Passed.                               |
| `loop`                           | `boolean`                    | `true`         | no       | Passed.                               |
| `activationMode`                 | `'automatic' \| 'manual'`    | `'automatic'`  | no       | Passed.                               |
| `disabled`                       | `boolean`                    | `false`        | no       | Passed.                               |
| `id`, `ref`, `child`, `children` |                              |                |          | Passed; `ref` bound.                  |

Data attributes: `data-orientation`, `data-tabs-root`. Bits links triggers and panels with `aria-controls` and `aria-labelledby` through internal id maps, so you do not set them.

Bits also accepts a function binding (`bind:value={get, set}`) for fully controlled state (see Recipes).

### List

`id`, `ref`, `child`, `children`. Attributes: `role="tablist"`, `aria-orientation`, `data-orientation`, `data-disabled` (when root disabled), `data-tabs-list`.

### Trigger

| prop                             | type                              | default    | notes                                      |
| -------------------------------- | --------------------------------- | ---------- | ------------------------------------------ |
| `value`                          | `string`                          | required   | Passed.                                    |
| `disabled`                       | `boolean`                         | `false`    | Passed.                                    |
| `type`                           | `'button' \| 'submit' \| 'reset'` | `'button'` | Bits default; the wrapper does not set it. |
| `id`, `ref`, `child`, `children` |                                   |            |                                            |

Attributes: `id`, `role="tab"`, `aria-selected`, `aria-controls`, `data-state` (`active`/`inactive`), `data-value`, `data-orientation`, `data-disabled`, `disabled` (when disabled), `tabindex`, `data-tabs-trigger`. Handlers: `onclick`, `onfocus` (automatic mode activates on focus), `onkeydown` (arrow keys move focus, Enter and Space activate).

### Content

| prop                             | type     | default  | notes                      |
| -------------------------------- | -------- | -------- | -------------------------- |
| `value`                          | `string` | required |                            |
| `tabindex`                       | `number` | `0`      | Wrapper also defaults `0`. |
| `id`, `ref`, `child`, `children` |          |          |                            |

Attributes: `id`, `role="tabpanel"`, `hidden` (`true` when the panel is not active, otherwise undefined), `tabindex`, `data-value`, `data-state` (`active`/`inactive`), `aria-labelledby`, `data-orientation`, `data-tabs-content`. Inactive panels stay in the DOM with `hidden`.

## Recipes

**Controlled tab**

```svelte
<script lang="ts">
  let tab = $state('account');
</script>

<Tabs.Root bind:value={tab} activeColor="cyan" inactiveColor="white">...</Tabs.Root>
```

**Manual activation (arrow keys move focus, Enter activates)**

```svelte
<Tabs.Root activationMode="manual" activeColor="cyan" inactiveColor="white">...</Tabs.Root>
```

**Vertical tabs**

```svelte
<Tabs.Root orientation="vertical" activeColor="magenta" inactiveColor="white">
  <Tabs.List class="w-48 h-auto flex-col">...</Tabs.List>
</Tabs.Root>
```

Note: the wrapper's List classes assume a horizontal bar. Vertical layouts need `class` overrides on `List` (layout only).

**Disabled tab**

```svelte
<Tabs.Trigger value="beta" disabled>Beta</Tabs.Trigger>
```

**Panel without a focusable first element**

```svelte
<Tabs.Content value="a" tabindex={-1}>...</Tabs.Content>
```

**Change callback**

```svelte
<Tabs.Root onValueChange={(v) => console.log(v)} activeColor="cyan" inactiveColor="white">...</Tabs.Root>
```

**Fully controlled value (function binding)**

```svelte
<script lang="ts">
  let tab = $state('account');
  function getTab() {
    return tab;
  }
  function setTab(next: string) {
    tab = next;
  }
</script>

<Tabs.Root bind:value={getTab, setTab} activeColor="cyan" inactiveColor="white">...</Tabs.Root>
```

**Lazy panel content**: inactive panels are kept in the DOM with `hidden`. To render a panel only when it is active, put an `{#if tab === 'billing'}` block inside its `Tabs.Content`.

## Styling and theming

- `activeColor` / `inactiveColor` are `Color` names. They become `data-active-color` and `data-inactive-color` on each trigger, which `tailwind.css` maps to `--clr-active`, `--on-clr-active`, `--clr-inactive`, `--on-clr-inactive`. The triggers use `bg-clr-active` and `bg-clr-inactive`, so the active background is `activeColor`.
- Active triggers have `translate-1` and no shadow; inactive triggers keep `shadow-shadow` and press down on `active:`.
- Borders: `neoretro-border`. Focus: `neoretro-focus`. Disabled: `disabled:neoretro-disable`.
- `class` on List and Trigger is for layout (width, flex basis). Do not override colors.
- Tabs.Content adds `mt-2` and `neoretro-focus`.
- `[data-color]` in `tailwind.css` does not apply to tabs; tabs use the active and inactive variables instead.

## Accessibility and keyboard

- Roles: `tablist`, `tab`, `tabpanel`. Trigger has `aria-selected` and `aria-controls`; panel has `aria-labelledby`.
- Keys: Arrow keys move focus along the axis matching `orientation`; `loop` wraps; Home moves to the first trigger and End to the last. `Enter` and `Space` activate the focused tab in either mode. Automatic mode also activates on focus (`onfocus`).
- Roving tabindex: bits manages it.
- Consumer must supply: trigger labels, and `aria-label` on List if it needs one (none is set by the wrapper).

## Pitfalls

- Required colors: `activeColor` and `inactiveColor` have no defaults.
- Inactive panels are rendered with `hidden`, not removed. Heavy content in every panel is always mounted unless you guard it with `{#if}`.
- `loop` defaults to `true`, so arrow-key navigation wraps unless you set `loop={false}`.
- `value` must match between triggers and contents; mismatch leaves a panel unreachable.
- `activationMode` default is `automatic`, so focusing a trigger with the keyboard changes the panel. Use `manual` for expensive panels.
- The wrapper's List classes assume horizontal layout; vertical tabs need class overrides.
- Differences from shadcn-svelte: adds required `activeColor` and `inactiveColor`, uses neo-retro segmented styling, and does not set a `variant`.

## Playground spec

```json
{
  "component": "tabs",
  "events": [{ "name": "onValueChange", "part": "Tabs.Root", "signature": "(value: string) => void" }],
  "parts": [
    {
      "part": "Tabs.Root",
      "props": [
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": "",
          "required": false,
          "bindable": true,
          "description": "Active tab value."
        },
        {
          "name": "activeColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Active trigger color."
        },
        {
          "name": "inactiveColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Inactive trigger color."
        },
        {
          "name": "orientation",
          "type": "'horizontal' | 'vertical'",
          "control": "select",
          "options": ["horizontal", "vertical"],
          "default": "horizontal",
          "required": false,
          "bindable": false,
          "description": "Arrow key axis."
        },
        {
          "name": "activationMode",
          "type": "'automatic' | 'manual'",
          "control": "select",
          "options": ["automatic", "manual"],
          "default": "automatic",
          "required": false,
          "bindable": false,
          "description": "Focus or press activates."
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
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable all tabs."
        },
        {
          "name": "onValueChange",
          "type": "(value: string) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Fired on active change."
        }
      ]
    },
    {
      "part": "Tabs.Trigger",
      "props": [
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Tab value."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable this tab."
        }
      ]
    },
    {
      "part": "Tabs.Content",
      "props": [
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Panel value."
        },
        {
          "name": "tabindex",
          "type": "number",
          "control": "number",
          "min": -1,
          "max": 0,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Panel tab stop."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": { "Tabs.Root": { "value": "one", "activeColor": "cyan", "inactiveColor": "white" } }
    },
    {
      "name": "manual",
      "props": {
        "Tabs.Root": { "value": "one", "activationMode": "manual", "activeColor": "magenta", "inactiveColor": "white" }
      }
    }
  ],
  "slots": [
    { "name": "children", "part": "Tabs.Trigger", "sample": "Account" },
    { "name": "children", "part": "Tabs.Content", "sample": "Panel content." }
  ]
}
```
