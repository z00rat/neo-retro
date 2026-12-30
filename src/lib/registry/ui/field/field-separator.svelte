<script lang="ts">
  import { Separator } from '#lib/registry/ui/separator/index.ts';
  import type { SeparatorProps } from '#lib/registry/ui/separator/separator.svelte';
  import { cn } from '#lib/utils.ts';

  let { class: className, children, ...restProps }: SeparatorProps = $props();
</script>

<Separator data-slot="field-separator" class={cn('-mx-1 my-1', className)} {children} {...restProps} />
