---
name: navigation-menu
title: Navigation Menu
type: ui
category: navigation
import: '#lib/components/ui/navigation-menu/index.js'
source: src/lib/registry/ui/navigation-menu/
underlying: [bits-ui@2.24.4 NavigationMenu]
---

# Navigation Menu

## Overview

A horizontal site navigation bar where items open rich content panels (a "mega menu") on hover, focus or click. The Neo-Retro wrapper adds the retro border, shadow, color system and a shared animated viewport that sizes itself to the open panel.

Use it for top-level site navigation with grouped links or previews. Use `dropdown-menu` for action lists that act on the page (copy, delete, ...), `menubar` for an application menu bar with keyboard menu semantics, `tabs` for switching views inside a page, and `sidebar` for persistent vertical navigation.

## Install

```sh
bun x shadcn-svelte@latest add navigation-menu
```

Registry dependencies: none. npm dependencies: `bits-ui` and `@lucide/svelte` (the trigger chevron).

## Quick start

```svelte
<script lang="ts">
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
</script>

<NavigationMenu.Root color="blue">
  <NavigationMenu.List>
    <NavigationMenu.Item value="docs">
      <NavigationMenu.Trigger>Docs</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <ul class="w-72 gap-1 p-2 grid">
          <li>
            <NavigationMenu.Link href="/docs/install">Install</NavigationMenu.Link>
          </li>
          <li>
            <NavigationMenu.Link href="/docs/theming">Theming</NavigationMenu.Link>
          </li>
        </ul>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item value="about">
      <NavigationMenu.Link href="/about">About</NavigationMenu.Link>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
```

`color` is the only required prop on `Root`. Each `Item` needs a unique `value` when you use controlled state or several triggers.

## Anatomy

```
NavigationMenu.Root            <nav aria-label="main">  (color, viewport, noShadow)
└── NavigationMenu.List        <div> wrapper + <ul>
    ├── NavigationMenu.Item    <li>  (value, openOnHover)
    │   ├── NavigationMenu.Trigger   <button> + chevron
    │   └── NavigationMenu.Content   <div> rendered into the Viewport when open
    ├── NavigationMenu.Item
    │   └── NavigationMenu.Link      <a>  (active, onSelect)
    ├── NavigationMenu.Indicator     <div> arrow under the active trigger (inside List)
NavigationMenu.Viewport              <div> shared panel (rendered by Root when viewport=true)
```

| Part      | Export names                                   | Renders                                                                                            | Required?                |
| --------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------ |
| Root      | `Root`, `NavigationMenu`, `NavigationMenuRoot` | `<nav aria-label="main">` (bits) with a `NavigationMenu.Viewport` appended when `viewport` is true | `color`                  |
| List      | `List`, `NavigationMenuList`                   | `<div>` wrapper containing `<ul>`                                                                  | no                       |
| Item      | `Item`, `NavigationMenuItem`                   | `<li>`                                                                                             | no (`value` recommended) |
| Trigger   | `Trigger`, `NavigationMenuTrigger`             | `<button>` plus chevron icon                                                                       | no                       |
| Content   | `Content`, `NavigationMenuContent`             | `<div>` portalled into the viewport                                                                | no                       |
| Link      | `Link`, `NavigationMenuLink`                   | `<a>`                                                                                              | no                       |
| Viewport  | `Viewport`, `NavigationMenuViewport`           | `<div>` (wrapped in a Neo-Retro `<div>`)                                                           | rendered by Root         |
| Indicator | `Indicator`, `NavigationMenuIndicator`         | `<div>` with a rotated square child                                                                | no                       |

Not exported: `NavigationMenu.Sub` (bits `Sub`). Nested sub-menus are not available from this registry item; the bits export exists if you import it from `bits-ui` yourself.

Non-component exports: none.

## Neo-Retro API

### Root

Renders `NavigationMenuPrimitive.Root` (a `<nav>`) with `{children}` and, when `viewport` is true, a `NavigationMenuViewport` after the children.

