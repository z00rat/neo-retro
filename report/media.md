---
name: media
title: Media
type: ui
category: media
import: "#lib/components/ui/media/index.js"
source: src/lib/registry/ui/media/
underlying: [@videojs/html@10.10.0 createPlayer, media-container, media-time-slider, media-seek-button, media-play-button, media-mute-button, media-volume-slider, media-pip-button, media-fullscreen-button, media-hotkey, media-slider-*, media-thumbnail (slider-thumbnail), native video/audio, hlsjs-video, dash-video, mux-video, mux-audio, youtube-video, vimeo-video, wistia-video, twitch-video, tiktok-video, spotify-audio, cloudflare-video, playerjs-video, shaka-video]
---

# Media

## Overview

`Media` is a Neo-Retro video and audio player built on Video.js 10 (`@videojs/html` 10.10.0). It takes one source or a list of fallback sources, picks a Video.js media provider from the URL or `type` hint, draws a Neo-Retro control bar, and optionally draws a waveform for audio.

Use it when you want a complete player with a title bar, speed/quality/audio/caption menu, volume, fullscreen and picture-in-picture (video), and optional YouTube link.

Use something else when:

- You need only a native `<video>` with no skin: use the platform element.
- You need a fully custom control layout: compose `@videojs/html` elements yourself.
- You need a single-image gallery or zoom: use `image`.

Notes specific to this wrapper:

- Every color prop is required. There are no defaults for colors.
- The root `<div>` receives all unknown props (`...restProps`), so event handlers and `data-*` attributes land on the outer wrapper, not on the media element.
- Volume, playback rate, caption choice and quality are shared across all `Media` instances on the page through `mediaSettingsStore` (persisted in `localStorage`). Playback position is not stored.

## Install

```sh
bun x shadcn-svelte@latest add media
```

Registry dependencies: `select`, `alert`, `badge`, `button`.

npm packages: `@lucide/svelte`, `@videojs/cloudflare-video`, `@videojs/dash-video`, `@videojs/hlsjs-video`, `@videojs/html`, `@videojs/mux-audio`, `@videojs/mux-video`, `@videojs/playerjs-video`, `@videojs/shaka-video`, `@videojs/spotify-audio`, `@videojs/tiktok-video`, `@videojs/twitch-video`, `@videojs/vimeo-video`, `@videojs/wistia-video`, `@videojs/youtube-video`. The wrapper itself imports only `@videojs/html` and its subpaths; provider modules are loaded lazily.

## Quick start

```svelte
<script lang="ts">
  import { Media } from '#lib/components/ui/media/index.js';
</script>

<Media
  src="https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4"
  title="Sample clip"
  playButtonColor="cyan"
  seekButtonColor="cyan"
  controlButtonColor="white"
  selectorColor="white"
  actionButtonColor="cyan"
  linkColor="white"
  waveformColor="cyan"
/>
```

Audio with a generated waveform:

```svelte
<script lang="ts">
  import { Media } from '#lib/components/ui/media/index.js';

  import waveform from './episode-12.waveform.json';
</script>

<Media
  viewType="audio"
  src="/audio/episode-12.mp3"
  title="Episode 12"
  {waveform}
  playButtonColor="magenta"
  seekButtonColor="magenta"
  controlButtonColor="white"
  selectorColor="white"
  actionButtonColor="magenta"
  linkColor="white"
  waveformColor="bright-magenta"
/>
```

## Anatomy

Rendered tree (simplified):

```
div.root (cn, ...restProps)
  svelte:element <neo-retro-video-player | neo-retro-audio-player>
    media-container
      header (title, Live badge, YouTube link)
      [video] div.media-video-stage
                 <provider element> (video / hlsjs-video / youtube-video / ...)
                   <track> per tracks[], thumbnails <track kind="metadata">
              | [audio] div (min-h-32)
                 <provider element, hidden>  + media-time-slider with bars
      media-hotkey x2..5   (arrows, Space, ...)
      error Alert overlay (when errorState or adapterFailure)
      footer
        media-time-slider (video, not live)  + media-slider-thumbnail (if thumbnails)
        controls row: seek, play, live restart, time, volume slider, mute,
                      settings <details> (Select menus), pip, fullscreen
```

| Part           | Export names                            | Renders                                                                     | Required?             |
| -------------- | --------------------------------------- | --------------------------------------------------------------------------- | --------------------- |
| Root           | `Media`                                 | `div` + `neo-retro-video-player` or `neo-retro-audio-player` custom element | yes (always rendered) |
| Settings store | `mediaSettingsStore`                    | Svelte `writable` store, no DOM                                             | no                    |
| Provider       | (internal, chosen by `resolveProvider`) | native `video` / `audio` or a `@videojs/html` media element                 | derived from `src`    |

The package index exports `Media`, `MediaProps` (type), `mediaSettingsStore`, `MediaSettings` (type). Not re-exported from the index: `registerMediaProvider`, `NeoRetroPlayer`, `createWaveform`, `generateFallbackWave`, `WAVEFORM_SAMPLE_RATE`. `generate-waveform.ts` is a CLI script with no exports.

## Neo-Retro API

### Media

Props type `MediaProps` (exported).

