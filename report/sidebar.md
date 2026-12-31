---
name: sidebar
title: Sidebar
type: ui
category: navigation
import: '#lib/components/ui/sidebar/index.js'
source: src/lib/registry/ui/sidebar/
underlying:
  [
    bits-ui@2.24.4 Dialog,
    bits-ui@2.24.4 Tooltip,
    bits-ui@2.24.4 Separator,
    bits-ui@2.24.4 mergeProps,
    svelte@5.63.1 MediaQuery,
  ]
---

# Sidebar

## Overview

A responsive application sidebar. On desktop (768px and up at the default font size, by the `is-mobile` hook) it is a fixed, collapsible panel
(`offcanvas` slides it out, `icon` shrinks it to a 3.5rem rail). Below 768px it becomes a left or
right `Sheet` (a bits-ui Dialog) with an 18rem width. Open state lives in `Sidebar.Provider`,
which also owns the Ctrl/Cmd+B shortcut and the `sidebarColor` context used by every menu part.

Use it for app-shell navigation with groups, menus, sub-menus and a toggle trigger.
Use `Sheet` alone for a generic drawer, `Navigation Menu` for top-bar site navigation, and
`Tabs` for in-page switching. Use `Sidebar.Inset` only when you want the main column
to shift next to the `inset` variant.

## Install

```sh
bun x shadcn-svelte@latest add sidebar
```

Registry dependencies: `button`, `input`, `is-mobile`, `separator`, `sheet`, `skeleton`, `tooltip`.

npm dependencies: `@lucide/svelte` (the trigger icon). `bits-ui` is used by the component but is not declared in the registry entry, so install it in your project as well.

## Quick start

```svelte
<script lang="ts">
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<Sidebar.Provider color="white" activeColor="yellow">
  <Sidebar.Root>
    <Sidebar.Header>Acme</Sidebar.Header>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Application</Sidebar.GroupLabel>
        <Sidebar.GroupContent>
          <Sidebar.Menu>
            <Sidebar.MenuItem>
              <Sidebar.MenuButton isActive>Home</Sidebar.MenuButton>
            </Sidebar.MenuItem>
            <Sidebar.MenuItem>
              <Sidebar.MenuButton>Settings</Sidebar.MenuButton>
            </Sidebar.MenuItem>
          </Sidebar.Menu>
        </Sidebar.GroupContent>
      </Sidebar.Group>
    </Sidebar.Content>
    <Sidebar.Footer>v1</Sidebar.Footer>
    <Sidebar.Rail />
  </Sidebar.Root>

  <Sidebar.Inset>
    <header class="gap-2 p-2 flex items-center">
      <Sidebar.Trigger />
    </header>
    <main class="p-4">Page content</main>
  </Sidebar.Inset>
</Sidebar.Provider>
```

`Sidebar.Provider` requires `color` and `activeColor`. Everything else has a default.

## Anatomy

```
Sidebar.Provider                      (window keydown, Tooltip.Provider, sidebarColor context)
├── Sidebar.Root                      (desktop: gap + container; mobile: Sheet)
│   ├── Sidebar.Header
│   ├── Sidebar.Content
│   │   └── Sidebar.Group
│   │       ├── Sidebar.GroupLabel
│   │       ├── Sidebar.GroupAction
│   │       ├── Sidebar.GroupContent
│   │       │   └── Sidebar.Menu
│   │       │       └── Sidebar.MenuItem
│   │       │           ├── Sidebar.MenuButton   (optional tooltip)
│   │       │           ├── Sidebar.MenuAction
│   │       │           ├── Sidebar.MenuBadge
│   │       │           ├── Sidebar.MenuSkeleton
│   │       │           └── Sidebar.MenuSub
│   │       │               └── Sidebar.MenuSubItem
│   │       │                   └── Sidebar.MenuSubButton
│   │       ├── Sidebar.Input
│   │       └── Sidebar.Separator
│   ├── Sidebar.Footer
│   └── Sidebar.Rail
├── Sidebar.Trigger                    (anywhere inside Provider)
└── Sidebar.Inset                      (main column, sibling of Root)
```

| part          | export names                            | renders                                                                | required?              |
| ------------- | --------------------------------------- | ---------------------------------------------------------------------- | ---------------------- |
| Provider      | `Provider`, `SidebarProvider`           | `div[data-slot=sidebar-wrapper]` + `Tooltip.Provider`                  | `color`, `activeColor` |
| Root          | `Root`, `Sidebar`                       | desktop: `div[data-slot=sidebar]` + container; mobile: `Sheet.Content` | no                     |
| Header        | `Header`, `SidebarHeader`               | `div[data-slot=sidebar-header]`                                        | no                     |
| Footer        | `Footer`, `SidebarFooter`               | `div[data-slot=sidebar-footer]`                                        | no                     |
| Content       | `Content`, `SidebarContent`             | `div[data-slot=sidebar-content]`                                       | no                     |
| Group         | `Group`, `SidebarGroup`                 | `div[data-slot=sidebar-group]`                                         | no                     |
| GroupLabel    | `GroupLabel`, `SidebarGroupLabel`       | `div` (or `child`)                                                     | no                     |
| GroupAction   | `GroupAction`, `SidebarGroupAction`     | `button` (or `child`)                                                  | no                     |
| GroupContent  | `GroupContent`, `SidebarGroupContent`   | `div`                                                                  | no                     |
| Menu          | `Menu`, `SidebarMenu`                   | `ul`                                                                   | no                     |
| MenuItem      | `MenuItem`, `SidebarMenuItem`           | `li`                                                                   | no                     |
| MenuButton    | `MenuButton`, `SidebarMenuButton`       | `button` (or `child`), optionally wrapped in `Tooltip`                 | no                     |
| MenuAction    | `MenuAction`, `SidebarMenuAction`       | `button` (or `child`)                                                  | no                     |
| MenuBadge     | `MenuBadge`, `SidebarMenuBadge`         | `div`                                                                  | no                     |
| MenuSkeleton  | `MenuSkeleton`, `SidebarMenuSkeleton`   | `div` with two `Skeleton`s                                             | no                     |
| MenuSub       | `MenuSub`, `SidebarMenuSub`             | `ul`                                                                   | no                     |
| MenuSubItem   | `MenuSubItem`, `SidebarMenuSubItem`     | `li`                                                                   | no                     |
| MenuSubButton | `MenuSubButton`, `SidebarMenuSubButton` | `a` (or `child`)                                                       | no                     |
| Trigger       | `Trigger`, `SidebarTrigger`             | `Button` (icon size)                                                   | no                     |
| Rail          | `Rail`, `SidebarRail`                   | `button`                                                               | no                     |
| Inset         | `Inset`, `SidebarInset`                 | `main`                                                                 | no                     |
| Input         | `Input`, `SidebarInput`                 | `Input` wrapper (`input`)                                              | no                     |
| Separator     | `Separator`, `SidebarSeparator`         | `Separator` wrapper                                                    | no                     |

