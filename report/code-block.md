---
name: code-block
title: Code Block
type: ui
category: data
import: "#lib/components/ui/code-block/index.js"
source: src/lib/registry/ui/code-block/
underlying: [shiki@4.8.3 createHighlighter, shiki@4.8.3 codeToTokens, @shikijs/magic-move@4.8.3 ShikiMagicMove, mode-watcher@1.1.0 mode and userPrefersMode]
---

# Code Block

## Overview

A syntax-highlighted code panel with an optional header (title or language badge, variant picker, custom actions, collapse toggle, download and copy buttons). Highlighting is done by Shiki on the client. When variants are given and no `highlightedLines` or pre-rendered `html` is used, switching variants animates the diff with `@shikijs/magic-move`.

Use it for code you want to show with a header and controls. Use a plain `<pre><code>` for static snippets that need no chrome.

## Install

`bun x shadcn-svelte@latest add code-block`

Registry dependencies: `badge`, `button`, `dropdown-menu`, `spinner`.
Dev dependencies: `@lucide/svelte` (icons check, chevron-down, copy, download), `@shikijs/magic-move`, `mode-watcher`, `shiki`.
Imports not listed in the registry: `svelte/transition`.

## Quick start

```svelte
<script lang="ts">
  import { CodeBlock } from '#lib/components/ui/code-block/index.js';

  const shiki = {
    themes: ['nord', 'github-light'],
    langs: ['ts'],
    lightTheme: 'github-light',
    darkTheme: 'nord',
  };
</script>

<CodeBlock {shiki} color="red" headerColor="yellow" lang="ts" title="app.ts" copy code={'const a = 1'} />
```

`color` and `headerColor` are typed as required and have no default. `lang` is needed for highlighting, and `lang` must also be listed in `shiki.langs` (or `langs`). The block loads every theme you name (`theme`, `lightTheme`, `darkTheme`, `shiki.lightTheme`, `shiki.darkTheme`), so those do not have to be in `shiki.themes` (or `themes`). With no theme named and no listed theme, the header shows "Theme required". Grammars load only from `shiki.langs` (or `langs`).

## Anatomy

```
CodeBlock (div, data-slot="code-block")
├── header row (div, data-color=headerColor)          [when showHeader]
│   ├── icon frame (span)                             [when icon]
│   ├── title span | Badge(lang) | Badge("No code to display") | Badge("Theme required")
│   └── right group
│       ├── DropdownMenu (variants)                   [when variants]
│       ├── actions snippet                           [when actions]
│       ├── collapse Button (aria-label Expand/Collapse code)
│       ├── download Button (aria-label "Download code")
│       └── copy Button (aria-label "Copy code" / "Copied")
└── body (grid wrapper, inert when hidden)
    └── token area
        ├── ShikiMagicMove (animated variants) | token lines (div[role=region]) | html <pre>
        ├── plain <pre> when no lang
        └── overlay "Show N more lines" when truncated
```

| Part                     | Export names                      | Renders                               | Required?                          |
| ------------------------ | --------------------------------- | ------------------------------------- | ---------------------------------- |
| CodeBlock                | `CodeBlock` (named and `default`) | `div` root with inner header and body | `color`, `headerColor` (type only) |
| CodeBlockBody (internal) | none                              | Shiki token lines or `ShikiMagicMove` | n/a                                |
| Variant store (internal) | none in index                     | `getKeyedVariant`, `setKeyedVariant`  | n/a                                |

## Neo-Retro API

### CodeBlock

The props type is `WithElementRef<HTMLAttributes<HTMLDivElement>>` plus the fields below. Every HTML div attribute not listed here goes to the root via `...restProps`.