| prop                | type                         | default             | required | bindable | what it does / why you would use it                                                                                                                                                                                                      |
| ------------------- | ---------------------------- | ------------------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `color`             | `Color`                      | none                | yes      | no       | Surface color. Sets `data-color` on the root and is provided by context to Trigger, Content, Link, Viewport and Indicator. One of the 16 theme color names.                                                                              |
| `viewport`          | `boolean`                    | `true`              | no       | no       | When true, Root renders one shared viewport and Content is portalled into it (animated, size-matched panel). When false, the wrapper does not render a viewport and each Content renders with the `group-data-[viewport=false]` classes. |
| `noShadow`          | `boolean`                    | `false`             | no       | no       | Removes `neoretro-shadow` from the root, the viewport and the viewport-less Content. Triggers and links never get a shadow.                                                                                                              |
| `value`             | `string`                     | `""`                | no       | yes      | Value of the open item. `""` means closed. Bind it for controlled menus.                                                                                                                                                                 |
| `onValueChange`     | `(value: string) => void`    | `noop`              | no       | no       | Called when the open item changes. Called with `""` when the menu closes.                                                                                                                                                                |
| `delayDuration`     | `number`                     | `200`               | no       | no       | Milliseconds from pointer entering a trigger until its content opens.                                                                                                                                                                    |
| `skipDelayDuration` | `number`                     | `300`               | no       | no       | Window in ms after closing during which moving to another trigger opens it without delay.                                                                                                                                                |
| `orientation`       | `'horizontal' \| 'vertical'` | `'horizontal'`      | no       | no       | Sets `data-orientation` and the arrow keys used for navigation.                                                                                                                                                                          |
| `dir`               | `'ltr' \| 'rtl'`             | inherited / `'ltr'` | no       | no       | Reading direction for arrow-key navigation and the motion direction.                                                                                                                                                                     |
| `id`                | `string`                     | generated           | no       | no       | Root id.                                                                                                                                                                                                                                 |
| `ref`               | `HTMLElement \| null`        | `null`              | no       | yes      | The `<nav>`.                                                                                                                                                                                                                             |
| `child`             | snippet `({ props })`        | none                | no       | no       | Renders your element instead of `<nav>`. Pitfall: with `viewport` on, the wrapper's children (items) and viewport are passed as default content, so `child` drops them. Use the default markup.                                          |
| `children`          | snippet                      | none                | no       | no       | Items, and any other `List`/`Item` markup.                                                                                                                                                                                               |

Attributes Bits sets on the root: `id`, `data-orientation`, `dir`, `data-navigation-menu-root`,
`data-navigation-menu-menu`, `aria-label="main"` (bits merges it first, so an `aria-label` you pass wins).
Pass-through props: every other `<nav>` attribute.

### List

Props: `ref` (bindable), `children`, `child`, `id`, plus `class`. The class merges `group gap-2 flex flex-1 list-none items-center justify-center`. Renders the `<div>` wrapper (which provides the indicator track) and a `<ul>` inside it. Pass-through: `HTMLUListElement` attributes.

### Item

| prop                 | type                    | default      | required | bindable | what it does                                                                                  |
| -------------------- | ----------------------- | ------------ | -------- | -------- | --------------------------------------------------------------------------------------------- |
| `value`              | `string`                | generated id | no       | no       | Identifies the item. Used by `Root.value`.                                                    |
| `openOnHover`        | `boolean`               | `true`       | no       | no       | When false, the item opens on click only and stays open after the pointer leaves the content. |
| `ref`                | `HTMLLIElement \| null` | `null`       | no       | yes      | The `<li>`.                                                                                   |
| `child` / `children` | snippet                 | none         | no       | no       | Render control.                                                                               |

Class merges `relative`. Pass-through: `HTMLLIElement` attributes.

### Trigger

