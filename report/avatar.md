---
name: avatar
title: Avatar
type: ui
category: media
import: "#lib/components/ui/avatar/index.js"
source: src/lib/registry/ui/avatar/
underlying: [bits-ui@2.24.4 Avatar, @dicebear/core@11.2.1, @dicebear/styles@11.2.1]
---

# Avatar

## Overview

A square, bordered picture of a user or entity. It has an image part, a fallback part that shows while the image loads or when it fails, and optional extras: a status badge, a group that overlaps several avatars, and a count chip for the overflow. The fallback can also generate a DiceBear illustration from a seed string.

Use `AvatarFallback` with `seed` and `style` when you want a generated picture instead of initials. Use `Badge` for a text label. Use `Item` with `Item.Media variant="image"` for a row with a picture.

## Install

`bun x shadcn-svelte@latest add avatar`

Registry npm dependencies: `@dicebear/core` and `@dicebear/styles`. The `bits-ui` package is a project dependency.

## Quick start

```svelte
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Root>
  <Avatar.Image src="/people/ada.png" alt="Ada Lovelace" />
  <Avatar.Fallback>AL</Avatar.Fallback>
</Avatar.Root>
```

No prop is required on any part.

## Anatomy

```
Avatar.Root              (div, data-slot="avatar", data-status)
├── Avatar.Image         (img, data-slot="avatar-image")         hidden until loaded
├── Avatar.Fallback      (span, data-slot="avatar-fallback")     shown until loaded
│   └── children, or a DiceBear <img> when style resolves
└── Avatar.Badge         (span, data-slot="avatar-badge")        absolute bottom-right

Avatar.Group             (div, data-slot="avatar-group")         overlapping row
├── Avatar.Root ...
└── Avatar.GroupCount    (div, data-slot="avatar-group-count")   "+3" chip
```

| part       | export names                     | renders                       | required? |
| ---------- | -------------------------------- | ----------------------------- | --------- |
| Root       | `Root`, `Avatar`                 | `div` (bits Avatar.Root)      | no        |
| Image      | `Image`, `AvatarImage`           | `img` (bits Avatar.Image)     | no        |
| Fallback   | `Fallback`, `AvatarFallback`     | `span` (bits Avatar.Fallback) | no        |
| Badge      | `Badge`, `AvatarBadge`           | `span`                        | no        |
| Group      | `Group`, `AvatarGroup`           | `div`                         | no        |
| GroupCount | `GroupCount`, `AvatarGroupCount` | `div`                         | no        |

The package also exports the type `DiceBearStyle` (union of 37 style names) and the value `diceBearStyles` (array of the same 37 names).

## Neo-Retro API

### Avatar.Root

Prop type: bits `AvatarRootProps`.

| prop                    | type                               | default     | required | bindable | what it does / why you would use it                                                                                                                                     |
| ----------------------- | ---------------------------------- | ----------- | -------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `loadingStatus`         | `'loading' \| 'loaded' \| 'error'` | `'loading'` | no       | yes      | Which child is visible. Set `'loaded'` to skip the fallback and show the image at once (for an image you know exists). Bind it to drive your own spinner or error text. |
| `onLoadingStatusChange` | `(status) => void`                 | `undefined` | no       | no       | Called when the status changes. Passed to bits; it fires only on a change.                                                                                              |
| `delayMs`               | `number`                           | `0`         | no       | no       | Milliseconds to wait after the image loads before it is shown. Stops a fast image from flickering.                                                                      |
| `ref`                   | `HTMLDivElement \| null`           | `null`      | no       | yes      | The root `div`.                                                                                                                                                         |
| `id`                    | `string`                           | generated   | no       | no       | Root id. Bits uses it for the part ids.                                                                                                                                 |
| `child`                 | `Snippet<[{ props }]>`             | `undefined` | no       | no       | Render delegation for the root element (see Underlying API).                                                                                                            |
| `children`              | `Snippet`                          | none        | no       | no       | Usually the image, fallback and badge. Ignored when `child` is set.                                                                                                     |
| `class`                 | `string`                           | none        | no       | no       | Merged with the base classes through `cn()`. Layout and size only.                                                                                                      |
| other `div` attributes  | native                             | none        | no       | no       | Spread onto the root (`aria-*`, `data-*`, `onclick`, ...).                                                                                                              |

