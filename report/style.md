---
name: style
title: Style and Themes
type: ui
category: theming
import: '#lib/components/ui/style/index.js'
source: src/lib/registry/ui/style/
underlying:
  [
    mode-watcher@1.1.0 ModeWatcher,
    mode-watcher@1.1.0 mode,
    theme,
    setTheme,
    setMode,
    resetMode,
    toggleMode,
    userPrefersMode,
    systemPrefersMode,
  ]
---

# Style and Themes

## Overview

The theming layer for Neo-Retro. It bundles:

- `ThemeInit`: loads Tailwind, the Neo-Retro CSS utilities, the 1262 theme palettes, and mode-watcher. It applies a default theme on first visit and repairs a saved theme id that is not in the palettes.
- `ThemePicker`: a button that opens a searchable dialog of all themes, with mode and style filters, favourites, a live preview, shuffle, and reset.
- `Themes`: the array of theme metadata (`id`, `label`, `mode`, `tags`) that the picker uses.

Use it once, at the root layout. Use `ThemeInit` alone if you only need the palettes and your own switcher. Use `mode-watcher` directly if you do not want the Neo-Retro palettes.

## Install

`bun x shadcn-svelte@latest add style`

Registry dependencies (registry.json): `background-pattern`, `badge`, `button`, `card`, `dialog`, `input-group`, `slider`, `toggle-group`.
Dev dependencies (registry.json): `@lucide/svelte`, `mode-watcher`.
Not listed in registry.json but imported: `tw-animate-css` (imported by `tailwind.css`), `tailwindcss` (`@import 'tailwindcss'`).

## Quick start

Root layout:

```svelte
<script lang="ts">
  import { ThemeInit, ThemePicker } from '#lib/components/ui/style/index.js';

  let { children } = $props();
</script>

<ThemeInit>
  <div class="top-4 right-4 fixed z-50">
    <ThemePicker backgroundColor="bright-black" />
  </div>
  {@render children()}
</ThemeInit>
```

`ThemeInit` must wrap the app. Without it, no palette loads, no `data-theme` is set, and `ThemePicker` has no themes to apply.

## Anatomy

```
ThemeInit (component, no DOM of its own)
├── ModeWatcher (mode-watcher; injects head script, sets class "dark" and data-theme on <html>)
└── children snippet
ThemePicker (component)
└── Dialog.Root
    ├── Dialog.Trigger → Button (color yellow, icon size) + sr-only "Theme"
    └── Dialog.Content (color = backgroundColor)
        ├── Header: title "Choose a theme", count of shown themes
        ├── InputGroup search (Enter applies, Arrow keys move)
        ├── ToggleGroup mode filter (All, Dark, Light) and tag filter (All, High contrast, Soft, True colors, Mono)
        ├── Shuffle button (magenta)
        ├── ThemePreview (scoped preview of the highlighted theme)
        ├── Theme list: section "Favourites" and section "All themes"; each row = apply button + star button
        └── Dialog.Footer (Cancel close in red) + Reset button (magenta)
```

| Part           | Export names                              | Renders                                                  | Required?                |
| -------------- | ----------------------------------------- | -------------------------------------------------------- | ------------------------ |
| ThemeInit      | `ThemeInit`                               | `ModeWatcher` plus `children`                            | none (children optional) |
| ThemePicker    | `ThemePicker`                             | Dialog trigger button and dialog                         | none                     |
| Themes         | `Themes` (value)                          | none (data array)                                        | n/a                      |
| ThemePreview   | none (internal)                           | scoped `div` with sample components                      | `item` (internal)        |
| Palette CSS    | none (`colors.css`, `tailwind.css`)       | global CSS, loaded by `ThemeInit` through `tailwind.css` | n/a                      |
| FavoriteThemes | none in `index.ts` (`favorite-themes.ts`) | none (`string[]`)                                        | n/a                      |

`index.ts` exports exactly: `ThemeInit`, `ThemePicker`, `Themes`.

## Neo-Retro API

### ThemeInit

