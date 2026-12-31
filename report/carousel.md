---
name: carousel
title: Carousel
type: ui
category: media
import: '#lib/components/ui/carousel/index.js'
source: src/lib/registry/ui/carousel/
underlying: [embla-carousel-svelte@8.6.0 action, embla-carousel@8.6.0]
---

# Carousel

## Overview

`Carousel` is a Neo-Retro wrapper over Embla Carousel 8.6.0 (through `embla-carousel-svelte`). It gives
you a region with slides, optional previous and next buttons (styled with `button`), horizontal or
vertical orientation, and access to the Embla API.

Use it for a row of slides or cards you move through with buttons, swipe or drag. Use plain CSS
scroll-snap or a grid when you do not need the Embla behavior. Use `tabs` for switching between panels
of equal weight.

## Install

`bun x shadcn-svelte@latest add carousel`

Registry dependencies: `button`. npm dependencies: `embla-carousel-svelte@^8.6.0` (brings `embla-carousel`) and `@lucide/svelte` (button icons).

## Quick start

```svelte
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';

  const slides = ['One', 'Two', 'Three'];
</script>

<Carousel.Root color="cyan" class="max-w-sm w-full" opts={{ loop: true }}>
  <Carousel.Previous />
  <Carousel.Content>
    {#each slides as slide (slide)}
      <Carousel.Item>
        <div class="neoretro-border p-6 font-bold text-center">{slide}</div>
      </Carousel.Item>
    {/each}
  </Carousel.Content>
  <Carousel.Next />
</Carousel.Root>
```

## Anatomy

```text
Carousel.Root            div[role=region][aria-roledescription=carousel]   (color, opts, plugins, setApi)
├── Carousel.Previous    Button (arrow-left | arrow-up)
├── Carousel.Content     div[data-slot=carousel-content]   (Embla root, overflow-hidden)
│   └── div[data-embla-container]                          (flex track, rest props land here)
│       └── Carousel.Item    div[role=group][aria-roledescription=slide][data-embla-slide]
└── Carousel.Next        Button (arrow-right | arrow-down)
```

| Part     | Export names                   | Renders                                | Required? |
| -------- | ------------------------------ | -------------------------------------- | --------- |
| Root     | `Root`, `Carousel`             | `div` region, provides context         | `color`   |
| Content  | `Content`, `CarouselContent`   | outer `div` (Embla root) + inner track | no        |
| Item     | `Item`, `CarouselItem`         | `div` slide                            | no        |
| Previous | `Previous`, `CarouselPrevious` | `Button`                               | no        |
| Next     | `Next`, `CarouselNext`         | `Button`                               | no        |

Types (`CarouselAPI`, `CarouselOptions`, `CarouselPlugins`, `CarouselProps`) and the context helpers are not exported from the index.

## Neo-Retro API

### Root

| Prop          | Type                                            | Default        | Required | Bindable | Notes                                                                                 |
| ------------- | ----------------------------------------------- | -------------- | -------- | -------- | ------------------------------------------------------------------------------------- |
| `color`       | `Color`                                         | none           | yes      | no       | Color of the Previous and Next buttons.                                               |
| `opts`        | `EmblaOptionsType` (`Partial<OptionsType>`)     | `{}`           | no       | no       | Embla options (see Underlying API). Changes are applied by `reInit` when they differ. |
| `plugins`     | `EmblaPluginType[]`                             | `[]`           | no       | no       | Embla plugins. None ship with the component.                                          |
| `setApi`      | `(api: EmblaCarouselType \| undefined) => void` | no-op          | no       | no       | Called once the Embla instance is initialized.                                        |
| `orientation` | `'horizontal' \| 'vertical'`                    | `'horizontal'` | no       | no       | Sets Embla `axis` and the layout classes.                                             |
| `ref`         | `HTMLDivElement \| null`                        | `null`         | no       | yes      | The region div.                                                                       |
| `class`       | `string`                                        | none           | no       | no       | Merged with the base classes on the region div.                                       |
| `children`    | `Snippet`                                       | none           | no       | no       | Previous, Content, Next.                                                              |
| rest          | `HTMLAttributes<HTMLDivElement>`                | none           | no       | no       | Spread on the region div.                                                             |

