---
name: neo-retro
description: Rules for the Neo-Retro design system, a neo-brutalist Svelte registry based on shadcn-svelte with a 16-color terminal palette. Use when you create, change, or review any UI, page, layout, component, color, or theme in a project that has this skill.
---

# Neo-Retro

Neo-Retro combines neo-brutalist structure with a 16-color terminal palette: crisp borders, compact corners, hard offset shadows, and clear hierarchy. Keep layouts modern and keep the host product's density. Do not force a game-console or CRT look.

The components look like shadcn-svelte, but their APIs differ. Do not write them from memory:

- Most colored components require a color prop.
- `Button`, `Badge`, `Alert`, `Card`, and `Toggle` have no `variant` prop. There is no `outline`, `ghost`, or `destructive`. Express intent with `color`.
- `Button` sizes are `default`, `sm`, `lg`, `icon`, and `icon-sm`. `Card` has no `size`.

## Before you write UI

1. Read [components.md](references/components.md) to pick components and their required props.
2. Read [tokens-and-styling.md](references/tokens-and-styling.md) if you write custom markup, chart colors, or any color class.
3. Read [composition-patterns.md](references/composition-patterns.md) if you build a page or a section.
4. Read [integration.md](references/integration.md) for setup, or when styles or themes do not work.
5. Read the installed component source. Starter components live in `./src/lib/components/ui/<component>/` and import from `#lib/components/ui/`. Other projects can use other aliases, so check `components.json`.

The installed source wins over this skill. If they disagree, follow the source and tell the user.

## Core rules

Color:

- Color a component only with its color props. Do not override its colors, borders, shadows, or corners with Tailwind or CSS.
- Use only palette colors. Never use hex values or default Tailwind colors such as `gray-500`. Choose each color for the task. Do not fall back to one default.
- Give a child surface a different color from its parent surface, and a surface a different color from its section. If they must match, separate them with a border the component already provides.
- Do not add opacity or translucency unless the user asks. Keep component defaults. The one exception is the `opacity` of a `BackgroundPattern` preset.

Shape and layout:

- Keep built-in corners. On custom elements, use `rounded`, or `rounded-full` for circles and pills. Use `rounded-none` variants only to join adjacent parts. Do not use `rounded-sm`, `rounded-lg`, or other sizes.
- Use `noShadow` only when the user asks.
- Use Tailwind for layout, spacing, sizing, and responsive behavior.

Pages:

- Split each page into meaningful sections. Give each section a different `BackgroundPattern`, built from the recipe and presets in [composition-patterns.md](references/composition-patterns.md#page-section-with-a-pattern). Neighboring sections must look different, and each pattern must be visible against its background. Apply this to new work even if a starter page does otherwise.
- A pattern goes only on the page's own full-width background, never on a `Card`, `Item`, dialog, sidebar, or any other surface.
- Never put text or controls directly on a pattern. Put them on a colored `Card` or `Item`.
- The app must keep a `ThemePicker`. Check it after you change routes or layouts. If you cannot keep it, tell the user.

Behavior:

- Before you style, confirm that `./src/routes/+layout.svelte` wraps its children in `ThemeInit`. If it does not, follow [integration.md](references/integration.md).
- Preserve the host project's data flow and routing.
- Use clear labels and short actions. Keep visible keyboard focus, semantic HTML, and reduced-motion support.

## Do not edit installed files

Do not edit components in `./src/lib/components/ui/` or registry blocks in `./src/lib/components/`. An update overwrites them. If one has a bug, report it. Put new behavior in a new file in `./src/lib/components/`.

## Verify

1. Run the project's check script, such as `bun run check`. It catches missing and wrong props.
2. If a preview is available, look at the changed UI at narrow and wide widths. Confirm that patterns are visible, surfaces are distinct, text is readable, and charts are not clipped.

## Registry commands

- Add one item: `bun x shadcn-svelte@latest add button`, with the item name in place of `button`. If the project is not initialized, follow the [initialization guide](https://github.com/z00rat/neo-retro#1-initialization). Do not initialize an existing starter.
- Sync the installed registry: `bun run update:neo-retro`. Run it only when the user asks. It stops if there are uncommitted changes (`--force` skips that), prompts before it overwrites components, updates dependencies and skill files, then installs, formats and checks.
