<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.ts';
  import { setContext, tick } from 'svelte';

  import { setEmblaContext, type CarouselAPI, type CarouselProps, type EmblaContext } from './context.ts';

  let {
    ref = $bindable(null),
    color,
    opts = {},
    plugins = [],
    setApi = () => {},
    orientation = 'horizontal',
    class: className,
    children,
    ...restProps
  }: WithElementRef<CarouselProps> = $props();

  let carouselState = $state<EmblaContext>({
    get orientation() {
      return orientation;
    },
    get options() {
      return opts;
    },
    get plugins() {
      return plugins;
    },
    api: undefined,
    scrollPrev,
    scrollNext,
    canScrollNext: false,
    canScrollPrev: false,
    handleKeyDown,
    onInit,
    scrollSnaps: [],
    selectedIndex: 0,
    scrollTo,
  });

  setEmblaContext(carouselState);
  setContext('carouselColor', () => color);

  function scrollPrev() {
    carouselState.api?.scrollPrev();
  }

  function scrollNext() {
    carouselState.api?.scrollNext();
  }

  function scrollTo(index: number, jump?: boolean) {
    carouselState.api?.scrollTo(index, jump);
  }

  function onSelect() {
    if (!carouselState.api) return;
    const hadFocus = ref?.contains(document.activeElement) ?? false;
    carouselState.selectedIndex = carouselState.api.selectedScrollSnap();
    carouselState.canScrollNext = carouselState.api.canScrollNext();
    carouselState.canScrollPrev = carouselState.api.canScrollPrev();
    if (hadFocus) void restoreFocus();
  }

  // A focused arrow that becomes disabled drops focus to <body>. Move it to the other arrow, or the carousel itself.
  async function restoreFocus() {
    await tick();
    if (!ref || (document.activeElement && document.activeElement !== document.body)) return;
    const enabledArrow = ref.querySelector<HTMLElement>(
      '[data-slot="carousel-previous"]:not(:disabled), [data-slot="carousel-next"]:not(:disabled)',
    );
    (enabledArrow ?? ref).focus();
  }

  function isTextEntry(target: EventTarget | null) {
    if (!(target instanceof HTMLElement)) return false;
    return target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (e.defaultPrevented || isTextEntry(e.target)) return;
    const vertical = orientation === 'vertical';
    if (e.key === (vertical ? 'ArrowUp' : 'ArrowLeft')) {
      e.preventDefault();
      scrollPrev();
    } else if (e.key === (vertical ? 'ArrowDown' : 'ArrowRight')) {
      e.preventDefault();
      scrollNext();
    }
  }

  // Slides added or resized later change the snaps and whether either end is reachable.
  function onReInit() {
    if (!carouselState.api) return;
    carouselState.scrollSnaps = carouselState.api.scrollSnapList();
    onSelect();
  }

  function onInit(event: CustomEvent<CarouselAPI>) {
    carouselState.api = event.detail;
    setApi(carouselState.api);

    carouselState.api.on('select', onSelect);
    carouselState.api.on('reInit', onReInit);
    onReInit();
  }

  $effect(() => {
    return () => {
      carouselState.api?.off('select', onSelect);
      carouselState.api?.off('reInit', onReInit);
    };
  });
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex (focusable only for keyboard handling) -->
<div
  bind:this={ref}
  data-slot="carousel"
  class={cn(
    'relative w-full',
    carouselState.orientation === 'horizontal' ? 'gap-2 flex items-center' : 'gap-2 flex flex-col items-center',
    className,
  )}
  role="region"
  aria-roledescription="carousel"
  tabindex={-1}
  {...restProps}
  onkeydown={(e) => {
    restProps.onkeydown?.(e);
    handleKeyDown(e);
  }}
>
  {@render children?.()}
</div>
