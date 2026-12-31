<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.ts';
  import { toString } from 'qrcode';
  import type { HTMLAttributes } from 'svelte/elements';

  interface QrCodeProps extends WithElementRef<HTMLAttributes<HTMLDivElement>> {
    value: string;
    level?: 'L' | 'M' | 'Q' | 'H';
    margin?: number;
    label?: string;
  }

  let {
    value,
    level = 'M',
    margin = 2,
    label = 'QR code',
    class: className,
    ref = $bindable(null),
    ...restProps
  }: QrCodeProps = $props();

  let svgString = $state('');

  $effect(() => {
    let active = true;
    if (!value) {
      svgString = '';
      return () => {
        active = false;
      };
    }
    toString(value, {
      type: 'svg',
      margin,
      errorCorrectionLevel: level,
      color: {
        dark: '#000000', // Valid hex
        light: '#00000000', // Transparent background
      },
    })
      .then((svg) => {
        if (!active) return;
        // Fill the container. The modules keep the pure black set above, whatever the text color is.
        svgString = svg.replace('<svg ', '<svg width="100%" height="100%" ');
      })
      .catch((err) => {
        if (!active) return;
        console.error('Failed to generate QR code SVG:', err);
        svgString = '';
      });
    return () => {
      active = false;
    };
  });
</script>

{#if svgString}
  <!-- Pure white and black in every theme and mode, not palette colors: scanners need the contrast. -->
  <div
    bind:this={ref}
    data-slot="qrcode"
    role="img"
    aria-label={label}
    class={cn('rounded flex items-center justify-center bg-[#fff]', className)}
    {...restProps}
  >
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html svgString}
  </div>
{/if}
