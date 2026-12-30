# Integration

The starter uses SvelteKit, Bun, and Tailwind CSS v4.

## Set up the theme

In `./src/routes/+layout.svelte`, wrap the children in `ThemeInit` and render a `ThemePicker`:

```svelte
<script lang="ts">
  import { ThemeInit, ThemePicker } from '#lib/components/ui/style';

  let { children } = $props();
</script>

<ThemeInit>
  <div class="top-4 right-4 fixed z-50">
    <ThemePicker />
  </div>
  {@render children?.()}
</ThemeInit>
```

The picker can live elsewhere in the app, such as a header. `ThemeInit` loads `ui/style/tailwind.css` and starts `ModeWatcher`. Keep the starter's `./src/routes/layout.css`, which imports Tailwind.

## Troubleshoot

- Unresolved import: check `components.json`, the aliases, and the installed exports.
- Unstyled components or missing utilities: confirm that `ThemeInit` wraps the app and that Tailwind scans the file with the class.
- Colors or dark mode do not update: confirm that `ThemeInit` is active.