Set attributes: `data-slot="carousel"`, `role="region"`, `aria-roledescription="carousel"`, `tabindex="-1"`. The region's `onkeydown` runs the rest-prop handler first, then the Arrow-key handler. Classes:
`relative w-full`, plus `gap-2 flex items-center` (horizontal) or `gap-2 flex flex-col items-center` (vertical).

Context published to descendants: `EMBLA_CAROUSEL_CONTEXT` with `api`, `orientation`,
`options`, `plugins`, `scrollNext`, `scrollPrev`, `scrollTo(index, jump?)`, `canScrollNext`, `canScrollPrev`,
`handleKeyDown`, `onInit`, `scrollSnaps`, `selectedIndex`; and `carouselColor`.

### Content

| Prop       | Type                             | Default | Required | Bindable | Notes                                                                                                                                   |
| ---------- | -------------------------------- | ------- | -------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `ref`      | `HTMLDivElement \| null`         | `null`  | no       | yes      | Bound to the inner track div.                                                                                                           |
| `class`    | `string`                         | none    | no       | no       | Applied to the inner track (`flex flex-1`, plus `-ml-4 touch-pan-y touch-pinch-zoom` or `-mt-4 touch-pan-x touch-pinch-zoom flex-col`). |
| `children` | `Snippet`                        | none    | no       | no       | Items.                                                                                                                                  |
| rest       | `HTMLAttributes<HTMLDivElement>` | none    | no       | no       | Spread on the inner track (not the outer div).                                                                                          |

Outer div: `data-slot="carousel-content"`, `w-full overflow-hidden`; it receives the Embla attachment
(`fromAction(emblaCarouselSvelte, …)`). Inner div: `data-embla-container=""`.

Embla options set here: `container: '[data-embla-container]'`, `slides: '[data-embla-slide]'`, then your
`opts` are spread, then `axis` is forced (`'x'` horizontal, `'y'` vertical). Plugins come from Root.

### Item