| prop                 | type                                                                   | default      | required | bindable          | what it does / why you would use it                                                                                                                                                                                                                                            |
| -------------------- | ---------------------------------------------------------------------- | ------------ | -------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src`                | `string \| { src: string; type: string } \| (string \| {src; type})[]` | —            | yes      | no                | Source or ordered fallback list. Each item is routed to a provider by `resolveProvider` (URL host, `type`, or file extension). On a provider error the next source is tried.                                                                                                   |
| `poster`             | `string`                                                               | —            | no       | no                | Poster URL. Only applied to video (`providerProps.poster`) and only once `posterReady`.                                                                                                                                                                                        |
| `thumbnails`         | `string`                                                               | —            | no       | no                | URL of a WebVTT thumbnails/storyboard file. Adds a `<track kind="metadata" label="thumbnails">` and a scrub preview on the time slider. Cross-origin files need `crossorigin` (see that prop).                                                                                 |
| `crossorigin`        | `'anonymous' \| 'use-credentials'`                                     | `undefined`  | no       | no                | CORS mode, set on every provider before `src`. Needed for cross-origin `thumbnails` and caption `tracks` files.                                                                                                                                                                |
| `viewType`           | `'video' \| 'audio'`                                                   | `'video'`    | no       | no                | Chooses `neo-retro-video-player` or `neo-retro-audio-player`, and the audio layout (bars, no PiP/fullscreen, no captions menu).                                                                                                                                                |
| `title`              | `string`                                                               | —            | no       | no                | Header text and the poster `alt`.                                                                                                                                                                                                                                              |
| `tracks`             | `MediaTrack[]`                                                         | `[]`         | no       | no                | Native `<track>` children. `MediaTrack = { src: string; kind: 'subtitles' \| 'captions' \| 'chapters'; label: string; language: string; default?: boolean }`. Keyed by `src`.                                                                                                  |
| `aspectRatio`        | `number`                                                               | `16 / 9`     | no       | no                | Applied as `aspect-ratio` on the video stage (video only).                                                                                                                                                                                                                     |
| `playButtonColor`    | `Color`                                                                | —            | yes      | no                | `data-color` on the play button and the audio play button.                                                                                                                                                                                                                     |
| `seekButtonColor`    | `Color`                                                                | —            | yes      | no                | Seek (rewind/forward) buttons; the fill and thumb of the video progress slider.                                                                                                                                                                                                |
| `controlButtonColor` | `Color`                                                                | —            | yes      | no                | Mute, volume slider, settings, PiP, fullscreen, live restart.                                                                                                                                                                                                                  |
| `selectorColor`      | `Color`                                                                | —            | yes      | no                | `color` passed to every `Select.Root` and `Select.Content` in the settings menu.                                                                                                                                                                                               |
| `actionButtonColor`  | `Color`                                                                | —            | yes      | no                | "Load video/audio", "Try again", "Try next source" buttons and the poster-stage buttons.                                                                                                                                                                                       |
| `linkColor`          | `Color`                                                                | —            | yes      | no                | The YouTube external-link button.                                                                                                                                                                                                                                              |
| `waveformColor`      | `Color`                                                                | —            | yes      | no                | Played part of the audio waveform, and the audio slider thumb.                                                                                                                                                                                                                 |
| `autoPlay`           | `boolean`                                                              | `false`      | no       | no                | Starts playback once `canPlay`. Blocked autoplay sets `actionError`, shown as a status line.                                                                                                                                                                                   |
| `loop`               | `boolean`                                                              | `false`      | no       | yes (`$bindable`) | Loops the media (`providerProps.loop`). With a clip, the wrapper seeks back to `clipStartTime`.                                                                                                                                                                                |
| `muted`              | `boolean`                                                              | `false`      | no       | no                | Passed as `muted` to the provider when true.                                                                                                                                                                                                                                   |
| `playsInline`        | `boolean`                                                              | `true`       | no       | no                | Passed as `playsinline`.                                                                                                                                                                                                                                                       |
| `posterLoad`         | `'eager' \| 'idle' \| 'visible' \| 'custom'`                           | `'visible'`  | no       | no                | When the poster is considered ready: immediately, on idle timeout, when the stage intersects the viewport (200px margin), or equal to `loaded` (`custom`). Poster image is a `loading` lazy/eager `<img>` before load, and a `poster` attribute on the provider after.         |
| `clipStartTime`      | `number`                                                               | `0`          | no       | no                | Start of the played window in seconds. The wrapper seeks there on load and on `loadedmetadata`.                                                                                                                                                                                |
| `clipEndTime`        | `number`                                                               | `0`          | no       | no                | End of the window. `0` (or ≤ start) means "to the end". The wrapper pauses (or loops) at this time.                                                                                                                                                                            |
| `seekStep`           | `number`                                                               | `5`          | no       | no                | Seconds for the rewind/forward buttons and ArrowLeft/ArrowRight hotkeys.                                                                                                                                                                                                       |
| `showSliderValue`    | `boolean`                                                              | `true`       | no       | no                | Shows the pointer time above the slider (`media-slider-value type="pointer"`).                                                                                                                                                                                                 |
| `waveform`           | `number[]`                                                             | `undefined`  | no       | no                | Bar heights as percentages (`height: N%`) for audio. Omitted: a decorative pattern is drawn, not real audio data. Values from `generate-waveform` are 10–95.                                                                                                                   |
| `showYoutubeLink`    | `boolean`                                                              | `true`       | no       | no                | Shows the external-link button in the header when the active source is a YouTube URL.                                                                                                                                                                                          |
| `preload`            | `'none' \| 'metadata' \| 'auto'`                                       | `'metadata'` | no       | no                | Passed to the provider.                                                                                                                                                                                                                                                        |
| `load`               | `'eager' \| 'idle' \| 'visible' \| 'custom' \| 'play'`                 | `'visible'`  | no       | no                | When the provider is mounted. `eager` loads immediately; `idle` on `requestIdleCallback` (fallback `setTimeout` 1 ms); `visible` when the player enters the viewport (200px margin); `custom` and `play` load only when the user clicks "Load" (or a play action triggers it). |
| `class`              | `string`                                                               | —            | no       | no                | Merged into the root `div` with `cn`. Layout only: the root already has `neoretro-border` and `neoretro-shadow`.                                                                                                                                                               |
| `...restProps`       | `HTMLAttributes<HTMLDivElement>`-like                                  | —            | no       | no                | Spread on the root `div` (ARIA, `data-*`, handlers). Not forwarded to the media element.                                                                                                                                                                                       |

Snippets: none. `Media` does not accept `children`.

Events: none exposed as props. Use `mediaSettingsStore` or the native media element (see Recipes for event access).

Data attributes set by the wrapper:

- `data-color` on the Neo-Retro color-bearing controls, with the color names from the props above.
- `data-media-source` on the provider element (`providerProps`).
- `data-pressable` on the control buttons (`media-play-button`, `media-seek-button`, etc.).
- `data-dragging` / `data-pointing` / `data-interactive` / `data-seeking` are set by Video.js on sliders (see Underlying API).

Color inheritance: `selectorColor` goes to `Select.Root` and `Select.Content`. `waveformColor` goes to the audio bars, progress overlay and slider thumb. Button colors are not inherited, each button takes its own prop.

### mediaSettingsStore

Exported `mediaSettingsStore`, a Svelte `writable` with four setters. It is shared by all `Media` instances.

```ts
type MediaSettings = {
  volume: number;                 // 0..1, default 0.5
  playbackRate: number;           // default 1
  textTrackLabel: string | null;  // label of the chosen caption track; '<off>' when captions were turned off; null = no saved choice
  quality: 'auto' | number;       // chosen rendition height, or 'auto'
};

