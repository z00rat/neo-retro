<script lang="ts">
  import CheckIcon from '@lucide/svelte/icons/check';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import CopyIcon from '@lucide/svelte/icons/copy';
  import DownloadIcon from '@lucide/svelte/icons/download';
  import Badge from '#lib/registry/ui/badge/badge.svelte';
  import Button from '#lib/registry/ui/button/button.svelte';
  import * as DropdownMenu from '#lib/registry/ui/dropdown-menu/index.ts';
  import Spinner from '#lib/registry/ui/spinner/spinner.svelte';
  import { cn, type Color, type WithElementRef } from '#lib/utils.ts';
  import { mode, userPrefersMode } from 'mode-watcher';
  import type { Component, Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { fade } from 'svelte/transition';

  import '@shikijs/magic-move/style.css';

  import CodeBlockBody from './code-block-body.svelte';
  import { DEFAULT_VARIANT_KEY, getKeyedVariant, setKeyedVariant } from './code-block-store.svelte.ts';
  import {
    displayHeight,
    effectiveLineLimit,
    hasTruncatedLines,
    initialViewMode,
    overflowsPreview,
    showBodyContent,
    toggleHeaderCollapse,
    type ViewMode,
  } from './code-block-view.ts';
  import type { CodeBlockShikiConfig, CodeBlockVariant } from './code-block.types.ts';
  import { resolveCodeTheme, resolveLangAlias, resolveThemeAlias } from './shiki.ts';

  type PaletteColor = Color;
  type Variant = { value: string; label: string; code: string };

  let {
    ref = $bindable(null),
    class: className,
    color,
    headerColor,
    code: singleCode,
    lang,
    html: preHighlightedHtml,
    title,
    icon: IconComponent,
    copy = false,
    download,
    numbered = false,
    wrap = false,
    showHeader = true,
    lines,
    highlightedLines,
    tabSize = 2,
    theme,
    lightTheme,
    darkTheme,
    shiki,
    themes: themesProp,
    langs: langsProp,
    defaultVariant,
    variantKey = DEFAULT_VARIANT_KEY,
    variants: variantInputs = [],
    actions,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    color: PaletteColor;
    headerColor: PaletteColor;
    code?: string;
    lang?: string;
    html?: string;
    title?: string;
    icon?: Component;
    copy?: boolean;
    download?: string | boolean;
    numbered?: boolean;
    wrap?: boolean;
    showHeader?: boolean;
    lines?: number;
    highlightedLines?: number[];
    tabSize?: number;
    theme?: string;
    lightTheme?: string;
    darkTheme?: string;
    shiki?: CodeBlockShikiConfig;
    themes?: string[];
    langs?: string[];
    defaultVariant?: string;
    variantKey?: string;
    variants?: CodeBlockVariant[];
    actions?: Snippet;
  } = $props();

  const listedThemes = $derived(shiki?.themes ?? themesProp ?? []);
  const langs = $derived(shiki?.langs ?? langsProp ?? []);
  const resolvedLightTheme = $derived(lightTheme ?? shiki?.lightTheme);
  const resolvedDarkTheme = $derived(darkTheme ?? shiki?.darkTheme);
  // Themes named by a prop are loaded too, so they are never swapped for a listed one.
  const themes = $derived(
    [...listedThemes, theme, resolvedLightTheme, resolvedDarkTheme].filter((name): name is string => !!name),
  );
  const showDownload = $derived(download !== undefined && download !== false);
  const downloadFilename = $derived(typeof download === 'string' ? download : title || `code.${lang || 'txt'}`);
  const variants = $derived(variantInputs.map(normalizeVariant));

  let activeValue = $state('');
  let codeColors = $state<{ bg: string; fg: string } | null>(null);
  let fullBodyHeight = $state<number>();
  let limitedBodyElement = $state<HTMLDivElement | null>(null);
  let viewMode = $state<ViewMode>('full');
  let hasExpanded = $state(false);
  let copied = $state(false);
  let copyTimer: ReturnType<typeof setTimeout> | undefined;
  let htmlText = $state('');

  const activeMode = $derived.by((): 'light' | 'dark' => {
    const derived = mode.current;
    if (derived === 'light' || derived === 'dark') return derived;
    const preferred = userPrefersMode.current;
    if (preferred === 'light' || preferred === 'dark') return preferred;
    return 'dark';
  });
  const activeTheme = $derived(
    resolveCodeTheme({
      theme,
      lightTheme: resolvedLightTheme,
      darkTheme: resolvedDarkTheme,
      mode: activeMode,
      loadedThemes: themes,
    }),
  );

  const hasVariants = $derived(variants.length > 0);
  const activeVariant = $derived(variants.find((variant) => variant.value === activeValue) ?? variants[0]);
  const activeCode = $derived(hasVariants ? (activeVariant?.code ?? '') : (singleCode ?? ''));
  const normalizedLang = $derived(lang ? resolveLangAlias(lang) : undefined);
  const hasContent = $derived(!!preHighlightedHtml || activeCode.length > 0);
  const highlightedLineSet = $derived(highlightedLines?.length ? new Set(highlightedLines) : undefined);
  const canAnimate = $derived(
    hasVariants && !highlightedLineSet && !preHighlightedHtml && !!normalizedLang && !!activeTheme,
  );
  const resolvedTheme = $derived(activeTheme ? resolveThemeAlias(activeTheme) : '');
  const missingTheme = $derived(!preHighlightedHtml && !!activeCode && !!normalizedLang && !resolvedTheme);
  const themeKey = $derived(`${activeMode}:${resolvedTheme}`);
  const activeVariantLabel = $derived(activeVariant?.label ?? 'Variant');
  const languageLabel = $derived(!title ? lang : undefined);
  // Source for copy, download and line counting. Falls back to the text of `html`.
  const plainText = $derived(activeCode || htmlText);
  const totalLines = $derived(plainText ? plainText.split('\n').length : 0);
  const lineLimit = $derived(effectiveLineLimit(viewMode, lines));
  const truncated = $derived(hasTruncatedLines(viewMode, lines, totalLines));
  const bodyVisible = $derived(showBodyContent(viewMode, hasContent));
  const collapseToggle = $derived(hasContent);
  const maxHeight = $derived(displayHeight(lineLimit));
  const naturalBodyHeight = $derived(fullBodyHeight ?? Number.parseFloat(displayHeight(totalLines) ?? '48px'));
  const visibleBodyHeight = $derived(
    maxHeight ? Math.min(Number.parseFloat(maxHeight), naturalBodyHeight) : naturalBodyHeight,
  );
  const overflows = $derived(overflowsPreview(lines, totalLines));
  const clickToExpand = $derived(viewMode === 'hidden' || truncated);
  // A preview that already shows every line counts as expanded.
  const expanded = $derived(viewMode === 'full' || (viewMode === 'lines' && (hasExpanded || !overflows)));
  const codePreClass = $derived(cn('m-0 p-4 leading-6', !wrap && 'min-w-max', wrap && 'break-all whitespace-pre-wrap'));

  $effect(() => {
    const element = limitedBodyElement;
    if (!element) return;

    const updateHeight = () => {
      fullBodyHeight = element.firstElementChild?.scrollHeight ?? element.scrollHeight;
    };
    const observer = new ResizeObserver(updateHeight);
    observer.observe(element);
    if (element.firstElementChild) observer.observe(element.firstElementChild);
    const mutations = new MutationObserver(() => {
      if (element.firstElementChild) observer.observe(element.firstElementChild);
      updateHeight();
    });
    mutations.observe(element, { childList: true });
    updateHeight();

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  });

  // DOMParser is browser-only and does not run scripts or load resources.
  $effect(() => {
    const parsed = preHighlightedHtml
      ? new DOMParser().parseFromString(preHighlightedHtml, 'text/html').body.textContent
      : '';
    htmlText = parsed?.replace(/\n$/, '') ?? '';
  });

  $effect(() => () => clearTimeout(copyTimer));

  function normalizeVariant(input: CodeBlockVariant): Variant {
    return { value: input.value, label: input.label ?? input.value, code: input.code };
  }

  function chooseInitialVariant(nextVariants: Variant[]): string {
    const saved = getKeyedVariant(variantKey);
    const preferred = saved || defaultVariant;
    if (preferred && nextVariants.some((variant) => variant.value === preferred)) return preferred;
    return nextVariants[0]?.value ?? '';
  }

  function selectVariant(value: string) {
    activeValue = value;
    setKeyedVariant(value, variantKey);
  }

  function expandToFull() {
    viewMode = 'full';
    hasExpanded = true;
  }

  function toggleCollapse() {
    if (viewMode === 'full') hasExpanded = true;
    const nextViewMode = toggleHeaderCollapse(viewMode, overflows, hasExpanded);
    if (nextViewMode === 'full') hasExpanded = true;
    viewMode = nextViewMode;
  }

  function handleBlockClick(event: MouseEvent) {
    if (!clickToExpand) return;
    if ((event.target as HTMLElement).closest('button, a, [role="menu"]')) return;
    expandToFull();
  }

  // Without a header there is no toggle button, so the block itself has to take the keyboard.
  const keyboardExpand = $derived(!showHeader && clickToExpand);

  function handleBlockKeydown(event: KeyboardEvent) {
    if (!keyboardExpand || event.target !== event.currentTarget) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    expandToFull();
  }

  $effect(() => {
    const list = variants;
    if (!list.length) {
      activeValue = '';
      return;
    }
    const saved = getKeyedVariant(variantKey);
    if (saved && list.some((variant) => variant.value === saved)) {
      activeValue = saved;
      return;
    }
    if (!activeValue || !list.some((variant) => variant.value === activeValue)) {
      activeValue = chooseInitialVariant(list);
    }
  });

  $effect(() => {
    const initialLines = lines;
    hasExpanded = false;
    viewMode = initialViewMode(initialLines);
  });

  async function handleCopy() {
    if (!navigator.clipboard || !plainText) return;
    try {
      await navigator.clipboard.writeText(plainText);
      copied = true;
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copied = false;
      }, 2000);
    } catch {
      // Clipboard access can be unavailable in insecure contexts.
    }
  }

  function handleDownload() {
    if (!plainText) return;
    const blob = new Blob([plainText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = downloadFilename;
    a.click();
    URL.revokeObjectURL(url);
  }
</script>

{#snippet limitedBody(content: Snippet)}
  <div
    bind:this={limitedBodyElement}
    class={cn('ease-in-out relative overflow-hidden transition-[max-height] duration-200', !wrap && 'min-w-max')}
    style:max-height={maxHeight ?? (fullBodyHeight ? `${fullBodyHeight}px` : undefined)}
  >
    {@render content()}
    {#if truncated}
      <div
        transition:fade={{ duration: 150 }}
        class="neoretro-clr neoretro-border-t bottom-0 bg-clr py-2 inset-x-0 pointer-events-none absolute flex items-center justify-center"
        data-color={headerColor}
      >
        <span class="text-on-clr text-xs font-mono font-black tracking-wide leading-none uppercase italic">
          Show {totalLines - lineLimit!} more lines
        </span>
      </div>
    {/if}
  </div>
{/snippet}

{#snippet highlightedCode()}
  <CodeBlockBody
    code={activeCode}
    lang={normalizedLang!}
    theme={resolvedTheme}
    {themes}
    {langs}
    {canAnimate}
    {numbered}
    {wrap}
    {title}
    {highlightedLines}
    spinnerColor={color}
    onColors={(colors) => {
      codeColors = colors;
      if (colors) {
        requestAnimationFrame(() => {
          if (limitedBodyElement) {
            fullBodyHeight = limitedBodyElement.firstElementChild?.scrollHeight ?? limitedBodyElement.scrollHeight;
          }
        });
      }
    }}
  />
{/snippet}

<!-- svelte-ignore a11y_no_noninteractive_tabindex (focusable only for keyboard handling) -->
<div
  bind:this={ref}
  data-slot="code-block"
  class={cn(
    'rounded neoretro-shadow neoretro-border bg-background text-foreground overflow-hidden',
    clickToExpand && 'cursor-pointer',
    keyboardExpand && 'neoretro-focus',
    className,
  )}
  aria-expanded={collapseToggle ? viewMode !== 'hidden' : undefined}
  aria-label={truncated ? `Show ${totalLines - lineLimit!} more lines` : undefined}
  onclick={handleBlockClick}
  onkeydown={handleBlockKeydown}
  role={keyboardExpand ? 'button' : undefined}
  tabindex={keyboardExpand ? 0 : undefined}
  {...restProps}
>
  {#if showHeader}
    <div class="neoretro-clr neoretro-border-b gap-2 p-2 min-w-0 flex items-center" data-color={headerColor}>
      {#if IconComponent}
        <span class="size-7 neoretro-border rounded flex shrink-0 items-center justify-center">
          <IconComponent class="size-4" />
        </span>
      {/if}

      <div class="min-w-0 gap-1.5 flex flex-wrap items-center">
        {#if missingTheme}
          <Badge
            {color}
            class="text-xs font-black uppercase"
            title="Provide theme, a mode-specific theme, or a configured Shiki theme."
          >
            Theme required
          </Badge>
        {:else if !hasContent}
          <Badge {color} class="text-xs font-black uppercase">No code to display</Badge>
        {:else if title}
          <span class="min-w-0 text-sm font-bold truncate">{title}</span>
        {:else if languageLabel}
          <Badge {color} class="text-xs font-black uppercase">
            {languageLabel}
          </Badge>
        {/if}
      </div>

      <!-- Header controls are 32px on purpose (not 40px), so they sit inside the header with space around them. -->
      <div class="gap-1.5 ml-auto flex shrink-0 items-center">
        {#if hasVariants}
          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              {#snippet child({ props })}
                <Button {...props} {color} size="sm" class="h-8 px-2 text-xs">
                  {activeVariantLabel}
                  <ChevronDownIcon class="size-3.5" />
                </Button>
              {/snippet}
            </DropdownMenu.Trigger>
            <DropdownMenu.Content {color} align="end" class="min-w-36">
              <DropdownMenu.RadioGroup value={activeValue} onValueChange={(value) => selectVariant(value)}>
                {#each variants as variant (variant.value)}
                  <DropdownMenu.RadioItem value={variant.value}>{variant.label}</DropdownMenu.RadioItem>
                {/each}
              </DropdownMenu.RadioGroup>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        {/if}

        {#if actions}
          {@render actions()}
        {/if}

        {#if hasContent && !missingTheme}
          <Button
            {color}
            size="icon-sm"
            onclick={toggleCollapse}
            aria-label={expanded ? 'Collapse code' : 'Expand code'}
          >
            <ChevronDownIcon
              class={cn(
                'size-4 pointer-events-none shrink-0 transition-transform duration-200',
                expanded && 'rotate-180',
              )}
            />
          </Button>
        {/if}

        {#if showDownload && plainText}
          <Button {color} size="icon-sm" onclick={handleDownload} aria-label="Download code">
            <DownloadIcon class="size-4" />
          </Button>
        {/if}

        {#if copy && plainText}
          <Button {color} size="icon-sm" onclick={handleCopy} aria-label={copied ? 'Copied' : 'Copy code'}>
            {#if copied}
              <CheckIcon class="size-4" />
            {:else}
              <CopyIcon class="size-4" />
            {/if}
          </Button>
        {/if}
      </div>
    </div>
  {/if}

  {#if !missingTheme}
    <div
      class="ease-in-out grid overflow-hidden transition-[grid-template-rows] duration-200"
      style:grid-template-rows={bodyVisible ? `${visibleBodyHeight}px` : '0px'}
      aria-hidden={!bodyVisible}
      inert={!bodyVisible}
    >
      <div class="min-h-0 overflow-hidden">
        <div
          class="text-xs font-mono relative overflow-x-auto overflow-y-hidden"
          style:background-color={codeColors?.bg}
          style:color={codeColors?.fg}
          style:tab-size={tabSize}
        >
          {#if preHighlightedHtml}
            <!-- Always measured: the line count of `html` cannot size the body. -->
            {@render limitedBody(preHtml)}
          {:else if activeCode && normalizedLang && resolvedTheme}
            {#key themeKey}
              {@render limitedBody(highlightedCode)}
            {/key}
          {:else if activeCode && !normalizedLang}
            {#if truncated}
              {@render limitedBody(plainBody)}
            {:else}
              <pre class={codePreClass}><code>{activeCode}</code></pre>
            {/if}
          {:else if activeCode}
            <div class="p-4 bg-background text-foreground flex items-center justify-center">
              <Spinner {color} />
            </div>
          {/if}
        </div>
      </div>
    </div>
  {/if}
</div>

{#snippet preHtml()}
  <!-- One line: whitespace inside <pre> is rendered. -->
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  <pre class={codePreClass}><code>{@html preHighlightedHtml}</code></pre>
{/snippet}

{#snippet plainBody()}
  <pre class={codePreClass}><code>{activeCode}</code></pre>
{/snippet}