| prop               | type                     | default                | required   | bindable | what it does                                                                                                                                                                       |
| ------------------ | ------------------------ | ---------------------- | ---------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ref`              | `HTMLDivElement \| null` | `null`                 | no         | yes      | Root div element.                                                                                                                                                                  |
| `class`            | `string`                 | none                   | no         | no       | Extra classes on the root (layout only).                                                                                                                                           |
| `color`            | `Color`                  | none                   | yes (type) | no       | Passed to Badge, Button, DropdownMenu.Content and Spinner.                                                                                                                         |
| `headerColor`      | `Color`                  | none                   | yes (type) | no       | Header row `data-color` and the "Show N more lines" overlay `data-color`.                                                                                                          |
| `code`             | `string`                 | `undefined`            | no         | no       | Source text. Used when `variants` is empty.                                                                                                                                        |
| `lang`             | `string`                 | `undefined`            | no         | no       | Language id. Aliases (one step only): `console`, `shell`, `sh` to `bash`; `plaintext` to `text`; `text` to `txt`. Without it, code is shown as plain `<pre>`.                      |
| `html`             | `string`                 | `undefined`            | no         | no       | Pre-highlighted HTML, inserted with `{@html}`. Bypasses Shiki and magic-move. `lines` applies to it; the line count comes from `code` when set, otherwise from the text of `html`. |
| `title`            | `string`                 | `undefined`            | no         | no       | Replaces the language badge with a title span. Also the default download name and the aria-label of the token region.                                                              |
| `icon`             | `Component`              | `undefined`            | no         | no       | Rendered in a 7x7 frame at the start of the header.                                                                                                                                |
| `copy`             | `boolean`                | `false`                | no         | no       | Shows the copy button, which writes the active variant's code, or `code`, or else the text of `html`, to `navigator.clipboard`. The button is hidden when there is no text.        |
| `download`         | `string \| boolean`      | `undefined`            | no         | no       | Shows the download button when not `false`/`undefined`. A string is the filename. `true` uses `title` or `code.<lang or txt>`. Hidden when there is no text (see `copy`).          |
| `numbered`         | `boolean`                | `false`                | no         | no       | Line numbers. Works in the token view and in animated mode.                                                                                                                        |
| `wrap`             | `boolean`                | `false`                | no         | no       | Wrap long lines instead of `min-w-max` scrolling.                                                                                                                                  |
| `showHeader`       | `boolean`                | `true`                 | no         | no       | Hides the whole header row (no copy, download, variant or collapse controls).                                                                                                      |
| `lines`            | `number`                 | `undefined`            | no         | no       | `undefined`: full body. `0`: body hidden at start (header only). `n` or `-n`: preview of `abs(n)` lines, click or chevron expands.                                                 |
| `highlightedLines` | `number[]`               | `undefined`            | no         | no       | 1-based line numbers marked with `data-highlighted` and a left border (`border-current`). Disables animation.                                                                      |
| `tabSize`          | `number`                 | `2`                    | no         | no       | Inline `tab-size` on the code container.                                                                                                                                           |
| `theme`            | `string`                 | `undefined`            | no         | no       | Shiki theme for this block. Loaded even if it is not in `shiki.themes`/`themes`. Alias `gruvbox-dark` maps to `gruvbox-dark-medium`. Overrides mode-based selection.               |
| `lightTheme`       | `string`                 | `undefined`            | no         | no       | Theme used in light mode when `theme` is unset. Falls back to `shiki.lightTheme`. Loaded like `theme`.                                                                             |
| `darkTheme`        | `string`                 | `undefined`            | no         | no       | Theme used in dark mode when `theme` is unset. Falls back to `shiki.darkTheme`. Loaded like `theme`.                                                                               |
| `shiki`            | `CodeBlockShikiConfig`   | `undefined`            | no         | no       | `{ themes, langs, lightTheme?, darkTheme? }`. Its `themes` and `langs` override the `themes` and `langs` props.                                                                    |
| `themes`           | `string[]`               | `[]`                   | no         | no       | Shiki themes to load. Ignored if `shiki.themes` is set.                                                                                                                            |
| `langs`            | `string[]`               | `[]`                   | no         | no       | Shiki languages to load. Ignored if `shiki.langs` is set.                                                                                                                          |
| `defaultVariant`   | `string`                 | `undefined`            | no         | no       | Variant `value` to select first, when no saved choice exists for `variantKey`.                                                                                                     |
| `variantKey`       | `string`                 | `'code-block-variant'` | no         | no       | Storage key. The chosen variant is saved to `localStorage` under this key and shared by all blocks that use the same key.                                                          |
| `variants`         | `CodeBlockVariant[]`     | `[]`                   | no         | no       | `{ value, label?, code }[]`. Shows a DropdownMenu radio group. `label` defaults to `value`.                                                                                        |
| `actions`          | `Snippet`                | `undefined`            | no         | no       | Extra controls rendered before the collapse button.                                                                                                                                |

Snippet: `actions` (no arguments).

Data attributes set: `data-slot="code-block"` on the root; `data-color` on the header row and on the truncation overlay (both from `headerColor`); `data-highlighted` on highlighted token lines. The root also gets `aria-expanded` (when there is content) and `aria-label` "Show N more lines" while truncated.

Color inheritance: `color` goes to Badge, Button (variant trigger, collapse, download, copy), DropdownMenu.Content, and Spinner. `headerColor` goes only to the header row and overlay.

### Non-component exports (index.ts)

- `type CodeBlockShikiConfig = { themes: string[]; langs: string[]; lightTheme?: string; darkTheme?: string }`
- `type CodeBlockVariant = { value: string; label?: string; code: string }`
- `type ViewMode = 'hidden' | 'lines' | 'full'`

## Underlying API (shiki 4.8.3, @shikijs/magic-move 4.8.3)

Shiki is not a component. Only the calls below are used.

- `createHighlighter({ themes, langs })` (from `shiki`, bundle-full, Oniguruma WASM engine by default). The wrapper passes only these two arrays. Highlighter instances are cached in a module-level `Map` keyed by sorted themes and langs and never disposed (Shiki's `highlighter.dispose()` is not called). A rejected load is removed from the cache, so the next call retries.
- `highlighter.codeToTokens(code, { lang, theme })`. The wrapper passes `lang` and `theme` only. `getCodeColors` tokenizes a single space to read `bg`/`fg`.
- Token fields used: `content`, `color`, `fontStyle`. `fontStyle` is a bit field from `@shikijs/vscode-textmate` (`FontStyle`: Italic 1, Bold 2, Underline 4, Strikethrough 8). The wrapper maps 1, 2, 4 and 8 (italic, bold, underline, strikethrough). Not used: `offset`, `type`, `bgColor`, `htmlStyle`, `htmlAttrs`, `explanation`. Result fields used: `bg`, `fg`, `themeName`, `tokens`. Not used: `rootStyle` (when set it replaces `fg`/`bg`), `grammarState`.
- Colors: `normalizeColor` strips a trailing `FF` only from 8-digit `#RRGGBBFF` colors; 6-digit colors are kept.