mediaSettingsStore.subscribe(run: (value: MediaSettings) => void): () => void;
mediaSettingsStore.setVolume(value: number): void;          // clamped to 0..1
mediaSettingsStore.setPlaybackRate(value: number): void;    // non-positive or non-finite -> 1
mediaSettingsStore.setTextTrackLabel(value: string | null): void;
mediaSettingsStore.setQuality(value: 'auto' | number): void;
```

Persistence keys in `localStorage`: `neo-retro-media-volume`, `neo-retro-media-playback-rate`, `neo-retro-media-text-track`, `neo-retro-media-quality`. A setter writes the key, or removes it when `null` (text track). Captions turned off are stored as the sentinel `'<off>'`, not as `null`. All storage access is wrapped in try/catch, and the store reads nothing when `window`/`localStorage` is missing (SSR safe). On read, a stored playback rate that is not above 0 falls back to 1.

### generateFallbackWave and createWaveform (not exported by the package index)

```ts
export const WAVEFORM_SAMPLE_RATE = 8000;
export function generateFallbackWave(count: number): number[]; // decorative, 10..95
export function createWaveform(samples: Float32Array): number[]; // one bar per 8000 samples (1 s at 8 kHz), 10..95
```

`createWaveform` takes mono float samples at `WAVEFORM_SAMPLE_RATE`, computes RMS per 1 s window, scales to the window maximum, clamps each bar to `[10, 95]`.

### generate-waveform.ts (CLI)

```sh
bun run src/lib/registry/ui/media/generate-waveform.ts <audio-file> <output.json>
```

Spawns `ffmpeg -v error -i <input> -vn -ac 1 -ar 8000 -f f32le pipe:1`, collects the samples, writes a JSON array of numbers (the `waveform` prop) and prints the bar count. Requires `ffmpeg` on `PATH`. Exits with code 1 when arguments are missing and throws when `ffmpeg` exits non-zero.

### registerMediaProvider and NeoRetroPlayer (not exported by the package index)

```ts
export type NeoRetroPlayer =
  InstanceType<typeof videoPlayer.PlayerElement> | InstanceType<typeof audioPlayer.PlayerElement>;