The package also exports `useSidebar` (function, see below). `setSidebar`, the constants and the
types `SidebarColorContext` and `SidebarStateProps` are not exported from the package.

## Neo-Retro API

### Sidebar.Provider

Root `div` with `data-slot="sidebar-wrapper"`.

| prop           | type                             | default    | required | bindable | what it does / why you would use it                                                                                |
| -------------- | -------------------------------- | ---------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------ |
| `open`         | `boolean`                        | `true`     | no       | yes      | Desktop open state. `bind:open` to read or drive it. Sheet state is separate (see Pitfalls).                       |
| `onOpenChange` | `(open: boolean) => void`        | `() => {}` | no       | no       | Called from `setOpen` (desktop toggle, and anything that calls `setOpen`). Not called for mobile sheet open/close. |
| `color`        | `Color`                          | none       | yes      | no       | Surface color for all parts through the `sidebarColor` context. Becomes `data-color` and drives `neoretro-clr`.    |
| `activeColor`  | `Color`                          | none       | yes      | no       | Color of active menu buttons and active sub-buttons (`data-color` when `isActive`).                                |
| `ref`          | `HTMLElement \| null`            | `null`     | no       | yes      | The wrapper element (typed `HTMLElement` by `WithElementRef`).                                                     |
| `class`        | `string`                         |            | no       | no       | Layout only (see Styling).                                                                                         |
| `style`        | `string \| StyleProperties`      |            | no       | no       | Appended after `--sidebar-width` and `--sidebar-width-icon`.                                                       |
| `children`     | `Snippet`                        |            | no       | no       | Sidebar parts plus `Sidebar.Inset`.                                                                                |
| `...rest`      | `HTMLAttributes<HTMLDivElement>` |            | no       | no       | Spread on the wrapper, which is set after `data-slot`.                                                             |

Sets CSS variables: `--sidebar-width: 16rem`, `--sidebar-width-icon: 3.5rem`.
Wraps children in `Tooltip.Provider delayDuration={0}`. Registers `svelte:window onkeydown` for the shortcut.

### Sidebar.Root

| prop          | type                                 | default       | required | bindable | what it does / why you would use it                                                                                                                                  |
| ------------- | ------------------------------------ | ------------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `side`        | `'left' \| 'right'`                  | `'left'`      | no       | no       | Edge to dock to. Mobile Sheet slides from the same side.                                                                                                             |
| `variant`     | `'sidebar' \| 'floating' \| 'inset'` | `'sidebar'`   | no       | no       | Desktop only. `floating` and `inset` add padding and gap; `floating` adds shadow and border to the inner panel.                                                      |
| `collapsible` | `'offcanvas' \| 'icon' \| 'none'`    | `'offcanvas'` | no       | no       | `offcanvas` hides the panel when collapsed, `icon` shrinks it to `--sidebar-width-icon`, `none` renders a plain non-collapsing column (no Sheet, no Provider state). |
| `ref`         | `HTMLElement \| null`                | `null`        | no       | yes      | Desktop: the outer `div`. Mobile: the `Sheet.Content` element. `none`: the root `div`.                                                                               |
| `class`       | `string`                             |               | no       | no       | Desktop: merged onto the container (`data-slot=sidebar-container`). Mobile: onto `Sheet.Content`. `none`: onto the root.                                             |
| `children`    | `Snippet`                            |               | no       | no       | Parts.                                                                                                                                                               |
| `...rest`     | `HTMLAttributes<HTMLDivElement>`     |               | no       | no       | Desktop: onto the container. Mobile: onto `Sheet.Content`. `none`: onto the root. (Element differs by breakpoint, see Pitfalls.)                                     |

Data attributes (desktop only, on the outer `div[data-slot=sidebar]`): `data-state` (`expanded` or `collapsed`),
`data-collapsible` (`collapsible` when collapsed, else empty), `data-variant`, `data-side`.
The container has `data-slot=sidebar-container` with `data-side`. The panel inside has
`data-slot=sidebar-inner` and `data-sidebar=sidebar`.
Mobile `Sheet.Content` has `data-sidebar=sidebar`, `data-slot=sidebar`, `data-mobile="true"`, `data-color`. Its inline style is `--sidebar-width: 18rem` followed by your `style` prop, so your `style` can override it.
Mobile sheet also renders an sr-only `Sheet.Title` "Sidebar" and `Sheet.Description` "Displays the mobile sidebar.".
`collapsible="none"` root has `data-slot=sidebar` and `data-color`.

Color inheritance: `data-color` on the panel (`sidebar-inner`), and on the mobile sheet content, comes from the
Provider's `color`. Root has no color prop.

### Sidebar.Header, Sidebar.Footer, Sidebar.Content, Sidebar.Group, Sidebar.GroupContent, Sidebar.Menu, Sidebar.MenuItem, Sidebar.MenuSub, Sidebar.MenuSubItem, Sidebar.Inset

Each: `ref` (bindable, `null`), `class`, `children`, plus native HTML attributes for its element. No
color prop. Element and `data-slot` per the Anatomy table:

| part         | element | `data-slot`             | `data-sidebar`  | notes                                                                                 |
| ------------ | ------- | ----------------------- | --------------- | ------------------------------------------------------------------------------------- |
| Header       | `div`   | `sidebar-header`        | `header`        | `gap-2 p-2 flex flex-col`                                                             |
| Footer       | `div`   | `sidebar-footer`        | `footer`        | same classes as Header                                                                |
| Content      | `div`   | `sidebar-content`       | `content`       | scrolls (`overflow-auto`); hides overflow when icon-collapsed                         |
| Group        | `div`   | `sidebar-group`         | `group`         | `p-2`                                                                                 |
| GroupContent | `div`   | `sidebar-group-content` | `group-content` | `text-sm`                                                                             |
| Menu         | `ul`    | `sidebar-menu`          | `menu`          | `gap-1`                                                                               |
| MenuItem     | `li`    | `sidebar-menu-item`     | `menu-item`     | `group/menu-item relative`                                                            |
| MenuSub      | `ul`    | `sidebar-menu-sub`      | `menu-sub`      | hidden when icon-collapsed                                                            |
| MenuSubItem  | `li`    | `sidebar-menu-sub-item` | `menu-sub-item` | `relative`                                                                            |
| Inset        | `main`  | `sidebar-inset`         | none            | `relative flex w-full flex-1 flex-col`; inset styling via `peer-data-[variant=inset]` |

Props: `ref` is `HTMLElement | null` for Header, Footer, Content, Group, GroupContent, Inset, MenuSub and MenuSubItem.
Menu (`HTMLUListElement`) and MenuItem (`HTMLLIElement`) use narrower types.

`Sidebar.Inset` also reads `data-variant` from an ancestor through `peer` classes. It has no props beyond the HTML attributes.

### Sidebar.GroupLabel

Renders `div` by default.

| prop      | type                          | default | required | bindable | what it does                                                               |
| --------- | ----------------------------- | ------- | -------- | -------- | -------------------------------------------------------------------------- |
| `ref`     | `HTMLElement \| null`         | `null`  | no       | yes      | Bound to the `div` only when `child` is not set.                           |
| `child`   | `Snippet<[{ props }]>`        |         | no       | no       | Render `props` onto your own element (`{...props}`).                       |
| `class`   | `string`                      |         | no       | no       | Merged after the built-in classes.                                         |
| `...rest` | `HTMLAttributes<HTMLElement>` |         | no       | no       | Spread **after** `data-slot` and `data-sidebar`, so you can override them. |

Data: `data-slot=sidebar-group-label`, `data-sidebar=group-label`. Hides with icon collapse (`-mt-8 opacity-0`).

### Sidebar.GroupAction

Renders `button type="button"` by default.

| prop      | type                   | default | required | bindable | what it does                                             |
| --------- | ---------------------- | ------- | -------- | -------- | -------------------------------------------------------- |
| `ref`     | `HTMLElement \| null`  | `null`  | no       | yes      | Bound only when `child` is not set. Typed `HTMLElement`. |
| `child`   | `Snippet<[{ props }]>` |         | no       | no       | Custom element.                                          |
| `class`   | `string`               |         | no       | no       | Merged. Positioned top-right of the group.               |
| `...rest` | `HTMLButtonAttributes` |         | no       | no       | Spread last.                                             |

Data: `data-slot=sidebar-group-action`, `data-sidebar=group-action`, `data-color` (from context `color`).

### Sidebar.MenuButton

Renders `button type="button"` by default. Optionally wraps in a `Tooltip`.

