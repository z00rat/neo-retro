<script lang="ts">
  import * as AlertDialog from '#lib/registry/ui/alert-dialog/index.ts';
  import { type Color } from '#lib/utils.ts';

  type BaseColors = Color;

  let {
    open = $bindable(true),
    title = 'Privacy Policy',
    description = 'By using this website, you agree to our Privacy Policy and the use of cookies to enhance your experience. You must accept to continue.',
    acceptText = 'Accept',
    declineText = 'Decline',
    color,
    actionColor,
    cancelColor,
    onAccept,
    onDecline,
  }: {
    open?: boolean;
    title?: string;
    description?: string;
    acceptText?: string;
    declineText?: string;
    color: BaseColors;
    actionColor: BaseColors;
    cancelColor: BaseColors;
    onAccept?: () => void;
    onDecline?: () => void;
  } = $props();

  function handleDecline() {
    onDecline?.();
    // Close first: an in-app back navigation does not unload the page
    open = false;

    if (window.history.length > 2) {
      window.history.back();
    } else {
      window.location.href = 'about:blank';
    }
  }

  function handleAccept() {
    open = false;
    onAccept?.();
  }
</script>

<AlertDialog.Root bind:open {color} {actionColor} {cancelColor}>
  <AlertDialog.Content escapeKeydownBehavior="ignore">
    <AlertDialog.Header>
      <AlertDialog.Title>{title}</AlertDialog.Title>
      <AlertDialog.Description>{description}</AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel
        onclick={(e) => {
          e.preventDefault();
          handleDecline();
        }}
      >
        {declineText}
      </AlertDialog.Cancel>
      <AlertDialog.Action onclick={() => handleAccept()}>
        {acceptText}
      </AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
