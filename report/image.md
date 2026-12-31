---
name: image
title: Image
type: ui
category: media
import: "#lib/components/ui/image/index.js"
source: src/lib/registry/ui/image/
underlying: [@panzoom/panzoom@4.6.2 Panzoom, thumbhash@0.1.1 rgbaToThumbHash + thumbHashToDataURL, sharp@0.35.6 (generator only), bits-ui@2.24.4 Dialog, bits-ui@2.24.4 DropdownMenu, svelte@5.63.1 @attach / fly / MediaQuery / SvelteSet]
---

# Image

## Overview

`Image` is a Neo-Retro image gallery. It renders one image, or a grid or masonry of images with an optional featured image, and opens a full-screen dialog with zoom (Panzoom), swipe, keyboard navigation, metadata badges and a download menu. Each image is described by an `ImageMeta` object that a build script produces from a folder of source photos.

Use it for photo galleries and detail views where each image has a generated thumbhash placeholder and AVIF/WebP/original variants.

Use something else when:

- You need a plain responsive `<img>` or `<picture>`: use the platform elements.
- You need video or audio: use `media`.
- You need only zoom on one element with no gallery: use the exported `panzoom` helper directly.

Notes:

- `color` and the four button colors are required. The dialog and badges use `color`.
- Each card is a `<picture>` with AVIF and WebP `<source>` elements and an `<img>` fallback. The `<img>` uses the AVIF URL if present, otherwise WebP, otherwise the original.
- The thumbhash placeholder is decoded to a data URL and shown under the image until the `<img>` fires `load`.

## Install

```sh
bun x shadcn-svelte@latest add image
```

Registry dependencies: `badge`, `button`, `dialog`, `dropdown-menu`.

npm packages (listed under `devDependencies`): `@lucide/svelte`, `@panzoom/panzoom`, `sharp`, `thumbhash`. Note: `@panzoom/panzoom` and `thumbhash` are needed at runtime, and `sharp` only by the generator. See Pitfalls.

Generator (run in the consumer project, after the packages are installed):

```sh
bun src/lib/registry/ui/image/generate-meta.ts <source-dir> <assets-dir> <meta-dir>
```

## Quick start

```svelte
<script lang="ts">
  import { Root as Image } from '#lib/components/ui/image/index.js';

  import sunset from './photos/sunset.js'; // written by generate-meta.ts
</script>

<Image meta={sunset} color="cyan" cancelColor="white" resetColor="white" downloadColor="white" prevNextColor="cyan" />
```

Gallery with several images:

```svelte
<script lang="ts">
  import { Root as Image, type ImageMeta } from '#lib/components/ui/image/index.js';

  import a from './photos/a.js';
  import b from './photos/b.js';
  import c from './photos/c.js';

  const photos: ImageMeta[] = [a, b, c];
</script>

<Image
  images={photos}
  color="magenta"
  cancelColor="white"
  resetColor="white"
  downloadColor="white"
  prevNextColor="magenta"
  columns={{ base: 2, lg: 3 }}
/>
```

## Anatomy

Rendered tree:

```
div[data-slot=image][data-color]           (bind:this=ref, ...restProps)
  single card OR featured layout OR collection
    card = button (clickable) | div         picture > source(avif), source(webp), img
                                            + thumbhash overlay until loaded
                                            + "View Details" hover overlay (button only)
    hiddenCard = button "+N More"           when previewCount hides images
  {children}
  Dialog.Root (bind:open)
    Dialog.Content (full screen)
      top bar: counter, reset-zoom, DropdownMenu download, close
      stage: keyed div (panzoom + swipe + fly), img, prev/next buttons
      aside: Dialog.Title (name), Dialog.Description (parsed description),
             badges (dimensions, size, ratio, kv entries)
```