| prop       | type                        | default    | required | bindable | what it does                                                                                                                                         |
| ---------- | --------------------------- | ---------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `disabled` | `boolean`                   | `false`    | no       | no       | Disables the trigger (`disabled`, `data-disabled`). Gets the `neoretro-disable` styling.                                                             |
| `ref`      | `HTMLButtonElement \| null` | `null`     | no       | yes      | The `<button>`.                                                                                                                                      |
| `children` | snippet                     | none       | no       | no       | Label text. The chevron is appended after children and is not optional.                                                                              |
| `child`    | snippet `({ props })`       | none       | no       | no       | Replaces the `<button>`. The chevron is then not rendered by the wrapper (it lives in the default branch of the wrapper's markup, which Bits skips). |
| `tabindex` | `number`                    | `0` (bits) | no       | no       | Forwarded. The wrapper does not set it; Bits defaults it to `0`.                                                                                     |

Color: reads the Root `color` from context and sets `data-hover-color` and `data-highlighted-color`, used by `neoretro-hover` and `neoretro-highlighted`. Trigger class sets `m-0.5 h-8 px-2 py-1 text-sm font-bold`. Chevron: `size-4 ml-1`, rotated 180 degrees when `group-data-[state=open]`. Pass-through: `HTMLButtonElement` attributes.

### Content

| prop                      | type                                                                         | default          | required | bindable | what it does                                                                                           |
| ------------------------- | ---------------------------------------------------------------------------- | ---------------- | -------- | -------- | ------------------------------------------------------------------------------------------------------ |
| `forceMount`              | `boolean`                                                                    | `false`          | no       | no       | Keeps the content mounted while closed. You then control visibility with `data-state` and transitions. |
| `ref`                     | `HTMLDivElement \| null`                                                     | `null`           | no       | yes      | The content `<div>`.                                                                                   |
| `child` / `children`      | snippet                                                                      | none             | no       | no       | Render control.                                                                                        |
| `onInteractOutside`       | `(e: PointerEvent) => void`                                                  | none             | no       | no       | Fires on pointerdown outside the content. Call `e.preventDefault()` to keep it open.                   |
| `onFocusOutside`          | `(e: FocusEvent) => void`                                                    | none             | no       | no       | Fires when focus leaves the content.                                                                   |
| `onEscapeKeydown`         | `(e: KeyboardEvent) => void`                                                 | none             | no       | no       | Fires on Escape.                                                                                       |
| `escapeKeydownBehavior`   | `'close' \| 'ignore' \| 'defer-otherwise-close' \| 'defer-otherwise-ignore'` | `'close'` (bits) | no       | no       | Escape policy.                                                                                         |
| `interactOutsideBehavior` | same enum                                                                    | `'close'` (bits) | no       | no       | Outside-interaction policy.                                                                            |

Class: `top-0 left-0 neoretro-clr`, `md:absolute md:w-auto w-full`, and `data-[motion=...]` slide animations (`data-motion` is set by bits). With `viewport={false}` it also gets `rounded neoretro-border neoretro-shadow` (unless `noShadow`) and `neoretro-animate`. Nested `data-slot="navigation-menu-link"` elements get `neoretro-focus` on focus. Pass-through: `HTMLDivElement` attributes.

### Link

| prop                 | type                        | default    | required | bindable | what it does                                                               |
| -------------------- | --------------------------- | ---------- | -------- | -------- | -------------------------------------------------------------------------- |
| `active`             | `boolean`                   | `false`    | no       | no       | Marks the current page. Bits sets `aria-current="page"` and `data-active`. |
| `onSelect`           | `(e: Event) => void`        | `noop`     | no       | no       | Called when the link is selected (through bits' `bitsLinkSelect` event).   |
| `tabindex`           | `number`                    | `0` (bits) | no       | no       | Forwarded. The wrapper does not set it.                                    |
| `ref`                | `HTMLAnchorElement \| null` | `null`     | no       | yes      | The `<a>`.                                                                 |
| `child` / `children` | snippet                     | none       | no       | no       | Render control.                                                            |

Color: reads the Root color and sets `data-hover-color`. Class: `neoretro-hover`, `data-active:bg-on-clr-hover data-active:text-clr-hover`. Pass-through: `HTMLAnchorElement` attributes (`href`, `target`, ...).

### Viewport

Rendered automatically by Root when `viewport` is true. Do not place a second one; see Pitfalls.

| prop         | type                     | default | what it does                |
| ------------ | ------------------------ | ------- | --------------------------- |
| `forceMount` | `boolean`                | `false` | Keeps the viewport mounted. |
| `ref`        | `HTMLDivElement \| null` | `null`  | The Bits viewport `<div>`.  |

Class: `neoretro-border neoretro-clr neoretro-animate` plus `neoretro-shadow` unless `noShadow`; `md:w-(--bits-navigation-menu-viewport-width)`, `h-(--bits-navigation-menu-viewport-height)`, `w-full` on small screens. The wrapper's outer `<div>` (`left-0 absolute top-full isolate z-50`) positions it under the list. Pass-through: `HTMLDivElement` attributes.

### Indicator

| prop         | type                     | default | what it does                 |
| ------------ | ------------------------ | ------- | ---------------------------- |
| `forceMount` | `boolean`                | `false` | Keeps the indicator mounted. |
| `ref`        | `HTMLDivElement \| null` | `null`  | Bits indicator element.      |

The wrapper renders its own rotated square as the body. `children` and `child` are in `restProps` and are not rendered by the wrapper's markup. Do not rely on custom indicator content.

Renders through a `Portal` into the List wrapper. Only visible while a value is open. Color: the inner square gets `data-color` and `neoretro-clr`.

## Underlying API (bits-ui 2.24.4 NavigationMenu)

Bits parts: Root, Sub, List, Item, Trigger, Content, Link, Viewport, Indicator. The wrapper exposes all but `Sub`.

**Root** (`NavigationMenuRootProps`)

- `value` (bindable, string, default `""`): passed through and bound.
- `onValueChange(value: string)`: passed through. Called with `""` on close.
- `delayDuration` (default `200`), `skipDelayDuration` (default `300`): passed through.
- `dir` (`'ltr' | 'rtl'`): passed through, resolved through `resolveDirProp`.
- `orientation` (default `'horizontal'`): passed through.
- `ref` (bindable `HTMLElement`): passed through.
- `child`, `children`: the wrapper passes its items and viewport as the body; `child` replaces the body (see Pitfalls).
- Attributes: `aria-label="main"` (merged before `restProps`, so consumer props win), `id`, `data-orientation`, `dir`, `data-navigation-menu-root`, `data-navigation-menu-menu`.

**Item**

- `value` (default generated id), `openOnHover` (default `true`), `ref`, `child`, `children`.
- Attributes: `id`, `li` attributes.
- `aria-labelledby` on the content points at the trigger id.

**List**

- `ref`, `child`, `children`. Bits List wrapper: `wrapperProps` (passed to the outer `div`), `props` (passed to the `ul`). The Neo-Retro List does not style `wrapperProps`.

**Trigger**

- `disabled` (default `false`), `ref`, `child`, `children`, `tabindex` (bits default `0`).
- Attributes set: `id`, `disabled`, `data-disabled`, `data-state` (`open|closed`), `data-value` (item value), `aria-expanded`, `aria-controls` (content id), `data-navigation-menu-trigger`.
- Events: pointer enter opens after `delayDuration`, leave closes, click toggles, keydown moves focus (arrow keys; roving focus).

**Content**

- `forceMount` (default `false`), `onInteractOutside`, `onFocusOutside`, `onEscapeKeydown`, `escapeKeydownBehavior` (default `'close'`), `interactOutsideBehavior` (default `'close'`), `ref`, `child`, `children`.
- `child` snippet receives `props` with transition attributes (`data-starting-style`, `data-ending-style`) and `data-motion`.
- Attributes set: `id`, `aria-labelledby` (trigger id), `data-motion` (`from-start | from-end | to-start | to-end`), `data-orientation`, `data-state`, `data-navigation-menu-content`.
- Portalled into the viewport when `viewport` is on.

**Link**

- `active` (default `false`), `onSelect(e: Event)` (default `noop`), `tabindex` (bits `0`), `ref`, `child`, `children`.
- Attributes: `aria-current` (`page` when active), `data-active`, `data-focused`, `data-navigation-menu-link`.
- Dispatches a `bitsLinkSelect` custom event, which calls `onSelect`.

**Viewport**

- `forceMount` (default `false`), `ref`, `child`, `children`.
- CSS variables set by bits: `--bits-navigation-menu-viewport-width`, `--bits-navigation-menu-viewport-height` (px of the active content node).
- Attributes: `data-state`, `data-orientation`, `data-navigation-menu-viewport`. Style: `pointerEvents: none` while closed on the root menu.

**Indicator**

- `forceMount` (default `false`), `ref`, `child`, `children`. Attributes: `data-state`, `data-orientation`, `data-navigation-menu-indicator`.
- Renders only when the List provides its track, inside a Bits `Portal`.

**Sub** (not wrapped): `value` (bindable), `onValueChange`, `orientation`, `ref`, `child`, `children`.

Bits contexts are internal. The Neo-Retro wrapper adds two contexts of its own, `navigationMenuColor` and `navigationMenuNoShadow` (getter functions read by Trigger, Content, Link, Viewport, Indicator). Do not rely on any of these contexts.

Methods and imperative API: none documented.

## Recipes

**Controlled open item**

```svelte
<script lang="ts">
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';

  let open = $state('');
</script>

<NavigationMenu.Root color="blue" bind:value={open} onValueChange={(v) => console.log('open:', v)}>
  <NavigationMenu.List>
    <NavigationMenu.Item value="docs">
      <NavigationMenu.Trigger>Docs</NavigationMenu.Trigger>
      <NavigationMenu.Content>Panel</NavigationMenu.Content>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
```

**Function binding** (full control of reads and writes)

```svelte
<script lang="ts">
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';

  let open = $state('');
  function getOpen() {
    return open;
  }
  function setOpen(next: string) {
    open = next;
  }
</script>

<NavigationMenu.Root color="blue" bind:value={getOpen, setOpen}>…</NavigationMenu.Root>
```

**Click-only items (no hover open)**

```svelte
<NavigationMenu.Item value="account" openOnHover={false}>
  <NavigationMenu.Trigger>Account</NavigationMenu.Trigger>
  <NavigationMenu.Content>...</NavigationMenu.Content>
</NavigationMenu.Item>
```

**Current page marking**

```svelte
<NavigationMenu.Link href="/about" active={page.url.pathname === '/about'}>About</NavigationMenu.Link>
```

**Disable hover delay**

```svelte
<NavigationMenu.Root color="blue" delayDuration={0} skipDelayDuration={0}>...</NavigationMenu.Root>
```

**Vertical menu**

```svelte
<NavigationMenu.Root color="blue" orientation="vertical">…</NavigationMenu.Root>
```

**No shared viewport (inline panels)**

```svelte
<NavigationMenu.Root color="blue" viewport={false}>...</NavigationMenu.Root>
```

**Manual viewport placement** (flexible layout: the Viewport sits where you want it)

```svelte
<NavigationMenu.Root color="blue" viewport={false}>
  <NavigationMenu.List>…</NavigationMenu.List>
  <div class="left-0 absolute top-full flex w-full justify-center">
    <NavigationMenu.Viewport />
  </div>
</NavigationMenu.Root>
```

Use `viewport={false}` whenever you place `NavigationMenu.Viewport` yourself. With the default `viewport`, Root already adds one.

**Advanced animation** (use the bits `data-motion` values and viewport size variables)

```css
.NavigationMenuContent[data-motion='from-end'] {
  animation-name: enter-from-right;
}
.NavigationMenuContent[data-motion='to-start'] {
  animation-name: exit-to-left;
}
.NavigationMenuViewport {
  width: var(--bits-navigation-menu-viewport-width);
  height: var(--bits-navigation-menu-viewport-height);
  transition:
    width 250ms ease,
    height 250ms ease;
}
```

Keep the Content `position: absolute` for overlapping slides. The wrapper already applies the matching `data-[motion=…]` slide utilities.

**Force mount** (links stay in the DOM for SEO; you manage visibility with `data-state`)

```svelte
<NavigationMenu.Content forceMount class="data-[state=closed]:hidden">…</NavigationMenu.Content>
```

Set `forceMount` on `NavigationMenu.Viewport` too when you use it. With `forceMount` you own visibility.

**Animated content with forceMount and a child snippet**

```svelte
<NavigationMenu.Content forceMount>
  {#snippet child({ props })}
    <div {...props} class="{props.class} transition-opacity data-[state=closed]:opacity-0">...</div>
  {/snippet}
</NavigationMenu.Content>
```

**Open on hover off for one item** (the menu stays open until you click outside or press Escape)

```svelte
<NavigationMenu.Item value="account" openOnHover={false}>…</NavigationMenu.Item>
```

**Active indicator**

```svelte
<NavigationMenu.List>
  <NavigationMenu.Item value="docs">...</NavigationMenu.Item>
  <NavigationMenu.Indicator />
</NavigationMenu.List>
```

## Styling and theming

- `color` is the only color prop. It sets `data-color` on the root, on each Trigger (`data-hover-color`, `data-highlighted-color`), on Link (`data-hover-color`), and on Content, Viewport and the Indicator inner square (`data-color`). The `neoretro-clr` utility resolves these to theme variables. Do not override with `class`.
- `noShadow` removes `neoretro-shadow` from the root, the viewport and the viewport-less content. Triggers and links never get a shadow.
- Borders: root (`neoretro-border`), viewport (`neoretro-border`), content when `viewport={false}`, indicator inner square.
- Corner radius: `rounded` on root, viewport, content (viewport-less) and links.
- `class` on each part: layout only (for example `w-72`, `grid`, `gap-*`, `p-*` on your content wrapper).
- CSS variables for sizing: `--bits-navigation-menu-viewport-width` and `--bits-navigation-menu-viewport-height` (set by bits; read them with `var(...)`).
- Animations: Content slides on `data-motion` (`data-[motion=from-end]:animate-in` etc., `tw-animate-css`); viewport and viewport-less content use `neoretro-animate` (`data-[state=open]:animate-in zoom-in-95`, duration 200). The chevron rotates on `group-data-[state=open]`.

## Accessibility and keyboard

- Root is a `<nav>` with `aria-label="main"`. Pass `aria-label` to name it for your page.
- Trigger is a `<button>` with `aria-expanded` and `aria-controls`. Content is `aria-labelledby` the trigger.
- Keys: Enter and Space activate the trigger; ArrowDown (horizontal) or the entry key (vertical) moves focus into the open content; Escape closes (`escapeKeydownBehavior`); roving focus across triggers with the arrow keys.
- Pointer: hover opens after `delayDuration`; `skipDelayDuration` lets you sweep across triggers without delay.
- Link `active` sets `aria-current="page"`.
- You supply: link text, an accessible name for the nav if there are several, and focus order inside panels. Icon-only triggers need an `aria-label`.

## Pitfalls

- **`Sub` (nested menus) is not exported.** Bits `NavigationMenu.Sub` exists but this registry item does not wrap it.
- **Two viewports.** With the default `viewport`, Root appends a Viewport. If you also place `NavigationMenu.Viewport` in your markup, pass `viewport={false}`. Otherwise the layout has two viewports.
- **`child` on `Root` with `viewport` on.** The wrapper passes its items and viewport as Bits default content. Bits renders `child` instead of its default content, so the items and viewport are dropped. Use default markup.
- **`child` on `Trigger`.** The chevron lives in the default branch of the wrapper markup, so a custom `child` loses it. Add your own indicator if needed.
- **Focus.** `Trigger` and `Link` get `tabindex="0"` from bits by default, so they are focusable without `href`. Add `href` on `Link` for real navigation.
- **Value `""` means closed.** `Item` values must be unique within the same `Root` for controlled state to work.
- **`Indicator` relies on `List`.** Place it inside `NavigationMenu.List`; the List wrapper sets the track.
- **`Content` renders nothing until the trigger opens** (except `forceMount`). Do not put essential content only there without a fallback for no-JS SSR.
- **`color` is required on Root**, and colors flow through context. Do not put `color` on the parts.

## Playground spec

```json
{
  "component": "navigation-menu",
  "events": [
    { "name": "onValueChange", "part": "NavigationMenu.Root", "signature": "(value: string) => void" },
    { "name": "onInteractOutside", "part": "NavigationMenu.Content", "signature": "(event: PointerEvent) => void" },
    { "name": "onEscapeKeydown", "part": "NavigationMenu.Content", "signature": "(event: KeyboardEvent) => void" },
    { "name": "onFocusOutside", "part": "NavigationMenu.Content", "signature": "(event: FocusEvent) => void" },
    { "name": "onSelect", "part": "NavigationMenu.Link", "signature": "(event: Event) => void" }
  ],
  "parts": [
    {
      "part": "NavigationMenu.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Surface color; provided by context to all parts."
        },
        {
          "name": "viewport",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Render the shared animated viewport."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Remove neoretro-shadow from root, viewport and inline content."
        },
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "options": null,
          "default": "",
          "required": false,
          "bindable": true,
          "description": "Open item value; empty string is closed."
        },
        {
          "name": "delayDuration",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 2000,
          "step": 50,
          "default": 200,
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
          "description": "Grace window for switching triggers without delay, ms."
        },
        {
          "name": "orientation",
          "type": "'horizontal' | 'vertical'",
          "control": "select",
          "options": ["horizontal", "vertical"],
          "default": "horizontal",
          "required": false,
          "bindable": false,
          "description": "Layout and arrow-key orientation."
        },
        {
          "name": "dir",
          "type": "'ltr' | 'rtl'",
          "control": "select",
          "options": ["ltr", "rtl"],
          "default": "ltr",
          "required": false,
          "bindable": false,
          "description": "Reading direction."
        },
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Layout classes on the nav."
        }
      ]
    },
    {
      "part": "NavigationMenu.Item",
      "props": [
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Unique item value; generated when omitted."
        },
        {
          "name": "openOnHover",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Open on pointer hover, otherwise click only."
        }
      ]
    },
    {
      "part": "NavigationMenu.Trigger",
      "props": [
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disable the trigger."
        }
      ]
    },
    {
      "part": "NavigationMenu.Content",
      "props": [
        {
          "name": "forceMount",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Keep mounted while closed."
        },
        {
          "name": "escapeKeydownBehavior",
          "type": "'close' | 'ignore' | 'defer-otherwise-close' | 'defer-otherwise-ignore'",
          "control": "select",
          "options": ["close", "ignore", "defer-otherwise-close", "defer-otherwise-ignore"],
          "default": "close",
          "required": false,
          "bindable": false,
          "description": "Escape key behavior."
        },
        {
          "name": "interactOutsideBehavior",
          "type": "'close' | 'ignore' | 'defer-otherwise-close' | 'defer-otherwise-ignore'",
          "control": "select",
          "options": ["close", "ignore", "defer-otherwise-close", "defer-otherwise-ignore"],
          "default": "close",
          "required": false,
          "bindable": false,
          "description": "Outside pointer behavior."
        }
      ]
    },
    {
      "part": "NavigationMenu.Link",
      "props": [
        {
          "name": "active",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Marks the current page (aria-current)."
        },
        {
          "name": "href",
          "type": "string",
          "control": "text",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Link target (native anchor attribute)."
        }
      ]
    },
    {
      "part": "NavigationMenu.Viewport",
      "props": [
        {
          "name": "forceMount",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Keep the viewport mounted."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "NavigationMenu.Root": { "color": "blue" } } },
    { "name": "inline-panels", "props": { "NavigationMenu.Root": { "color": "blue", "viewport": false } } }
  ],
  "slots": [
    { "name": "children", "part": "NavigationMenu.Root", "sample": "Menu" },
    { "name": "children", "part": "NavigationMenu.Trigger", "sample": "Docs" },
    { "name": "children", "part": "NavigationMenu.Link", "sample": "About" }
  ]
}
```