| prop       | type      | default     | required | bindable | what it does                                    |
| ---------- | --------- | ----------- | -------- | -------- | ----------------------------------------------- |
| `children` | `Snippet` | `undefined` | no       | no       | Rendered after `ModeWatcher`. Put the app here. |

Behavior:

- Passes `defaultMode="system"` (`defaultMode` from `themes.ts`) and `defaultTheme={initialTheme()}` to `ModeWatcher`.
- `initialTheme()` (runs once at init): on the server returns `undefined`, because the server cannot know the visitor's mode; the client effect then picks the theme. In the browser it reads `localStorage['mode-watcher-mode']` (fallback `system`). If the result is light, or it is `system` and `matchMedia('(prefers-color-scheme: light)')` matches, it uses the default light theme, otherwise the default dark theme. Used only when no theme is saved yet.
- `$effect`: once `mode.current` is known, if `theme.current` is empty or is not in `themeMap`, calls `setTheme(getDefaultThemeForMode(mode.current))`. This picks the first-visit theme when nothing is saved, and repairs a saved theme id that does not exist in the palettes.
- Imports `./tailwind.css` (the Neo-Retro utilities and all palettes through `colors.css`).

Data attributes set: none by this component. `ModeWatcher` sets `data-theme` on `<html>` and toggles the `dark` class.

### ThemePicker

| prop              | type     | default    | required | bindable | what it does                                                     |
| ----------------- | -------- | ---------- | -------- | -------- | ---------------------------------------------------------------- |
| `class`           | `string` | `''`       | no       | no       | Applied to the trigger `Button` (not the dialog). Layout only.   |
| `backgroundColor` | `Color`  | `'yellow'` | no       | no       | Background color of the dialog surface (`Dialog.Content color`). |

No events or callbacks are exposed. No snippets are accepted.

Fixed internal values you cannot change through props:

- Trigger: `Button color="yellow" size="icon"`, icon `PaintbrushIcon`, sr-only text "Theme".
- Dialog header: "Choose a theme", count text "N themes shown".
- Search placeholder "Search themes...", aria-label "Search themes".
- Mode filter (ToggleGroup, color blue, aria-label "Filter by theme mode"): All, Dark, Light.
- Tag filter (ToggleGroup, color blue, aria-label "Filter by theme style"): All, High contrast (`high-contrast`), Soft (`soft`), True colors (`true-colors`), Mono (`mono`).
- Shuffle: `Button color="magenta"`, aria-label "Shuffle theme".
- Footer: `Dialog.Footer showCloseButton closeColor="red"` (Cancel), and a `Dialog.Close` rendered as a magenta "Reset" button that calls `resetToDefaultTheme()`.
- Sections: "Favourites" (stars) and "All themes". Empty state: "No matching themes found."
- Favourites storage key: `localStorage['neoretro-favorite-themes']` (JSON array of ids).

Row structure (per theme): a `li` with `data-row={id}` and `data-theme={id}`; an apply button (`aria-label="Apply <label> theme"`, `aria-current="true"` for the active theme) and a star button (`aria-label="Favourite <label>"`, `aria-pressed`). Six color dots (red, yellow, green, cyan, blue, magenta).

Search and keyboard:

- Search is case-insensitive fuzzy match on the label and the id. Scoring favors starts of words.
- Results sort by score, then label. Favourites that match appear first in their own section.
- ArrowDown/ArrowUp move the highlight through the ordered list. From a row button, focus moves too.
- Enter in the search field applies the highlighted theme. With no highlight and a query, it applies the first result. With no query and no highlight, it applies the row of the current theme.
- Enter on a row button uses native click (applies that theme).
- Shuffle picks a random theme from the visible list except the current one.

### Non-component exports

From `themes.ts` (importable by path; only `Themes` is re-exported from `index.ts`):