| Part                         | Export names                                              | Renders                                                     | Required? |
| ---------------------------- | --------------------------------------------------------- | ----------------------------------------------------------- | --------- |
| Root / Image / EnhancedImage | `Root`, `Image`, `EnhancedImage` (all the same component) | `div` with `data-slot="image"`                              | yes       |
| panzoom helper               | `panzoom(node, config?)`                                  | attaches a Panzoom instance to a node, returns `PanZoomAPI` | no        |
| Types                        | `ImageMeta`, `ImageUrlEntry`, `PanZoomAPI` (type)         | types                                                       | no        |
| `PanZoomConfig`              | type, not exported from `index.ts`                        | type                                                        | no        |
| Generator                    | `generate-meta.ts`                                        | CLI script, no exports                                      | no        |
| Ambient module               | declares the `@panzoom/panzoom` deep import               | no                                                          |

`index.ts` exports: `Root`, `Image`, `EnhancedImage`, `panzoom`, and the types `ImageMeta`, `ImageUrlEntry`, `PanZoomAPI`.

## Neo-Retro API

### Image (Root, Image, EnhancedImage)

Props, plus `ref` and rest props.

| prop               | type                             | default     | required                  | bindable          | what it does / why you would use it                                                                                                                                                           |
| ------------------ | -------------------------------- | ----------- | ------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ref`              | `HTMLDivElement \| null`         | `null`      | no                        | yes (`$bindable`) | Bound to the root `div` (`bind:this`).                                                                                                                                                        |
| `meta`             | `ImageMeta`                      | —           | one of `meta` or `images` | no                | Single image. Renders one card, and the dialog opens with that image.                                                                                                                         |
| `images`           | `ImageMeta[]`                    | —           | one of `meta` or `images` | no                | Gallery list. Takes precedence over `meta` when both are set.                                                                                                                                 |
| `alt`              | `string`                         | —           | no                        | no                | Overrides the `<img alt>` (card and dialog). Default: `image.name`.                                                                                                                           |
| `class`            | `string`                         | `''`        | no                        | no                | Merged into the root `div` with `cn`. Layout only.                                                                                                                                            |
| `color`            | `Color`                          | —           | yes                       | no                | `data-color` on the root and every card, the dialog and the badges. Passed to `Dialog.Content`, `Badge` and the dialog background.                                                            |
| `cancelColor`      | `ButtonProps['color']`           | —           | yes                       | no                | Color of the close (X) button.                                                                                                                                                                |
| `resetColor`       | `ButtonProps['color']`           | —           | yes                       | no                | Color of the reset-zoom button (shown only when zoomed past 1.01).                                                                                                                            |
| `downloadColor`    | `ButtonProps['color']`           | —           | yes                       | no                | Color of the download dropdown trigger and its menu.                                                                                                                                          |
| `prevNextColor`    | `ButtonProps['color']`           | —           | yes                       | no                | Color of the previous and next buttons in the dialog.                                                                                                                                         |
| `layout`           | `'masonry' \| 'grid'`            | `'masonry'` | no                        | no                | Masonry uses CSS columns (or manual columns when `hiddenCount > 0`). Grid uses CSS grid.                                                                                                      |
| `featuredPosition` | `'side' \| 'bottom'`             | `undefined` | no                        | no                | With more than one image, the first image is shown large and the rest as a preview beside it (`side`) or below it (`bottom`).                                                                 |
| `previewCount`     | `ResponsiveNumber`               | `undefined` | no                        | no                | How many images are shown in the page (after the featured one). `0`, unset or `undefined` shows all. The rest collapse into a "+N More" card that opens the dialog at the first hidden image. |
| `columns`          | `ResponsiveNumber`               | `undefined` | no                        | no                | Column count. In masonry it sets `column-count` (or manual columns). In grid it sets `grid-template-columns`. Unset: responsive defaults from the layout (see Styling).                       |
| `clickable`        | `boolean`                        | `true`      | no                        | no                | `true`: cards are `<button>` elements that open the dialog and show "View Details" on hover. `false`: cards are plain `div`s with no dialog trigger.                                          |
| `noBorder`         | `boolean`                        | `false`     | no                        | no                | Omits `neoretro-border` on cards and the "+N More" card.                                                                                                                                      |
| `noShadow`         | `boolean`                        | `false`     | no                        | no                | Omits `neoretro-shadow` on cards and the "+N More" card.                                                                                                                                      |
| `noRounded`        | `boolean`                        | `false`     | no                        | no                | Omits `rounded` on cards and the "+N More" card.                                                                                                                                              |
| `children`         | `Snippet`                        | —           | no                        | no                | Rendered after the gallery and before the dialog (`{@render children?.()}`). Use it for captions or extra content under the gallery.                                                          |
| `...restProps`     | `HTMLAttributes<HTMLDivElement>` | —           | no                        | no                | Spread on the root `div` after `data-slot`, `data-color`, `class`. Handlers and `data-*` go here.                                                                                             |

`ResponsiveNumber = number | Partial<Record<'base' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl' \| '3xl', number>>`. Breakpoints (min-width): `sm` 40rem, `md` 48rem, `lg` 64rem, `xl` 80rem, `2xl` 96rem, `3xl` 120rem. The last matching breakpoint wins. Only `base` is the fallback.