Base classes: `size-8 rounded relative flex shrink-0 overflow-hidden has-data-[slot=avatar-badge]:overflow-visible`. The default size is 32 px (`size-8`). Change it with `class`.

Data attributes set by the wrapper: `data-slot="avatar"`. Set by bits: `data-status` (`loading`, `loaded` or `error`) and `data-avatar-root`.

The root has **no `color` prop**. The wrapper sets no `data-color`.

### Avatar.Image

Prop type: bits `AvatarImageProps` (an `img` with bits behaviour).

| prop                   | type                                     | default     | required | bindable | what it does / why you would use it                                                                                                          |
| ---------------------- | ---------------------------------------- | ----------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `src`                  | `string \| null \| undefined`            | `undefined` | no       | no       | Image URL. Bits loads it in JavaScript to find out whether it works. With no `src`, the status becomes `error`.                              |
| `alt`                  | `string`                                 | none        | no       | no       | Accessible name. The component has no default, so pass one.                                                                                  |
| `crossorigin`          | `'anonymous' \| 'use-credentials' \| ''` | `undefined` | no       | no       | CORS mode for the request. Bits applies it to its preload `Image` and to the rendered `img`. Needed for images you want to read from canvas. |
| `referrerpolicy`       | native `ReferrerPolicy`                  | `undefined` | no       | no       | Referrer policy for the request.                                                                                                             |
| `ref`                  | `HTMLImageElement \| null`               | `null`      | no       | yes      | The `img`.                                                                                                                                   |
| `id`                   | `string`                                 | generated   | no       | no       | Image id.                                                                                                                                    |
| `child`                | `Snippet<[{ props }]>`                   | `undefined` | no       | no       | Render delegation.                                                                                                                           |
| `class`                | `string`                                 | none        | no       | no       | Merged. Base: `rounded aspect-square size-full`.                                                                                             |
| other `img` attributes | native                                   | none        | no       | no       | Spread onto the image.                                                                                                                       |

Data attributes: `data-slot="avatar-image"` (wrapper); `data-status`, `data-avatar-image` (bits). Inline style `display: none` until the status is `loaded`, and `display: block` after. Bits merges its style object with yours, so bits' `display` wins; a `class` cannot unhide the image while it loads.

### Avatar.Fallback

Prop type: bits `AvatarFallbackProps` & `{ seed?, style?, options? }`.

| prop       | type                                       | default     | required | bindable | what it does / why you would use it                                                                                                                                                       |
| ---------- | ------------------------------------------ | ----------- | -------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `seed`     | `string`                                   | `''`        | no       | no       | DiceBear seed. The same seed always gives the same picture. Also the `alt` of the generated image.                                                                                        |
| `style`    | `DiceBearStyle \| Record<string, unknown>` | `undefined` | no       | no       | A style name from the 37 in the map, or a full DiceBear style definition object (for the other 32 styles in `@dicebear/styles`, see Recipes). While a named style loads, `children` show. |
| `options`  | `Record<string, unknown>`                  | `{}`        | no       | no       | DiceBear core options and style options, spread after `seed` (see Underlying API). Not type-checked by this wrapper; invalid values throw during render.                                  |
| `ref`      | `HTMLSpanElement \| null`                  | `null`      | no       | yes      | The `span`.                                                                                                                                                                               |
| `id`       | `string`                                   | generated   | no       | no       | Fallback id.                                                                                                                                                                              |
| `child`    | `Snippet<[{ props }]>`                     | `undefined` | no       | no       | Render delegation. Forwarded through `restProps`, so it replaces the wrapper's `img` and `children` (see Pitfalls).                                                                       |
| `children` | `Snippet`                                  | none        | no       | no       | Shown while no DiceBear image is ready: initials, an icon.                                                                                                                                |
| `class`    | `string`                                   | none        | no       | no       | Merged. Base: `rounded flex size-full items-center justify-center overflow-hidden`.                                                                                                       |

