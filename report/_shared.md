# Shared conventions

## `$colors` (the `Color` type)

```json
[
  "black",
  "bright-black",
  "red",
  "green",
  "yellow",
  "blue",
  "magenta",
  "cyan",
  "white",
  "bright-red",
  "bright-green",
  "bright-yellow",
  "bright-blue",
  "bright-magenta",
  "bright-cyan",
  "bright-white"
]
```

A color prop becomes a `data-color` attribute, and `neoretro-clr` resolves it to theme CSS variables.
Colors therefore change with the active theme. `neoretroColors` maps names to
`var(--color-*)` strings for charts and custom drawing.

## Shared utility types

- `cn(...classes)`: `clsx` + `tailwind-merge`.
- `WithElementRef<T>`: adds a bindable `ref`.
- `WithoutChild<T>`, `WithoutChildren<T>`, `WithoutChildrenOrChild<T>`: remove Bits UI snippet props a wrapper does not forward.

## Conventions

- Consumer imports use `#lib/components/ui/<name>/index.js`.
- Do not override colors, borders, shadows or corners with `class`. Use `class` for layout and sizing.
- Styling utilities (`neoretro-border`, `neoretro-shadow`, `neoretro-focus`, ...) are defined in the Neo-Retro stylesheet.