Data attributes set by the wrapper:

- Root: `data-slot="image"`, `data-color`.
- Each card and the "+N More" card: `data-color`, `data-index`.
- Dialog content: `data-color` on the body and badges (the `Dialog.Content` receives `color`).

Snippets: `children` only.

Events: none on the component. Attach handlers through `restProps` (for example `onclick` on the root) or subscribe to the card `button` elements.

Color inheritance: `color` goes to `Dialog.Content` and to every `Badge`, and to the card `data-color`. The four button colors are separate.

Non-component exports:

```ts
// index.ts
export { panzoom } from './panzoom';
export type { ImageMeta, ImageUrlEntry, PanZoomAPI } from './types';
```

### ImageMeta and ImageUrlEntry

```ts
interface ImageUrlEntry {
  url: string;
  size: number;
} // size in bytes
interface ImageMeta {
  id: string;
  name: string;
  description?: string | null; // inline subset: **bold**, *italic*, ~~strike~~, [text](https://…), bare https URLs
  thumbhash: string; // base64 of the thumbhash bytes
  width: number;
  height: number;
  aspectRatio: number; // width / height, 4 decimals
  urls: {
    original: ImageUrlEntry;
    webp?: ImageUrlEntry;
    avif?: ImageUrlEntry;
  };
  kv?: Record<string, string | number> | null; // extra badges in the dialog
}
```

The generator writes one `.js` file per image with `export default { … }` (JSON), so `ImageMeta` is the shape of that default export.

### panzoom(node, config?)

```ts
export interface PanZoomConfig {
  minScale?: number; // default 0.25
  maxScale?: number; // default 5
  onScaleChange?: (scale: number) => void;
}
export function panzoom(
  node: HTMLElement,
  config?: PanZoomConfig,
): {
  zoomIn(): void;
  zoomOut(): void;
  reset(): void; // animate: false
  getScale(): number;
  update(newConfig: PanZoomConfig): void;
  destroy(): void;
};
export type PanZoomAPI = ReturnType<typeof panzoom>;
```

Not an action: it takes `(node, config)` and returns an API object. Inside the component it is used through `{@attach bindPanzoom}`, which calls it and returns `api.destroy`.

### generate-meta.ts (CLI, no exports)

```sh
bun src/lib/registry/ui/image/generate-meta.ts <source-dir> <assets-dir> <meta-dir>
```

Behavior:

- Accepts `.jpg`, `.jpeg`, `.png`, `.gif`, `.webp` in `<source-dir>` (other extensions are skipped).
- Names outputs `<stem>.<md5-8>.<ext>`, `<stem>.<md5-8>.webp`, `<stem>.<md5-8>.avif` in `<assets-dir>`. The hash is the first 8 hex chars of the source file's md5.
- WebP at quality 80 and AVIF at quality 65 via sharp. The original is copied.
- Skips re-encoding when the variant exists and is newer than the source.
- Computes the thumbhash from a 100×100 `fit: 'inside'` RGBA raw image.
- Calls `autoOrient()` before encoding, so the WebP and AVIF variants and the thumbhash are upright, and `width`, `height` and `aspectRatio` are the displayed size. When the EXIF orientation is above 1, the hash is taken over the bytes plus a fixed `oriented` suffix, so the file names do not match the plain md5 of the source.
- Writes `<meta-dir>/<stem>.js` as `export default { id, name, description, thumbhash, width, height, aspectRatio, urls, kv }`. `description` and `kv` are kept from the existing `.js` file. If that file exists but does not parse as `export default <JSON>`, the image is skipped with an error, the exit code is 1, and the file is left unchanged.
- URL prefix: the folders after the last `static` path segment, or the last folder when the path has no `static` segment, wrapped in slashes (`.../static/img` gives `/img/`).
- `name` is the stem with `-`/`_` turned into spaces and the first letter capitalized.

