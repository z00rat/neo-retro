---
name: input-otp
title: Input OTP
type: ui
category: forms
import: '#lib/components/ui/input-otp/index.js'
source: src/lib/registry/ui/input-otp/
underlying: [bits-ui@2.24.4 PinInput]
---

# Input OTP

## Overview

`InputOTP` is a fixed-length code field (one-time passcodes, PINs, verification codes). It renders one
visually separate cell per character over a single hidden native `<input>`, so typing, pasting,
autofill and password managers work as they do for a normal input. It is built on the Bits UI
`PinInput` primitive.

Use it when the length is fixed and each character is a cell. Use `Input` for free-form text, and
`InputGroup` for text with addons.

## Install

`bun x shadcn-svelte@latest add input-otp`

Registry dependencies: none.
npm dependencies: `bits-ui` (`PinInput`) and `@lucide/svelte` (1.96.0, used for the separator icon).

## Quick start

```svelte
<script lang="ts">
  import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '#lib/components/ui/input-otp/index.js';

  let code = $state('');
</script>

<InputOTP maxlength={6} color="blue" bind:value={code} aria-label="Verification code">
  {#snippet children({ cells })}
    <InputOTPGroup>
      {#each cells.slice(0, 3) as cell, i (i)}
        <InputOTPSlot {cell} />
      {/each}
    </InputOTPGroup>
    <InputOTPSeparator />
    <InputOTPGroup>
      {#each cells.slice(3) as cell, i (i)}
        <InputOTPSlot {cell} />
      {/each}
    </InputOTPGroup>
  {/snippet}
</InputOTP>
```

`InputOTP.Root` requires a `children` snippet (it receives `cells`) and `maxlength` in the type.

## Anatomy

```
InputOTP.Root  -> <div>  (container, class; position: relative, pointer-events: none)
  children({ cells, isFocused, isHovering })
  InputOTP.Group      -> <div aria-hidden="true">
    InputOTP.Slot     -> <div>  one per cell (data-active / data-inactive)
  InputOTP.Separator  -> <div role="separator">  (default: MinusIcon)
  <div> (absolute overlay) -> <input>  hidden native input, transparent, covers the root
```

| part                 | export names                             | renders                                 | required?                       |
| -------------------- | ---------------------------------------- | --------------------------------------- | ------------------------------- |
| `InputOTP.Root`      | `Root`, `InputOTP` (alias)               | `<div>` containing a hidden `<input>`   | yes                             |
| `InputOTP.Group`     | `Group`, `InputOTPGroup` (alias)         | `<div aria-hidden="true">`              | no                              |
| `InputOTP.Slot`      | `Slot`, `InputOTPSlot` (alias)           | `<div>` per cell (Bits `PinInput.Cell`) | yes (one per cell, with `cell`) |
| `InputOTP.Separator` | `Separator`, `InputOTPSeparator` (alias) | `<div role="separator">`                | no                              |

## Neo-Retro API

Exports: `Root`, `Group`, `Slot`, `Separator`, and aliases `InputOTP`, `InputOTPGroup`,
`InputOTPSlot`, `InputOTPSeparator`.

No types, variants or functions are exported. The root props type is
`PinInputRootProps` from Bits (exposed as `InputOTPPrimitive.RootProps`) plus `color`.

### InputOTP.Root

Props type: `InputOTPPrimitive.RootProps & { color?: Color }`. Bits `RootProps` is documented in the
Underlying API section.