export async function registerMediaProvider(tag: string): Promise<void>;
```

The internal player module creates two players with `createPlayer` (video: `videoFeatures` + `liveFeature` + `streamTypeFeature`; audio: `audioFeatures` + the same two), imports the UI elements, and defines `neo-retro-video-player` and `neo-retro-audio-player` once (guarded by `customElements.get`). `registerMediaProvider` dynamically imports one of the provider modules: `cloudflare-video`, `dash-video`, `hlsjs-video`, `mux-audio`, `mux-video`, `playerjs-video`, `shaka-video`, `spotify-audio`, `tiktok-video`, `twitch-video`, `vimeo-video`, `wistia-video`, `youtube-video`. Native `video`/`audio` and unknown tags resolve immediately.

### Provider selection

Evaluated in order. `type` is the MIME hint (parameters stripped, lower-cased):

| Condition                                                                            | Provider tag                                                                     |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| host `stream.mux.com` or type `video/mux` / `audio/mux`                              | `mux-video` (`mux-audio` in audio view), `source = { playbackId }` from the path |
| host `open.spotify.com` / `spotify.link`                                             | `spotify-audio`                                                                  |
| host `cloudflarestream.com` / `videodelivery.net`, or type `video/cloudflare`        | `cloudflare-video`                                                               |
| host `youtube.com` / `youtu.be`, or type `video/youtube`                             | `youtube-video`                                                                  |
| host `twitch.tv` / type `video/twitch`                                               | `twitch-video`                                                                   |
| host `tiktok.com` / type `video/tiktok`                                              | `tiktok-video`                                                                   |
| host `vimeo.com` / `vimeocdn.com`, or type `video/vimeo`                             | `vimeo-video`                                                                    |
| host `wistia.com` / `wistia.net`, or type `video/wistia`                             | `wistia-video`                                                                   |
| type `video/playerjs`                                                                | `playerjs-video`                                                                 |
| type `video/shaka`                                                                   | `shaka-video`                                                                    |
| path ends `.m3u8`, or type `application/vnd.apple.mpegurl` / `application/x-mpegurl` | `hlsjs-video`                                                                    |
| path ends `.mpd`, or type `application/dash+xml`                                     | `dash-video`                                                                     |
| anything else                                                                        | native `video` (or `audio` in audio view)                                        |

Note: the wrapper does not route audio HLS/DASH to audio-specific elements; in audio view they use the video providers, hidden.

## Underlying API (@videojs/html 10.10.0)

### Player elements and store

`createPlayer({ features })` (`@videojs/html`) returns `PlayerElement`, `PlayerController`, `playerContext`. The wrapper uses two configurations. The element exposes `store`:

- `store.state` (frozen snapshot, read by selectors), `store.subscribe(fn)` (batched per microtask), `store.target` (`null` until a media attaches; typed as `PlayerTarget` with `media` and `container`, so treat `store.target.media` as internal).
- Selectors used: `selectPlayback`, `selectTime`, `selectVolume`, `selectPlaybackRate`, `selectQuality`, `selectAudioTrack`, `selectTextTrack`, `selectError`, `selectFullscreen`, `selectStreamType`, `selectSource`, `selectBuffer`.

Store members the wrapper calls:

| member                                                                                                                        | type                                         | wrapper use                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `paused`, `play()`, `pause()`                                                                                                 | state / `() => Promise<void>` / `() => void` | play button, autoplay, pending play, clip end                                                   |
| `ended`, `started`, `waiting`, `autoplay`, `autoplaying`                                                                      | state                                        | not read directly                                                                               |
| `loop` / `setLoop`                                                                                                            | state / action                               | `loop` is passed as a provider prop instead                                                     |
| `currentTime`, `duration`, `seeking`, `seek(time)`                                                                            | state / `Promise<number>`                    | progress, clip start/end, live restart                                                          |
| `volume`, `muted`, `volumeAvailability`, `mutedAvailability`, `setVolume`, `setMuted`                                         | state / actions                              | volume slider, mute icon, saved volume (`applyVolume` writes `media.volume` directly, see note) |
| `playbackRate`, `playbackRates`, `playbackRateAvailability`, `setPlaybackRate(rate)`                                          | state / action                               | speed menu, saved rate                                                                          |
| `videoRenditionList`, `activeVideoRendition`, `selectVideoRendition(id)`                                                      | state / action (`'auto'` for ABR)            | quality menu                                                                                    |
| `audioTrackList`, `selectAudioTrack(id)`                                                                                      | state / action                               | audio track menu                                                                                |
| `textTrackList`, `subtitlesShowing`, `selectSubtitlesTrack(id \| null)`, `toggleSubtitles`, `addTextTrack`, `removeTextTrack` | state / actions                              | captions menu (choosing Off passes `null`)                                                      |
| `buffered`, `seekable`                                                                                                        | `[number, number][]`                         | live restart uses the last `seekable` end                                                       |
| `error`, `dismissError()`                                                                                                     | `{code, message} \| null`                    | error alert, auto-advance to next source                                                        |
| `streamType`                                                                                                                  | `'on-demand' \| 'live' \| 'unknown'`         | live badge, hides seek and time-slider                                                          |
| `isFullscreen`, `fullscreenAvailability`, `requestFullscreen`, `exitFullscreen`                                               |                                              | wrapper uses `isFullscreen` only, `media-fullscreen-button` does the work                       |
| `liveEdgeStart`, `targetLiveWindow`                                                                                           | `number`                                     | not read directly by the wrapper                                                                |
| `canPlay` (`selectSource`), `currentSrc`                                                                                      | state                                        | autoplay gate, applying saved settings                                                          |

Note on `applyVolume`: the wrapper writes `media.volume` directly through `store.target.media` instead of `setVolume`, because `setVolume` also unmutes.

### Elements used in the template

| element                                                                                                                                                                                                                                          | wrapper notes                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `media-container`                                                                                                                                                                                                                                | root of the player                                                                                                                                                      |
| `media-play-button`                                                                                                                                                                                                                              | video footer; audio uses a Neo-Retro `Button` until loaded                                                                                                              |
| `media-seek-button`                                                                                                                                                                                                                              | `seconds={-seekStep}` / `{seekStep}`; hidden for live. Props: `seconds`, `label`, `disabled`; attributes `data-seeking`, `data-direction`.                              |
| `media-mute-button`                                                                                                                                                                                                                              | wheel handler `onwheel` on the element                                                                                                                                  |
| `media-volume-slider`                                                                                                                                                                                                                            | `thumb-alignment="edge"`; `onwheel` on the stage changes volume ±0.05                                                                                                   |
| `media-time-slider`                                                                                                                                                                                                                              | video footer (not live) and audio bar overlay. Events `drag-start`, `drag-end`. CSS variables `--media-slider-fill`, `--media-slider-pointer`, `--media-slider-buffer`. |
| `media-slider-track`, `-buffer`, `-fill`, `-thumb`, `-preview`, `-value` (`type="pointer"` or `"current"`)                                                                                                                                       | slider internals                                                                                                                                                        |
| `media-slider-thumbnail`                                                                                                                                                                                                                         | present only with `thumbnails` prop; reads the `kind="metadata" label="thumbnails"` track from the media                                                                |
| `media-pip-button`, `media-fullscreen-button`                                                                                                                                                                                                    | video only                                                                                                                                                              |
| `media-hotkey` (`keys`, `action`, `value`, `target`, `disabled`)                                                                                                                                                                                 | actions used: `seekStep`, `volumeStep`, `togglePaused`. Registered inside the container, so they respond when the container is focused                                  |
| `media-container:focus-visible`                                                                                                                                                                                                                  | focus ring, see Styling                                                                                                                                                 |
| provider element (`video`, `audio`, `hlsjs-video`, `dash-video`, `mux-video`, `mux-audio`, `youtube-video`, `vimeo-video`, `wistia-video`, `twitch-video`, `tiktok-video`, `spotify-audio`, `cloudflare-video`, `playerjs-video`, `shaka-video`) | receives `src`, `type`, `source`, `poster`, `preload`, `autoplay`, `loop`, `muted`, `controls`, `playsinline`, `class`, `data-media-source`                             |

Native `<video>` attributes and events: `autoplay`, `controls`, `crossorigin`, `loop`, `muted`, `playsinline`, `poster`, `preload`, `src`. Events: `loadedmetadata`, `error`, etc. The wrapper listens for `loadedmetadata` on the media element.

Props the wrapper does not forward to the provider: `disablepictureinpicture`, `controlslist`, `width`/`height`. The `type` hint reaches `hlsjs-video` through `source`; `dash-video` ignores it (see Pitfalls).

hlsjs-video: the structured `source` object (`src`, `type`, `preferPlayback`, `drm`, `maxAutoResolution`, `minAutoResolution`, `capRenditionToPlayerSize`, `engine`). The wrapper passes `source: { src, type }` for hls.

mux-video: `source = { playbackId }`. Only the `playbackId` is passed, no playback options.

### Video.js UI, subtitle and quality defaults

- Text tracks: `textTrackList` entries carry `id`, `label`, `language`, `kind`, `mode` (wrapper relies on `mode === 'showing'`).
- Quality: `videoRenditionList` entries are `MediaVideoRendition`; the wrapper reads `id`, `height` and `selected`. The `activeVideoRendition` shape lists `id`, `width`, `height`, `bitrate`, `frameRate`, `codec`, `selected`.
- `selectSubtitlesTrack(null)` turns captions off. The wrapper passes `null` when Off is chosen.

### Options the wrapper cannot reach

`Media` spreads `...restProps` on the root `div` only, and it builds the provider and control elements itself. The items below are Video.js options that a user of `Media` cannot set today.

Structured `source` (it is a property, not an attribute). The wrapper sets `source` for `mux-video` / `mux-audio` (`{ playbackId }`) and `hlsjs-video` (`{ src, type }`). The other providers get `src`, so none of the options below reach their engine:

| Option                                                                                                                     | Where                                                                                                                                 | Wrapper                                                                           |
| -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `type`                                                                                                                     | `source.type` (MIME hint; read by `hlsjs-video`)                                                                                      | set for `hlsjs-video`; for `dash-video` it stays an attribute the element ignores |
| `preferPlayback`                                                                                                           | `source` (`'mse'` or `'native'`; `hlsjs-video`, `mux-video`, `mux-audio`)                                                             | not set                                                                           |
| `maxAutoResolution`, `minAutoResolution`, `capRenditionToPlayerSize`                                                       | `source` (hls.js engine; cap ABR selection)                                                                                           | not set                                                                           |
| `drm`                                                                                                                      | `source.drm` (keyed by EME system id)                                                                                                 | not set                                                                           |
| `engine.hlsJs`, `engine.nativeHls`                                                                                         | `source.engine` (`hlsjs-video`, `mux-video`, `mux-audio`)                                                                             | not set                                                                           |
| `engine.dashJs`                                                                                                            | `source.engine` (`dash-video`)                                                                                                        | not set                                                                           |
| `engine.shaka`, `engine.playerJs`, `engine.cloudflare`, `engine.vimeo`, `engine.twitch`, `engine.tiktok`, `engine.spotify` | `source.engine` (their provider)                                                                                                      | not set                                                                           |
| `engine.youtube`                                                                                                           | `source.engine.youtube` (YouTube IFrame parameters: `cc_load_policy`, `hl`, `start`, `end`, `rel`, `list`, `playlist`, `origin`, ...) | not set; the YouTube URL goes in `src`                                            |
| `playback.maxResolution`, `playback.minResolution`                                                                         | `source.playback` (Mux query params; `mux-video`, `mux-audio`)                                                                        | not set; only `playbackId` is passed                                              |
| `storyboard`, `poster`                                                                                                     | `source` (Mux storyboard and poster modifiers)                                                                                        | not set                                                                           |

Element-level props on the Video.js UI parts the wrapper uses:

| Element                                                                                 | Props not set by the wrapper                                                                                                                        | Notes                                                                                                                                         |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `media-time-slider`                                                                     | `step` (1 s), `largeStep` (10 s), `changeThrottle` (100 ms), `pauseOnDrag` (false), `thumbAlignment` (`center`), `label`, `disabled`, `orientation` | The wrapper uses the defaults.                                                                                                                |
| `media-volume-slider`                                                                   | `step` (5), `largeStep` (10), `wheelStep` (5), `label`, `disabled`, `orientation`                                                                   | The wrapper's own `onwheel` on the stage and the mute button changes volume by ±0.05.                                                         |
| `media-seek-button`                                                                     | `label`, `disabled`; `seconds` is set from `seekStep`                                                                                               | Use `label` for the accessible name.                                                                                                          |
| `media-play-button`, `media-mute-button`, `media-pip-button`, `media-fullscreen-button` | `label`, `disabled`                                                                                                                                 | Their `aria-label` is set by Video.js; see Accessibility.                                                                                     |
| `media-hotkey`                                                                          | `target` (`player` or `document`), `disabled`                                                                                                       | The wrapper uses the default: container-scoped.                                                                                               |
| `media-container`                                                                       | none exposed                                                                                                                                        | The wrapper's own `media-container` gets `tabindex="0"` from Video.js (`applyContainerAttrs`), which makes the hotkeys reachable by keyboard. |

Player-level options on `<video-player>` and the native element, not reachable through `Media`:

- `default-playback-rates` (attribute or `defaultPlaybackRates` property on `<video-player>`, default `[0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]`). The wrapper uses its own fixed speed list.
- `keep-alive` (on the player and media elements) and `destroy()` / `adapter.destroy()`. The wrapper relies on Svelte removing the element.
- Native `<video>` attributes not forwarded: `controlslist`, `disablepictureinpicture`, `disableremoteplayback`, `width`, `height`.
- Native media events on the provider (`loadedmetadata`, `play`, `pause`, `ended`, `timeupdate`, `volumechange`, `ratechange`, `error`, ...). `Media` never exposes the element. See the Recipes section for a capture-phase listener on a wrapper element.

Platform notes that affect what a `Media` user sees:

- `youtube-video`: picture-in-picture is unsupported, fullscreen targets the iframe (so YouTube's own chrome shows), and the `loop` attribute restarts playback at the end of a single video. Video.js hides `media-pip-button` while PiP is unavailable; the wrapper renders the element for every video source.
- `youtube-video` with `preload="none"` builds nothing until `play()`; the wrapper's poster (`posterLoad`) is therefore the only visual until then.

## Recipes

### Controlled source list with fallback

```svelte
<Media
  src={[
    { src: 'https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4', type: 'video/mp4' },
    'https://example.com/fallback.m3u8',
  ]}
  title="With fallback"
  playButtonColor="cyan"
  seekButtonColor="cyan"
  controlButtonColor="white"
  selectorColor="white"
  actionButtonColor="cyan"
  linkColor="white"
  waveformColor="cyan"
