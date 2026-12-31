# Composition patterns

These examples use the starter's `#lib/components/ui` alias. Import compound components as namespaces and single controls by name.

## Page section with a pattern

A pattern belongs only on the page's own background: the backmost, full-width layer, behind everything else. Never put one inside a `Card`, `Item`, `Dialog`, `Sheet`, `Popover`, `Sidebar`, table, or any other surface.

A good pattern section is a calm, roomy color field with one card on it. Build it from the recipe and copy a preset. Do not invent your own `size`, `strokeWidth`, `opacity`, `rotation`, or `mask`.

```svelte
<script lang="ts">
  import { BackgroundPattern } from '#lib/components/ui/background-pattern/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<section
  data-color="green"
  class="bg-clr text-on-clr neoretro-border-b px-6 py-20 relative isolate flex min-h-[80svh] items-center overflow-hidden"
>
  <BackgroundPattern pattern="circles" size={32} strokeWidth={2} opacity={0.2} mask="fade-edges" />
  <div class="max-w-4xl relative z-10 mx-auto w-full">
    <Card.Root color="white">
      <Card.Header>
        <Card.Title>Project status</Card.Title>
        <Card.Description>All checks passed.</Card.Description>
      </Card.Header>
      <Card.Footer>
        <Button color="magenta">View project</Button>
      </Card.Footer>
    </Card.Root>
  </div>
</section>
```

### Presets

One row is one section. Pass the values as listed; an unlisted prop keeps its default. `color` goes on the section's `data-color`, not on the pattern.

| `pattern`          | section `data-color` | `size` | `strokeWidth` | `opacity` | `mask`            |
| ------------------ | -------------------- | -----: | ------------: | --------: | ----------------- |
| `dots`             | `red`                |     16 |             1 |      0.32 | `none`            |
| `circles`          | `green`              |     32 |             2 |       0.2 | `fade-edges`      |
| `grid`             | `yellow`             |     32 |             1 |      0.18 | `none`            |
| `horizontal-lines` | `blue`               |     12 |           1.5 |       0.2 | `fade-vertical`   |
| `waves`            | `magenta`            |     48 |           1.5 |      0.24 | `fade-edges`      |
| `checkerboard`     | `cyan`               |     32 |             1 |      0.14 | `none`            |
| `cross`            | none (page colors)   |     28 |           1.5 |      0.28 | `spotlight`       |
| `diamonds`         | `bright-red`         |     38 |             1 |       0.2 | `none`            |
| `hexagons`         | `bright-green`       |     42 |             2 |      0.18 | `fade-edges`      |
| `triangles`        | `bright-yellow`      |     40 |             1 |       0.2 | `none`            |
| `bricks`           | `bright-blue`        |     48 |             1 |      0.22 | `fade-horizontal` |
| `stars`            | `bright-magenta`     |     36 |             1 |      0.26 | `fade-edges`      |
| `truchet`          | `bright-cyan`        |     52 |           1.5 |      0.22 | `spotlight`       |
| `isometric`        | `bright-white`       |     56 |             1 |      0.18 | `fade-edges`      |

For a section with no `data-color`, use `bg-background text-foreground`.

### What makes it look bad

- Stronger marks. If a pattern looks faint, that is correct. Do not raise `opacity` or `strokeWidth`.
- Tiles smaller than the preset. They turn into noise.
- A cramped section. The pattern needs open space around the card, so keep the height and padding.
- Several cards edge to edge covering the pattern. Use one centered card. Put a grid of items inside it.
- Coloring the pattern itself. It takes the section's text color on its own.
- A card in the same color as its section.
- The same pattern or color on neighboring sections.
- A pattern on a card or any other surface. Patterns go on the page background only.

## Labeled form control

```svelte
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Field.Field>
  <Field.Label for="email">Email</Field.Label>
  <Input id="email" type="email" autocomplete="email" />
  <Field.Description>We send updates to this address.</Field.Description>
</Field.Field>
```

Match `for` and `id`. A placeholder is not a label. Add validation and `Field.Error` when the form needs them.