### Shiki options the wrapper does not expose

Nothing below reaches a consumer through props: `shiki` only carries `themes`, `langs`, `lightTheme`, `darkTheme`, and `code-block` spreads only HTML div attributes. To use these, call Shiki yourself, pass the result as `html`, and read the caveats in Pitfalls.

| option (Shiki)                                                      | where                       | default                    | wrapper       | what it does / why use it                                                                                                               |
| ------------------------------------------------------------------- | --------------------------- | -------------------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `createHighlighter.engine`                                          | `BundledHighlighterOptions` | Oniguruma (WASM)           | not passed    | `createJavaScriptRegexEngine()` (`shiki/engine/javascript`) avoids the WASM file; better for browser bundles.                           |
| `createHighlighter.langAlias`                                       | `BundledHighlighterOptions` | none                       | not passed    | Maps custom names to bundled languages, for example `{ mylang: 'javascript' }`.                                                         |
| `createHighlighter.warnings`                                        | `HighlighterCoreOptions`    | `true`                     | not passed    | Console warnings about potential issues.                                                                                                |
| `codeToTokens.includeExplanation`                                   | `TokenizeWithThemeOptions`  | `false`                    | not passed    | Adds scope explanations per token (costly).                                                                                             |
| `codeToTokens.colorReplacements`                                    | `TokenizeWithThemeOptions`  | none                       | not passed    | Replaces theme colors, e.g. `{ '#ff79c6': '#189eff' }`, or per theme name.                                                              |
| `codeToTokens.tokenizeMaxLineLength`                                | `TokenizeWithThemeOptions`  | `0` (no limit)             | not passed    | Lines longer than this are returned as one uncolored token (minified code).                                                             |
| `codeToTokens.tokenizeTimeLimit`                                    | `TokenizeWithThemeOptions`  | `500` ms                   | not passed    | Stops tokenizing a line after this time (wall clock); the rest of the line stays uncolored. Set `0` to disable.                         |
| `codeToTokens.grammarState` / `grammarContextCode`                  | `TokenizeWithThemeOptions`  | none                       | not passed    | Continue tokenizing from a previous grammar state; `grammarContextCode` prepends context for grammar inference only.                    |
| `codeToHtml` / `codeToHast` options: `themes` (dual or multi theme) | `CodeOptionsMultipleThemes` | single `theme`             | not passed    | `themes: { light, dark }` emits CSS variables (`--shiki-dark`) for both themes; see Recipes.                                            |
| `defaultColor`                                                      | `CodeOptionsMultipleThemes` | `'light'`                  | not passed    | Which theme is inline; `false`, `'light-dark()'` also accepted.                                                                         |
| `colorsRendering`                                                   | `CodeOptionsMultipleThemes` | `'css-vars'`               | not passed    | `'none'` writes only the default color.                                                                                                 |
| `cssVariablePrefix`                                                 | `CodeOptionsMultipleThemes` | `'--shiki-'`               | not passed    | Prefix for the per-theme CSS variables.                                                                                                 |
| `transformers`                                                      | `TransformerOptions`        | none                       | not passed    | Hooks (`preprocess`, `tokens`, `root`, `pre`, `code`, `line`, `span`, `postprocess`) that edit the output; see `@shikijs/transformers`. |
| `decorations`                                                       | `DecorationOptions`         | none                       | not passed    | Wraps ranges (`start`/`end` as offsets or `{line, character}`) with elements or classes.                                                |
| `structure`                                                         | `CodeToHastOptions`         | `'classic'`                | not passed    | `'inline'` renders spans and `<br>` with no `<pre>`/`<code>`.                                                                           |
| `mergeWhitespaces` / `mergeSameStyleTokens`                         | `CodeToHastOptions`         | `true` / `false`           | not passed    | Whitespace merging and DOM-node reduction.                                                                                              |
| `rootStyle`, `tabindex`, `data`, `meta`                             | `CodeToHastOptions`         | `undefined` (`tabindex` 0) | not passed    | Root `<pre>` style, tab index, `data-*`, and fence meta.                                                                                |
| `lang` as a grammar object, `theme` as a theme object               | `CodeToTokensBaseOptions`   | string                     | not reachable | Custom grammars and themes must be loaded with `createHighlighter`; the wrapper's `langs`/`themes` types are `string[]`.                |

