---
name: qrcode
title: QR Code
type: ui
category: media
import: '#lib/components/ui/qrcode/index.js'
source: src/lib/registry/ui/qrcode/
underlying: [qrcode@1.5.4 toString (svg)]
---

# QR Code

## Overview

Renders a QR code for a string as inline SVG. It fills its container, draws modules with `currentColor`, and has a transparent background in light mode. In dark mode it adds a white rounded tile with black modules.

Use it for showing a link, token, or pairing code that a phone can scan on screen. Use an `<img>` with a server-generated PNG when you need a file to download, or a canvas-based library when you need a PNG data URL.

## Install

`bun x shadcn-svelte@latest add qrcode`

Registry dependencies: none. npm dependency (registry.json `dependencies`): `qrcode`.
Dev dependency not listed in registry.json: `@types/qrcode`.

## Quick start

```svelte
<script lang="ts">
  import { QrCode } from '#lib/components/ui/qrcode/index.js';
</script>

<QrCode value="https://example.com" level="M" margin={2} class="size-48 text-foreground" />
```

`value` is the only required prop. Give the component a size with `class` (for example `size-48`). Without a size, the container has no height.

## Anatomy

```
QrCode (div, data-slot="qrcode")   [rendered only after an SVG is generated]
└── inline <svg width="100%" height="100%" viewBox="0 0 N N"> (from {@html})
    └── <path stroke="currentColor" d="..."/>  (modules)
```

| Part   | Export names               | Renders                   | Required? |
| ------ | -------------------------- | ------------------------- | --------- |
| QrCode | `QrCode` (from `index.ts`) | `div` containing an `svg` | `value`   |

`index.ts` exports only `QrCode`. There is no default export and no other symbol.

## Neo-Retro API

### QrCode

The props interface extends `WithElementRef<HTMLAttributes<HTMLDivElement>>`. Any div attribute not listed goes to the root.

| prop     | type                       | default | required | bindable | what it does                                                                                             |
| -------- | -------------------------- | ------- | -------- | -------- | -------------------------------------------------------------------------------------------------------- |
| `value`  | `string`                   | none    | yes      | no       | Text to encode. An empty string clears the output.                                                       |
| `level`  | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'`   | no       | no       | Error correction level, passed as `errorCorrectionLevel`. Higher levels add redundancy and more modules. |
| `margin` | `number`                   | `2`     | no       | no       | Quiet-zone width in modules, passed as `margin`. The library's own default is 4 (see Underlying API).    |
| `class`  | `string`                   | none    | no       | no       | Extra classes on the root. Use for size and layout.                                                      |
| `ref`    | `HTMLDivElement \| null`   | `null`  | no       | yes      | Root element. Set only when the SVG has rendered.                                                        |

Data attributes set: `data-slot="qrcode"` on the root. The SVG has no data attributes.

Classes set on the root (cannot be turned off): `dark:rounded dark:bg-bright-white dark:text-black flex items-center justify-center`. `class` is appended.

Color behavior: modules use `currentColor`, so the root's text color sets the modules. Light mode has no background (transparent). Dark mode has a `bright-white` background and black text.

### Non-component exports

None.

## Underlying API (qrcode 1.5.4)

Call made by the wrapper: `toString(value, { type: 'svg', margin, errorCorrectionLevel: level, color: { dark: '#000000', light: '#00000000' } })`.