| prop                  | type                                                             | default     | required | bindable | what it does                                                                                                                                                         |
| --------------------- | ---------------------------------------------------------------- | ----------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ref`                 | `HTMLButtonElement \| null`                                      | `null`      | no       | yes      | Bound only when `child` is not set.                                                                                                                                  |
| `child`               | `Snippet<[{ props }]>`                                           |             | no       | no       | Render `props` (merged with tooltip trigger props if `tooltipContent` set).                                                                                          |
| `children`            | `Snippet`                                                        |             | no       | no       | Label. Use `span` children for truncation (`[&>span:last-child]:truncate`).                                                                                          |
| `size`                | `'default' \| 'sm' \| 'lg'`                                      | `'default'` | no       | no       | Height and text size. Sets `data-size`.                                                                                                                              |
| `isActive`            | `boolean`                                                        | `false`     | no       | no       | Active styling (`bg-clr text-on-clr`, `font-medium`). Sets `data-active`. Switches `data-color` to `activeColor`.                                                    |
| `tooltipContent`      | `Snippet \| string`                                              |             | no       | no       | When set, wraps the button in `Tooltip.Root` / `Tooltip.Trigger`. Shown on the right, only when collapsed (`icon`) and not on mobile.                                |
| `tooltipContentProps` | `WithoutChildrenOrChild<ComponentProps<typeof Tooltip.Content>>` |             | no       | no       | Spread onto `Tooltip.Content` after `side="right" align="center" color=...`. See Underlying API.                                                                     |
| `class`               | `string`                                                         |             | no       | no       | Merged after built-in classes.                                                                                                                                       |
| `...rest`             | `HTMLAttributes<HTMLButtonElement>`                              |             | no       | no       | Spread last, so `disabled`, `onclick`, `href`-less attributes etc. are passed. Also overrides `data-slot`, `data-sidebar`, `data-size`, `data-active`, `data-color`. |

Data: `data-slot=sidebar-menu-button`, `data-sidebar=menu-button`, `data-size`, `data-active` (`true` or `false`),
`data-color` (`activeColor` when `isActive`, else `color`). `peer/menu-button` class is set for sibling styling.

Tooltip wiring (when `tooltipContent` set): `Tooltip.Trigger` gets `disabled` from `restProps.disabled ?? false`,
so a disabled button does not re-enable through the trigger. `Tooltip.Content` gets `color` from the context.

### Sidebar.MenuAction

Renders `button type="button"` by default.

| prop          | type                   | default | required | bindable | what it does                                                                                                                 |
| ------------- | ---------------------- | ------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `ref`         | `HTMLElement \| null`  | `null`  | no       | yes      | Bound only when `child` is not set. Typed `HTMLElement`.                                                                     |
| `child`       | `Snippet<[{ props }]>` |         | no       | no       | Custom element.                                                                                                              |
| `showOnHover` | `boolean`              | `false` | no       | no       | Hide until the parent `MenuItem` is hovered or focused (desktop only, `md:opacity-0`). Stays visible when `data-state=open`. |
| `class`       | `string`               |         | no       | no       | Merged.                                                                                                                      |
| `...rest`     | `HTMLButtonAttributes` |         | no       | no       | Spread last.                                                                                                                 |

Data: `data-slot=sidebar-menu-action`, `data-sidebar=menu-action`, `data-color`. Positioning follows the parent `MenuButton` `data-size`.

### Sidebar.MenuBadge

`div`.

| prop       | type                          | default | required | bindable | what it does    |
| ---------- | ----------------------------- | ------- | -------- | -------- | --------------- |
| `ref`      | `HTMLElement \| null`         | `null`  | no       | yes      |                 |
| `class`    | `string`                      |         | no       | no       | Merged.         |
| `children` | `Snippet`                     |         | no       | no       | Count or label. |
| `...rest`  | `HTMLAttributes<HTMLElement>` |         | no       | no       | Spread last.    |

Data: `data-slot=sidebar-menu-badge`, `data-sidebar=menu-badge`, `data-color`. Hidden when icon-collapsed. `pointer-events-none`.

### Sidebar.MenuSkeleton

`div` with one or two `Skeleton` wrappers.

| prop       | type                          | default | required | bindable | what it does                                     |
| ---------- | ----------------------------- | ------- | -------- | -------- | ------------------------------------------------ |
| `ref`      | `HTMLElement \| null`         | `null`  | no       | yes      |                                                  |
| `showIcon` | `boolean`                     | `false` | no       | no       | Adds a 1rem square skeleton before the text bar. |
| `class`    | `string`                      |         | no       | no       | Merged.                                          |
| `children` | `Snippet`                     |         | no       | no       | Rendered after the skeletons.                    |
| `...rest`  | `HTMLAttributes<HTMLElement>` |         | no       | no       | Spread last.                                     |

Data: `data-slot=sidebar-menu-skeleton`, `data-sidebar=menu-skeleton`, plus on the inner Skeletons
`data-sidebar=menu-skeleton-icon` and `data-sidebar=menu-skeleton-text`. The text bar width is 50% to 89%,
derived from the component id (see Pitfalls).

### Sidebar.MenuSub

`ul` with `data-slot=sidebar-menu-sub`, `data-sidebar=menu-sub`. Props: `ref` (`HTMLElement`), `class`,
`children`, `...rest` (`HTMLAttributes<HTMLUListElement>`). Hidden when icon-collapsed. Left border via `neoretro-border-l`.

### Sidebar.MenuSubItem

`li` with `data-slot=sidebar-menu-sub-item`, `data-sidebar=menu-sub-item`. Props: `ref` (`HTMLElement`), `class`, `children`, `...rest`.

### Sidebar.MenuSubButton

Always an `a` by default.

| prop       | type                   | default | required | bindable | what it does                                             |
| ---------- | ---------------------- | ------- | -------- | -------- | -------------------------------------------------------- |
| `ref`      | `HTMLElement \| null`  | `null`  | no       | yes      | Bound only when `child` is not set. Typed `HTMLElement`. |
| `child`    | `Snippet<[{ props }]>` |         | no       | no       | Custom element (for example a router link).              |
| `children` | `Snippet`              |         | no       | no       | Label.                                                   |
| `size`     | `'sm' \| 'md'`         | `'md'`  | no       | no       | Text size (`text-xs` or `text-sm`). Sets `data-size`.    |
| `isActive` | `boolean`              | `false` | no       | no       | Active styling. Sets `data-active`. Uses `activeColor`.  |
| `class`    | `string`               |         | no       | no       | Merged.                                                  |
| `...rest`  | `HTMLAnchorAttributes` |         | no       | no       | Spread last: `href`, `target`, `rel`, `onclick`, etc.    |

Data: `data-slot=sidebar-menu-sub-button`, `data-sidebar=menu-sub-button`, `data-size`, `data-active`, `data-color`.

### Sidebar.Trigger

Renders the `Button` component with `size="icon"`.

| prop      | type                                           | default | required | bindable | what it does                                           |
| --------- | ---------------------------------------------- | ------- | -------- | -------- | ------------------------------------------------------ |
| `ref`     | `HTMLElement \| null`                          | `null`  | no       | yes      | Passed to `Button` (`ButtonProps` ref, `HTMLElement`). |
| `onclick` | `(e: MouseEvent) => void`                      |         | no       | no       | Runs first, then `sidebar.toggle()`.                   |
| `class`   | `string`                                       |         | no       | no       | Merged onto the Button's classes (layout only).        |
| `...rest` | `Omit<ComponentProps<typeof Button>, 'color'>` |         | no       | no       | Everything Button accepts except `color`. See below.   |

Forced by the component (set after `...rest`, so you cannot change them): `color` (from context), `noShadow` (true),
`size` (`"icon"`), `type` (`"button"`), `data-sidebar="trigger"`, `data-slot="sidebar-trigger"`, the
children (a `PanelLeftIcon` and `<span class="sr-only">Toggle Sidebar</span>`).

Button props that still reach the element through `...rest` (from `Button`): `href`
(which turns the element into an `a` and is ignored for `type`), `disabled`, `ref`, plus native button or anchor
attributes. `size` and `noShadow` passed by you are overridden.

Toggle behavior: `toggle()` flips `openMobile` below 768px, otherwise calls `setOpen(!open)` (desktop, and cookie write).

### Sidebar.Rail

Renders `button type="button"`.

| prop       | type                                | default | required | bindable | what it does                                                                                           |
| ---------- | ----------------------------------- | ------- | -------- | -------- | ------------------------------------------------------------------------------------------------------ |
| `ref`      | `HTMLButtonElement \| null`         | `null`  | no       | yes      |                                                                                                        |
| `children` | `Snippet`                           |         | no       | no       | Rendered inside the button (empty by default).                                                         |
| `class`    | `string`                            |         | no       | no       | Merged.                                                                                                |
| `...rest`  | `HTMLAttributes<HTMLButtonElement>` |         | no       | no       | Spread **after** `onclick={sidebar.toggle}`, so a passed `onclick` replaces the toggle (see Pitfalls). |

Data: `data-slot=sidebar-rail`, `data-sidebar=rail`. `aria-label="Toggle Sidebar"`, `title="Toggle Sidebar"`,
`tabIndex={-1}`. Hidden below `sm`. Positioned on the panel edge.

### Sidebar.Input

Wraps the `Input` component.

| prop      | type                           | default | required | bindable | what it does                                                |
| --------- | ------------------------------ | ------- | -------- | -------- | ----------------------------------------------------------- |
| `ref`     | `HTMLElement \| null`          | `null`  | no       | yes      | Input wrapper ref, typed `HTMLElement` by `WithElementRef`. |
| `value`   | `string`                       | `''`    | no       | yes      | Two-way bound to the `input`.                               |
| `class`   | `string`                       |         | no       | no       | Merged after `neoretro-border bg-background w-full`.        |
| `...rest` | `ComponentProps<typeof Input>` |         | no       | no       | All Input props (see below).                                |

Data: `data-slot=sidebar-input`, `data-sidebar=input`. Forwards `type`, `placeholder`, `files` (file type), `noShadow`, `color` (if you pass it,
the input switches from `bg-background` to `neoretro-clr`) and native input attributes.

### Sidebar.Separator

Wraps the `Separator` component.

| prop      | type                               | default | required | bindable | what it does                                                                                                         |
| --------- | ---------------------------------- | ------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------------- |
| `ref`     | `HTMLElement \| null`              | `null`  | no       | yes      |                                                                                                                      |
| `class`   | `string`                           |         | no       | no       | Merged after `mx-2 my-1 border-border`.                                                                              |
| `...rest` | `ComponentProps<typeof Separator>` |         | no       | no       | `color` (default `'black'` in the Separator wrapper), `thickness`, `style`, `orientation`, `children`, `decorative`. |

Data: `data-slot=sidebar-separator`, `data-sidebar=separator`.

### useSidebar()

`useSidebar(): SidebarState`, exported from the package.
Returns the `SidebarState` class instance from the nearest `Provider`. Do not destructure it.

| member                  | kind                                  | what it does                                                                         |
| ----------------------- | ------------------------------------- | ------------------------------------------------------------------------------------ |
| `open`                  | `boolean` (derived)                   | Desktop open state from `props.open()`.                                              |
| `openMobile`            | `boolean` (`$state`)                  | Mobile sheet open state.                                                             |
| `state`                 | `'expanded' \| 'collapsed'` (derived) | From `open`.                                                                         |
| `isMobile`              | `boolean` (getter)                    | Current value of the `IsMobile` hook (below 768px at the default font size).         |
| `setOpen(open)`         | function                              | Sets desktop open state and calls `onOpenChange`. Writes the cookie `sidebar:state`. |
| `setOpenMobile(open)`   | function                              | Sets `openMobile` only.                                                              |
| `toggle()`              | function                              | Toggles `openMobile` (mobile) or calls `setOpen(!open)` (desktop).                   |
| `handleShortcutKeydown` | `(e: KeyboardEvent) => void`          | Window key handler, installed by Provider.                                           |
| `props`                 | `SidebarStateProps`                   | `{ open: () => boolean; setOpen }` passed at construction.                           |

Internal, not exported from the package: `setSidebar(props)` (creates the state and sets context under `Symbol.for('scn-sidebar')`),
the types `SidebarStateProps` and `SidebarColorContext`, and the constants `SIDEBAR_COOKIE_NAME`, `SIDEBAR_COOKIE_MAX_AGE`,
`SIDEBAR_WIDTH`, `SIDEBAR_WIDTH_MOBILE`, `SIDEBAR_WIDTH_ICON`, `SIDEBAR_KEYBOARD_SHORTCUT`.

## Underlying API (bits-ui 2.24.4, Svelte 5.63.1)

The sidebar wrapper uses these primitives. "Passed" means the wrapper forwards it. "Fixed" means the wrapper sets it. "Hidden" means the wrapper accepts the prop type but does not forward it.

### Dialog (through `Sheet`, mobile only)

`Sheet.Root` forwards `RootProps` and binds `open`.
Sidebar.Root passes only `bind:open={() => sidebar.openMobile, (v) => sidebar.setOpenMobile(v)}`. Passed.

`Sheet.Content` forwards `ContentProps` through `restProps` (after `WithoutChildrenOrChild`).
Sidebar passes: `ref` (bound), `data-sidebar`, `data-slot`, `data-mobile`, `data-color`, `class`, `style`, `side`, `color`
(the wrapper's required prop). Sidebar.Root's own `...rest` is spread first, so `ref`, `class` and the data attributes
win over it, and its `style` is appended after `--sidebar-width`. Dialog content props that Sidebar does not reach include `forceMount`, `trapFocus`,
`loop`, `onOpenAutoFocus`, `onCloseAutoFocus`, `onInteractOutside`, `onFocusOutside`, `interactOutsideBehavior`,
`onEscapeKeydown`, `escapeKeydownBehavior`, `preventScroll`, `preventBodyPointerEvents`, `portalProps`, `noShadow`.
Sheet defaults (wrapper): the Sheet overlay is rendered, `side` default `right` (Sidebar always passes `side`).

Dialog root props: `open` (bindable), `onOpenChange`, `onOpenChangeComplete`.
Sheet.Root passes them through, but Sidebar only binds `open`. `onOpenChange` on Sidebar is not wired (see Pitfalls).

Other Bits Dialog options that Sidebar does not reach (no prop on `Sidebar.Root` forwards them): `trapFocus` (default `true`), `preventScroll` (`true`), `preventOverflowTextSelection` (`true`), `preventBodyPointerEvents` (`true`), `restoreScrollDelay` (`0`), `onOpenAutoFocus`, `onCloseAutoFocus`, `onEscapeKeydown`, `onFocusOutside`, and the `child` snippet. `Dialog.Root` `open` defaults to `false`; the sidebar's mobile `openMobile` starts `false` too. The Bits Escape and outside-click overrides therefore cannot be set per sidebar. Change the sheet only by editing the Sheet component in your copy.

### Tooltip (`MenuButton` with `tooltipContent`)

**Tooltip.Provider** (`Provider` in sidebar-provider, `delayDuration={0}`): `delayDuration` (number, default 700),
`skipDelayDuration` (300), `disableHoverableContent` (false), `disableCloseOnTriggerClick` (false), `disabled` (false),
`ignoreNonKeyboardFocus` (false), `children`. Passed: `delayDuration` only. Hidden: the rest.

**Tooltip.Root** (`MenuButton`): `open` (bindable, false), `onOpenChange`, `onOpenChangeComplete`, `disabled` (false),
`delayDuration` (700), `disableHoverableContent`, `disableCloseOnTriggerClick`, `ignoreNonKeyboardFocus`, `triggerId`
(bindable), `tether`, `children`. Passed: none (uses default Root, Sidebar does not set open). Hidden: all.

**Tooltip.Trigger** (`MenuButton`): `disabled` (false, passed from `restProps.disabled ?? false`), `payload`, `tether`,
`ref` (bindable), `children`, `child` (passed through the `child` snippet). Data: `data-state`
(`delayed-open` | `instant-open` | `closed`), `data-tooltip-trigger`.

**Tooltip.Content** (`MenuButton`, props: `tooltipContentProps` spread after the wrapper defaults): `side` (`top`,
set to `right`), `sideOffset` (0 in the wrapper), `align` (`center`), `alignOffset` (0), `arrowPadding` (0),
`avoidCollisions` (true), `collisionBoundary`, `collisionPadding` (0), `sticky` (`partial`), `hideWhenDetached` (false),
`updatePositionStrategy` (`optimized`), `strategy` (`fixed`), `preventScroll` (true), `customAnchor` (null),
`onInteractOutside`, `onFocusOutside`, `interactOutsideBehavior` (`close`), `onEscapeKeydown`,
`escapeKeydownBehavior` (`close`), `forceMount` (false), `dir` (`ltr`), `ref` (bindable), `children`, `child`.
Data: `data-state`, `data-starting-style`, `data-ending-style`, `data-tooltip-content`. CSS variables:
`--bits-tooltip-content-transform-origin`, `--bits-tooltip-content-available-width`, `--bits-tooltip-content-available-height`,
`--bits-tooltip-anchor-width`, `--bits-tooltip-anchor-height`.
The Neo-Retro Tooltip Content wrapper sets `sideOffset` default 0, `side` default `top`, `color` (required),
`noShadow`, `arrowClasses`, `portalProps`. `MenuButton` sets `side="right"`, `align="center"`, `color` from context,
`hidden` (native div attribute, true when not collapsed or on mobile), then spreads `tooltipContentProps`.
Passed: `side`, `align`, `color`, `hidden`, and all of `tooltipContentProps`. Native `hidden` is a `div` attribute, not a bits prop.

### Separator (used by `Sidebar.Separator`)

Bits Separator props: `orientation` (`'horizontal' | 'vertical'`), `decorative` (boolean). Also `ref` and HTML attributes.
The wrapper passes `orientation`, `data-slot`, `data-color`, and forwards the rest. `decorative` and
`orientation` are reachable through `Sidebar.Separator` (`...rest`). Passed.

### mergeProps (bits-ui, from svelte-toolbelt)

Used in `MenuButton` to merge `buttonProps` with the `child` snippet props. Re-exported from `bits-ui`.

### Svelte MediaQuery (`svelte/reactivity`, 5.63.1)

Wrapped by `IsMobile`. Constructor `(query: string, fallback?: boolean)`. Wrapper passes no fallback, so on the
server `current` is `false`.

### Underlying wrappers in this repo (plain HTML under the hood)

`Button`: plain `button` or `a`, class variants via `tailwind-variants`, `color` required.
`Input`: plain `input`. `Skeleton`: plain `div`. `Separator`: wraps `bits-ui` Separator.

## Recipes

### Controlled open state

```svelte
<script lang="ts">
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let open = $state(true);
</script>