| prop                          | type                                          | default                   | required       | bindable | what it does / why you would use it                                                                                                              |
| ----------------------------- | --------------------------------------------- | ------------------------- | -------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `value`                       | `string`                                      | `''` (wrapper)            | no             | yes      | The code. `bind:value`, or the function form `bind:value={get, set}` (see Recipes).                                                              |
| `maxlength`                   | `number`                                      | Bits runtime default `6`  | **yes** (type) | no       | Number of cells. The type requires it even though Bits defaults it.                                                                              |
| `children`                    | `Snippet<[{ cells, isFocused, isHovering }]>` | none                      | **yes** (type) | no       | Renders the cells. `cells` is `PinInputCell[]`.                                                                                                  |
| `color`                       | `Color`                                       | `undefined`               | no             | no       | Sets `data-color` on the hidden input and is passed by context to every `Slot` (see Pitfalls).                                                   |
| `ref`                         | `HTMLElement \| null`                         | `null`                    | no             | yes      | The container `<div>` (the Bits root).                                                                                                           |
| `inputRef`                    | `HTMLInputElement \| null`                    | `null`                    | no             | yes      | The hidden `<input>`. Bind to call `focus()` or read selection.                                                                                  |
| `onValueChange`               | `(value: string) => void`                     | noop                      | no             | no       | Called when Bits itself writes the value (typing, paste, the agent `setValue`/`clear`). It is not called when the parent changes `value`.        |
| `onComplete`                  | `(...args: any[]) => void`                    | noop                      | no             | no       | Called when the value grows from fewer than `maxlength` characters to exactly `maxlength` (see Recipes).                                         |
| `pasteTransformer`            | `(text: string) => string`                    | `undefined`               | no             | no       | Cleans pasted text (for example strips hyphens) before it becomes the value.                                                                     |
| `pattern`                     | `string` (regex source)                       | `undefined`               | no             | no       | Restricts each typed key and the whole value. A regex is built from the string.                                                                  |
| `inputmode`                   | HTML `inputmode`                              | `'numeric'` (Bits)        | no             | no       | Mobile keyboard type.                                                                                                                            |
| `autocomplete`                | `string`                                      | `'one-time-code'` (Bits)  | no             | no       | Autofill hint.                                                                                                                                   |
| `textalign`                   | `'left' \| 'center' \| 'right'`               | `'left'` (Bits)           | no             | no       | Alignment of the hidden input text; affects long-press behavior.                                                                                 |
| `disabled`                    | `boolean`                                     | `false`                   | no             | no       | Disables input; the cells get the disabled style (`has-disabled:neoretro-disable`).                                                              |
| `inputId`                     | `string`                                      | generated                 | no             | no       | `id` for the hidden input.                                                                                                                       |
| `pushPasswordManagerStrategy` | `'increase-width' \| 'none'`                  | `'increase-width'` (Bits) | no             | no       | How a password manager badge is positioned.                                                                                                      |
| `class`                       | `string`                                      | none                      | no             | no       | Layout on the container (merged with base classes).                                                                                              |
| (all other props)             | `HTMLInputAttributes` keys                    | native                    | no             | no       | Passed to the hidden `<input>` (see Pitfalls): `name`, `aria-invalid`, `aria-label`, `aria-describedby`, `autofocus`, `form`, `required`, `on*`. |

Data attributes:

- Container: `data-pin-input-root` (Bits), `id`.
- Hidden input: `data-pin-input-input`, plus `data-slot="input-otp"`, `data-color` and `spellcheck="false"` set by the wrapper (see Pitfalls).

Snippet props for `children`: `cells: PinInputCell[]`, `isFocused: boolean`, `isHovering: boolean`.
`PinInputCell` is `{ char: string | null | undefined; isActive: boolean; hasFakeCaret: boolean }`.

Color inheritance: the root's `color` does not reach the cells as a prop. It is passed by context
(`setContext('inputOtpColor', () => color)`), so `Slot` reads it reactively.

### InputOTP.Group

Props type: `WithElementRef<HTMLAttributes<HTMLDivElement>>`.

| prop       | type                  | default | what it does                                                    |
| ---------- | --------------------- | ------- | --------------------------------------------------------------- |
| `ref`      | `HTMLElement \| null` | `null`  | Bound `<div>`.                                                  |
| `class`    | `string`              | none    | Layout only. Base: `neoretro-shadow rounded flex items-center`. |
| `children` | `Snippet`             | none    | Slots.                                                          |

Set: `data-slot="input-otp-group"`, `aria-hidden="true"` (hard-coded, placed before the spread).

### InputOTP.Slot

Props type: `InputOTPPrimitive.CellProps` (`cell` required, `ref`, `child`, `children`, div attributes).