| option                                                      | type                                                           | library default | wrapper                          | notes                                                                                                       |
| ----------------------------------------------------------- | -------------------------------------------------------------- | --------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `type`                                                      | `'svg' \| 'utf8' \| 'terminal'`                                | `utf8`          | fixed `'svg'`                    | Not exposed.                                                                                                |
| `errorCorrectionLevel`                                      | `'L'\|'M'\|'Q'\|'H'` (and `low`, `medium`, `quartile`, `high`) | `M`             | passed from `level`              |                                                                                                             |
| `margin`                                                    | `number`                                                       | `4`             | passed from `margin` (default 2) | Negative or undefined gives 4.                                                                              |
| `scale`                                                     | `number`                                                       | `4`             | not passed                       | SVG output ignores it (only canvas and PNG use it).                                                         |
| `width`                                                     | `number`                                                       | not set         | not passed                       | When set (and at least 21), adds fixed `width`/`height` to the SVG. The wrapper sets `width="100%"` itself. |
| `color.dark`                                                | `string` (hex, RGBA)                                           | `#000000ff`     | `#000000`                        | Output path gets `stroke="#000000"`. The wrapper replaces it with `stroke="currentColor"`.                  |
| `color.light`                                               | `string`                                                       | `#ffffffff`     | `#00000000`                      | Alpha 0, so the library writes no background path.                                                          |
| `maskPattern`, `version`, `toSJISFunc`                      | per type                                                       | calculated      | not passed                       | Exist on `QRCodeOptions`. `maskPattern` 0-7, `version` 1-40, `toSJISFunc` only for Kanji segments.          |
| `small`                                                     | `boolean`                                                      | `false`         | not passed                       | Terminal output only (`type: 'terminal'`). No effect on SVG.                                                |
| `rendererOpts.deflateLevel`, `rendererOpts.deflateStrategy` | `number`                                                       | `9`, `3`        | not passed                       | PNG only (`toFile`, `toBuffer`, `toFileStream`).                                                            |
| `rendererOpts.quality`                                      | `number`                                                       | `0.92`          | not passed                       | JPEG/WebP `toDataURL` only.                                                                                 |
| `type` values `utf8`, `terminal`, `png`, `image/*`          | per function                                                   | `utf8` / `png`  | fixed `'svg'`                    | Browser `toString` ignores `type` and always renders SVG.                                                   |

