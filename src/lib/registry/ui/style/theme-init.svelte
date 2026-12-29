<script lang="ts">
  import './tailwind.css';

  import { mode, ModeWatcher, setTheme, theme } from 'mode-watcher';
  import type { Snippet } from 'svelte';

  import { defaultDarkTheme, defaultMode, getDefaultThemeForMode, themeMap } from './themes.ts';

  let { children }: { children?: Snippet } = $props();

  // A saved theme can disappear when themes are regenerated, which would leave the page without colours.
  $effect(() => {
    if (theme.current && !themeMap.has(theme.current)) setTheme(getDefaultThemeForMode(mode.current));
  });
</script>

<ModeWatcher defaultTheme={defaultDarkTheme} {defaultMode} />

{@render children?.()}