### Magic-move options that are reachable

- `ShikiMagicMove` (`@shikijs/magic-move/svelte`): `highlighter`, `lang`, `theme`, `code`, `options`, `onStart`, `onEnd`, plus rest props. The wrapper passes `highlighter`, `lang`, `theme`, `code`, `options` and `class`. `onStart`, `onEnd` and `tabindex` are not passed.
- `options` (`MagicMoveRenderOptions & MagicMoveDifferOptions`). The wrapper sets `{ lineNumbers: numbered, containerStyle: false }`. Only `lineNumbers` is reachable by consumers.
- Render defaults: `duration` 500, `delayMove` 0.3, `delayLeave` 0.1, `delayEnter` 0.7, `delayContainer` 0.4, `easing` 'ease', `globalScale` 1, `stagger` 0, `animateContainer` true, `containerStyle` true (the wrapper sets false, so the container gets no color; the code block's own colors apply).
- Differ defaults: `enhanceMatching` true, `splitTokens` false, `diffCleanup` none, `lineNumbers` false.
- The machine is created once from the `options` object given at init; the renderer re-applies render options through `Object.assign(renderer.options, options)` on each change.
- Renderer (`ShikiMagicMoveRenderer`): `animate` (default true) and `previous`. Not used by the wrapper.
- The stylesheet `@shikijs/magic-move/style.css` sets timing through CSS variables (`--smm-duration`, `--smm-easing`, `--smm-stagger`, `--smm-delay-*`) that the renderer writes on the container.

No CSS variables are read from Shiki. The stylesheet `@shikijs/magic-move/style.css` is imported globally by the component.

mode-watcher (1.1.0) is used for `mode.current` (`'light' | 'dark' | undefined`) and `userPrefersMode.current` to choose the theme when `theme`, `lightTheme`, and `darkTheme` do not resolve. Resolution order: `mode.current`, then `userPrefersMode.current`, then `'dark'`. `mode.current` is `undefined` when the user preference is `system` and the system preference is not yet known, which is why the fallbacks exist. Mount `<ModeWatcher>` (or `ThemeInit` from the style item) so the mode follows the app's switcher. code-block reads the store only, not the `dark` class on `<html>`.

## Recipes

**Light and dark themes that follow the app mode**

```svelte
<CodeBlock {shiki} color="white" headerColor="bright-black" lang="svelte" code={src} />
```

`shiki.lightTheme` and `shiki.darkTheme` are chosen by `mode.current` (see Underlying API). Set `shiki.langs` to include `svelte`.

**Pin one theme for one block**

```svelte
<CodeBlock {shiki} theme="gruvbox-dark-medium" color="white" headerColor="bright-black" lang="ts" code={src} />
```

Any Shiki theme name works here: the block loads it.

**Variants with animated switch**

```svelte
<CodeBlock
  {shiki}
  color="yellow"
  headerColor="bright-black"
  lang="ts"
  variants={[
    { value: 'npm', label: 'npm', code: 'npm i foo' },
    { value: 'bun', label: 'bun', code: 'bun add foo' },
  ]}
  defaultVariant="bun"
/>
```

The chosen value is saved to `localStorage['code-block-variant']`. Use a different `variantKey` for an independent memory.

**Collapsed preview with expand on click**

```svelte
<CodeBlock {shiki} color="white" headerColor="bright-black" lang="ts" lines={8} code={long} />
```

Click anywhere on the block (outside buttons, links, and menus) to expand. The chevron toggles.

**Start fully collapsed (header only)**

```svelte
<CodeBlock {shiki} color="white" headerColor="bright-black" lang="ts" lines={0} title="Hidden" code={src} />
```

**Highlight lines**

```svelte
<CodeBlock {shiki} color="white" headerColor="bright-black" lang="ts" highlightedLines={[3, 4]} code={src} />
```

**Download and copy**

```svelte
<CodeBlock {shiki} color="white" headerColor="bright-black" lang="sh" copy download="install.sh" code={script} />
```

**Custom action**
`children` is not a supported snippet. Use `actions`:

```svelte
<CodeBlock {shiki} color="white" headerColor="bright-black" lang="sh" code={cmd}>
  {#snippet actions()}
    <Button size="icon-sm" color="white" aria-label="Run">Run</Button>
  {/snippet}
</CodeBlock>
```

**Pre-highlighted HTML**

```svelte
<CodeBlock
  color="white"
  headerColor="bright-black"
  html={preRenderedHtml}
  code={rawSource}
  copy
  download="source.ts"
  title="server output"
/>
```

No Shiki config is needed. The HTML is inserted unsanitised, so only pass trusted markup. Copy and download use `code` when it is set, otherwise the text of `html`.

**Dual light and dark output from Shiki (outside the wrapper)**

```ts
import { codeToHtml } from 'shiki';

const html = await codeToHtml(source, {
  lang: 'ts',
  themes: { light: 'github-light', dark: 'nord' },
  defaultColor: 'light',
});
```

Pass `html` to `CodeBlock`. Shiki writes `--shiki-dark` (and other theme) CSS variables on each token. Style them with the `html.dark .shiki, html.dark .shiki span { color: var(--shiki-dark) !important; background-color: var(--shiki-dark-bg) !important; }` rule from Shiki's dual-themes guide, scoped to the block. Mind the html caveats above.

**Transformers, decorations, or line markers (outside the wrapper)**

```ts
import { codeToHtml, type ShikiTransformer } from 'shiki';

const markLine: ShikiTransformer = {
  name: 'mark-line',
  line(node, line) {
    if (line === 2) this.addClassToHast(node, 'hl');
  },
};

const html = await codeToHtml(source, { lang: 'ts', theme: 'nord', transformers: [markLine] });
```

Shiki's built-in transformers live in `@shikijs/transformers` (not installed in this repo). `decorations` takes `{ start, end, properties }` ranges. Both run only in your code, before `html` is passed in.

**Plain text without highlighting**

```svelte
<CodeBlock {shiki} color="white" headerColor="bright-black" lang="text" code={log} />
```

`text` is Shiki's special plain-text language. The wrapper maps it to `txt`. The theme must still resolve.

**Custom language grammar**
Shiki supports grammar objects in `langs` and `langAlias` (see Shiki's load-lang guide), but `CodeBlockShikiConfig.langs` is `string[]`. Not reachable through the wrapper without changing the registry source.

**Line numbers and wrap**

```svelte
<CodeBlock {shiki} color="white" headerColor="bright-black" lang="ts" numbered wrap code={src} />
```

## Styling and theming

- `color` and `headerColor` change the theme colors through `data-color`, which the `style` registry resolves to `--clr` and `--on-clr`. Do not override them with `class`.
- The root uses `neoretro-shadow` and `neoretro-border`, plus `rounded` and `bg-background text-foreground`.
- `class` should only set layout, for example `w-full max-w-prose`.
- Code colors come from the Shiki theme. The body's `background-color` and `color` are set from the theme's `bg`/`fg` once tokenized.
- Transitions: header collapse uses `grid-template-rows` over 200 ms. The truncation overlay uses `fade` for 150 ms. The expand chevron rotates 180 degrees.
- Animated variant switch comes from magic-move (default 500 ms, see Underlying API). `ShikiMagicMove` is used only when `variants` is set, there are no `highlightedLines`, no `html`, a `lang` is set, and a theme resolves.
- Shiki's `fontStyle` maps to inline `font-style: italic`, `font-weight: 700`, and `text-decoration: underline` or `line-through`.

## Accessibility and keyboard

- Header buttons have aria-labels: "Expand code"/"Collapse code" (with `aria-expanded` on the root when there is content), "Download code", "Copy code"/"Copied".
- Variant picker is a `DropdownMenu` with a radio group. Keyboard behavior comes from the dropdown component.
- The collapsed body is `inert` and `aria-hidden` when hidden.
- Clicking the block expands it when it is truncated or hidden. Keyboard users use the chevron button. With `showHeader={false}` there is no button, so the block itself is focusable (`role="button"`, `tabindex="0"`) and Enter or Space expands it. Otherwise the root has no tabindex and no key handler.
- The token region has `role="region"` and `aria-label` "<title> code" or "Code". Plain `<pre>` and `html` output have no region role.
- The consumer must supply `title` or `aria-label` if the block needs a name, and a meaningful `copy` label when customised.

## Pitfalls

- **A consumer `onclick` replaces click-to-expand.** The block's `onclick` is followed by `{...restProps}`, so an `onclick` you pass overrides it. Click-to-expand then stops working, while the `cursor-pointer` class stays.
- `color` and `headerColor` are required in the type but have no default. Omitting them is a type error.
- `children` is not a snippet. Use `actions`.
- Toggling `numbered` in animated mode may not take effect until `code` changes.
- Pass `shiki` or `themes`/`langs` on each block. With neither, the header shows "Theme required" (no theme can resolve), and the body is not rendered.
- **"Highlighter unavailable." appears when Shiki cannot load the block**: a `lang` that is not in `langs` (codeToTokens throws), an empty `langs` list while a theme resolves (`getHighlighter` throws "No languages configured"), or a misspelled theme name. A misspelled theme shows this message, not "Theme required". Add the language to `shiki.langs` or `langs`, and check the theme spelling.
- `lines` applies to `html` output too: the "Show N more lines" overlay and the chevron work as they do for code. The line count comes from `code` when set, otherwise from the text of `html`.
- Shiki's `tokenizeTimeLimit` (default 500 ms per line) and `tokenizeMaxLineLength` (default unlimited) are not configurable here. A very long minified line may stay uncolored after the time limit. Use the Shiki options table above if you call Shiki yourself.
- Animation is only used for variants. A plain `code` block is never animated.
- `html` is inserted with `{@html}` without sanitising.
- `lines` takes `abs()` for the preview size: `-3` and `3` behave the same. `lines={0}` hides the body.
- Shiki's `createHighlighter` is cached in a module-level `Map` keyed by sorted themes and langs. Each new combination loads a new highlighter, and the cache is never cleared. A rejected load is removed from the cache, so the next render retries it.
- Differences from shadcn-svelte: this CodeBlock is a custom component built on Shiki and magic-move. Its props (`shiki`, `variants`, `lines`, `highlightedLines`, `headerColor`) are Neo-Retro's own.

## Playground spec

```json
{
  "component": "code-block",
  "events": [],
  "parts": [
    {
      "part": "CodeBlock",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Badge, Button, dropdown and spinner color."
        },
        {
          "name": "headerColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Header row and truncation overlay color."
        },
        {
          "name": "code",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Source text (used when variants is empty)."
        },
        {
          "name": "lang",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Language id for Shiki."
        },
        {
          "name": "title",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Header title; replaces the language badge."
        },
        {
          "name": "copy",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Show the copy button."
        },
        {
          "name": "download",
          "type": "string | boolean",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Show the download button; a string sets the filename."
        },
        {
          "name": "numbered",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Show line numbers."
        },
        {
          "name": "wrap",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Wrap long lines."
        },
        {
          "name": "showHeader",
          "type": "boolean",
          "control": "boolean",
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Show the header row."
        },
        {
          "name": "lines",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 60,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Preview line count; 0 hides the body."
        },
        {
          "name": "tabSize",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 8,
          "step": 1,
          "default": 2,
          "required": false,
          "bindable": false,
          "description": "Tab width."
        },
        {
          "name": "theme",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Fixed Shiki theme."
        },
        {
          "name": "lightTheme",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Light-mode Shiki theme."
        },
        {
          "name": "darkTheme",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Dark-mode Shiki theme."
        },
        {
          "name": "shiki",
          "type": "CodeBlockShikiConfig",
          "control": "json",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Shiki themes, langs, lightTheme, darkTheme."
        },
        {
          "name": "defaultVariant",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Variant value to select first."
        },
        {
          "name": "variantKey",
          "type": "string",
          "control": "text",
          "default": "code-block-variant",
          "required": false,
          "bindable": false,
          "description": "localStorage key for the chosen variant."
        },
        {
          "name": "variants",
          "type": "CodeBlockVariant[]",
          "control": "json",
          "default": [],
          "required": false,
          "bindable": false,
          "description": "Variant list with code per value."
        },
        {
          "name": "highlightedLines",
          "type": "number[]",
          "control": "json",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "1-based lines to mark. Disables the animated variant switch."
        },
        {
          "name": "themes",
          "type": "string[]",
          "control": "json",
          "default": [],
          "required": false,
          "bindable": false,
          "description": "Shiki themes to load; ignored when shiki is set."
        },
        {
          "name": "langs",
          "type": "string[]",
          "control": "json",
          "default": [],
          "required": false,
          "bindable": false,
          "description": "Shiki languages to load; ignored when shiki is set."
        },
        {
          "name": "html",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Pre-highlighted HTML, bypasses Shiki."
        },
        {
          "name": "icon",
          "type": "Component",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Icon component rendered at the start of the header."
        },
        {
          "name": "ref",
          "type": "HTMLDivElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Root element."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": {
        "CodeBlock": {
          "color": "white",
          "headerColor": "bright-black",
          "lang": "ts",
          "title": "app.ts",
          "copy": true,
          "code": "const a = 1"
        }
      }
    }
  ],
  "slots": [{ "name": "actions", "part": "CodeBlock", "sample": "Run" }]
}
```