Not reachable through the wrapper (the library's other API): `create()` (returns the module matrix), `toCanvas()`, `toDataURL()` (PNG/JPEG/WebP data URL), `toFile()`, `toBuffer()`, `toFileStream()` (Node only), and the `toString` terminal output. Use the library directly for those (see Recipes).

`value` is typed `string` in the wrapper, but the library also accepts a segment array (`[{ data, mode }]`, `@types/qrcode` `QRCodeSegment`). Passing an array through the wrapper is not typed. The wrapper's `!value` check treats an empty array as set, so `toString([])` runs and its error is logged.

The library returns a Promise from `toString`. The wrapper's `.then`/`.catch` uses that Promise.

Wrapper rewrites: `'<svg '` becomes `'<svg width="100%" height="100%" '`; `stroke="#000000"` becomes `stroke="currentColor"`. Both `replace` calls rely on the exact SVG string the library writes.

Events and callbacks: none. Errors are logged with `console.error('Failed to generate QR code SVG:', err)` and the output is cleared.

Data attributes from the library: none beyond `shape-rendering="crispEdges"` on the SVG.

## Recipes

**Fixed-size code for a page**

```svelte
<QrCode value={url} class="size-40" />
```

**High error correction for a logo overlay**

```svelte
<div class="size-56 relative">
  <QrCode value={url} level="H" class="size-full" />
  <img src="/logo.svg" alt="" class="absolute inset-1/3 size-1/3" />
</div>
```

Higher `level` adds redundancy so the central logo can cover modules. Keep the overlay small.

**Reactive value**

```svelte
<script lang="ts">
  let token = $state('abc123');
</script>

<input bind:value={token} />
<QrCode value={token} class="size-48" />
```

The effect re-runs on each change. The previous render is replaced when the new one completes. Empty values clear the output.

**Bind the root element**

```svelte
<script lang="ts">
  let el: HTMLDivElement | null = $state(null);
</script>

<QrCode bind:ref={el} value={url} />
```

`el` is `null` until the SVG has rendered, because the root is only in the DOM after that.

**Pass attributes**

```svelte
<QrCode value={url} aria-label="Scan to open the page" role="img" class="size-48" />
```

**PNG data URL or canvas (outside the wrapper)**
The wrapper renders SVG only. For an image file or a canvas, call the library directly (`qrcode` is already a dependency of this item):

```ts
import QRCode from 'qrcode';

const dataUrl = await QRCode.toDataURL(url, {
  errorCorrectionLevel: 'M',
  margin: 2,
  width: 256,
  color: { dark: '#000000', light: '#ffffff' },
});
```

`toDataURL` defaults to `image/png`. Use `type: 'image/jpeg'` with `rendererOpts: { quality }` for JPEG. `toCanvas(canvasEl, text, options)` draws to a canvas.

**Read the module matrix (outside the wrapper)**

```ts
import QRCode from 'qrcode';

const qr = QRCode.create(url, { errorCorrectionLevel: 'Q' });
// qr.modules.size, qr.modules.data (Uint8Array, 1 = dark), qr.version, qr.maskPattern
```

Use this to draw custom shapes (dots, rounded modules) in your own SVG.

**Kanji segments and manual segments (outside the wrapper)**

```ts
import QRCode from 'qrcode';
import toSJIS from 'qrcode/helper/to-sjis';

const svg = await QRCode.toString(kanjiText, { type: 'svg', toSJISFunc: toSJIS });
// or explicit segments:
const svg2 = await QRCode.toString(
  [
    { data: 'ABCDEFG', mode: 'alphanumeric' },
    { data: '0123456', mode: 'numeric' },
  ],
  { type: 'svg' },
);
```

Without `toSJISFunc`, Kanji is encoded in byte mode. The wrapper's `value` is `string` only, so use these with the library directly.

## Styling and theming

- Modules follow the root's `color`. Use `text-foreground` or any color utility on the root. In light mode, the QR is drawn in the text color on the page background. Check contrast: low contrast between modules and background can make scanning fail.
- Dark mode forces a white tile (`dark:bg-bright-white`) and black text (`dark:text-black`), so codes stay scannable on dark pages.
- The `dark:` variant follows this registry's `@custom-variant dark` (`.dark` ancestor).
- Size comes from `class` or the parent. The SVG is `width="100%" height="100%"`, so the root must have a size.
- No borders or shadows are applied. Add `neoretro-border` or `neoretro-shadow` via `class` only if you want the frame; the registry's guidance is to keep colors out of `class`.
- No animation.

## Accessibility and keyboard

- The SVG has no `role`, `title`, or `aria-label`. Screen readers may ignore it or read raw path data. Supply `aria-label` and `role="img"` on the root, or put the encoded text in visible text next to it.
- Not focusable. No keyboard behavior.
- Until the first render, the root is not in the DOM (no placeholder), so layout can shift on first paint. Reserve space with a fixed-size wrapper if that matters.

## Pitfalls

- **Nothing renders while generating or for an empty `value`.** The root is only rendered once an SVG exists. Set a size on a wrapper to avoid layout shift.
- **Default margin differs from the library.** The wrapper uses 2; the library uses 4. Set `margin` if you want the library default.
- **`stroke="#000000"` replacement is exact-string.** A change in the library's SVG output would stop modules from following `currentColor`. Version 1.5.4 writes that exact string.
- **Errors are swallowed to a log.** A failing `toString` (for example, a value too long for the chosen `level`) logs to `console.error` and renders nothing. No error prop or event exists.
- **`level` and `margin` are not reactive in a special way.** They are read in the effect, so a change re-renders. Each change triggers a full re-encode.
- **No `scale` or `width` control.** The SVG scales to its container. For a fixed pixel size, set `class="size-[256px]"`.
- **Not for file export.** There is no download or data-URL output.

## Playground spec

```json
{
  "component": "qrcode",
  "events": [],
  "parts": [
    {
      "part": "QrCode",
      "props": [
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Text to encode. Empty clears the output."
        },
        {
          "name": "level",
          "type": "'L' | 'M' | 'Q' | 'H'",
          "control": "select",
          "options": ["L", "M", "Q", "H"],
          "default": "M",
          "required": false,
          "bindable": false,
          "description": "Error correction level."
        },
        {
          "name": "margin",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 10,
          "step": 1,
          "default": 2,
          "required": false,
          "bindable": false,
          "description": "Quiet-zone width in modules."
        },
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Extra classes; set a size such as size-48."
        },
        {
          "name": "ref",
          "type": "HTMLDivElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Root element once rendered."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": {
        "QrCode": {
          "value": "https://example.com",
          "level": "M",
          "margin": 2,
          "class": "size-48"
        }
      }
    }
  ],
  "slots": []
}
```