Behaviour:

- `style` is a string that is not in the map: `children` stay visible, no request is made.
- `style` is a string in the map: the style module loads with a dynamic import. `children` show until it resolves, then an `img` with a data URI replaces them. The `img` has `class="size-full object-cover"` and `alt={seed}`. If the import fails, `children` stay visible and no image is rendered.
- `style` is an object: it is used directly, with no import. The image appears on the next render.

Data attributes: `data-slot="avatar-fallback"` (wrapper); `data-status`, `data-avatar-fallback` (bits). Inline style `display: none` once the status is `loaded`.

### Avatar.Badge

`span`, `data-slot="avatar-badge"`. Props: `ref`, `class`, `children`, native `span` attributes. Base classes: `neoretro-clr neoretro-border right-0 bottom-0 size-2.5 absolute z-10 inline-flex items-center justify-center rounded-full`. A 10 px dot on the bottom-right corner. Use it for an online indicator with no children, or with a small icon.

### Avatar.Group

`div`, `data-slot="avatar-group"`. Props: `ref`, `class`, `children`, native `div` attributes. Base classes: `-space-x-2 flex` (the avatars overlap by 8 px).

### Avatar.GroupCount

`div`, `data-slot="avatar-group-count"`. Props: `ref`, `class`, `children`, native `div` attributes. Base classes: `neoretro-clr neoretro-border size-8 rounded text-sm [&>svg]:size-4 relative flex shrink-0 items-center justify-center`. A square chip the same size as a root avatar.

### Non-component exports

- `type DiceBearStyle` — union of 37 names: `adventurer-neutral`, `adventurer`, `avataaars-neutral`, `avataaars`, `big-ears-neutral`, `big-ears`, `big-smile`, `bottts-neutral`, `bottts`, `croodles-neutral`, `croodles`, `disco`, `dylan`, `fun-emoji`, `glass`, `glyphs`, `icons`, `identicon`, `initial-face`, `initials`, `lorelei-neutral`, `lorelei`, `micah`, `miniavs`, `notionists-neutral`, `notionists`, `open-peeps`, `personas`, `pixel-art-neutral`, `pixel-art`, `rings`, `shape-grid`, `shapes`, `stripes`, `thumbs`, `toon-head`, `triangles`.
- `const diceBearStyles: DiceBearStyle[]` — the same 37 names in the same order, for building pickers.

## Underlying API (bits-ui 2.24.4 Avatar; @dicebear/core 11.2.1; @dicebear/styles 11.2.1)

### Bits UI Avatar

| part     | prop / attribute                                               | wrapper       | note                                                                                                                                                           |
| -------- | -------------------------------------------------------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Root     | `loadingStatus` (bindable, `'loading' \| 'loaded' \| 'error'`) | passed, bound | Default `'loading'`.                                                                                                                                           |
| Root     | `onLoadingStatusChange`                                        | passed        | Called from the bindable setter, only when the value changes.                                                                                                  |
| Root     | `delayMs` (`number`, default `0`)                              | passed        | Used in the `onload` timer: the status becomes `loaded` after `delayMs`.                                                                                       |
| Root     | `ref` (bindable), `child`, `children`, `id`                    | passed        | `id` is generated when not set.                                                                                                                                |
| Root     | `data-status`, `data-avatar-root`                              | set by bits   |                                                                                                                                                                |
| Image    | `src`                                                          | passed        | Bits preloads with `new Image()`: `loading` while fetching, `loaded` on load (after `delayMs`), `error` on failure. An empty `src` sets `error` straight away. |
| Image    | `crossorigin` (bits: `crossOrigin` on the preload)             | passed        | Also set on the rendered `img`.                                                                                                                                |
| Image    | `referrerpolicy`                                               | passed        | Same handling as `crossorigin`.                                                                                                                                |
| Image    | `ref` (bindable), `child`, `children`, `id`                    | passed        |                                                                                                                                                                |
| Image    | `style` `display: none` / `block`                              | set by bits   | Based on `loaded`; bits' style keys win over yours.                                                                                                            |
| Image    | `data-status`, `data-avatar-image`                             | set by bits   |                                                                                                                                                                |
| Fallback | `ref` (bindable), `child`, `children`, `id`                    | passed        |                                                                                                                                                                |
| Fallback | `style` `display: none` once `loaded`                          | set by bits   |                                                                                                                                                                |
| Fallback | `data-status`, `data-avatar-fallback`                          | set by bits   |                                                                                                                                                                |