| prop                 | type                  | default | required | bindable | what it does / why you would use it                                           |
| -------------------- | --------------------- | ------- | -------- | -------- | ----------------------------------------------------------------------------- |
| `cell`               | `PinInputCell`        | none    | **yes**  | no       | The cell object from `cells`.                                                 |
| `ref`                | `HTMLElement \| null` | `null`  | no       | yes      | The cell `<div>`.                                                             |
| `class`              | `string`              | none    | no       | no       | Layout (`size-10` is the base; override with `size-*`).                       |
| `child` / `children` | Snippet               | none    | no       | no       | Not used by the wrapper; it renders `cell.char` and a fake caret as the body. |
| (all other props)    | `div` attributes      | native  | no       | no       | Forwarded.                                                                    |

Set: `data-slot="input-otp-slot"`, `data-color` (from context), and Bits `data-pin-input-cell`,
`data-active` or `data-inactive`, and `id`.

The fake caret: when `cell.hasFakeCaret` is true, a `div` with a `h-4 w-px bg-current` bar is rendered inside the cell.

### InputOTP.Separator

Props type: `WithElementRef<HTMLAttributes<HTMLDivElement>>`.

Renders `<div role="separator">` with `data-slot="input-otp-separator"`. Children default to
`<MinusIcon class="size-4" />` (from `@lucide/svelte/icons/minus`) when no `children` snippet is given.

## Underlying API (bits-ui 2.24.4 PinInput)

Bits exports `PinInput.Root` and `PinInput.Cell`.
Types: `RootProps = PinInputRootProps`, `CellProps = PinInputCellProps`.

### PinInput.Root

| prop                          | type                                          | default (runtime)        | bindable | wrapper behavior                                                                                                                     |
| ----------------------------- | --------------------------------------------- | ------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `value`                       | `string`                                      | `''`                     | yes      | Passed through (wrapper default `''`).                                                                                               |
| `onValueChange`               | `(value: string) => void`                     | noop                     | no       | Passed through.                                                                                                                      |
| `pasteTransformer`            | `(text: string) => string`                    | `undefined`              | no       | Passed through.                                                                                                                      |
| `maxlength`                   | `number` (required in type)                   | `6`                      | no       | Passed through.                                                                                                                      |
| `textalign`                   | `'left' \| 'center' \| 'right'`               | `'left'`                 | no       | Passed through.                                                                                                                      |
| `onComplete`                  | `(...args: any[]) => void`                    | noop                     | no       | Passed through.                                                                                                                      |
| `pushPasswordManagerStrategy` | `'increase-width' \| 'none'`                  | `'increase-width'`       | no       | Passed through.                                                                                                                      |
| `disabled`                    | `boolean`                                     | `false`                  | no       | Passed through.                                                                                                                      |
| `inputId`                     | `string`                                      | `${createId(uid)}-input` | no       | Passed through.                                                                                                                      |
| `inputRef`                    | `HTMLInputElement \| null`                    | `null`                   | yes      | Passed through with `bind:inputRef`.                                                                                                 |
| `ref`                         | `HTMLElement \| null`                         | `null`                   | yes      | Container element (`bind:ref`).                                                                                                      |
| `id`                          | `string`                                      | generated                | no       | Container id.                                                                                                                        |
| `inputmode`                   | string                                        | `'numeric'`              | no       | Passed through to the input.                                                                                                         |
| `autocomplete`                | string                                        | `'one-time-code'`        | no       | Passed through to the input.                                                                                                         |
| `pattern`                     | string                                        | `undefined`              | no       | Regex (string) for keys and value; also set on the input.                                                                            |
| `class`                       | string                                        | `''`                     | no       | Applied to the container div.                                                                                                        |
| `children`                    | `Snippet<[{ cells, isFocused, isHovering }]>` | none                     | no       | Rendered inside the container.                                                                                                       |
| `child`                       | `Snippet`                                     | none                     | no       | Not in the type: `PinInputRootPropsWithoutHTML` is `Omit<..., "child">`. The component never destructures or renders it. Do not use. |
| (other props)                 | `HTMLInputAttributes` keys                    | native                   | no       | **Forwarded to the hidden `<input>`, not the container** (`mergeProps(restProps, rootState.inputProps)`).                            |