### Dependencies used at runtime

- `@panzoom/panzoom` 4.6.2: `Panzoom` default export from its ES build. The package has no `exports` map, so the deep import works.
- `thumbhash` 0.1.1: `thumbHashToDataURL(hash)`.
- `sharp` 0.35.6: generator only.

## Underlying API

### @panzoom/panzoom 4.6.2

Options the wrapper passes, with the 4.6.2 Panzoom defaults:

| option              | wrapper value             | Panzoom default                            | wrapper behavior                                                                                |
| ------------------- | ------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `minScale`          | `config.minScale ?? 0.25` | `0.125`                                    | passed through                                                                                  |
| `maxScale`          | `config.maxScale ?? 5`    | `4`                                        | passed through                                                                                  |
| `contain`           | `'outside'`               | none                                       | hard-coded: no empty space around the image                                                     |
| `cursor`            | `'default'`               | `'move'`                                   | hard-coded                                                                                      |
| `canvas`            | `true`                    | `false`                                    | hard-coded: pointer-down is bound to the parent (the stage) and the cursor goes on the parent   |
| `panOnlyWhenZoomed` | `true`                    | `false`                                    | hard-coded: no panning at scale 1                                                               |
| `handleStartEvent`  | custom                    | `preventDefault()` and `stopPropagation()` | at scale above 1.01, calls both; at or below 1.01 does nothing, so Panzoom's default is not run |

Options left at Panzoom defaults (the wrapper does not pass them, so users cannot change them): `animate` (`false`; `zoomIn`, `zoomOut` and `reset` animate anyway), `duration` (`200`), `easing` (`'ease-in-out'`), `step` (`0.3`, the zoom increment for `zoomIn`/`zoomOut` and the wheel sensitivity), `startScale` (`1`), `startX`/`startY` (`0`), `touchAction` (`'none'`, set on the element and its parent), `overflow` (`'hidden'`, set on the parent), `excludeClass` (`'panzoom-exclude'`), `exclude` (`[]`), `disablePan`, `disableXAxis`, `disableYAxis`, `disableZoom`, `pinchAndPan`, `roundPixels`, `relative`, `noBind`, `silent`, `setTransform`, `origin` (`'50% 50%'` for HTML). Method-only options (`force`, `focal`, `relative`) are not reachable at all.