Bits sets no CSS variables on these parts.

### DiceBear core (`@dicebear/core` 11.2.1)

The Fallback builds its image from the `Style` and `Avatar` classes exported by the package root, which validate both the style and the options:

```ts
new Avatar(new Style(styleSchema), { seed, ...$state.snapshot(options) }).toDataUri();
```

`toDataUri()` returns a `data:image/svg+xml` URI, which the `img` uses. The `Avatar` class also has `toString()` (the SVG markup) and `toJSON()` (SVG plus the resolved options). The wrapper uses only `toDataUri()`.

Errors (from the package's validation): `StyleValidationError` (the style does not match the schema), `OptionsValidationError` (an option does not match; `error.details` lists the failing fields), `CircularColorReferenceError`. All extend `ValidationError`. The wrapper does not catch them, so they propagate out of the render.

#### Core options (all styles, all DiceBear libraries)

These are the options `options` accepts for every style. Ranges: pass a fixed value or a `[min, max]` pair; the seed picks within the pair.

| option                          | type                                                                  | default       | what it does / why you would use it                                                                                                 |
| ------------------------------- | --------------------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `seed`                          | `string`                                                              | `''`          | Use the `seed` prop, not this key (see Pitfalls).                                                                                   |
| `flip`                          | `'none' \| 'horizontal' \| 'vertical' \| 'both'` (array to randomize) | `'none'`      | Mirrors the picture.                                                                                                                |
| `rotate`                        | `number \| [min, max]` (−360 to 360)                                  | `0`           | Rotates the picture in degrees.                                                                                                     |
| `scale`                         | `number \| [min, max]` (0 to 10)                                      | `1`           | Scales around the centre. Below `1` leaves a margin.                                                                                |
| `borderRadius`                  | `number \| [min, max]` (0 to 50, percent of canvas)                   | `0`           | `50` gives a circle. Use it to round the picture without CSS.                                                                       |
| `size`                          | `integer` (1 to 4096)                                                 | unset         | Output size in pixels. Unset, the SVG scales to its container.                                                                      |
| `translateX` / `translateY`     | `number \| [min, max]` (−1000 to 1000, percent)                       | `0`           | Moves the picture.                                                                                                                  |
| `tags`                          | `string \| string[]`                                                  | unset         | Keeps only variants with the given tags, `category` or `category:value`; prefix `!` to exclude (see Recipes).                       |
| `animation`                     | `boolean`                                                             | `false`       | Plays the style's animations in the SVG. Styles without animations ignore it.                                                       |
| `*Animation`                    | `boolean`                                                             | unset         | Switches one animation by name, for example `blinkAnimation: true`. Wins over `animation`.                                          |
| `animationSpeed`                | `number \| [min, max]` (0.1 to 10)                                    | `1`           | Playback speed. `*AnimationSpeed` sets one animation.                                                                               |
| `animationDelay`                | `number \| [min, max]` (−3600 to 3600 seconds)                        | `0`           | Start offset. A range gives every seed its own start. `*AnimationDelay` sets one animation.                                         |
| `animationRespectReducedMotion` | `boolean`                                                             | `true`        | Honours `prefers-reduced-motion` through a media query inside the SVG.                                                              |
| `idRandomization`               | `boolean`                                                             | `false`       | Adds a random suffix to SVG ids. Only useful when the SVG is inlined on the page. The wrapper uses a data URI, so leave it off.     |
| `title`                         | `string`                                                              | unset         | Makes the SVG `role="img"` with a `<title>`. Inside an `img`, assistive technology does not read it: use `alt` (see Accessibility). |
| `fontFamily`                    | `string \| string[]`                                                  | `'system-ui'` | Font for text-based styles such as `initials`. A string is used as given, so `'Arial, Helvetica'` is a font stack.                  |
| `fontWeight`                    | `integer \| integer[]` (1 to 1000)                                    | `400`         | Font weight for text-based styles.                                                                                                  |

Background options (available for every style):

| option                     | type                                              | default    | what it does                                                                            |
| -------------------------- | ------------------------------------------------- | ---------- | --------------------------------------------------------------------------------------- |
| `backgroundColor`          | `string \| string[]` (hex, `#RGB` to `#RRGGBBAA`) | unset      | Background colours. One is picked at random unless `backgroundColorOrder` is `'fixed'`. |
| `backgroundColorFill`      | `'solid' \| 'linear' \| 'radial'`                 | `'solid'`  | Fill type.                                                                              |
| `backgroundColorFillStops` | `integer \| [min, max]` (min 2)                   | `2`        | Gradient stops. Ignored for `solid`.                                                    |
| `backgroundColorAngle`     | `number \| [min, max]` (−360 to 360)              | `0`        | Gradient angle.                                                                         |
| `backgroundColorOrder`     | `'random' \| 'fixed'`                             | `'random'` | `'fixed'` uses the colours in the order given.                                          |

Dynamic component and colour options (per style; names come from the style's definition):

| pattern                                                                               | type                                        | what it does                                            |
| ------------------------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------- |
| `{component}Variant`                                                                  | `string \| string[] \| { variant: weight }` | Restricts a part to some variants, optionally weighted. |
| `{component}Probability`                                                              | `number` (0 to 100)                         | Chance that a part is drawn at all.                     |
| `{color}Color`                                                                        | `string \| string[]`                        | Overrides a colour group's palette with hex values.     |
| `{color}ColorFill`, `{color}ColorFillStops`, `{color}ColorAngle`, `{color}ColorOrder` | as the background versions                  | Fill and order for one colour group.                    |

Example for a style that has a `hair` component (pixel-art): `options: { hairVariant: ['short01', 'short02'], hairProbability: 100 }`.

#### Finding a style's own options

Each style has options beyond the core list. Read them with `OptionsDescriptor` from the package (exported from `@dicebear/core`):

```ts
import { OptionsDescriptor, Style } from '@dicebear/core';
import micah from '@dicebear/styles/micah.json';

console.log(new OptionsDescriptor(new Style(micah)).toJSON());
```

The result maps each option name to a descriptor (`string`, `number`, `boolean`, `enum` with `values`, `color`, `range`), with `list` and `weighted` flags. The HTTP API serves the same list as `https://api.dicebear.com/11.x/<style>/options.json`.

#### Tags

Tags describe how variants look, for example `hairLength:long` or `facialHair`. The `tags` option only narrows the variant pool; the artwork is unchanged. Most character styles carry tags.

## Recipes

Controlled status, with a disabled fallback for a known-good image:

```svelte
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';

  let status: 'loading' | 'loaded' | 'error' = $state('loading');
</script>

<Avatar.Root bind:loadingStatus={status}>
  <Avatar.Image src="/u/1.png" alt="User" />
  <Avatar.Fallback>U</Avatar.Fallback>
</Avatar.Root>
<p>Status: {status}</p>
```

Function binding, to read and gate the status:

```svelte
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';

  let status = $state<'loading' | 'loaded' | 'error'>('loading');
  const get = () => status;
  const set = (next: 'loading' | 'loaded' | 'error') => {
    if (next !== 'loading') status = next;
  };
</script>

<Avatar.Root bind:loadingStatus={get, set}>
  <Avatar.Image src="/u/1.png" alt="User" />
  <Avatar.Fallback>U</Avatar.Fallback>
</Avatar.Root>
```

Show the image at once (no fallback flash):

```svelte
<Avatar.Root loadingStatus="loaded">
  <Avatar.Image src="/u/1.png" alt="User" />
</Avatar.Root>
```

Delay a fast image to avoid flicker: `<Avatar.Root delayMs={150}>...</Avatar.Root>`.

Show the fallback when the image fails, and a generated picture when there is no image URL. The `error` status is reached when the image fails or when `src` is empty:

```svelte
<Avatar.Root>
  <Avatar.Image src={user.photo} alt={user.name} />
  <Avatar.Fallback seed={user.email} style="thumbs">{user.initials}</Avatar.Fallback>
</Avatar.Root>
```

Generated DiceBear picture from a seed:

```svelte
<Avatar.Root>
  <Avatar.Fallback seed="ada@example.com" style="thumbs">AL</Avatar.Fallback>
</Avatar.Root>
```

When `style` resolves, the generated image replaces the `AL` text. Before it resolves, `AL` shows.

Round, coloured DiceBear picture with a fixed background, using core options:

```svelte
<Avatar.Root class="size-12">
  <Avatar.Fallback
    seed="ada"
    style="thumbs"
    options={{ borderRadius: 50, backgroundColor: ['#b6e3f4'], backgroundColorOrder: 'fixed' }}
  />
</Avatar.Root>
```

Restrict a character style to some variants with `tags` (a core option):

```svelte
<Avatar.Root>
  <Avatar.Fallback seed="ada" style="adventurer" options={{ tags: ['hairLength:long', '!facialHair'] }} />
</Avatar.Root>
```

Use a style from `@dicebear/styles` that is not in the 37-name map. Import its definition and pass the object. Keep the object stable (a module-level import does this); an object created inside the render re-runs the style effect each time:

```svelte
<script lang="ts">
  import bears from '@dicebear/styles/bears.json';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Root>
  <Avatar.Fallback seed="ada" style={bears} />
</Avatar.Root>
```

Animated style (the animation plays in the SVG data URI; reduced motion is respected by default):

```svelte
<Avatar.Fallback seed="ada" style="shapes" options={{ animation: true, animationSpeed: 0.5 }} />
```

Style picker from the exported list:

```svelte
<script lang="ts">
  import { diceBearStyles, type DiceBearStyle } from '#lib/components/ui/avatar/index.js';

  let style: DiceBearStyle = $state('bottts');
</script>

<select bind:value={style}>
  {#each diceBearStyles as name (name)}<option value={name}>{name}</option>{/each}
</select>
<Avatar.Root><Avatar.Fallback seed="ada" {style} /></Avatar.Root>
```

Status dot (the badge takes its colour from a `data-color` ancestor, not from a prop):

```svelte
<div data-color="green">
  <Avatar.Root>
    <Avatar.Image src="/u/2.png" alt="Grace" />
    <Avatar.Fallback>GH</Avatar.Fallback>
    <Avatar.Badge />
  </Avatar.Root>
</div>
```

Overlapping group with a count:

```svelte
<Avatar.Group>
  <Avatar.Root><Avatar.Image src="/u/1.png" alt="A" /><Avatar.Fallback>A</Avatar.Fallback></Avatar.Root>
  <Avatar.Root><Avatar.Image src="/u/2.png" alt="B" /><Avatar.Fallback>B</Avatar.Fallback></Avatar.Root>
  <Avatar.GroupCount>+3</Avatar.GroupCount>
</Avatar.Group>
```

Larger avatar: `<Avatar.Root class="size-12">`.

Your own reusable component, forwarding the bits refs (pattern from the Bits docs):

```svelte
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';

  let { src, alt, fallback, ref = $bindable(null), ...restProps } = $props();
</script>

<Avatar.Root bind:ref {...restProps}>
  <Avatar.Image {src} {alt} />
  <Avatar.Fallback>{fallback}</Avatar.Fallback>
</Avatar.Root>
```

## Styling and theming

- No `color` or `size` prop. The root is `size-8`. Change size with `class="size-*"`.
- `Avatar.Badge` and `Avatar.GroupCount` use `neoretro-clr` and inherit the theme colours from the nearest `data-color` ancestor. The root sets no `data-color`, so wrap the avatar in an element with `data-color` to colour them.
- The root has no border of its own. The badge and the group count use `neoretro-border`.
- The image is `aspect-square size-full` and `rounded`. The DiceBear image is `size-full object-cover`.
- Shape: `borderRadius` in the DiceBear options rounds the picture itself; CSS `rounded-full` on the root also works.
- No shadow on any part. No animation from the wrapper; the only motion is DiceBear's, when you set `animation`.

## Accessibility and keyboard

- The image needs `alt` from you. The component does not supply a default `alt` for `Avatar.Image`.
- The DiceBear image uses `alt={seed}`. The seed is often an email or an id, which is a poor accessible name. Pass a real name, or put an `aria-label` on the root, when the picture is meaningful.
- An empty `seed` gives an empty `alt`, so the image is treated as decorative.
- DiceBear's `title` option only labels the SVG for direct inline use; inside an `img` it is not read. Use `alt`.
- Avatars are not focusable. Wrap them in a link or button if they are interactive.
- The fallback text is read by screen readers while the image is not loaded. Use real initials or a name, not a symbol.
- Decorative avatars in a group can be marked `aria-hidden="true"` on the root.

## Pitfalls

- **The style map has 37 names.** `DiceBearStyle` and the built-in style map cover 37 of the 69 styles in `@dicebear/styles` 11.2.1. Styles outside the map (for example `bears`, `blobs`, `cameo`, `slice`, `stack`, `waves`) need their definition object passed as `style`.
- **`options` overrides `seed`.** The DiceBear options are built as `{ seed, ...options }`, so a `seed` key inside `options` replaces the `seed` prop. Do not put `seed` in `options`.
- **Invalid options throw during render.** `options` is not type-checked here. A value the style does not accept raises `OptionsValidationError` during render, which breaks the render. Check values against `OptionsDescriptor`.
- **`alt` is the seed.** The generated image uses `alt={seed}`, so screen readers read the seed text.
- **`child` on Fallback is forwarded.** The wrapper spreads rest props into the bits Fallback. A `child` snippet therefore replaces the wrapper's own `img` and `children`. Use `child` only to render the whole fallback yourself.
- **Image is hidden until loaded.** `Avatar.Image` has an inline `display: none` until loaded (bits). A `class` cannot unhide it while it is loading; use `loadingStatus="loaded"` to show it immediately.
- **Changing `style` after mount** re-runs the style effect and reloads the module. A stale load is ignored. The fallback keeps the previous `img` until the new style is resolved.
- **DiceBear styles load as separate JSON chunks**, so the first render of each style waits for a module load. A failed load leaves `children` visible, and it is not retried until `style` changes.
- **No `size` variants.** shadcn-svelte has `size` (`sm`, `lg`) on `Avatar.Root`. This registry omits it on purpose. Use `class`.
- **No `color`.** `Avatar.Root`, `Avatar.Badge` and `Avatar.GroupCount` do not take `color`. Colours come from the nearest `data-color` ancestor.

## Playground spec

```json
{
  "component": "avatar",
  "events": [
    {
      "name": "onLoadingStatusChange",
      "part": "Avatar.Root",
      "signature": "(status: 'loading' | 'loaded' | 'error') => void"
    }
  ],
  "parts": [
    {
      "part": "Avatar.Root",
      "props": [
        {
          "name": "loadingStatus",
          "type": "'loading' | 'loaded' | 'error'",
          "control": "select",
          "options": ["loading", "loaded", "error"],
          "default": "loading",
          "required": false,
          "bindable": true,
          "description": "Image load status. loaded shows the image immediately."
        },
        {
          "name": "delayMs",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 2000,
          "step": 50,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Delay before showing the image after it loads."
        },
        {
          "name": "onLoadingStatusChange",
          "type": "(status: 'loading' | 'loaded' | 'error') => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Called when the loading status changes."
        },
        {
          "name": "ref",
          "type": "HTMLDivElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Reference to the root div."
        }
      ]
    },
    {
      "part": "Avatar.Image",
      "props": [
        {
          "name": "src",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Image URL. Empty means the error status."
        },
        {
          "name": "alt",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Accessible name for the image."
        },
        {
          "name": "crossorigin",
          "type": "'anonymous' | 'use-credentials' | ''",
          "control": "select",
          "options": ["", "anonymous", "use-credentials"],
          "default": null,
          "required": false,
          "bindable": false,
          "description": "CORS mode for the image request."
        },
        {
          "name": "referrerpolicy",
          "type": "ReferrerPolicy",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Referrer policy for the image request."
        }
      ]
    },
    {
      "part": "Avatar.Fallback",
      "props": [
        {
          "name": "seed",
          "type": "string",
          "control": "text",
          "default": "",
          "required": false,
          "bindable": false,
          "description": "DiceBear seed. Also the alt text of the generated image."
        },
        {
          "name": "style",
          "type": "DiceBearStyle | Record<string, unknown>",
          "control": "select",
          "options": [
            "adventurer-neutral",
            "adventurer",
            "avataaars-neutral",
            "avataaars",
            "big-ears-neutral",
            "big-ears",
            "big-smile",
            "bottts-neutral",
            "bottts",
            "croodles-neutral",
            "croodles",
            "disco",
            "dylan",
            "fun-emoji",
            "glass",
            "glyphs",
            "icons",
            "identicon",
            "initial-face",
            "initials",
            "lorelei-neutral",
            "lorelei",
            "micah",
            "miniavs",
            "notionists-neutral",
            "notionists",
            "open-peeps",
            "personas",
            "pixel-art-neutral",
            "pixel-art",
            "rings",
            "shape-grid",
            "shapes",
            "stripes",
            "thumbs",
            "toon-head",
            "triangles"
          ],
          "default": null,
          "required": false,
          "bindable": false,
          "description": "DiceBear style name. Unset shows children only."
        },
        {
          "name": "options",
          "type": "Record<string, unknown>",
          "control": "json",
          "default": {},
          "required": false,
          "bindable": false,
          "description": "Extra DiceBear options, spread after seed."
        },
        {
          "name": "options.flip",
          "type": "'none' | 'horizontal' | 'vertical' | 'both'",
          "control": "select",
          "options": ["none", "horizontal", "vertical", "both"],
          "default": "none",
          "required": false,
          "bindable": false,
          "description": "DiceBear flip option, passed inside options."
        },
        {
          "name": "options.borderRadius",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 50,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "DiceBear border radius in percent; 50 is a circle. Passed inside options."
        },
        {
          "name": "options.scale",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 10,
          "step": 0.05,
          "default": 1,
          "required": false,
          "bindable": false,
          "description": "DiceBear scale around the centre. Passed inside options."
        },
        {
          "name": "options.rotate",
          "type": "number",
          "control": "number",
          "min": -360,
          "max": 360,
          "step": 1,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "DiceBear rotation in degrees. Passed inside options."
        }
      ]
    },
    {
      "part": "Avatar.Badge",
      "props": []
    },
    {
      "part": "Avatar.Group",
      "props": []
    },
    {
      "part": "Avatar.GroupCount",
      "props": []
    }
  ],
  "presets": [
    {
      "name": "initials",
      "props": { "Avatar.Root": { "loadingStatus": "loading" }, "Avatar.Fallback": { "seed": "" } }
    },
    {
      "name": "generated",
      "props": {
        "Avatar.Root": { "loadingStatus": "loading" },
        "Avatar.Fallback": { "seed": "ada", "style": "thumbs" }
      }
    },
    {
      "name": "round",
      "props": { "Avatar.Fallback": { "seed": "ada", "style": "thumbs", "options": { "borderRadius": 50 } } }
    }
  ],
  "slots": [
    { "name": "children", "part": "Avatar.Fallback", "sample": "AL" },
    { "name": "children", "part": "Avatar.GroupCount", "sample": "+3" }
  ]
}
```
