<script lang="ts">
  import * as Dialog from '#lib/registry/ui/dialog/index.ts';
  import { cn, type Color, type WithoutChildrenOrChild } from '#lib/utils.ts';
  import type { Command as CommandPrimitive, Dialog as DialogPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import Command from './command.svelte';

  let {
    open = $bindable(false),
    ref = $bindable(null),
    value = $bindable(''),
    color,
    title = 'Command Palette',
    description = 'Search for a command to run',
    portalProps,
    children,
    class: className,
    ...restProps
  }: WithoutChildrenOrChild<DialogPrimitive.RootProps> &
    WithoutChildrenOrChild<CommandPrimitive.RootProps> & {
      color: Color;
      portalProps?: DialogPrimitive.PortalProps;
      children: Snippet;
      title?: string;
      description?: string;
    } = $props();
</script>

<Dialog.Root bind:open {...restProps}>
  <Dialog.Content {color} class="p-0 overflow-hidden" {portalProps}>
    <Dialog.Header class="sr-only">
      <Dialog.Title>{title}</Dialog.Title>
      <Dialog.Description>{description}</Dialog.Description>
    </Dialog.Header>
    <Command
      {color}
      class={cn(
        '**:data-command-group:px-2 **:data-command-input:h-10 sm:**:data-command-input:h-12 **:data-command-item:px-2 **:data-command-item:py-2.5 sm:**:data-command-item:py-3 **:data-[slot=command-input-wrapper]:h-10 sm:**:data-[slot=command-input-wrapper]:h-12 [&_[data-command-group]:not([hidden])_~[data-command-group]]:pt-0 [&_[data-slot=command-input-wrapper]_svg]:size-4 sm:[&_[data-slot=command-input-wrapper]_svg]:size-5 [&_[data-command-item]_svg]:size-4 sm:[&_[data-command-item]_svg]:size-5 max-h-[calc(100dvh-2rem-4px)] border-0!',
        className,
      )}
      {...restProps}
      bind:value
      bind:ref
      {children}
    />
  </Dialog.Content>
</Dialog.Root>