Root DOM: a container `<div>` with `id`, `data-pin-input-root` and inline style (`position: relative`, `pointer-events: none`, `user-select: none`), then `children(snippetProps)`, then an absolute `<div>` wrapping the `<input>` (`data-pin-input-input`, `data-pin-input-input-mss`, `data-pin-input-input-mse`, inline style (absolute, transparent, `letter-spacing: -.5em`, `caret-color: transparent`), `value`, `maxlength`, `pattern`, `inputmode`, `autocomplete`, `disabled`, and handlers `onpaste`, `oninput`, `onkeydown`, `onmouseover`, `onmouseleave`, `onfocus`, `onblur`).

Behavior:

- `onkeydown` calls `preventDefault` when a single key does not match `pattern` (ignores Backspace, Delete, arrows, Home, End, Escape, Enter, Tab, Shift, Control, Meta, and any key with Ctrl or Meta).
- `oninput` truncates to `maxlength`; for a value that fails `pattern`, it restores the previous value (except for deletions).
- `onpaste` applies `pasteTransformer` if given; invalid pasted text is blocked.
- `onComplete` fires only when `value` changes from fewer than `maxlength` characters to exactly `maxlength`.
- Bits injects a `<style id="pin-input-style">` into the document head once (autofill and selection styles).
- Bits registers a `pin-input` agent hook (`setValue`, `clear` actions) for automation.

Snippet props: `cells` (array of `{ char, isActive, hasFakeCaret }`), `isFocused`, `isHovering`.

### PinInput.Cell

| prop       | type                   | bindable | notes                                              |
| ---------- | ---------------------- | -------- | -------------------------------------------------- |
| `cell`     | `PinInputCell`         | no       | Required.                                          |
| `ref`      | `HTMLElement \| null`  | yes      | Passed through.                                    |
| `id`       | string                 | no       | Generated.                                         |
| `child`    | `Snippet<[{ props }]>` | no       | Render delegation (handled by the Cell component). |
| `children` | `Snippet`              | no       | Rendered in the default `<div>`.                   |
| (other)    | `div` attributes       | no       | Forwarded to the cell.                             |

Cell attributes set by Bits: `data-pin-input-cell`, `data-active` (when `isActive`), `data-inactive` (otherwise), `id`.

Events and callbacks (Root): `onValueChange`, `onComplete`, `pasteTransformer`. Native input events
(`input`, `paste`, `keydown`, `focus`, `blur`, `mouseover`, `mouseleave`) are handled internally; a consumer
`oninput` etc. is forwarded to the hidden `<input>` and merged with Bits' handler by `mergeProps`.
Order: the consumer handler runs first, then Bits'. If the consumer calls `event.preventDefault()`, Bits' handler does not run. For example, a
consumer `onkeydown` that calls `preventDefault()` skips the `pattern` check.

