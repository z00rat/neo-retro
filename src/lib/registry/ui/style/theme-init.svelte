<script lang="ts">
  import './tailwind.css';

  import { mode, ModeWatcher, setTheme, theme } from 'mode-watcher';
  import type { Snippet } from 'svelte';

  import { defaultMode, getDefaultThemeForMode, themeMap } from './themes.ts';

  let { children }: { children?: Snippet } = $props();

  // Used only when no theme is saved yet. Matches how ModeWatcher resolves the mode.
  function initialTheme() {
    if (typeof window === 'undefined') return getDefaultThemeForMode('dark');
    const saved = localStorage.getItem('mode-watcher-mode') ?? defaultMode;
    const light = saved === 'light' || (saved === 'system' && matchMedia('(prefers-color-scheme: light)').matches);
    return getDefaultThemeForMode(light ? 'light' : 'dark');
  }

  // A saved theme can disappear when themes are regenerated, which would leave the page without colours.
  $effect(() => {
    if (theme.current && !themeMap.has(theme.current)) setTheme(getDefaultThemeForMode(mode.current));
  });
</script>

<ModeWatcher defaultTheme={initialTheme()} {defaultMode} />

{@render children?.()}