- `type ThemeTag = 'high-contrast' | 'soft' | 'true-colors' | 'mono'`
- `type ThemeOption = { id: string; label: string; mode: 'light' | 'dark'; tags: ThemeTag[] }`
- `Themes: ThemeOption[]` (from `themes.json`; 1262 entries: 930 dark, 332 light; tag counts: high-contrast 633, true-colors 797, soft 145, mono 29)
- `themeMap: Map<string, ThemeOption>`
- `defaultDarkTheme: string` and `defaultLightTheme: string`: first favourite of that mode, otherwise the first theme of that mode.
- `getDefaultThemeForMode(currentMode?: string | null): string`: light gives `defaultLightTheme`, anything else gives `defaultDarkTheme`.
- `defaultMode = 'system'`
- `applyTheme(id: string): void`: no-op for an unknown id; otherwise `setTheme(id)` and `setMode(theme.mode)`.
- `resetToDefaultTheme(): void`: applies `getDefaultThemeForMode(mode.current)`.

From `favorite-themes.ts` (not in `index.ts`):

- `FavoriteThemes: string[]`: `nord`, `catppuccin-mocha`, `dracula`, `12-bit-rainbow`, `tomorrow`, `sequoia-monochrome-dark`, `x`, `hax0r-gr33n`, `catppuccin-latte`, `modus-operandi`, `sequoia-monochrome-light`, `gruvbox-dark`, `gruvbox-light`, `seedflip-abyss`. All 14 exist in `themes.json`. Used as the default favourites list and to pick the default dark and light themes.

Internal, not exported: `ThemePreview` with prop `item: ThemeOption` (required). It sets `data-theme={item.id}` and scopes `--color-background`, `--color-foreground`, and `--color-<name>` / `--color-on-<name>` for all 16 palette names to that theme's variables. It renders a Badge (`item.mode`), a Card, Buttons (blue, white, red, green, yellow), a Slider, and five bars. Some parts are hidden below `md`.

## Underlying API (mode-watcher 1.1.0)

`ModeWatcher` props. The wrapper passes only `defaultMode` and `defaultTheme`. The rest are reachable only if you use `ModeWatcher` yourself:

| prop                         | type                                           | library default        | wrapper                                |
| ---------------------------- | ---------------------------------------------- | ---------------------- | -------------------------------------- |
| `track`                      | `boolean`                                      | `true`                 | not passed                             |
| `defaultMode`                | `'dark' \| 'light' \| 'system'`                | `'system'`             | `'system'`                             |
| `defaultTheme`               | `string`                                       | `''`                   | `initialTheme()`                       |
| `themeColors`                | `{ dark: string; light: string } \| undefined` | `undefined`            | not passed (sets the theme-color meta) |
| `disableTransitions`         | `boolean`                                      | `true`                 | not passed                             |
| `darkClassNames`             | `string[]`                                     | `['dark']`             | not passed                             |
| `lightClassNames`            | `string[]`                                     | `[]`                   | not passed                             |
| `modeStorageKey`             | `string`                                       | `'mode-watcher-mode'`  | not passed                             |
| `themeStorageKey`            | `string`                                       | `'mode-watcher-theme'` | not passed                             |
| `nonce`                      | `string`                                       | `''`                   | not passed                             |
| `disableHeadScriptInjection` | `boolean`                                      | `false`                | not passed                             |
| `synchronousModeChanges`     | `boolean`                                      | `false`                | not passed                             |

`ThemeInit` renders `<ModeWatcher defaultTheme={initialTheme()} {defaultMode} />` and forwards nothing else. Consumers who need `track`, custom storage keys, or `themeColors` must mount `ModeWatcher` themselves, which drops the `ThemeInit` repair effect and the first-visit theme choice unless they reproduce them.

Exports used or available from `mode-watcher` (`index.d.ts`):

- `mode` (derived): `.current` is `'light' | 'dark' | undefined` (system preference resolved). Used by `ThemeInit`, `ThemePicker`, `resetToDefaultTheme`.
- `theme` (derived): `.current` is `string | undefined`. The active theme id.
- `setTheme(id: string)`: sets the theme and writes `data-theme` on `<html>`.
- `setMode(mode: 'dark' | 'light' | 'system')`: sets the mode.
- `toggleMode()`, `resetMode()`: available, not used here.
- `userPrefersMode` (`.current` is `'dark' | 'light' | 'system'`), `systemPrefersMode` (`.current` is `'light' | 'dark' | undefined`): available, not used here.
- `modeStorageKey`, `themeStorageKey`: writable boxes for the storage keys.
- `createInitialModeExpression(config?)` and deprecated `generateSetInitialModeExpression`: build the inline head script.
- `ModeWatcher` component (default export of `components/mode-watcher.svelte`).

