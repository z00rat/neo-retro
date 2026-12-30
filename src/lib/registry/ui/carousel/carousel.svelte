<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.ts';
  import { setContext } from 'svelte';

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
    carouselState.selectedIndex = carouselState.api.selectedScrollSnap();
    carouselState.canScrollNext = carouselState.api.canScrollNext();
    carouselState.canScrollPrev = carouselState.api.canScrollPrev();
  }

  function handleKeyDown(e: KeyboardEvent) {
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
  {...restProps}
>
  {@render children?.()}
</div>
