<script lang="ts" module>
  import { type Color } from '#lib/utils.ts';
  import { tv, type VariantProps } from 'tailwind-variants';

  export const toggleVariants = tv({
    base: "peer bg-background text-foreground neoretro-border cursor-pointer focus-visible:neoretro-focus inline-flex items-center justify-center gap-2 whitespace-nowrap rounded text-sm font-bold outline-none disabled:neoretro-disable aria-invalid:border-red [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    variants: {
      size: {
        default: 'h-10 min-w-10 px-2',
        sm: 'h-9 min-w-9 px-1.5',
        lg: 'h-11 min-w-11 px-2.5',
      },
      noShadow: {
        true: '',
        false: 'neoretro-shadow',
      },
    },
    defaultVariants: {
      size: 'default',
      noShadow: false,
    },
  });

  export type ToggleSize = VariantProps<typeof toggleVariants>['size'];
  export type ToggleVariants = VariantProps<typeof toggleVariants>;
</script>

<script lang="ts">
  import { cn } from '#lib/utils.ts';
  import { Toggle as TogglePrimitive } from 'bits-ui';

  let {
    ref = $bindable(null),
    pressed = $bindable(false),
    class: className,
    color,
    noShadow,
    size,
    ...restProps
  }: TogglePrimitive.RootProps & {
    size?: ToggleSize;
    noShadow?: boolean;
    color: Color;
  } = $props();
</script>

<TogglePrimitive.Root
  bind:ref
  bind:pressed
  data-slot="toggle"
  data-pressable
  data-color={color}
  class={cn(
    'data-[state=on]:bg-clr data-[state=on]:text-on-clr data-[state=on]:selection:bg-on-clr data-[state=on]:selection:text-clr',
    toggleVariants({ size, noShadow }),
    className,
  )}
  {...restProps}
/>
