<script lang="ts" module>
  import { type Color } from '#lib/utils.ts';
  import { mergeProps, Separator as SeparatorPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import { tv, type VariantProps } from 'tailwind-variants';

  export const separatorVariants = tv({
    base: 'shrink-0 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full',
    variants: {
      thickness: {
        xs: 'data-[orientation=horizontal]:border-t data-[orientation=vertical]:border-l',
        sm: 'data-[orientation=horizontal]:border-t-2 data-[orientation=vertical]:border-l-2',
        md: 'data-[orientation=horizontal]:border-t-4 data-[orientation=vertical]:border-l-4',
        lg: 'data-[orientation=horizontal]:border-t-8 data-[orientation=vertical]:border-l-8',
      },
      style: {
        solid: 'border-solid',
        dashed: 'border-dashed bg-transparent',
        dotted: 'border-dotted bg-transparent',
      },
    },
    defaultVariants: {
      thickness: 'sm',
      style: 'solid',
    },
  });

  export type SeparatorThickness = VariantProps<typeof separatorVariants>['thickness'];
  export type SeparatorStyle = VariantProps<typeof separatorVariants>['style'];

  export type SeparatorProps = Omit<SeparatorPrimitive.RootProps, 'color' | 'style'> & {
    color?: Color;
    thickness?: SeparatorThickness;
    /** A line style, or any other value to set as the element's CSS `style`. */
    style?: SeparatorStyle | SeparatorPrimitive.RootProps['style'];
    /** Extra inline CSS, combined with `style` when `style` is a line style. */
    inlineStyle?: string;
    children?: Snippet;
  };
</script>

<script lang="ts">
  import { cn } from '#lib/utils.ts';

  let {
    ref = $bindable(null),
    class: className,
    color = 'black',
    thickness,
    style,
    inlineStyle,
    orientation = 'horizontal',
    children,
    'data-slot': dataSlot = 'separator',
    ...restProps
  }: SeparatorProps = $props();

  const isLineStyle = $derived(style === 'solid' || style === 'dashed' || style === 'dotted');
  const lineStyle = $derived(isLineStyle ? (style as SeparatorStyle) : 'solid');
  const cssStyle = $derived(mergeProps({ style: isLineStyle ? undefined : style }, { style: inlineStyle }).style);

  const containerClasses = $derived(
    cn(
      'flex items-center justify-center size-full',
      orientation === 'horizontal' ? 'flex-row gap-2' : 'flex-col gap-2',
      className,
    ),
  );
</script>

<SeparatorPrimitive.Root
  bind:ref
  {orientation}
  style={cssStyle}
  data-slot={dataSlot}
  data-color={color}
  class={children
    ? containerClasses
    : cn(separatorVariants({ thickness, style: lineStyle }), color ? 'border-clr' : 'border-border', className)}
  {...restProps}
>
  {#if children}
    <div
      data-color={color}
      class={cn('flex-1', separatorVariants({ thickness, style: lineStyle }), color ? 'border-clr' : 'border-border')}
      data-orientation={orientation}
    ></div>

    <div class="flex shrink-0 items-center justify-center">
      {@render children()}
    </div>

    <div
      data-color={color}
      class={cn('flex-1', separatorVariants({ thickness, style: lineStyle }), color ? 'border-clr' : 'border-border')}
      data-orientation={orientation}
    ></div>
  {/if}
</SeparatorPrimitive.Root>
