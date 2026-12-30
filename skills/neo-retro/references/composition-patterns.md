# Composition patterns

These examples use the starter's `#lib/components/ui` alias. Import compound components as namespaces and single controls by name.

## Page section with a pattern

The section sets the background with `data-color`. The pattern marks take the section's text color. The content sits on a `Card` in a different color.

```svelte
<script lang="ts">
  import { BackgroundPattern } from '#lib/components/ui/background-pattern/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<section data-color="blue" class="bg-clr text-on-clr py-12 relative isolate overflow-hidden">
  <BackgroundPattern pattern="cross" size={16} rotation={45} />
  <div class="max-w-3xl px-4 relative z-10 container mx-auto">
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

Change both the color and the pattern in the next section. Pattern names: `dots`, `circles`, `grid`, `horizontal-lines`, `waves`, `checkerboard`, `cross`, `diamonds`, `hexagons`, `triangles`, `bricks`, `stars`, `truchet`, `isometric`.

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
