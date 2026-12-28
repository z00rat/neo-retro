<script lang="ts">
  import { cn } from '#lib/utils.js';
  import { Avatar as AvatarPrimitive } from 'bits-ui';

  // Never add a `size` prop (`sm` / `lg`), including when syncing with upstream shadcn-svelte.
  let {
    ref = $bindable(null),
    loadingStatus = $bindable('loading'),
    class: className,
    ...restProps
  }: AvatarPrimitive.RootProps = $props();
</script>

<AvatarPrimitive.Root
  bind:ref
  bind:loadingStatus
  data-slot="avatar"
  class={cn(
    'size-8 rounded relative flex shrink-0 overflow-hidden has-data-[slot=avatar-badge]:overflow-visible',
    className,
  )}
  {...restProps}
/>
