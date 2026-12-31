<script lang="ts">
  import PaintbrushIcon from '@lucide/svelte/icons/paintbrush';
  import SearchIcon from '@lucide/svelte/icons/search';
  import ShuffleIcon from '@lucide/svelte/icons/shuffle';
  import StarIcon from '@lucide/svelte/icons/star';
  import { Button } from '#lib/registry/ui/button/index.ts';
  import * as Dialog from '#lib/registry/ui/dialog/index.ts';
  import * as InputGroup from '#lib/registry/ui/input-group/index.ts';
  import * as ToggleGroup from '#lib/registry/ui/toggle-group/index.ts';
  import type { Color } from '#lib/utils.ts';
  import { theme } from 'mode-watcher';
  import { onMount, tick } from 'svelte';

  import { FavoriteThemes } from './favorite-themes.ts';
  import ThemePreview from './theme-preview.svelte';
  import { applyTheme, resetToDefaultTheme, themeMap, Themes, type ThemeOption, type ThemeTag } from './themes.ts';

  let {
    class: className = '',
    backgroundColor = 'yellow',
  }: {
    class?: string;
    backgroundColor?: Color;
  } = $props();
  let searchQuery = $state('');
  let modeFilter = $state<'all' | 'light' | 'dark'>('all');
  let tagFilter = $state<ThemeTag | 'all'>('all');
  let query = $derived(searchQuery.trim().toLowerCase());

  const modeOptions = [
    { value: 'all', label: 'All' },
    { value: 'dark', label: 'Dark' },
    { value: 'light', label: 'Light' },
  ] as const;
  const tagOptions = [
    { value: 'all', label: 'All' },
    { value: 'high-contrast', label: 'High contrast' },
    { value: 'soft', label: 'Soft' },
    { value: 'true-colors', label: 'True colors' },
    { value: 'mono', label: 'Mono' },
  ] as const;
  const dots = ['red', 'yellow', 'green', 'cyan', 'blue', 'magenta'];
  const storageKey = 'neoretro-favorite-themes';
  // Starts as the built-in list; a user's own stars replace it.
  let favorites = $state<string[]>([...FavoriteThemes]);
  let highlightedId = $state<string | null>(null);
  let list = $state<HTMLDivElement | null>(null);

  onMount(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null');
      if (Array.isArray(saved)) favorites = saved.filter((id) => typeof id === 'string');
    } catch {
      // Unreadable or blocked storage: keep the built-in favourites.
    }
  });

  function toggleFavorite(id: string) {
    favorites = favorites.includes(id) ? favorites.filter((favorite) => favorite !== id) : [...favorites, id];
    try {
      localStorage.setItem(storageKey, JSON.stringify(favorites));
    } catch {
      // Storage is full or blocked: the star still works until reload.
    }
  }
  function fuzzyScore(value: string, query: string): number | null {
    let score = 0;
    let nextIndex = 0;
    let previousIndex = -2;

    for (const character of query) {
      const index = value.toLowerCase().indexOf(character, nextIndex);
      if (index === -1) return null;

      score += index === previousIndex + 1 ? 10 : 2;
      if (index === 0 || /[\s_-]/.test(value[index - 1])) score += 8;
      score -= index - nextIndex;
      previousIndex = index;
      nextIndex = index + 1;
    }

    return score;
  }

  let scoredThemes = $derived(
    Themes.filter(
      (item) =>
        (modeFilter === 'all' || item.mode === modeFilter) && (tagFilter === 'all' || item.tags.includes(tagFilter)),
    ).flatMap((item) => {
      const score = Math.max(
        fuzzyScore(item.label.toLowerCase(), query) ?? -Infinity,
        fuzzyScore(item.id, query) ?? -Infinity,
      );
      return Number.isFinite(score) ? [{ item, score }] : [];
    }),
  );
  let rankedThemes = $derived(
    scoredThemes.toSorted((a, b) => b.score - a.score || a.item.label.localeCompare(b.item.label)),
  );
  let sections = $derived.by(() => {
    const matches = new Map(rankedThemes.map(({ item }) => [item.id, item]));
    const starred = favorites.flatMap((id) => matches.get(id) ?? []);
    const others = rankedThemes.map(({ item }) => item).filter((item) => !favorites.includes(item.id));
    return [
      { title: 'Favourites', items: starred },
      { title: 'All themes', items: others },
    ].filter((section) => section.items.length > 0);
  });
  let orderedThemes = $derived(sections.flatMap((section) => section.items));

  // There are over a thousand themes, so only the rows in view are rendered. Row heights are fixed for this:
  // a heading is `h-6`, and a theme is `h-12` plus `mb-2`.
  const headingHeight = 24;
  const themeHeight = 56;
  const overscan = 5 * themeHeight;
  let scrollTop = $state(0);
  let viewHeight = $state(0);
  let rows = $derived.by(() => {
    let top = 0;
    let position = 0;
    return sections.flatMap((section) => {
      const heading = { key: `heading:${section.title}`, title: section.title, item: null, top, position: 0 };
      top += headingHeight;
      const themeRows = section.items.map((item) => {
        const row = { key: item.id, title: '', item, top, position: ++position };
        top += themeHeight;
        return row;
      });
      return [heading, ...themeRows];
    });
  });
  let listHeight = $derived(sections.length * headingHeight + orderedThemes.length * themeHeight);
  let visibleRows = $derived(
    // Before the list is measured, assume its desktop height.
    rows.filter(
      (row) => row.top + themeHeight > scrollTop - overscan && row.top < scrollTop + (viewHeight || 420) + overscan,
    ),
  );

  // Scrolls a theme into view and waits until its row exists.
  async function reveal(id: string) {
    const row = rows.find((candidate) => candidate.item?.id === id);
    if (!row || !list) return;
    if (row.top < list.scrollTop) list.scrollTop = row.top;
    else if (row.top + themeHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = row.top + themeHeight - list.clientHeight;
    scrollTop = list.scrollTop;
    await tick();
  }
  let previewTheme = $derived<ThemeOption>(
    // While searching, Enter applies the preview, so it must be a result rather than the current theme.
    themeMap.get(highlightedId ?? (query ? '' : (theme.current ?? ''))) ?? orderedThemes[0] ?? Themes[0],
  );

  function choose(id: string) {
    highlightedId = null;
    applyTheme(id);
  }

  async function handleKeys(event: KeyboardEvent) {
    const index = orderedThemes.findIndex((item) => item.id === previewTheme.id);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const next = orderedThemes[Math.min(Math.max(index + step, 0), orderedThemes.length - 1)];
      if (!next) return;
      highlightedId = next.id;
      // Read before waiting: `currentTarget` is cleared once the event has been handled.
      const fromRow = event.currentTarget instanceof HTMLButtonElement;
      await reveal(next.id);
      // Arrowing within the list moves focus too, so Enter applies the highlighted row.
      if (fromRow) list?.querySelector<HTMLButtonElement>(`[data-row="${next.id}"] button`)?.focus();
    } else if (event.key === 'Enter') {
      const target = index === -1 ? orderedThemes[0] : orderedThemes[index];
      if (target) choose(target.id);
    }
  }

  function shuffleTheme() {
    const choices = orderedThemes.filter((item) => item.id !== theme.current);
    if (choices.length) choose(choices[Math.floor(Math.random() * choices.length)].id);
  }