/>
```

On a provider error the wrapper moves to the next entry automatically. The error alert also offers "Try next source" when one is left.

### Clip a window (start and end)

```svelte
<Media src="/video/talk.mp4" clipStartTime={60} clipEndTime={90} loop={false} ... />
```

The wrapper seeks to 60 s on load, reports the clip-relative time and duration, pauses at 90 s (or loops back to 60 s when `loop` is true).

### Adding a thumbnail storyboard

```svelte
<Media
  src="https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4"
  thumbnails="/media/thumbnails.vtt"
  ...
/>
```

A same-origin VTT works as is. For a cross-origin VTT, set `crossorigin` (see the prop table).

### Chapters, captions and subtitles

```svelte
<Media
  src="/video/talk.mp4"
  tracks={[
    { src: '/media/subs-english.vtt', kind: 'subtitles', label: 'English', language: 'en', default: true },
    { src: '/media/subs-spanish.vtt', kind: 'subtitles', label: 'Español', language: 'es' },
    { src: '/media/chapters.vtt', kind: 'chapters', label: 'Chapters', language: 'en' },
  ]}
  ...
/>
```

Captions appear in the settings menu once `textTrackList` contains a caption or subtitle track.

### Audio with a real waveform

Generate the JSON once at build time:

```sh
bun run src/lib/registry/ui/media/generate-waveform.ts ./audio/episode-12.mp3 ./src/lib/episode-12.waveform.json
```

Then pass `waveform={waveformJson}` with `viewType="audio"`. Without it, a decorative pattern is drawn.

### Live stream

```svelte
<Media src="https://example.com/live/index.m3u8" title="Live" ... />
```

When `streamType` becomes `'live'`, the wrapper shows a `Live` badge, hides seek buttons and the time slider, and shows a "Restart live stream" button that seeks to the last `seekable` end and plays.

### Listening to native media events

Media events (`play`, `pause`, `ended`, `timeupdate`, `loadedmetadata`, `error`, ...) do not bubble, so a listener on the root `div` does not see them. Listen in the capture phase on a wrapper element, which receives them from the media element inside:

```svelte
<script lang="ts">
  import { Media } from '#lib/components/ui/media/index.js';

  let wrap: HTMLDivElement;

  $effect(() => {
    const onPlay = (event: Event) => console.log('play', event.target);
    wrap.addEventListener('play', onPlay, true);
    return () => wrap.removeEventListener('play', onPlay, true);
  });
