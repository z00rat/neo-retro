# Tokens and styling

The active theme sets the palette in light and dark mode. Do not hard-code a theme ID or hex value, and do not add `dark:` color overrides. Do not read `ui/style/colors.css` or `ui/style/themes.json`. They are large generated files.

## Palette

`black`, `red`, `green`, `yellow`, `blue`, `magenta`, `cyan`, `white`, and a `bright-` version of each.

The `Color` type from `#lib/utils` includes all 16, and every color prop accepts it.

## Color custom markup

Use this only when no component fits.

Set `data-color`, then use `neoretro-clr`. It pairs the background with a readable text color:

```svelte
<div data-color="yellow" class="neoretro-clr neoretro-border neoretro-shadow rounded p-4">...</div>
```

For a full-width section without a border, use `data-color` with `bg-clr text-on-clr`.

For the page's own colors, use `bg-background text-foreground`. To color one part, pair `bg-{color}` with `text-on-{color}`, such as `bg-bright-blue text-on-bright-blue`. Write full class names, because Tailwind cannot see built ones. Use `data-color` for a color held in a variable.

`data-color` also accepts `inverse` and `{color}-inverse`, which swap background and text.

## Utilities

- Borders: `neoretro-border`, `neoretro-border-b`, `neoretro-border-t`, `neoretro-border-l`.
- Shadow and focus: `neoretro-shadow`, `neoretro-focus`.
- Links: `neoretro-link`.
- Invalid and disabled states: `neoretro-invalid`, `neoretro-disable`.
- Hover and selected: `neoretro-hover` or `neoretro-selected`, with `data-hover-color`.
- Highlighted: `neoretro-highlighted`, with `data-highlighted-color`.
- `neoretro-overlay` is translucent. Use it only when the user asks.

Do not invent `--clr` variables.

## Type

`h1` to `h6` already have size, weight, and margins. Do not restyle them without a reason.

## Charts

Import `neoretroColors` from `#lib/utils`. Its keys are camelCase: `neoretroColors.brightBlue`, not `bright-blue`. Follow the installed LayerChart API and an existing chart demo.