Not exported from the package index: `setInitialMode`, `defineConfig`.

Behavior: `setTheme` sets `data-theme` on the root element. Dark mode adds the `darkClassNames` (default `dark`) to the root element. The theme-color `meta` is updated when `themeColors` is set.

Palette CSS is not from mode-watcher. It is `colors.css` (see Neo-Retro API and Styling).

## Recipes

**Apply a theme from code**

```ts
import { applyTheme } from '#lib/components/ui/style/themes.js';

applyTheme('nord');
```

**Reset to the mode default**

```ts
import { resetToDefaultTheme } from '#lib/components/ui/style/themes.js';

resetToDefaultTheme();
```

**Read the active theme**

```svelte
<script lang="ts">
  import { mode, theme } from 'mode-watcher';
</script>

<p>{theme.current} ({mode.current})</p>
```

**Show only dark themes in your own list**

```ts
import { Themes } from '#lib/components/ui/style/index.js';

const dark = Themes.filter((t) => t.mode === 'dark');
```

**Read the built-in favourites**

```ts
import { FavoriteThemes } from '#lib/components/ui/style/favorite-themes.js';
```

This module is not re-exported from `index.ts`. Import it by path.

**Put the picker in a header with a custom background**

```svelte
<ThemePicker class="shrink-0" backgroundColor="white" />
```

`class` applies to the trigger button; `backgroundColor` colors the dialog.

**Use the picker without the Neo-Retro palettes**
Do not mount `ThemeInit`; use `ModeWatcher` from `mode-watcher` and your own CSS. `ThemePicker` depends on the palettes and will show unstyled rows.

**Toggle, set, or reset the mode (mode-watcher)**

```svelte
<script lang="ts">
  import { mode, resetMode, setMode, toggleMode, userPrefersMode } from 'mode-watcher';
</script>

<button onclick={toggleMode}>{mode.current === 'dark' ? 'Light' : 'Dark'}</button>
<button onclick={() => setMode('light')}>Light</button>
<button onclick={resetMode}>System</button>
<p>Preference: {userPrefersMode.current}</p>
```

`toggleMode` writes the opposite of `mode.current` into the user preference. `resetMode` sets the preference to `system`. `userPrefersMode.current` is the saved preference (`'dark' | 'light' | 'system'`); `mode.current` is what is applied.

**Read the OS preference**

```ts
import { systemPrefersMode } from 'mode-watcher';

// systemPrefersMode.current: 'light' | 'dark' | undefined (undefined until read in the browser)
```

`systemPrefersMode.tracking(false)` stops the OS listener. `ModeWatcher track={false}` does the same through props (not reachable through `ThemeInit`).

**Scope a theme to one region**

```svelte
<div data-theme="dracula" class="bg-background text-foreground">
  <!-- components inside read the dracula palette -->
</div>
```

Every palette is a `[data-theme='<id>']` selector, so any ancestor can carry it.

## Styling and theming

### Palette variables (`colors.css`)

Each of the 1262 `[data-theme='<id>']` blocks defines exactly 34 variables:

- Base: `--black`, `--red`, `--green`, `--yellow`, `--blue`, `--magenta`, `--cyan`, `--white`
- Bright: `--bright-black`, `--bright-red`, `--bright-green`, `--bright-yellow`, `--bright-blue`, `--bright-magenta`, `--bright-cyan`, `--bright-white`
- Text on each color: `--text-on-black` ... `--text-on-white` and `--text-on-bright-black` ... `--text-on-bright-white` (16 total)
- Surface: `--primary-background`, `--primary-foreground`

