---
name: is-mobile
title: IsMobile
type: hook
category: utility
import: '#lib/registry/hooks/is-mobile.svelte.ts'
source: src/lib/registry/hooks/
underlying: [svelte@5.63.1 MediaQuery]
---

# IsMobile

## Overview

`IsMobile` is a Svelte 5 reactive class that answers "is the viewport narrower than the
breakpoint?". It extends `MediaQuery` from `svelte/reactivity` with the query
`(width < <breakpoint / 16>rem)`. The default breakpoint is 768, so `current` is `true` below 768px (48rem).

Use it when script logic must branch on viewport width (for example to swap a Sheet for a
Dialog, or to pass `viewport={isMobile.current}` to a component). Use CSS media queries or
Tailwind `md:` classes when the change can be done in styles alone, because CSS avoids
hydration mismatches. The `sidebar` registry item is the main consumer.

## Install

```sh
bun x shadcn-svelte@latest add is-mobile
```

Registry dependencies: none. npm dependencies: none. `MediaQuery` comes from `svelte/reactivity`, which needs Svelte 5.7 or later; Svelte is the consuming project's own dependency.

## Quick start

```svelte
<script lang="ts">
  import { IsMobile } from '#lib/registry/hooks/is-mobile.svelte.ts';

  const isMobile = new IsMobile();
</script>

{#if isMobile.current}
  <p>Narrow viewport</p>
{:else}
  <p>Wide viewport</p>
{/if}
```

Create the instance during component initialization (a `<script>` body). A module-scope instance also works in the browser, but it is shared by every component that imports it and it runs `window.matchMedia` once at import time. On the server it always reads `false` (see Pitfalls).

## Anatomy

```
IsMobile (class, extends MediaQuery)
└── current: boolean (getter, reactive)
```

| part     | export names              | renders      | required? |
| -------- | ------------------------- | ------------ | --------- |
| IsMobile | `IsMobile` (named export) | none (class) | no        |

Not exported: the default breakpoint constant (`DEFAULT_MOBILE_BREAKPOINT`, value `768`).

## Neo-Retro API

### IsMobile

`export class IsMobile extends MediaQuery`

Constructor: `constructor(breakpoint: number = 768)`

| param        | type     | default | required | bindable | what it does / why you would use it                                                                                                                                                                                      |
| ------------ | -------- | ------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `breakpoint` | `number` | `768`   | no       | no       | Width in px. The query becomes `(width < ${breakpoint / 16}rem)`, so px are converted at 16px per rem. `breakpoint = 1024` gives `(width < 64rem)`. Not stored on the instance and cannot be changed after construction. |

Members:

| member    | type                         | what it does                                                                                          |
| --------- | ---------------------------- | ----------------------------------------------------------------------------------------------------- |
| `current` | `boolean` (getter, reactive) | `true` when `window.matchMedia` matches (viewport below the breakpoint). Inherited from `MediaQuery`. |

Non-component exports: only the `IsMobile` class. No functions, variants, types or stores.

Behavior:

- The media query is built once in the constructor. It listens for `change` events for the lifetime of the reactive
  effect that reads `current`.
- The query uses a strict `width <` comparison, so the boundary is exclusive: `current` is `false` at exactly 768px.
- No `fallback` is passed to `MediaQuery`, so on the server (or any environment without `window`), `current` is `false`.
- The `breakpoint` argument is a plain number in CSS pixels, converted to rem (`breakpoint / 16`). Passing `0` gives `(width < 0rem)`, which never matches, so `current` stays `false`. Passing a fractional value is used as-is.
- Rem is the unit Tailwind's `md` uses (`48rem`), so `current` and `md:` switch at the same width whatever the browser's default font size is.

## Underlying API (svelte 5.63.1 MediaQuery)

`IsMobile` extends `MediaQuery`.

`MediaQuery` (`svelte/reactivity`):

- Constructor `(query: string, fallback?: boolean)`. The wrapper passes only `query`, so `fallback` is `undefined` and the server value is `false`. Passed: the query. Hidden: `fallback`.
- If `query` has no parentheses and no media-type keyword (`all`, `print`, `screen`, `and`, `or`, `not`, `only`), it is wrapped in parentheses. The wrapper passes an already parenthesized query, so nothing is added.
- `current` (getter, boolean): from `window.matchMedia(query).matches`, updated by a `change` listener. `matchMedia` runs in the constructor, not on first read.
- Base class `ReactiveValue`: `current` calls the subscriber (which attaches the `change` listener only while an effect reads it) and then returns the live `matches` value, so it is correct even outside an effect.

No CSS variables, data attributes, events or snippets apply.

## Recipes

### Switch between Sheet and Dialog

```svelte
<script lang="ts">
  import { IsMobile } from '#lib/registry/hooks/is-mobile.svelte.ts';

  const isMobile = new IsMobile();
  let open = $state(false);
</script>

{#if isMobile.current}
  <Sheet.Root bind:open>…</Sheet.Root>
{:else}
  <Dialog.Root bind:open>…</Dialog.Root>
{/if}
```

### Custom breakpoint

```ts
const isTablet = new IsMobile(1024); // current is true below 1024px
```

### Pass to a component prop

```svelte
<NavigationMenu.Root viewport={isMobile.current} color="white">…</NavigationMenu.Root>
```

### Read inside a derived value

```svelte
<script lang="ts">
  import { IsMobile } from '#lib/registry/hooks/is-mobile.svelte.ts';

  const isMobile = new IsMobile();
  const columns = $derived(isMobile.current ? 1 : 3);
</script>
```

## Styling and theming

Not applicable. The hook returns a boolean and has no visual output.

## Accessibility and keyboard

Not applicable to the hook itself. Components that switch layout on `current` must keep focus and ARIA
behavior correct for both branches. The consumer must supply that.

## Pitfalls

- **SSR returns `false`.** `current` is `false` on the server, so server markup is the desktop layout. The client
  may swap it on hydration. Prefer CSS (`md:`) for layout and use this hook only for behavior.
- **Module-scope instances.** `matchMedia` runs in the constructor, so `new IsMobile()` at module scope runs it at import time. On the server `window` is missing, the instance stores no query, and `current` stays `false` for every request. Create it in component init so each component owns its instance.
- **Breakpoint is fixed.** The `breakpoint` argument is used only in the constructor. Changing a variable later does
  nothing. Create a new instance for a different breakpoint.
- **Breakpoint is 768px only at 16px per rem.** The hook writes the breakpoint in rem (`breakpoint / 16`), matching Tailwind `md:` (`min-width: 48rem`). Both switch at the same width. That width is 768 CSS px only when the browser's default font size is 16px.
- **Only the below-breakpoint form.** The query is always `width <`. `IsMobile` cannot express a `min-width` (at or above the breakpoint) query; that needs a separate `MediaQuery`.

## Playground spec

```json
{
  "component": "is-mobile",
  "events": [],
  "parts": [
    {
      "part": "IsMobile",
      "props": [
        {
          "name": "breakpoint",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 4096,
          "step": 1,
          "default": 768,
          "required": false,
          "bindable": false,
          "description": "Width in px below which current is true. Converted to rem (px / 16) in the query. Read once at construction."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "IsMobile": { "breakpoint": 768 } } },
    { "name": "tablet", "props": { "IsMobile": { "breakpoint": 1024 } } }
  ],
  "slots": []
}
```