| Prop       | Type                             | Default | Required | Bindable | Notes                                                                                                                                                |
| ---------- | -------------------------------- | ------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ref`      | `HTMLDivElement \| null`         | `null`  | no       | yes      |                                                                                                                                                      |
| `class`    | `string`                         | none    | no       | no       | Merged with `min-w-0 shrink-0 grow-0 basis-full` and `pl-4` (horizontal) or `pt-4` (vertical). Use `md:basis-1/2` etc. for multiple slides per view. |
| `children` | `Snippet`                        | none    | no       | no       |                                                                                                                                                      |
| rest       | `HTMLAttributes<HTMLDivElement>` | none    | no       | no       | Spread after the wrapper's attributes.                                                                                                               |

Set attributes: `data-slot="carousel-item"`, `role="group"`, `aria-roledescription="slide"`, `data-embla-slide=""`.

### Previous and Next

| Prop   | Type                                        | Default  | Required | Bindable | Notes                                                           |
| ------ | ------------------------------------------- | -------- | -------- | -------- | --------------------------------------------------------------- |
| `size` | `ButtonSize`                                | `'icon'` | no       | no       | Forwarded to `Button`.                                          |
| `ref`  | `HTMLButtonElement \| null`                 | `null`   | no       | yes      |                                                                 |
| rest   | button props without `children` and `color` | none     | no       | no       | Spread last on `Button`; can override `onclick` and `disabled`. |

Behavior: `color` comes from Root; `disabled={!canScrollPrev}` (or `canScrollNext`); `onclick` calls
`scrollPrev` / `scrollNext`. Arrow keys are handled by the region, not the buttons. Icon: arrow-left/arrow-right (horizontal) or
arrow-up/arrow-down (vertical). Accessible text: sr-only "Previous slide" / "Next slide". Set attributes:
`data-slot="carousel-previous" | "carousel-next"`, plus `Button`'s `data-slot="button"` overridden by the
explicit `data-slot` (Button sets its own `data-slot`; the explicit value is passed in rest props).

### Non-component exports

None from the index. The following are not re-exported: types `CarouselAPI`, `CarouselOptions`,
`CarouselPlugins`, `CarouselProps`, `EmblaContext`; values `EMBLA_CAROUSEL_CONTEXT`, `setEmblaContext`,
`getEmblaContext`.

## Underlying API (embla-carousel-svelte 8.6.0, embla-carousel 8.6.0)

The tables below use the 8.6.0 names.

### Action (embla-carousel-svelte)

`emblaCarouselSvelte(node, { options, plugins })` returns `{ destroy, update }`:

- Creates the Embla instance on the node. On `init` it dispatches `CustomEvent('emblaInit', { detail: api })`
  on the node. The wrapper listens with the spread attribute `onemblaInit`, which Svelte 5 turns into an
  `emblaInit` listener with the case kept.
- `update` calls `reInit` only when options or plugins changed.
- `destroy` calls `api.destroy()`.
- It reads the global Embla options on each creation. The wrapper does not set global options.

### Options (`EmblaOptionsType`, 8.6.0)

Options are merged over the global options; constructor options win. Plain `opts` on Root reaches the action.

| Option            | Type                                                                    | Default                                          | What it does / why you would use it                                                                                                                                   |
| ----------------- | ----------------------------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `align`           | `'start' \| 'center' \| 'end' \| (viewSize, snapSize, index) => number` | `'center'`                                       | Where each snap sits in the viewport. Use `'start'` for left-aligned cards; a function gives an exact offset.                                                         |
| `axis`            | `'x' \| 'y'`                                                            | `'x'` (forced by the wrapper)                    | Scroll axis. The wrapper sets it from `orientation`; do not override it.                                                                                              |
| `container`       | `string \| HTMLElement \| null`                                         | `null` (wrapper sets `'[data-embla-container]'`) | The track that holds slides. Overriding it breaks the wrapper (see Pitfalls).                                                                                         |
| `slides`          | `string \| HTMLElement[] \| NodeListOf<HTMLElement> \| null`            | `null` (wrapper sets `'[data-embla-slide]'`)     | Which children are slides. Overriding it breaks the wrapper.                                                                                                          |
| `containScroll`   | `false \| 'trimSnaps' \| 'keepSnaps'`                                   | `'trimSnaps'`                                    | Removes empty space at the ends. `false` for fade-style or slides narrower than the viewport.                                                                         |
| `direction`       | `'ltr' \| 'rtl'`                                                        | `'ltr'`                                          | Content direction. Also set `dir="rtl"` on the page or element.                                                                                                       |
| `slidesToScroll`  | `'auto' \| number`                                                      | `1`                                              | Slides per Prev/Next move. `'auto'` moves by the number visible.                                                                                                      |
| `dragFree`        | `boolean`                                                               | `false`                                          | Momentum scrolling that settles anywhere, instead of snapping after a drag.                                                                                           |
| `dragThreshold`   | `number`                                                                | `10`                                             | Pixels of pointer movement before a click is suppressed. Does not change when dragging starts.                                                                        |
| `inViewThreshold` | `IntersectionObserverInit['threshold']`                                 | `0`                                              | Visibility ratio for `slidesInView` and the `is-in-view` class (plugin).                                                                                              |
| `loop`            | `boolean`                                                               | `false`                                          | Infinite looping. Embla turns it off if the slides cannot fill the loop. With `loop`, `canScrollNext`/`canScrollPrev` stay `true`, so the buttons are never disabled. |
| `skipSnaps`       | `boolean`                                                               | `false`                                          | A vigorous drag may skip snaps. Ignored when `dragFree` is set.                                                                                                       |
| `duration`        | `number`                                                                | `25`                                             | Scroll speed for API calls (physics, not ms). Values 20-60 are the documented range.                                                                                  |
| `startIndex`      | `number`                                                                | `0`                                              | Snap to start on.                                                                                                                                                     |
| `active`          | `boolean`                                                               | `true`                                           | `false` turns Embla off without unmounting. Use it with `breakpoints`.                                                                                                |
| `watchDrag`       | `boolean \| (emblaApi, evt) => boolean \| void`                         | `true`                                           | Enables pointer and touch dragging. A callback can cancel a drag per event.                                                                                           |
| `watchResize`     | `boolean \| (emblaApi, entries) => boolean \| void`                     | `true`                                           | Calls `reInit` when the container or slide sizes change (ResizeObserver).                                                                                             |
| `watchSlides`     | `boolean \| (emblaApi, mutations) => boolean \| void`                   | `true`                                           | Calls `reInit` when slides are added or removed (MutationObserver).                                                                                                   |
| `watchFocus`      | `boolean \| (emblaApi, evt) => boolean \| void`                         | `true`                                           | Scrolls to a slide when something inside it receives focus.                                                                                                           |
| `breakpoints`     | `{ [mediaQuery]: Partial<options> }`                                    | `{}`                                             | Overrides options per media query. The last matching entry wins on clashes. Use `'(prefers-reduced-motion: reduce)': { duration: 0 }` for reduced motion.             |

Note: `container`, `slides` and `axis` are controlled by the wrapper (see Content); a user `opts.container` overrides the selector and
breaks the layout (see Pitfalls).

### API methods (`EmblaCarouselType`)

| Method                             | Signature                                 | What it does                                                                             |
| ---------------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------- |
| `scrollNext`                       | `(jump?: boolean) => void`                | Scroll to the next snap. `jump` skips the animation. No effect at the end unless `loop`. |
| `scrollPrev`                       | `(jump?: boolean) => void`                | Previous snap, same rules.                                                               |
| `scrollTo`                         | `(index: number, jump?: boolean) => void` | Scroll to a snap index.                                                                  |
| `selectedScrollSnap`               | `() => number`                            | Current snap index.                                                                      |
| `previousScrollSnap`               | `() => number`                            | Index before the last selection.                                                         |
| `scrollSnapList`                   | `() => number[]`                          | Snap positions, one per snap (not per slide).                                            |
| `scrollProgress`                   | `() => number`                            | 0 to 1 progress, for a progress bar.                                                     |
| `canScrollNext` / `canScrollPrev`  | `() => boolean`                           | Whether a move is possible. Always `true` with `loop`.                                   |
| `slidesInView` / `slidesNotInView` | `() => number[]`                          | Slide indexes in or out of the viewport (honors `inViewThreshold`).                      |
| `slideNodes`                       | `() => HTMLElement[]`                     | The slide elements.                                                                      |
| `rootNode` / `containerNode`       | `() => HTMLElement`                       | The outer `carousel-content` div and the track.                                          |
| `plugins`                          | `() => EmblaPluginsType`                  | Plugin APIs keyed by plugin name.                                                        |
| `internalEngine`                   | `() => EngineType`                        | Internal engine, for plugin authors.                                                     |
| `reInit`                           | `(options?, plugins?) => void`            | Hard reset with new options (merged) and plugins (replaced).                             |
| `destroy`                          | `() => void`                              | Removes the instance; one-way.                                                           |
| `on` / `off`                       | `(event, callback) => void`               | Subscribe or unsubscribe.                                                                |
| `emit`                             | `(event) => void`                         | Fire an event (plugin authors).                                                          |

### Events

`init`, `pointerDown`, `pointerUp`, `slidesChanged`, `slidesInView`, `scroll`, `select`, `settle`, `destroy`,
`reInit`, `resize`, `slideFocusStart`, `slideFocus`. Callback signature: `(emblaApi, eventName) => void` (the second
argument is the event name string).

The wrapper subscribes to `select` (updates `canScrollPrev`, `canScrollNext`, `selectedIndex`) and `reInit` (updates
`scrollSnaps` and the same flags), and unsubscribes on destroy. `setApi` receives the API from `emblaInit`.

### Plugins

Plugin objects have `name`, `options`, `init(embla, optionsHandler)` and `destroy()`. Pass them
through `plugins` on Root. The wrapper calls `reInit` with them when they change.

No plugin ships with the component. Plugin packages are separate installs; their options and methods are documented by each package:

- **Autoplay** (`embla-carousel-autoplay`): options `active`, `breakpoints`, `delay` (number or per-snap function, default
  4000), `instant` (false), `defaultInteraction` (true; stops on pointer or focus), `stopOnLastSnap` (false), `rootNode`.
  Methods `play(instant?)`, `stop()`, `reset()`, `pause()`, `isPlaying()`, `timeUntilNext()`. Start it with
  `emblaApi.plugins().autoplay?.play()`. Events `autoplay:play`, `autoplay:stop`, `autoplay:select`,
  `autoplay:timerset`, `autoplay:timerstopped`, `autoplay:interaction`.
- **Auto Scroll** (`embla-carousel-auto-scroll`): `active`, `breakpoints`, `speed` (2 px per frame), `startDelay` (1000),
  `direction` (`'forward'`), `defaultInteraction`, `rootNode`. Methods `play(startDelay?)`, `stop()`, `reset()`,
  `isPlaying()`. Events `autoscroll:play`, `autoscroll:stop`, `autoscroll:interaction`.
- **Auto Height** (`embla-carousel-auto-height`): `active`, `breakpoints`, `heightEvent` (`'select'` or `'slidesinview'`).
  Needs `.embla__container { display: flex; align-items: flex-start; }`.
- **Class Names** (`embla-carousel-class-names`): `active`, `breakpoints`, and class names for `snapped` (`is-snapped`),
  `inView` (`is-in-view`), `draggable` (`is-draggable`), `pointerDown` (`is-pointer-down`), `loop` (`is-loop`). Pass
  `''` to opt out. Strings or arrays.
- **Fade** (`embla-carousel-fade`): `active`, `breakpoints`; method `ssrStyles`. Stacks slides; `inViewThreshold` has
  no effect; use `containScroll: false` for slides narrower than the viewport.
- **Wheel Gestures** (`embla-carousel-wheel-gestures`): `wheelDraggingClass` (`is-wheel-dragging`), `forceWheelAxis`
  (`'x' | 'y'`), `target` (element to observe).
- **Accessibility** (`embla-carousel-accessibility`): ARIA live region and button labels; setup methods
  `setupPrevAndNextButtons`, `setupDotButtons`, `setupLiveRegion`; option `carouselAriaLabel`, plus a node option that
  tells it where to find the buttons and dots. The wrapper already labels its buttons, so this plugin adds little here.
- **SSR** (`embla-carousel-ssr`): generates stable CSS transforms before the browser measures; pairs with the
  core option `ssr: number[]`.

## Recipes

- **Loop.** `opts={{ loop: true }}`.
- **Vertical.** `<Carousel.Root orientation="vertical" color="red" class="max-w-sm">` and a fixed height on `Carousel.Content` (for example `h-50`).
- **Several slides per view.** `<Carousel.Item class="md:basis-1/2 lg:basis-1/3">`.
- **Start at an index.** `opts={{ startIndex: 2 }}`.
- **Use the API.** `<Carousel.Root setApi={(api) => (embla = api)}>`, then `embla?.scrollTo(2)`.
- **Dot indicators.** Read `selectedScrollSnap()` in `setApi`, subscribe with `api.on('select', update)`, and
  call `scrollTo(i)` on click (unsubscribe on destroy).
- **Responsive options.** `opts={{ breakpoints: { '(min-width: 768px)': { loop: false } } }}`.
- **Align slides.** `opts={{ align: 'start' }}` for left-aligned cards.
- **Drag free.** `opts={{ dragFree: true, containScroll: 'trimSnaps' }}`.
- **Keyboard.** The region responds to Arrow keys (see Accessibility); pass `onkeydown` on Root to add your own handler, which runs first.
- **Autoplay.** `bun x shadcn-svelte@latest add carousel`, then `bun add embla-carousel-autoplay`. Pass `plugins={[Autoplay({ delay: 4000 })]}` to Root and call `api.plugins().autoplay?.play()` in `setApi`. Use `stopOnLastSnap: true` to stop at the end. Check that the plugin version matches embla-carousel 8.6.
- **Progress bar.** `setApi={(api) => { const update = () => (progress = api.scrollProgress()); api.on('scroll', update); update(); }}` with `progress` in `$state`.
- **Desktop only.** `opts={{ breakpoints: { '(min-width: 768px)': { active: false } } }}` turns Embla off above 768px.
- **Right to left.** `opts={{ direction: 'rtl' }}` and `dir="rtl"` on an ancestor.
- **Scroll a full view per click.** `opts={{ slidesToScroll: 'auto' }}` with `Carousel.Item class="basis-1/3"`.
- **Reduced motion.** `opts={{ breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } } }}`.
- **Pass custom button props.** `<Carousel.Next size="icon-sm" noShadow />` (rest props are forwarded to Button).

## Styling and theming

- Button color: `color` on Root (`neoretro-clr`, border, shadow from `Button`).
- Slide appearance is yours: put `neoretro-border` / `neoretro-shadow` and a `Card` inside `Carousel.Item`.
- Spacing: Content and Item add the negative margin and padding that make the gutter; keep them when changing the layout, or set `class` on Item to change width.
- Use `class` for layout (sizes, basis, heights). Colors come from `color` props.

## Accessibility and keyboard

- Region: `role="region"` and `aria-roledescription="carousel"`; add `aria-label` via rest props for a name.
- Slides: `role="group"` and `aria-roledescription="slide"`; add a label such as "1 of 5" in your markup if
  helpful.
- Previous and Next are buttons with sr-only labels ("Previous slide", "Next slide"); they are disabled at
  the ends unless `loop` is on.
- Arrow keys work when focus is anywhere inside the region (buttons, slides or the region itself), except in text fields or when the event is already `preventDefault`ed. Left and Right scroll (Up and Down when vertical).
- There is no autoplay pause control in this item.
- Dragging with the pointer and touch is provided by Embla (`watchDrag`).

## Pitfalls

- **Keyboard on the region.** `handleKeyDown` is attached to the region, so Arrow keys work from any focused element inside it except text fields. When a focused arrow becomes disabled, focus moves to the other arrow, or to the region if both are disabled.
- **Required `color`.** `Carousel.Root` requires `color`.
- **Rest props override behavior.** Previous and Next spread rest props after their own `onclick` and `disabled`; a passed `onclick` replaces the scroll call, and a passed `disabled` replaces the end-of-carousel state.
- **Content rest props land on the inner track.** `class` and rest props go inside the Embla container, not the outer wrapper.
- **User `container`/`slides` override the wrapper.** The wrapper sets the selectors, then spreads your `opts`, so a user `opts.container` or `opts.slides` replaces them and Embla
  will not find the track. `axis` is always forced.
- **`setApi` runs once at init.** It is not called again on `reInit`.
- **Edge state updates on `select` and `reInit` only.** If slides change without a
  reInit, disabled states may be stale. Use `opts` changes or call `api.reInit()`.
- **Touch axis.** The track sets `touch-pan-y` (horizontal) or `touch-pan-x` (vertical) with `touch-pinch-zoom`, so
  swipes on the carousel axis go to Embla.
- **Autoplay is not included.** Install `embla-carousel-autoplay` yourself and pass it in `plugins`; no plugin ships with the component.
- **Vertical needs a height.** The track is `flex-col`; give `Carousel.Content` a height (for example `h-50`).
- **Types not exported.** `CarouselAPI`, `CarouselOptions` and `CarouselProps` are not re-exported from the index.
- **Deviation from shadcn-svelte.** shadcn-svelte's carousel uses the same Embla base with `setApi`, but the
  color props and Neo-Retro button styling are additions here.

## Playground spec

```json
{
  "component": "carousel",
  "events": [
    { "name": "setApi", "part": "Carousel.Root", "signature": "(api: EmblaCarouselType | undefined) => void" },
    {
      "name": "select (Embla)",
      "part": "Carousel.Root",
      "signature": "(emblaApi: EmblaCarouselType, eventName: 'select') => void"
    }
  ],
  "parts": [
    {
      "part": "Carousel.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "select",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Color of the Previous and Next buttons."
        },
        {
          "name": "orientation",
          "type": "'horizontal' | 'vertical'",
          "control": "select",
          "options": ["horizontal", "vertical"],
          "default": "horizontal",
          "required": false,
          "bindable": false,
          "description": "Layout and axis."
        },
        {
          "name": "opts",
          "type": "EmblaOptionsType",
          "control": "json",
          "default": {},
          "required": false,
          "bindable": false,
          "description": "Embla options, for example loop, align, startIndex, containScroll."
        },
        {
          "name": "setApi",
          "type": "(api: EmblaCarouselType | undefined) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Receives the Embla API after init."
        }
      ]
    },
    {
      "part": "Carousel.Item",
      "props": [
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Width and basis classes, for example md:basis-1/2."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": {
        "Carousel.Root": { "color": "cyan", "orientation": "horizontal", "opts": { "loop": false, "align": "center" } },
        "Carousel.Item": { "class": "md:basis-1/2" }
      }
    }
  ],
  "slots": [{ "name": "children", "part": "Carousel.Item", "sample": "Slide" }]
}
```