`tailwind.css` maps them (`@theme inline`) to Tailwind colors: `--color-background` and `--color-foreground` (from primary), `--color-<name>` (from base and bright names), `--color-on-<name>` (from `--text-on-<name>`). Fixed values: `--color-border: #000`, `--shadow-shadow: 4px 4px 0px 0px #000`, `--spacing-boxShadowX: 4px`, `--spacing-boxShadowY: 4px`, `--radius: 4px`. `--ring` is `#000` on `:root` and `#fff` under `.dark`.

### Color attributes (`data-color` family)

`tailwind.css` (`@layer base`) maps a color name to the component variables `--clr` (background) and `--on-clr` (text). Values: any `Color` name from `_shared.md` (16 names) plus the `-inverse` variants.

| attribute                         | sets                                                                  | notes                                                                                         |
| --------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `data-color="<name>"`             | `--clr`, `--on-clr`                                                   | default with no value: `--clr: var(--color-background)`, `--on-clr: var(--color-foreground)`. |
| `data-color="<name>-inverse"`     | `--clr: var(--color-on-<name>)`, `--on-clr: var(--color-<name>)`      | 16 inverse variants.                                                                          |
| `data-color="inverse"`            | `--clr: var(--color-foreground)`, `--on-clr: var(--color-background)` |                                                                                               |
| `data-active-color="<name>"`      | `--clr-active`, `--on-clr-active`                                     | pairs for active state.                                                                       |
| `data-inactive-color="<name>"`    | `--clr-inactive`, `--on-clr-inactive`                                 | pairs for inactive state.                                                                     |
| `data-hover-color="<name>"`       | `--clr-hover`, `--on-clr-hover`                                       | pairs for hover state.                                                                        |
| `data-highlighted-color="<name>"` | `--clr-highlighted`, `--on-clr-highlighted`                           | pairs for highlighted state.                                                                  |

Theme-level `data-theme` sits on `<html>` (set by mode-watcher) and on the preview and rows inside `ThemePicker`.

### CSS utilities (`tailwind.css`)

| utility                                                       | what it applies                                                                                                                                        |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `neoretro-border`                                             | `border-border border-2` (black 2px)                                                                                                                   |
| `neoretro-border-b`, `neoretro-border-t`, `neoretro-border-l` | same on one side                                                                                                                                       |
| `neoretro-shadow`                                             | `shadow-shadow` (4px 4px hard shadow); on `data-pressable` active state, translates by the box-shadow spacing and drops the shadow                     |
| `neoretro-shadow-bob`                                         | 1.25 s infinite bob animation using the `neoretro-shadow-bob` keyframes                                                                                |
| `neoretro-progress-indeterminate`                             | 1.5 s infinite sweep of a 30%-wide bar across its track, using the `neoretro-progress-indeterminate` keyframes (`progress` uses it for `value={null}`) |
| `neoretro-clr`                                                | `bg-clr text-on-clr`, selection inverted                                                                                                               |
| `neoretro-hover`                                              | hover, highlighted, and selected states swap to the `-hover` pair                                                                                      |
| `neoretro-selected`                                           | `data-selected` swaps to the `-hover` pair                                                                                                             |
| `neoretro-highlighted`                                        | `data-highlighted` and `data-[state=open]` swap to the highlighted pair                                                                                |
| `neoretro-focus`                                              | `:where(&:focus-visible)` position relative; focus-visible outline `ring` 4px offset 2px solid, z-10                                                   |
| `neoretro-link`                                               | wavy underline on hover, offset 2                                                                                                                      |
| `neoretro-overlay`                                            | fixed full-screen `bg-black/50` with blur and open/close fade (z-50, 200 ms)                                                                           |
| `neoretro-animate`                                            | open/close zoom-in/out 95 with 200 ms duration                                                                                                         |
| `neoretro-disable`                                            | `cursor-not-allowed line-through contrast-75 saturate-75`                                                                                              |
| `neoretro-invalid`                                            | `aria-invalid` red line-through, 2px decoration                                                                                                        |

Custom variant: `dark` (`&:is(.dark *)`). Use `dark:` in classes when the page uses the `.dark` class.

Base layer: `*` antialiased; `html` smooth scroll; `body` background and foreground with `min-h-screen` and selection inverted; `h1`-`h6` sizes, weights, and margins.

### Animations and transitions