</script>

<Dialog.Root
  onOpenChange={() => {
    highlightedId = null;
    scrollTop = 0;
  }}
>
  <Dialog.Trigger>
    {#snippet child({ props })}
      <Button {...props} color="yellow" size="icon" class={className}>
        <PaintbrushIcon />
        <span class="sr-only">Theme</span>
      </Button>
    {/snippet}
  </Dialog.Trigger>
  <Dialog.Content
    color={backgroundColor}
    class="gap-3 p-4 sm:max-w-4xl sm:p-6 max-sm:h-dvh max-sm:max-h-dvh max-sm:max-w-full max-sm:rounded-none flex flex-col"
  >
    <Dialog.Header class="relative z-10">
      <Dialog.Title>Choose a theme</Dialog.Title>
      <Dialog.Description>{orderedThemes.length} themes shown</Dialog.Description>
    </Dialog.Header>

    <InputGroup.Root class="relative z-10 w-full shrink-0">
      <InputGroup.Text><SearchIcon class="mx-4 size-4" /></InputGroup.Text>
      <InputGroup.Input
        type="text"
        placeholder="Search themes..."
        aria-label="Search themes"
        bind:value={searchQuery}
        oninput={() => (highlightedId = null)}
        onkeydown={handleKeys}
      />
    </InputGroup.Root>

    <!-- One row that swipes sideways on narrow screens; the padding keeps shadows from being clipped. -->
    <div class="relative z-10 shrink-0 overflow-x-auto">
      <div class="gap-3 p-1 md:flex-wrap md:w-auto flex w-max max-w-none items-center">
        <ToggleGroup.Root
          type="single"
          color="blue"
          aria-label="Filter by theme mode"
          bind:value={() => modeFilter, (value) => (modeFilter = (value || 'all') as typeof modeFilter)}
        >
          {#each modeOptions as option (option.value)}
            <ToggleGroup.Item value={option.value}>{option.label}</ToggleGroup.Item>
          {/each}
        </ToggleGroup.Root>
        <ToggleGroup.Root
          type="single"
          color="blue"
          aria-label="Filter by theme style"
          bind:value={() => tagFilter, (value) => (tagFilter = (value || 'all') as typeof tagFilter)}
        >
          {#each tagOptions as option (option.value)}
            <ToggleGroup.Item value={option.value}>{option.label}</ToggleGroup.Item>
          {/each}
        </ToggleGroup.Root>
        <Button color="magenta" onclick={shuffleTheme} aria-label="Shuffle theme">
          <ShuffleIcon />
          <span class="sm:inline hidden">Shuffle</span>
        </Button>
      </div>
    </div>

    <div class="gap-3 min-h-0 md:flex-none md:flex-row md:h-[min(52vh,420px)] relative z-10 flex flex-1 flex-col">
      <div class="md:order-2 md:flex-1 md:min-w-0 md:overflow-y-auto shrink-0">
        <ThemePreview item={previewTheme} />
      </div>

      <div
        bind:this={list}
        bind:clientHeight={viewHeight}
        onscroll={(event) => (scrollTop = event.currentTarget.scrollTop)}
        class="min-h-0 p-1 md:w-72 md:flex-none flex-1 overflow-y-auto [overflow-anchor:none]"
      >
        {#if orderedThemes.length === 0}
          <p class="py-8 text-sm text-center">No matching themes found.</p>
        {/if}
        <ul class="flex flex-col" style={`height:${listHeight}px`}>
          <!-- Stands in for the rows above the ones rendered. -->
          <li role="presentation" class="shrink-0" style={`height:${visibleRows[0]?.top ?? 0}px`}></li>
          {#each visibleRows as row (row.key)}
            {#if row.item}
              {const item = $derived(row.item)}
              <li
                data-row={item.id}
                aria-posinset={row.position}
                aria-setsize={orderedThemes.length}
                data-theme={item.id}
                class={`neoretro-border rounded mb-2 h-12 flex shrink-0 items-center ${item.id === previewTheme.id ? 'ring-foreground ring-2' : ''}`}
                style="background-color:var(--primary-background);color:var(--primary-foreground);"
              >
                <button
                  type="button"
                  aria-label={`Apply ${item.label} theme`}
                  aria-current={item.id === theme.current ? 'true' : undefined}
                  class="neoretro-focus min-h-11 min-w-0 gap-2 px-2 flex flex-1 items-center justify-between text-left focus-visible:-outline-offset-4!"
                  onpointerenter={(event) => {
                    if (event.pointerType === 'mouse') highlightedId = item.id;
                  }}
                  onfocus={() => (highlightedId = item.id)}
                  onclick={() => choose(item.id)}
                  onkeydown={(event) => {
                    if (event.key !== 'Enter') handleKeys(event);
                  }}
                >
                  <span class="text-sm font-bold truncate">{item.label}</span>
                  <span class="gap-1 flex shrink-0">
                    {#each dots as color (color)}
                      <span class="size-2.5 rounded-full" style={`background-color:var(--${color});`}></span>
                    {/each}
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={`Favourite ${item.label}`}
                  aria-pressed={favorites.includes(item.id)}
                  class="neoretro-focus size-11 flex shrink-0 items-center justify-center focus-visible:-outline-offset-4!"
                  onclick={() => toggleFavorite(item.id)}
                >
                  <StarIcon class={`size-4 ${favorites.includes(item.id) ? 'fill-current' : ''}`} />
                </button>
              </li>
            {:else}
              <li role="presentation" class="h-6 py-1 text-xs font-black shrink-0 uppercase">{row.title}</li>
            {/if}
          {/each}
        </ul>
      </div>
    </div>

    <Dialog.Footer class="relative z-10 flex-row justify-end" showCloseButton closeColor="red">
      <Dialog.Close onclick={() => resetToDefaultTheme()}>
        {#snippet child({ props })}
          <Button {...props} color="magenta">Reset</Button>
        {/snippet}
      </Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