</script>

<div bind:this={wrap}>
  <Media src="/video/talk.mp4" title="Talk" ... />
</div>
```

The `...` stands for the required color props. This works because the native `play` event is dispatched on the media element, which is a descendant of `wrap`. It is a plain DOM technique, not a `Media` API.

### Subscribing to the player store

`Media` renders a `neo-retro-video-player` element. Its `store` (`state`, `subscribe`) is the same store Video.js exposes on `<video-player>`, reachable from the DOM. That element name is internal to this wrapper, so the recipe below may change with the wrapper. For a supported store API, render your own `@videojs/html` player (see the `@videojs/html` Svelte guide). For persisted choices across instances, use `mediaSettingsStore.subscribe`.

```ts
const player = document.querySelector('neo-retro-video-player');
const unsubscribe = player?.store.subscribe(() => console.log(player.store.state));
```

### Reacting to saved settings from another component

```ts
import { mediaSettingsStore } from '#lib/components/ui/media/index.js';

mediaSettingsStore.setVolume(0.2); // every Media on the page follows
const unsubscribe = mediaSettingsStore.subscribe((s) => console.log(s.playbackRate));
```

### Responsive width and aspect ratio

`Media` is `w-full`. Set the width with the parent. For a different shape pass `aspectRatio` (for example `aspectRatio={4 / 3}` or `aspectRatio={1}`). Use `class` only for layout (`max-w-2xl mx-auto`).

### Loading strategy

- Immediate: `load="eager"`.
- Wait for scroll: default `load="visible"`.
- Click to load (for example, third-party embeds): `load="custom"` or `"play"`. The poster and a "Load video" button show until the user clicks.

### Hiding the YouTube link

`showYoutubeLink={false}`.

## Styling and theming

- Colors: the seven color props plus `waveformColor` are the only colors. Each maps to `data-color` and to `neoretro-clr`, which resolves to theme variables (`--clr`). Do not override colors with `class`.
- `class` on `Media` is applied to the root `div`, which already has `neoretro-border`, `neoretro-shadow`, `rounded`, `bg-background`. Use it for width/margins only.
- The component bundles its own stylesheet (`media.css`). Its selectors (abridged):
  - `neo-retro-video-player`, `neo-retro-audio-player`, `media-container`: `display:block; width:100%`.
  - `neo-retro-video-player video`, `iframe`: `object-fit: contain`.
  - `.media-audio-waveform-progress`: `clip-path: inset(0 calc(100% - var(--media-slider-fill, 0%)) 0 0)` (the played part of the bars).
  - `media-slider-*`, `media-time-slider[data-pointing|data-dragging]`: show/hide preview, thumbnail and fill during pointer or drag.
  - `.media-video-stage { cursor: pointer }`.
  - `[data-color] media-slider-fill { background-color: var(--clr) }`. The buffer bar is not colored by `data-color`.
  - Fullscreen layout for `neo-retro-video-player:fullscreen`: full-viewport stage, absolutely positioned header and footer that show on hover or focus-within.
  - `media-container:focus-visible { outline: 4px solid var(--color-ring); outline-offset: -4px }`.
- Shared Neo-Retro classes used: `neoretro-border`, `neoretro-border-b`, `neoretro-border-t`, `neoretro-shadow`, `neoretro-clr`, `neoretro-focus`-style focus ring via `thumbFocus` (`outline-ring`).
- Slider values are CSS custom properties from Video.js (`--media-slider-fill`, `--media-slider-pointer`, `--media-slider-buffer`). They are percentages.
- Animations: Video.js sliders use CSS transitions only where the `.media-*` classes define them. No keyframes are defined in `media.css`.

## Accessibility and keyboard

Keys (registered by `media-hotkey` while the container has focus):

| Key                    | Video          | Audio          | Action                                            |
| ---------------------- | -------------- | -------------- | ------------------------------------------------- |
| Space                  | yes            | no             | toggle play/pause                                 |
| ArrowLeft / ArrowRight | yes (not live) | yes (not live) | seek by `-seekStep` / `+seekStep`                 |
| ArrowUp / ArrowDown    | yes            | yes            | volume ±5 percentage points                       |
| Mouse wheel on stage   | yes            | n/a            | volume ±0.05 (`preventDefault` stops page scroll) |

Hotkeys supplement operable controls, and a matched hotkey prevents the browser default. Unmodified shortcuts are ignored in editable fields.

Labels set by the wrapper:

- YouTube link: `aria-label="Open video on YouTube"`.
- Load button (audio): text "Load audio". Video: "Load video" (with `Play` icon). The compact load button has `aria-label="Load and play"`.
- Live restart: `aria-label` and `title` "Restart live stream".
- Settings `<summary>`: `aria-label="Playback settings"`.
- Volume slider, time sliders and seek buttons: the wrapper names them with the `label` prop ("Volume", "Seek video" / "Seek audio", "Rewind N seconds" / "Seek forward N seconds"). Video.js puts `role="slider"` on the thumb, so the slider's name comes from `label`. PiP, play and mute get their names from Video.js.
- Action status line: `role="status"` for `actionError` (autoplay blocked, playback blocked).
- Error alert: Neo-Retro `Alert` with title "Playback failed" and "Try again" / "Try next source".

`<media-time-slider>` renders `role="slider"` with keyboard support (Arrow keys step, Page Up/Down large step, Home/End). The role sits on `<media-slider-thumb>`, not on the host, so the host's `aria-label` does not name the slider. Do not replace the slider with a mouse-only widget.

Caption and track selection use the Neo-Retro `Select` (keyboard navigable through the registry component).

Your responsibility: supply `title`, provide captions (`tracks` with `kind: 'captions'` or `'subtitles'`) for video, and keep `thumbnails` decorative (the scrub preview is `aria-hidden` by default in Video.js).

## Pitfalls

1. Choosing Off turns captions off and is saved as `'<off>'`, so it is restored after a reload once the text tracks exist.
2. `dash-video` ignores the `type` hint. Give DASH sources a URL that ends in `.mpd`, or use a structured `source` on a custom `@videojs/html` element.
3. Cross-origin caption and thumbnail files need CORS: set the `crossorigin` prop. A cross-origin `<track>` loads only when the media element is CORS-enabled.
4. The speed menu uses the wrapper's own fixed list `[0.25 … 2]`, not the player's rate list. Video.js's default list is `[0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]`, set with `default-playback-rates` on `<video-player>`, which `Media` does not expose. A rate outside the media's own range is clamped by the browser, and a rate outside the list shows as a non-matching value.
5. Audio view with HLS or DASH uses the video providers (`hlsjs-video`, `dash-video`) inside a hidden element.
6. Shared store across instances. Every `Media` subscribes to `mediaSettingsStore`. Changing volume on one player changes all. This is intended but surprising. `setVolume` on one player persists the value for all future players.
7. `posterLoad="visible"` and `load="visible"` depend on `IntersectionObserver` and fall back to immediate load when it is missing. SSR renders the poster `img` only after `posterReady` (no `poster` attribute on the provider before then).
8. `class` is applied to the outer `div`, not the media. Overriding the video size with `class` on `Media` does not change the stage; use `aspectRatio`.
9. Video.js constraint: `setPlaybackRate(0)` must not be used to pause. Use `pause()`.
10. Live: the time slider is removed for live streams, so `clipStartTime` and `clipEndTime` have no effect there (the seek and clip effects still run).
11. Accessible names: sliders and seek buttons take their names from the `label` prop. Video.js names the play, mute, PiP and fullscreen buttons. See Accessibility.
12. YouTube sources: no picture-in-picture, fullscreen shows YouTube's own chrome, and `engine.youtube` options cannot be passed (see "Options the wrapper cannot reach").

## Playground spec

```json
{
  "component": "media",
  "events": [],
  "parts": [
    {
      "part": "Media",
      "props": [
        {
          "name": "src",
          "type": "string | { src: string; type: string } | (string | { src: string; type: string })[]",
          "control": "json",
          "options": null,
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Source or ordered fallback list."
        },
        {
          "name": "poster",
          "type": "string",
          "control": "text",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Poster image URL, video only."
        },
        {
          "name": "thumbnails",
          "type": "string",
          "control": "text",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "WebVTT thumbnails/storyboard URL for the scrub preview."
        },
        {
          "name": "crossorigin",
          "type": "'anonymous' | 'use-credentials'",
          "control": "select",
          "options": ["anonymous", "use-credentials"],
          "default": null,
          "required": false,
          "bindable": false,
          "description": "CORS mode for cross-origin thumbnails and caption files."
        },
        {
          "name": "viewType",
          "type": "'video' | 'audio'",
          "control": "select",
          "options": ["video", "audio"],
          "default": "video",
          "required": false,
          "bindable": false,
          "description": "Video or audio layout."
        },
        {
          "name": "title",
          "type": "string",
          "control": "text",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Header text and poster alt."
        },
        {
          "name": "tracks",
          "type": "MediaTrack[]",
          "control": "json",
          "options": null,
          "default": [],
          "required": false,
          "bindable": false,
          "description": "Native text tracks (captions, subtitles, chapters)."
        },
        {
          "name": "aspectRatio",
          "type": "number",
          "control": "number",
          "min": 0.5,
          "max": 3,
          "step": 0.01,
          "options": null,
          "default": 1.7777777777777777,
          "required": false,
          "bindable": false,
          "description": "Video stage aspect ratio (16 / 9 by default)."
        },
        {
          "name": "playButtonColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Play button color."
        },
        {
          "name": "seekButtonColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Seek buttons and progress fill."
        },
        {
          "name": "controlButtonColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Mute, volume, settings, PiP, fullscreen."
        },
        {
          "name": "selectorColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Settings menu selects."
        },
        {
          "name": "actionButtonColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Load, retry and next-source buttons."
        },
        {
          "name": "linkColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "YouTube link button."
        },
        {
          "name": "waveformColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Played waveform bars and audio slider thumb."
        },
        {
          "name": "autoPlay",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Start playback when ready."
        },
        {
          "name": "loop",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": true,
          "description": "Loop playback."
        },
        {
          "name": "muted",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Start muted."
        },
        {
          "name": "playsInline",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Inline playback on iOS."
        },
        {
          "name": "posterLoad",
          "type": "'eager' | 'idle' | 'visible' | 'custom'",
          "control": "select",
          "options": ["eager", "idle", "visible", "custom"],
          "default": "visible",
          "required": false,
          "bindable": false,
          "description": "When the poster is loaded."
        },
        {
          "name": "clipStartTime",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 36000,
          "step": 1,
          "options": null,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "Start of the played window, seconds."
        },
        {
          "name": "clipEndTime",
          "type": "number",
          "control": "number",
          "min": 0,
          "max": 36000,
          "step": 1,
          "options": null,
          "default": 0,
          "required": false,
          "bindable": false,
          "description": "End of the played window, seconds; 0 means the end."
        },
        {
          "name": "seekStep",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 60,
          "step": 1,
          "options": null,
          "default": 5,
          "required": false,
          "bindable": false,
          "description": "Seconds per seek button and arrow key."
        },
        {
          "name": "showSliderValue",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Show pointer time above the slider."
        },
        {
          "name": "waveform",
          "type": "number[]",
          "control": "json",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Bar heights in percent for audio."
        },
        {
          "name": "showYoutubeLink",
          "type": "boolean",
          "control": "boolean",
          "options": null,
          "default": true,
          "required": false,
          "bindable": false,
          "description": "Show the YouTube link for YouTube sources."
        },
        {
          "name": "preload",
          "type": "'none' | 'metadata' | 'auto'",
          "control": "select",
          "options": ["none", "metadata", "auto"],
          "default": "metadata",
          "required": false,
          "bindable": false,
          "description": "Provider preload."
        },
        {
          "name": "load",
          "type": "'eager' | 'idle' | 'visible' | 'custom' | 'play'",
          "control": "select",
          "options": ["eager", "idle", "visible", "custom", "play"],
          "default": "visible",
          "required": false,
          "bindable": false,
          "description": "When the media provider mounts."
        },
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Layout classes on the root div."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "video",
      "props": {
        "Media": {
          "src": "https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4",
          "title": "Sample clip",
          "playButtonColor": "cyan",
          "seekButtonColor": "cyan",
          "controlButtonColor": "white",
          "selectorColor": "white",
          "actionButtonColor": "cyan",
          "linkColor": "white",
          "waveformColor": "cyan"
        }
      }
    },
    {
      "name": "audio",
      "props": {
        "Media": {
          "viewType": "audio",
          "src": "/audio/episode-12.mp3",
          "title": "Episode 12",
          "playButtonColor": "magenta",
          "seekButtonColor": "magenta",
          "controlButtonColor": "white",
          "selectorColor": "white",
          "actionButtonColor": "magenta",
          "linkColor": "white",
          "waveformColor": "bright-magenta"
        }
      }
    }
  ],
  "slots": []
}
```