`neoretro-shadow-bob` and `neoretro-progress-indeterminate` each have their own keyframes. `neoretro-animate`, `neoretro-overlay`: `animate-in`/`animate-out` from tw-animate-css, 200 ms.

## Accessibility and keyboard

- `ThemePicker` trigger has an sr-only label "Theme".
- The dialog is built on bits-ui Dialog (focus handling and Escape behavior come from that library).
- Search input aria-label "Search themes"; ToggleGroups have aria-labels.
- Theme rows: the apply button announces "Apply <label> theme"; `aria-current="true"` marks the active theme; the star button uses `aria-pressed`.
- Keyboard: type to search; ArrowDown and ArrowUp move the highlight; Enter applies; Tab moves between row buttons and the star buttons.
- Mouse hover (`pointerenter` with `pointerType === 'mouse'`) and focus both update the preview.
- Mobile: the list uses horizontal swipe for the filter row and a full-height dialog below `sm`.
- The consumer must supply a label for `ThemePicker` if the sr-only text "Theme" is not enough, and must not hide the dialog from the accessibility tree.

## Pitfalls

- **`neoretro-shadow-bob` shadow is fixed black.** Its keyframe uses `#000`, not a theme variable, so the bobbing shadow does not follow the palette.
- **`ThemePicker` props are fixed.** It accepts only `class` and `backgroundColor`. Trigger size, dialog footer color (red), and reset color (magenta) cannot be changed.
- **`class` goes to the trigger, not the dialog.** Do not expect it to style the dialog.
- **`FavoriteThemes` is not exported from `index.ts`.** Import from `favorite-themes.ts`.
- **`Themes` and the palette CSS both load on import.** Importing `ThemeInit` pulls the full 1262-palette CSS and all theme data into the bundle.
- **Storage keys are fixed.** Favourites use `neoretro-favorite-themes`. `ThemeInit` reads mode-watcher's default `mode-watcher-mode` key. If you pass a custom `modeStorageKey` to `ModeWatcher` yourself, the first-visit default will ignore it. This wrapper does not pass one.
- **Saved favourites replace the defaults.** Once a user toggles a star, `favorites` is their list. Changing `FavoriteThemes` in code does not affect users who already have a saved list.
- **Unknown saved theme is repaired only in `ThemeInit`.** Without `ThemeInit`, a removed theme id stays on `<html>`.
- **`initialTheme()` runs once.** Changes to `prefers-color-scheme` after load do not change the first-visit default, but mode-watcher tracks system mode normally.
- **`applyTheme` silently ignores unknown ids.** It returns without changes.
- **`Themes` contains `label` and `id` only.** There is no description or preview image.
- **`defaultDarkTheme` and `defaultLightTheme` use `!`.** If `themes.json` has no dark or no light theme, the module throws at load. The current data has both.
- **Labels are British spelling.** "Favourites", "Favourite <label>". Change in source if your UI is US English.
- **Performance.** The list is virtualized: only the rows in view, plus a few on each side, are rendered. Row heights are fixed for this (heading 24px, theme 48px plus an 8px gap).
- Differences from shadcn-svelte: shadcn-svelte does not ship palettes or a theme picker. Mode handling is provided by mode-watcher.

## Playground spec

```json
{
  "component": "style",
  "events": [],
  "parts": [
    {
      "part": "ThemeInit",
      "props": [
        {
          "name": "children",
          "type": "Snippet",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "App content rendered inside ModeWatcher."
        }
      ]
    },
    {
      "part": "ThemePicker",
      "props": [
        {
          "name": "backgroundColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": "yellow",
          "required": false,
          "bindable": false,
          "description": "Dialog surface color."
        },
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "default": "",
          "required": false,
          "bindable": false,
          "description": "Extra classes on the trigger button (layout only)."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "ThemePicker": { "backgroundColor": "yellow", "class": "" } } },
    { "name": "header", "props": { "ThemePicker": { "backgroundColor": "bright-black", "class": "shrink-0" } } }
  ],
  "slots": [{ "name": "children", "part": "ThemeInit", "sample": "App content" }]
}
```
