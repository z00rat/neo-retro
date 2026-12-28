<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.ts';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    errors,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    children?: Snippet;
    errors?: Array<{ message?: string } | undefined>;
  } = $props();

  const hasContent = $derived.by(() => {
    if (children) return true;
    if (!errors || errors.length === 0) return false;
    if (errors.length === 1 && !errors[0]?.message) return false;
    return true;
  });

  const isMultipleErrors = $derived(errors && errors.length > 1);
  const singleErrorMessage = $derived(errors && errors.length === 1 && errors[0]?.message);
</script>

{#if hasContent}
  <div
    bind:this={ref}
    role="alert"
    data-slot="field-error"
    class={cn('text-sm font-bold text-red', className)}
    {...restProps}
  >
    {#if children}
      {@render children()}
    {:else if singleErrorMessage}
      {singleErrorMessage}
    {:else if isMultipleErrors}
      <ul class="ml-4 gap-1 flex list-disc flex-col">
        {#each errors ?? [] as error, index (index)}
          {#if error?.message}
            <li>{error.message}</li>
          {/if}
        {/each}
      </ul>
    {/if}
  </div>
{/if}