CSS variables: `--bits-pin-input-root-height` (set on the container from the input's client height).
Methods: `setValue(value)` and `clear()` through the agent hook only.

The wrapper passes every Bits Root prop through. Its only changes: it sets `class` (merged with base
classes), `data-slot="input-otp"`, `data-color`, `spellcheck={false}`, and binds `ref`, `inputRef`
and `value`. Nothing is hidden, but `data-slot`, `data-color` and `spellcheck` end up on the hidden
input (see Pitfalls).

## Recipes

**Controlled value with completion**

```svelte
<script lang="ts">
  import { InputOTP, InputOTPGroup, InputOTPSlot } from '#lib/components/ui/input-otp/index.js';

  let code = $state('');
  let submitted = $state(false);
</script>

<InputOTP maxlength={4} color="green" bind:value={code} onComplete={(v) => console.log('complete', v)}>
  {#snippet children({ cells })}
    <InputOTPGroup>
      {#each cells as cell, i (i)}
        <InputOTPSlot {cell} />
      {/each}
    </InputOTPGroup>
  {/snippet}
</InputOTP>
```

`onComplete` is not called if the field starts already full (for example when `value` is set to a full code from outside); it fires only on a typed or pasted completion.

**Digits only**

```svelte
<InputOTP maxlength={6} pattern="^[0-9]+$" inputmode="numeric" color="cyan" bind:value={code}>
  {#snippet children({ cells })}
    <InputOTPGroup>
      {#each cells as cell, i (i)}
        <InputOTPSlot {cell} />
      {/each}
    </InputOTPGroup>
  {/snippet}
</InputOTP>
```

Use a literal regex string. The `REGEXP_ONLY_*` constants that appear in Bits examples are not exported by bits-ui 2.24.4, so do not import them.

**Function binding (get and set through your own state)**

```svelte
<script lang="ts">
  let stored = $state('');
  function getCode() {
    return stored;
  }
  function setCode(next: string) {
    stored = next.replace(/\s/g, '');
  }
</script>

<InputOTP maxlength={6} bind:value={getCode, setCode}>
  {#snippet children({ cells })}
    <InputOTPGroup>
      {#each cells as cell, i (i)}
        <InputOTPSlot {cell} />
      {/each}
    </InputOTPGroup>
  {/snippet}
</InputOTP>
```

Bits documents function bindings for `value` ("Fully controlled"). The setter runs for every write Bits makes (typing, paste, agent), so it can reject or transform a value.

**Submit a form with the code** (the hidden input carries `name`)

```svelte
<form method="POST">
  <InputOTP name="code" maxlength={6} bind:value={code}>
    {#snippet children({ cells })}
      <InputOTPGroup>
        {#each cells as cell, i (i)}
          <InputOTPSlot {cell} />
        {/each}
      </InputOTPGroup>
    {/snippet}
  </InputOTP>
  <button type="submit">Verify</button>
</form>
```

`name`, `form`, `required` and `aria-*` are forwarded to the hidden input, so they reach the form data and assistive tech. Calling `form.submit()` from `onComplete` is only appropriate with server-side validation.

**Strip hyphens on paste**

```svelte
<InputOTP maxlength={6} pasteTransformer={(t) => t.replace(/-/g, '')} bind:value={code}>
  {#snippet children({ cells })}
    <InputOTPGroup>
      {#each cells as cell, i (i)}
        <InputOTPSlot {cell} />
      {/each}
    </InputOTPGroup>
  {/snippet}
</InputOTP>
```

**Invalid state**

```svelte
<InputOTP maxlength={6} aria-invalid="true" color="red" bind:value={code}>
  {#snippet children({ cells })}
    <InputOTPGroup>
      {#each cells as cell, i (i)}
        <InputOTPSlot {cell} />
      {/each}
    </InputOTPGroup>
  {/snippet}
</InputOTP>
```

The root class `has-[input[aria-invalid=true]]:**:data-[slot=input-otp-slot]:border-red` reads
`aria-invalid` from the hidden input, which is where it is forwarded.

**Focus and disable from outside**

```svelte
<script lang="ts">
  let otp: HTMLInputElement | null = $state(null);
</script>

<InputOTP maxlength={6} bind:inputRef={otp} disabled={busy} bind:value={code}>
  {#snippet children({ cells })}<InputOTPGroup>
      {#each cells as cell, i (i)}<InputOTPSlot {cell} />{/each}
    </InputOTPGroup>{/snippet}
</InputOTP>
<button onclick={() => otp?.focus()}>Focus code</button>
```

**Read focus state for a custom caret or hint**

```svelte
<InputOTP maxlength={6} bind:value={code}>
  {#snippet children({ cells, isFocused })}
    <InputOTPGroup>
      {#each cells as cell, i (i)}
        <InputOTPSlot {cell} />
      {/each}
    </InputOTPGroup>
    {#if isFocused}<p class="text-xs">Type the code</p>{/if}
  {/snippet}
</InputOTP>
```

**Separator with custom content**

```svelte
<InputOTPSeparator>
  {#snippet children()}<span class="text-xs">-</span>{/snippet}
</InputOTPSeparator>
```

## Styling and theming

- Container (`InputOTP.Root`): `peer group/pininput gap-2 flex items-center`; disabled container dims cells via `has-disabled:neoretro-disable`.
- Group: `neoretro-shadow rounded flex items-center` (one shadow around the cells of a group).
- Slot: `size-10 text-sm border-border relative flex items-center justify-center border-y-2 border-r-2 first:border-l-2 first:rounded-l last:rounded-r transition-all outline-none`. Color when `color` is set: `neoretro-clr`; otherwise `bg-background text-foreground selection:bg-foreground selection:text-background`.
- Active cell: `data-active:z-10 data-active:outline-ring data-active:outline-4 data-active:outline-offset-2 data-active:outline-solid`.
- Invalid: `neoretro-invalid` on each slot, and `border-red` on slots when the hidden input has `aria-invalid="true"`.
- Separator: `role="separator"`, default minus icon at `size-4`.
- Colors: `color` (see `$colors`) sets `data-color` on each slot via context, so the cells follow the theme.
- `class` on the root and slot is for layout and sizing. Slot size is `size-10`; override with `size-*` on `InputOTPSlot`.
- Animations: `transition-all` on slots; no keyframe.
- CSS variable: Bits sets `--bits-pin-input-root-height` on the container; the hidden input's font size uses it.

## Accessibility and keyboard

- The cells group is `aria-hidden="true"`. Screen readers get the hidden `<input>` only, so the input must be labelled: pass `aria-label` (or `aria-labelledby`) to `InputOTP.Root`, which forwards it to the input.
- Typing a digit fills the next cell; Backspace deletes the character before the caret. Arrow keys, Home, End are native (not blocked, per Bits' ignore list).
- Keys that fail `pattern` are blocked with `preventDefault`. Keys with Ctrl or Meta pass through.
- Paste fills from the caret, is truncated to `maxlength`, and goes through `pasteTransformer`.
- `autocomplete="one-time-code"` lets iOS and Android offer SMS codes.
- The hidden input has `pointer-events: all`; clicks on the cells focus it.
- Focus styling: the active cell gets an outline (`data-active`), set by Bits from the focus state, not `:focus-visible`.
- Errors: `aria-invalid` and `aria-describedby` on `InputOTP.Root` go to the hidden input. Show error text outside the component and link it with `aria-describedby`.

## Pitfalls

- `data-slot` and `data-color` on `InputOTP.Root` land on the hidden `<input>`, not the container. The wrapper's `data-slot="input-otp"` therefore does not appear on the container div. Selectors such as `[data-slot=input-otp]` match the hidden input. Styling that needs the container should use the `class` prop.
- Likewise `style` and any non-Bits prop (`data-*`, `aria-*`, `on*`, `name`, `form`, `autofocus`) go to the hidden `<input>`. Only `class` reaches the container. The container gets only `id`, `data-pin-input-root` and its inline style from Bits.
- `child` is declared in Bits' types but the Root component ignores it. Passing `child` to `InputOTP.Root` spreads it onto the hidden input. Do not use it.
- `maxlength` is required in the type but Bits defaults it to 6 at runtime. Always pass it explicitly so the type and behavior agree.
- `children` (the snippet that renders cells) is required in the type. Without it, nothing renders.
- `color` on `InputOTP.Root` is not a Bits prop. The wrapper destructures it, sets it on the hidden input as `data-color`, and gives it to the slots by context. Slots outside an `InputOTP.Root` get no color.
- `InputOTP.Slot` ignores any `children` you pass (the Slot body renders `cell.char` and the caret). Change the cell content with the Slot's `cell` data, not with children.
- `onComplete` does not run when the value starts full.
- `pattern` is applied to every key and to pasted values; a value that fails it is rejected rather than shown.
- `InputOTP.Group` is `aria-hidden`; do not put interactive controls in it.
- The separator defaults to an icon; pass `children` to change it.
- `@lucide/svelte` is required by the separator; consumers without it get an import error when this component is installed.
- Differences from shadcn-svelte: `color` prop on the root; Neo-Retro cell and group classes; the `class` and attribute routing described above.

## Playground spec

```json
{
  "component": "input-otp",
  "events": [
    { "name": "onValueChange", "part": "InputOTP.Root", "signature": "(value: string) => void" },
    { "name": "onComplete", "part": "InputOTP.Root", "signature": "(...args: any[]) => void" }
  ],
  "parts": [
    {
      "part": "InputOTP.Root",
      "props": [
        {
          "name": "maxlength",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 12,
          "step": 1,
          "default": 6,
          "required": true,
          "bindable": false,
          "description": "Number of cells. Required by the type; Bits defaults to 6."
        },
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Cell surface color, passed to slots by context."
        },
        {
          "name": "value",
          "type": "string",
          "control": "text",
          "default": "",
          "required": false,
          "bindable": true,
          "description": "The code."
        },
        {
          "name": "textalign",
          "type": "'left' | 'center' | 'right'",
          "control": "select",
          "options": ["left", "center", "right"],
          "default": "left",
          "required": false,
          "bindable": false,
          "description": "Text alignment in the hidden input (affects long-press behavior)."
        },
        {
          "name": "inputmode",
          "type": "string",
          "control": "select",
          "options": ["numeric", "text", "decimal", "tel", "email", "url", "search", "none"],
          "default": "numeric",
          "required": false,
          "bindable": false,
          "description": "Mobile keyboard type (HTML inputmode values)."
        },
        {
          "name": "autocomplete",
          "type": "string",
          "control": "text",
          "default": "one-time-code",
          "required": false,
          "bindable": false,
          "description": "Autofill hint."
        },
        {
          "name": "pattern",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Regex source limiting each key and the value, for example ^[0-9]+$."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Disables input and dims cells."
        },
        {
          "name": "pushPasswordManagerStrategy",
          "type": "'increase-width' | 'none'",
          "control": "select",
          "options": ["increase-width", "none"],
          "default": "increase-width",
          "required": false,
          "bindable": false,
          "description": "Password manager badge placement."
        },
        {
          "name": "aria-invalid",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Invalid style on cells; forwarded to the hidden input."
        },
        {
          "name": "aria-label",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Accessible name, forwarded to the hidden input."
        },
        {
          "name": "name",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Form field name, forwarded to the hidden input."
        },
        {
          "name": "inputId",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Id for the hidden input."
        },
        {
          "name": "id",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Id of the container div (Bits generates one when unset)."
        },
        {
          "name": "pasteTransformer",
          "type": "(text: string) => string",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Cleans pasted text before it becomes the value."
        },
        {
          "name": "onComplete",
          "type": "(...args: any[]) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Called when the value reaches maxlength from a shorter value."
        },
        {
          "name": "children",
          "type": "Snippet<[{ cells, isFocused, isHovering }]>",
          "control": "none",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Renders the cells (required)."
        },
        {
          "name": "inputRef",
          "type": "HTMLInputElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Bound hidden input."
        },
        {
          "name": "ref",
          "type": "HTMLElement | null",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Bound container div."
        }
      ]
    },
    {
      "part": "InputOTP.Group",
      "props": []
    },
    {
      "part": "InputOTP.Slot",
      "props": [
        {
          "name": "class",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Layout classes on the cell, for example size-12."
        },
        {
          "name": "cell",
          "type": "PinInputCell",
          "control": "none",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Cell object from the cells snippet (required)."
        }
      ]
    },
    {
      "part": "InputOTP.Separator",
      "props": []
    }
  ],
  "presets": [
    {
      "name": "six-digit",
      "props": { "InputOTP.Root": { "maxlength": 6, "color": "blue", "pattern": "^[0-9]+$", "inputmode": "numeric" } }
    },
    { "name": "four-digit", "props": { "InputOTP.Root": { "maxlength": 4, "color": "green", "pattern": "^[0-9]+$" } } },
    { "name": "invalid", "props": { "InputOTP.Root": { "maxlength": 6, "color": "red", "aria-invalid": true } } }
  ],
  "slots": [
    { "name": "children", "part": "InputOTP.Root", "sample": "cells" },
    { "name": "children", "part": "InputOTP.Separator", "sample": "-" }
  ]
}
```
