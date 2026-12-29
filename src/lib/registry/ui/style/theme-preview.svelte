<script lang="ts">
  import { Badge } from '#lib/registry/ui/badge/index.js';
  import { Button } from '#lib/registry/ui/button/index.js';
  import * as Card from '#lib/registry/ui/card/index.js';
  import { Slider } from '#lib/registry/ui/slider/index.js';

  import type { ThemeOption } from './themes.ts';

  let { item }: { item: ThemeOption } = $props();
  let range = $state([60]);

  const colors = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
  const names = [...colors, ...colors.map((color) => `bright-${color}`)];
  // Tailwind resolves --color-* on :root, so point them at this theme's palette again for the components inside.
  const scope = [
    '--color-background:var(--primary-background)',
    '--color-foreground:var(--primary-foreground)',
    ...names.map((name) => `--color-${name}:var(--${name});--color-on-${name}:var(--text-on-${name})`),
  ].join(';');
  const bars = [
    { color: 'red', height: 'h-3/5' },
    { color: 'yellow', height: 'h-4/5' },
    { color: 'green', height: 'h-2/5' },
    { color: 'cyan', height: 'h-3/4' },
    { color: 'blue', height: 'h-full' },
    { color: 'magenta', height: 'h-1/2' },
  ];
</script>

<div
  data-theme={item.id}
  style={scope}
  class="neoretro-border rounded gap-2 p-3 md:gap-3 md:p-4 bg-background text-foreground flex flex-col overflow-hidden"
>
  <div class="gap-2 flex items-center justify-between">
    <p class="font-black md:text-lg truncate">{item.label}</p>
    <Badge color="bright-black">{item.mode}</Badge>
  </div>
  <p class="text-sm">Body text on the page background.</p>
  <Card.Root color="white" class="gap-0 py-2 md:py-3 md:flex hidden">
    <Card.Content class="text-sm">Card surface with <b>bold text</b></Card.Content>
  </Card.Root>
  <div class="gap-2 flex flex-wrap">
    <Button size="sm" color="blue">Save</Button>
    <Button size="sm" color="white">Cancel</Button>
    <Button size="sm" color="red">Delete</Button>
    <Button size="sm" color="green" class="md:inline-flex hidden">Done</Button>
    <Button size="sm" color="yellow" class="md:inline-flex hidden">Warn</Button>
  </div>
  <Slider color="blue" bind:value={range} aria-label="Sample range" class="py-1 shrink-0" />
  <p class="text-sm font-bold text-red">This field is required</p>
  <div class="gap-2 h-20 md:flex hidden items-end">
    {#each bars as bar (bar.color)}
      <span class={`neoretro-border flex-1 ${bar.height}`} style={`background-color:var(--${bar.color});`}></span>
    {/each}
  </div>
</div>