Methods the wrapper uses: `getScale`, `zoomIn`, `zoomOut`, `reset({ animate: false })`, `setOptions({ minScale, maxScale })` (in `update`), `destroy`, and `zoomWithWheel` (bound to the node's `wheel` event).

Methods not exposed: `zoom(scale, opts)`, `zoomToPoint(scale, point, opts)`, `pan(x, y, opts)`, `getPan()`, `getOptions()`, `setStyle`, `resetStyle`, `bind`, `handleDown`, `handleMove`, `handleUp`, `eventNames`.

Events: the wrapper listens to `panzoomchange`. Panzoom dispatches it after each pan, zoom or reset, inside a `requestAnimationFrame`. Detail: `{ x, y, scale, isSVG, originalEvent }`. Not listened to: `panzoomstart`, `panzoompan`, `panzoomzoom`, `panzoomreset`, `panzoomend`.

Wheel: `zoomWithWheel` calls `event.preventDefault()`, so the listener must not be passive. The wrapper's listener is not passive.

Other facts:

- `Panzoom(elem)` throws unless `elem` is attached to the DOM and has a parent. It writes inline styles to the parent (`overflow`, `user-select`, `touch-action`) and to the element. `destroy()` removes listeners only. The wrapper does not call `resetStyle()`, so those styles stay on the parent until it is removed (in the component the parent is the stage container that the dialog removes on close).

### bits-ui 2.24.4 (Dialog, DropdownMenu)

- `Dialog.Root`: `bind:open={isOpen}`. Type includes `open?: boolean`, `onOpenChange?: OnChangeFn<boolean>`, `onOpenChangeComplete`. Image binds only `open`, so the other two are not reachable.
- `Dialog.Content` (registry wrapper): takes `color`, `noShadow`, `portalProps`, and spreads the rest onto the bits-ui content, so `onkeydown` reaches the element. Escape closes the dialog through bits-ui defaults.
- `Dialog.Header`, `Dialog.Title`, `Dialog.Description`: presentational slots inside `Dialog.Content`.
- `DropdownMenu.Root`: `bind:open={downloadOpen}`.
- `DropdownMenu.Trigger`: `data-slot="button"`, `data-color`, `data-pressable`, `aria-label`, `title`.
- `DropdownMenu.Content` (registry wrapper): `color`, `sideOffset` (4 by default), `portalProps`, `noShadow`, `preventScroll`, and the rest spread onto bits-ui content. `side="bottom"`, `align="end"` and `onInteractOutside` come from the image. `onInteractOutside` is a `DismissibleLayer` callback fired on the outside `pointerup`/`mouseup`/`touchend`.
- `DropdownMenu.Item`: `onclick` reaches the element. The registry item spreads its rest props onto bits-ui's menu item, which merges them into the element props. The item also has an `onSelect` callback, which the wrapper does not use; the wrapper closes the menu itself in each handler.

### Svelte 5.63.1 primitives

- `{@attach fn}`: the attachment runs in an effect when the element mounts, re-runs when state it reads changes, and may return a cleanup function that runs before re-run and on removal. Falsy values mean no attachment.
- Used: `{@attach bindPanzoom}` and `{@attach swipe({...})}` on the stage.
- `svelte/reactivity`: `MediaQuery` (breakpoints) and `SvelteSet` (touch pointers).
- `svelte/transition`: `fly` on the keyed stage (`x: ±160 * slideDir`, 180 ms).
- `svelte/attachments`: `Attachment` type.

### thumbhash 0.1.1

- `rgbaToThumbHash(w, h, rgba): Uint8Array`: encoder; `w` and `h` must be at most 100 px.
- `thumbHashToDataURL(hash): string`: decoder used by the wrapper.
- Other exports (`thumbHashToRGBA`, `thumbHashToAverageRGBA`, `thumbHashToApproximateAspectRatio`, `thumbHashToPNG`-style helpers) are not used.

### sharp 0.35.6 (generator only)

Methods used: `sharp(buffer)`, `autoOrient()`, `metadata()`, `clone()`, `webp({ quality: 80 })`, `avif({ quality: 65 })`, `resize(100, 100, { fit: 'inside' })`, `ensureAlpha()`, `raw()`, `toBuffer({ resolveWithObject: true })`.

Metadata: `width`/`height` are not EXIF-adjusted. `orientation` is returned separately. The generator calls `autoOrient()` and reads the size from `metadata.autoOrient`. `rotate()` with no angle calls `autoOrient()`, which applies the EXIF orientation and removes the tag. The generator therefore uses `autoOrient()`, and its variants follow the displayed orientation.

## Recipes

### Single image in a detail view

```svelte
<Image
  meta={sunset}
  color="cyan"
  cancelColor="white"
  resetColor="white"
  downloadColor="white"
  prevNextColor="cyan"
  clickable={false}
  class="max-w-3xl"
/>
```

`clickable={false}` removes the dialog trigger (no click, no "View Details"). The card is still rendered with its variants.

### Gallery with featured image

```svelte
<Image
  images={photos}
  featuredPosition="side"
  previewCount={6}
  color="cyan"
  cancelColor="white"
  resetColor="white"
  downloadColor="white"
  prevNextColor="cyan"
/>
```

The first image is large, six more are shown beside it, and a "+N More" card opens the dialog at the first hidden image.

### Responsive columns and grid

```svelte
<Image
  images={photos}
  layout="grid"
  columns={{ base: 2, md: 3, xl: 4 }}
  color="white"
  cancelColor="black"
  resetColor="black"
  downloadColor="black"
  prevNextColor="white"
/>
```

Grid uses `grid-template-columns: repeat(N, minmax(0, 1fr))`.

### Controlled dialog from outside

`Image` does not expose its dialog state. Open a specific image by using `ref` to find the card (`[data-index="2"]`) and clicking it:

```ts
ref?.querySelector<HTMLButtonElement>('[data-index="2"]')?.click();
```

This relies on the `data-index` attribute, which the wrapper sets. The component has no `open` or `index` prop.

### Caption under the gallery (children)

```svelte
<Image images={photos} color="cyan" cancelColor="white" resetColor="white" downloadColor="white" prevNextColor="cyan">
  <p class="text-sm">Photos from the Lisbon trip.</p>
</Image>
```

### Descriptions and extra badges

Put inline Markdown in the generated `description` (`**bold**`, `*italic*`, `~~strike~~`, `[label](https://example.com)`, bare `https://…` URLs). Add `kv` entries to show badges:

```js
export default {
  // ...generated fields
  description: 'Shot on **film**, see [the set](https://example.com/set).',
  kv: { Camera: 'Leica M6', Lens: '35mm' },
};
```

The generator keeps `description` and `kv` from the existing file on the next run. If that file cannot be parsed, the image is skipped with an error and the file is left unchanged.

### Zoom programmatically (panzoom helper)

```ts
import { panzoom } from '#lib/components/ui/image/index.js';

const api = panzoom(stageEl, { minScale: 1, maxScale: 4, onScaleChange: (s) => console.log(s) });
api.zoomIn();
api.reset();
// later
api.destroy();
```

The element must be attached to the DOM and have a parent, because Panzoom writes styles to the parent. The helper exposes only `zoomIn`, `zoomOut`, `reset`, `getScale`, `update` and `destroy`. Pan, zoom-to-point, wheel-step and animation options are not reachable (see Underlying API).

### Update zoom limits later

```ts
api.update({ minScale: 1, maxScale: 6 });
```

Note: `update` merges into the stored config, so a limit you omit keeps its last value. To return a limit to the wrapper default, pass it explicitly (`minScale: 0.25` or `maxScale: 5`).

### Download menu

The dialog offers Original, WebP and AVIF downloads (each shows its size in bytes, formatted). The download name is `meta.id` plus the extension from the URL.

### Responsive gallery density via previewCount

`previewCount` can be responsive: `previewCount={{ base: 4, lg: 9 }}`.

## Styling and theming

- Colors: `color` on the root and cards gives `data-color`, which `neoretro-clr` resolves to theme variables. The four button colors are separate. Do not override colors, borders or shadows with `class`.
- Cards get `neoretro-border`, `neoretro-shadow` and `rounded` unless suppressed with `noBorder`, `noShadow`, `noRounded`.
- Hover overlay ("View Details") uses `group-hover:flex` and `group-focus-visible:flex`, shown only when `clickable` is true.
- Thumbhash placeholder: an absolute `div` with `background-image: url(<data URL>)` and `bg-cover bg-center` until the `<img>` fires `load`.
- Layout classes:
  - Masonry (default): `columns-1 sm:columns-2 lg:columns-3` in a gallery; `[&>div]:mb-2 [&>button]:mb-2` spacing; `break-inside-avoid` on cards.
  - Grid: `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4`.
  - Preview side: one column on `md+`, two below. Preview bottom: four columns on `md+`.
  - `columns` overrides these with inline `column-count` (masonry) or `grid-template-columns` (grid).
- Featured layout: `md:grid-cols-[minmax(0,1fr)_minmax(10rem,18rem)]` for `side`, single column for `bottom`.
- Dialog: full-screen on mobile (`h-dvh w-screen`), `md:h-[95dvh] md:w-[95vw]` on desktop. The stage is `bg-black`, `object-contain`. The aside has `border-border`.
- Typography: the title uses `text-lg font-bold tracking-tight` (no uppercase or italic), the description `text-sm`, and badges `font-mono`.
- Animations: the stage uses Svelte `fly` (180 ms, ±160 px) keyed by `currentIndex`. No keyframes are defined in the registry.

## Accessibility and keyboard

Cards (`clickable`): `<button type="button" aria-label="Open <name>">`. Hidden-count card: `aria-label="Open N hidden images"`. Image `alt` defaults to `meta.name`. Set `alt` to override for all images.

Dialog:

- ArrowLeft / ArrowRight: previous and next.
- Escape: closes (bits-ui Dialog default).
- Touch swipe: horizontal swipe of at least 50 px, with vertical movement at most half the horizontal, changes image only when zoom is at default. Multi-touch cancels the swipe.
- Buttons with labels: "Reset zoom", "Download image", "Close image", "Previous image", "Next image". Previous and next are `disabled` at the ends.
- Counter: "N of M" and zoom scale "(x.xx)".

Focus: the dialog is a Bits UI dialog, so it traps focus and returns focus on close (library behavior).

Your responsibility: supply accurate `alt` for decorative vs informative images, and make sure `name` and `description` are meaningful, since they become the dialog heading and body.

## Pitfalls

1. Oriented photos are encoded upright, and `width`/`height` are the displayed size. The original is copied byte for byte, so it keeps its EXIF tag.
2. A metadata file that exists but does not parse as `export default <JSON>` stops that image: the generator prints an error, skips it, sets the exit code to 1 and leaves the file unchanged. Fix the file, then run the generator again.
3. `kv` values are typed as `string | number`, but nothing validates them. A nested object renders as `[object Object]` in the dialog badge.
4. The URL prefix is taken from the `static` path segment. If `static` is the last folder of the assets path, the prefix is `/`.
5. `update()` merges into the stored config. A limit you omit keeps its last value. See Recipes.
6. Pointer handling while zoomed. Above scale 1.01, the wrapper's `handleStartEvent` calls `preventDefault` and `stopPropagation` on the canvas parent, which Panzoom binds pointer-down to. Pointer-down therefore stops at the stage's parent, and listeners above it do not see it while zoomed. The swipe attachment sits on the panzoom element, below the canvas, so it still records the pointer-down. It does not navigate, because the zoom check runs on pointer-up. At scale 1.01 or below, the wrapper's handler does nothing, so Panzoom's default `preventDefault`/`stopPropagation` is skipped; `panOnlyWhenZoomed` makes that harmless for panning.
7. `previewCount={0}` shows every image. `0` means "no limit". A consumer expecting "show none" gets all.
8. Keyed-by-index lists. Gallery loops key by index (`{#each gallery.visibleImages as img, i (i)}`), so reordering the `images` array reuses DOM nodes by position, not by `id`. Loaded state is keyed by `id`, so a reordered list can show a stale placeholder briefly.
9. Duplicate index. The masonry "more" view uses `indexOf` on the image object. If the same `ImageMeta` object appears twice, both cards get the first index, which breaks `openAtIndex`.
10. Download name and cross-origin. The download sets the `download` attribute to the file name plus extension. Browsers ignore the `download` attribute for cross-origin URLs and navigate instead. Serve assets from the same origin, or accept the navigation.
11. Ratio display divides by `aspectRatio`. An `aspectRatio` of `0` prints `1:Infinity`. The generator never emits 0, so this only matters for hand-written metadata.
12. Dialog reset on navigation. Previous, next and close reset the zoom (animated by default). The stage is keyed by `currentIndex`, so the old node is discarded, and the new node starts at scale 1 through the `bindPanzoom` attachment.
13. Runtime packages are declared as `devDependencies` in the registry, although the wrapper imports `@panzoom/panzoom` and `thumbhash` at runtime. Most entries use `devDependencies` the same way; `qrcode` uses `dependencies`. Vite bundles them into the consumer's build, so the risk is limited to installs that skip dev dependencies.
14. `kv` badge keys are rendered as `<span>{key}:</span>`. Keys with a colon get a double colon. Cosmetic.
15. `ImageMeta.description` parsing. The parser handles `**`, `*`, `~~`, `[text](url)` and bare URLs. Nested emphasis (for example `**a *b* c**`) is not supported; the inner markers show as text.
16. Thumbhash decode failures are silent. Any decode exception yields no placeholder, so a malformed `thumbhash` simply shows no placeholder.
17. Animated GIF input. Sharp reads one frame by default, so the WebP and AVIF variants (which the dialog and cards prefer) are static. The original is copied unchanged, so only the downloaded original keeps the animation.
18. Panzoom's inline styles on the parent are not removed by `destroy()` (the wrapper does not call `resetStyle()`). In practice the dialog removes that parent on close.

## Playground spec

```json
{
  "component": "image",
  "events": [],
  "parts": [
    {
      "part": "Image",
      "props": [
        {
          "name": "meta",
          "type": "ImageMeta",
          "control": "json",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Single image. Ignored when images is set."
        },
        {
          "name": "images",
          "type": "ImageMeta[]",
          "control": "json",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Gallery list. Takes precedence over meta."
        },
        {
          "name": "alt",
          "type": "string",
          "control": "text",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Overrides the img alt text for every image."
        },
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "options": null,
          "default": "",
          "required": false,
          "bindable": false,
          "description": "Layout classes on the root div."
        },
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Card and dialog color."
        },
        {
          "name": "cancelColor",
          "type": "ButtonProps['color']",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Close button color."
        },
        {
          "name": "resetColor",
          "type": "ButtonProps['color']",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Reset-zoom button color."
        },
        {
          "name": "downloadColor",
          "type": "ButtonProps['color']",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Download trigger and menu color."
        },
        {
          "name": "prevNextColor",
          "type": "ButtonProps['color']",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Previous and next button color."
        },
        {
          "name": "layout",
          "type": "'masonry' | 'grid'",
          "control": "select",
          "options": ["masonry", "grid"],
          "default": "masonry",
          "required": false,
          "bindable": false,
          "description": "Masonry columns or a CSS grid."
        },
        {
          "name": "featuredPosition",
          "type": "'side' | 'bottom'",
          "control": "select",
          "options": ["side", "bottom"],
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Shows the first image large with the rest as a preview."
        },
        {
          "name": "previewCount",
          "type": "ResponsiveNumber",
          "control": "number",
          "min": 0,
          "max": 60,
          "step": 1,
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Images shown on the page; 0 or unset shows all."
        },
        {
          "name": "columns",
          "type": "ResponsiveNumber",
          "control": "number",
          "min": 1,
          "max": 8,
          "step": 1,
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Column count (masonry column-count or grid repeat)."
        },
        {
          "name": "clickable",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Cards open the dialog when true."
        },
        {
          "name": "noBorder",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Removes the card border."
        },
        {
          "name": "noShadow",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Removes the card shadow."
        },
        {
          "name": "noRounded",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Removes the card corner radius."
        },
        {
          "name": "ref",
          "type": "HTMLDivElement | null",
          "control": "none",
          "options": null,
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Root div element reference."
        },
        {
          "name": "children",
          "type": "Snippet",
          "control": "none",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Content rendered below the gallery."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "gallery",
      "props": {
        "Image": {
          "color": "cyan",
          "cancelColor": "white",
          "resetColor": "white",
          "downloadColor": "white",
          "prevNextColor": "cyan",
          "layout": "masonry"
        }
      }
    },
    {
      "name": "featured",
      "props": {
        "Image": {
          "color": "magenta",
          "cancelColor": "white",
          "resetColor": "white",
          "downloadColor": "white",
          "prevNextColor": "magenta",
          "featuredPosition": "side",
          "previewCount": 6
        }
      }
    }
  ],
  "slots": [{ "name": "children", "part": "Image", "sample": "Photos from the trip." }]
}
```