<Sidebar.Provider bind:open color="white" activeColor="yellow" onOpenChange={(v) => console.log(v)}>
  <Sidebar.Root />
</Sidebar.Provider>
```

`bind:open` keeps the desktop state in sync. `onOpenChange` fires on desktop changes only.

### Toggle from anywhere

```svelte
<script lang="ts">
  import { useSidebar } from '#lib/components/ui/sidebar/index.js';

  const sidebar = useSidebar();
</script>

<button type="button" onclick={() => sidebar.toggle()}>Menu</button>
```

Call `useSidebar()` in component init, inside the Provider tree. Destructuring breaks reactivity.

### Icon-only collapsed sidebar with tooltips

```svelte
<Sidebar.Root collapsible="icon">
  <Sidebar.Menu>
    <Sidebar.MenuItem>
      <Sidebar.MenuButton tooltipContent="Inbox">
        <InboxIcon />
        <span>Inbox</span>
      </Sidebar.MenuButton>
    </Sidebar.MenuItem>
  </Sidebar.Menu>
</Sidebar.Root>
```

Tooltips show only in the collapsed desktop state. `tooltipContentProps` can change `sideOffset`, `align`, or add a `color` override.

### Router links with `child`

```svelte
<Sidebar.MenuItem>
  <Sidebar.MenuButton isActive>
    {#snippet child({ props })}
      <a href="/home" {...props}><span>Home</span></a>
    {/snippet}
  </Sidebar.MenuButton>
</Sidebar.MenuItem>
```

`props` already contains `class`, `data-*` and merged tooltip trigger props. Spread it on your element.

### Sub-menu

```svelte
<Sidebar.MenuItem>
  <Sidebar.MenuButton>Projects</Sidebar.MenuButton>
  <Sidebar.MenuSub>
    <Sidebar.MenuSubItem>
      <Sidebar.MenuSubButton href="/projects/a" isActive>Project A</Sidebar.MenuSubButton>
    </Sidebar.MenuSubItem>
  </Sidebar.MenuSub>
</Sidebar.MenuItem>
```

### Action button on a menu item

```svelte
<Sidebar.MenuItem>
  <Sidebar.MenuButton>Docs</Sidebar.MenuButton>
  <Sidebar.MenuAction showOnHover aria-label="More">…</Sidebar.MenuAction>
  <Sidebar.MenuBadge>3</Sidebar.MenuBadge>
</Sidebar.MenuItem>
```

### Loading state

```svelte
{#if loading}
  <Sidebar.MenuSkeleton showIcon />
{:else}
  <Sidebar.MenuItem>…</Sidebar.MenuItem>
{/if}
```

### Right-side, floating, inset

```svelte
<Sidebar.Root side="right" variant="floating" collapsible="icon">…</Sidebar.Root>
```

`variant="inset"` pairs with `Sidebar.Inset`, which takes the main-column margin and shadow
through `peer-data-[variant=inset]` (the Inset reads `data-variant` from the sibling `peer` element).

### Non-collapsing column

```svelte
<Sidebar.Root collapsible="none">…</Sidebar.Root>
```

No Sheet on mobile, no `data-state`, no `toggle` effect. Use this when the sidebar is always visible.

### Keyboard shortcut

Ctrl+B or Cmd+B toggles the sidebar. The handler ignores events with `defaultPrevented`, `repeat`,
`altKey`, `shiftKey`, and events whose target is an input, textarea, select, or contentEditable element.
The key binding is set by the `SIDEBAR_KEYBOARD_SHORTCUT` constant and is not a prop.

### Close the mobile sheet after navigating

```svelte
<script lang="ts">
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const sidebar = Sidebar.useSidebar();
</script>

<Sidebar.MenuButton onclick={() => sidebar.setOpenMobile(false)}>
  {#snippet child({ props })}
    <a href="/inbox" {...props}><span>Inbox</span></a>
  {/snippet}
</Sidebar.MenuButton>
```

`setOpenMobile(false)` closes only the mobile sheet. On desktop it does nothing, so use `setOpen(false)` there or check `sidebar.isMobile` first. `useSidebar()` must run inside `Sidebar.Provider`.

### Cookie persistence

`setOpen` writes `sidebar:state=<bool>` with a 7-day max age. The registry never reads it. To
restore state on load, read the cookie in your layout and pass it to `open`.

## Styling and theming

- `color` and `activeColor` on Provider drive all `data-color` attributes. Colors change with the theme.
- Do not override colors, borders, shadows or corners with `class`. The sidebar relies on `neoretro-border`, `neoretro-shadow`, `neoretro-clr`, `neoretro-focus`, `neoretro-disable`, `neoretro-border-l`.
- Use `class` for layout only: width, height, padding, gap, flex, position offsets.
- CSS variables set by the Provider: `--sidebar-width` (16rem), `--sidebar-width-icon` (3.5rem). Mobile width (18rem) is an inline style on the Sheet content, followed by your `style` prop.
- Floating variant adds `neoretro-shadow`, `rounded`, `neoretro-border` to the inner panel.
- Transitions: `transition-[left,right,width] duration-200 ease-linear` on the container, `transition-[width,height,padding,color,background-color]` on buttons.
- Sheet animations come from the sheet wrapper (`slide-in-from-*`, `animate-*`).

## Accessibility and keyboard

- Trigger: `button type="button"` with `<span class="sr-only">Toggle Sidebar</span>`. Focus ring via `neoretro-focus`.
- Rail: `aria-label="Toggle Sidebar"`, `title`, `tabIndex={-1}` (not in the tab order). Mouse-only.
- Mobile sheet is a Dialog: focus is trapped, Escape closes, and an outside pointer interaction closes. These are the Bits Dialog defaults (`trapFocus` true, `escapeKeydownBehavior` and `interactOutsideBehavior` `'close'`). Sidebar does not override them.
- Mobile sheet title is the sr-only text "Sidebar" and description "Displays the mobile sidebar." (hard-coded English).
- Ctrl/Cmd+B: shortcut is skipped in text fields.
- MenuButton with tooltip: tooltip opens on focus too (Tooltip Root defaults; `ignoreNonKeyboardFocus` is not set).
- `aria-disabled` and `disabled` are styled through `neoretro-disable`.
- The consumer must supply: visible labels for icon-only buttons (`MenuButton` icon-only without `tooltipContent`, `MenuAction`, `GroupAction`, `Trigger` already has sr text), `aria-current="page"` on the active link (the wrapper sets only `data-active`), and a label for the navigation landmark (wrap `Sidebar.Content` in `nav` if needed; the wrapper uses `div`).

## Pitfalls

- **One breakpoint for the split.** `IsMobile` is `(width < 48rem)`, and the desktop CSS uses `md:` (`48rem`). Both switch at the same width at any font size.
- **`restProps` and `class` land on one element per breakpoint.** With `collapsible="none"` they go on the root `div`; on mobile they go on `Sheet.Content`; on desktop they go on the container. `id`, `style`, `onclick`, and `data-*` passed to `Sidebar.Root` therefore sit on a different element at each breakpoint. Put them on `Sidebar.Content` if you need one element at both.
- **Desktop `ref` binds the outer wrapper.** On desktop `ref` is the outer `div` (`group peer md:block hidden`), not the container that receives `restProps` and `class`. On mobile `ref` is `Sheet.Content`; with `collapsible="none"` it is the root `div`.
- **Mobile sheet ignores `variant` and `collapsible=icon`.** The Sheet is rendered for any collapsible except `none`, without the icon rail.
- **`onOpenChange` misses mobile.** `setOpenMobile` does not call `onOpenChange`, and `Provider.open` does not change. Only desktop `setOpen` calls it.
- **Cookie is write-only.** The provider writes `sidebar:state`. Nothing in the registry reads it, and `open` defaults to `true`. Expect a server-rendered expanded sidebar unless you restore state yourself.
- **Context required.** Every part calls `getContext('sidebarColor')` or `useSidebar()`. Using a part outside `Sidebar.Provider` throws (`sidebarColor is not a function`, or `sidebar` is undefined).
- **Rail `onclick` replaces toggle.** The rail sets `onclick={sidebar.toggle}`, then spreads rest props. A passed `onclick` wins and the rail stops toggling.
- **Trigger overrides.** The trigger forces `color`, `noShadow`, `size="icon"`, and `type="button"` after `...rest`. Passing `size`, `noShadow`, `type`, or `color` has no effect. `class` is merged.
- **Attributes after `data-*`.** The group label, group action, menu button, menu action, menu sub-button and menu badge spread rest props last. You can override `data-slot`, `data-sidebar`, and `data-color`. Some consumers rely on this for selectors; do not change `data-slot` in app code.
- **Skeleton width is derived from the id.** The skeleton hashes the component id into 50% to 89%, so server and client render the same width. Different skeletons get different widths.
- **Menu-button tooltip on mobile.** `hidden` is true on mobile, so the tooltip never shows there.
- **`bits-ui` is not declared.** The registry entry lists `@lucide/svelte` as a devDependency but not `bits-ui`. Install `bits-ui` yourself.
- **Differences from shadcn-svelte.** Provider takes `color` and `activeColor` (required). `MenuButton` and `MenuSubButton` take `isActive` plus `size`. `MenuSubButton` is `size="sm" | "md"` (no `lg`). Cookie name differs (see above). Here `Sidebar.Provider` `onOpenChange` fires on desktop `setOpen` only.
- **Hard-coded strings.** "Toggle Sidebar", "Sidebar", "Displays the mobile sidebar." are not props.
- **`Sidebar.Input` color.** Passing `color` switches the input from `bg-background` to `neoretro-clr`. Forgetting this leaves theme colors inconsistent.
- **Trigger in the Inset.** The trigger does not need to be inside `Sidebar.Root`. It works anywhere under the Provider.
- **`Trigger` has two export names.** The package exports the same component as `SidebarTrigger` and `Trigger`. Both names work.

## Playground spec

```json
{
  "component": "sidebar",
  "events": [
    { "name": "onOpenChange", "part": "Sidebar.Provider", "signature": "(open: boolean) => void" },
    { "name": "onclick", "part": "Sidebar.Trigger", "signature": "(e: MouseEvent) => void" }
  ],
  "parts": [
    {
      "part": "Sidebar.Provider",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Surface color for all parts."
        },
        {
          "name": "activeColor",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Color of active menu buttons."
        },
        {
          "name": "open",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": true,
          "description": "Desktop open state."
        },
        {
          "name": "onOpenChange",
          "type": "(open: boolean) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Fires on desktop open changes."
        }
      ]
    },
    {
      "part": "Sidebar.Root",
      "props": [
        {
          "name": "side",
          "type": "'left' | 'right'",
          "control": "select",
          "options": ["left", "right"],
          "default": "left",
          "required": false,
          "bindable": false,
          "description": "Edge to dock to."
        },
        {
          "name": "variant",
          "type": "'sidebar' | 'floating' | 'inset'",
          "control": "select",
          "options": ["sidebar", "floating", "inset"],
          "default": "sidebar",
          "required": false,
          "bindable": false,
          "description": "Desktop visual variant."
        },
        {
          "name": "collapsible",
          "type": "'offcanvas' | 'icon' | 'none'",
          "control": "select",
          "options": ["offcanvas", "icon", "none"],
          "default": "offcanvas",
          "required": false,
          "bindable": false,
          "description": "Collapse behavior."
        }
      ]
    },
    {
      "part": "Sidebar.MenuButton",
      "props": [
        {
          "name": "size",
          "type": "'default' | 'sm' | 'lg'",
          "control": "select",
          "options": ["default", "sm", "lg"],
          "default": "default",
          "required": false,
          "bindable": false,
          "description": "Button height and text size."
        },
        {
          "name": "isActive",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Active styling, uses activeColor."
        },
        {
          "name": "tooltipContent",
          "type": "Snippet | string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Tooltip text, shown only when collapsed on desktop."
        },
        {
          "name": "tooltipContentProps",
          "type": "object",
          "control": "json",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Extra props for Tooltip.Content."
        }
      ]
    },
    {
      "part": "Sidebar.MenuAction",
      "props": [
        {
          "name": "showOnHover",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Show only on hover or focus."
        }
      ]
    },
    {
      "part": "Sidebar.MenuSkeleton",
      "props": [
        {
          "name": "showIcon",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Show the icon placeholder."
        }
      ]
    },
    {
      "part": "Sidebar.MenuSubButton",
      "props": [
        {
          "name": "size",
          "type": "'sm' | 'md'",
          "control": "select",
          "options": ["sm", "md"],
          "default": "md",
          "required": false,
          "bindable": false,
          "description": "Text size."
        },
        {
          "name": "isActive",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Active styling, uses activeColor."
        }
      ]
    },
    {
      "part": "Sidebar.Trigger",
      "props": [
        {
          "name": "onclick",
          "type": "(e: MouseEvent) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Runs before the toggle."
        }
      ]
    },
    {
      "part": "Sidebar.Separator",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": "black",
          "required": false,
          "bindable": false,
          "description": "Separator color (wrapper default)."
        },
        {
          "name": "thickness",
          "type": "'xs' | 'sm' | 'md' | 'lg'",
          "control": "select",
          "options": ["xs", "sm", "md", "lg"],
          "default": "sm",
          "required": false,
          "bindable": false,
          "description": "Border thickness."
        },
        {
          "name": "style",
          "type": "'solid' | 'dashed' | 'dotted'",
          "control": "select",
          "options": ["solid", "dashed", "dotted"],
          "default": "solid",
          "required": false,
          "bindable": false,
          "description": "Border style."
        },
        {
          "name": "orientation",
          "type": "'horizontal' | 'vertical'",
          "control": "select",
          "options": ["horizontal", "vertical"],
          "default": "horizontal",
          "required": false,
          "bindable": false,
          "description": "Separator orientation."
        }
      ]
    },
    {
      "part": "Sidebar.Input",
      "props": [
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": "",
          "required": false,
          "bindable": true,
          "description": "Input value."
        },
        {
          "name": "placeholder",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Placeholder text."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": {
        "Sidebar.Provider": { "color": "white", "activeColor": "yellow", "open": true },
        "Sidebar.Root": { "side": "left", "variant": "sidebar", "collapsible": "offcanvas" },
        "Sidebar.MenuButton": { "size": "default", "isActive": true }
      }
    },
    {
      "name": "floating-icon",
      "props": {
        "Sidebar.Provider": { "color": "white", "activeColor": "yellow", "open": true },
        "Sidebar.Root": { "side": "left", "variant": "floating", "collapsible": "icon" },
        "Sidebar.MenuButton": { "size": "default", "isActive": false }
      }
    }
  ],
  "slots": [
    { "name": "children", "part": "Sidebar.GroupLabel", "sample": "Application" },
    { "name": "children", "part": "Sidebar.MenuButton", "sample": "Home" },
    { "name": "children", "part": "Sidebar.MenuSubButton", "sample": "Project A" },
    { "name": "children", "part": "Sidebar.MenuBadge", "sample": "3" },
    { "name": "children", "part": "Sidebar.Header", "sample": "Acme" },
    { "name": "children", "part": "Sidebar.Footer", "sample": "v1" }
  ]
}
```
