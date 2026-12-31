# Components

Search `./src/lib/components/ui/` and `./src/lib/components/` before you build custom markup or add an item. Then confirm exports and props in the component's `index.ts` and `.svelte` files.

## Required color props

`Root` means `X.Root`. Children inherit the color, so set it on the part named here.

One `color` prop:

- On the component: `Alert`, `Badge`, `Button`, `ButtonGroup.Text`, `Checkbox`, `Item.Media`, `Item.Root`, `Kbd`, `Skeleton`, `Slider`, `Switch`, `Toggle`.
- On `Root`: `Card`, `Carousel`, `Command`, `Menubar`, `NavigationMenu`, `RadioGroup`, `Select`, `ToggleGroup`.
- On `Content`: `ContextMenu`, `Dialog`, `DropdownMenu`, `HoverCard`, `Popover`, `Sheet`, `Tooltip`.
- On other parts: `Breadcrumb.List`, `Chart.Tooltip`, `Command.Dialog`, `InputGroup.Button`, `Sheet.Close`.

Several color props:

- `Accordion.Root`: `triggerColor`, `contentColor`.
- `AlertDialog.Root`: `color`, `actionColor`, `cancelColor`.
- `Calendar`, `RangeCalendar`: `color`, `selectedColor`.
- `CodeBlock`: `color`, `headerColor`.
- `Image`: `color`, `cancelColor`, `resetColor`, `downloadColor`, `prevNextColor`.
- `Media`: `playButtonColor`, `seekButtonColor`, `controlButtonColor`, `selectorColor`, `actionButtonColor`, `linkColor`, `waveformColor`.
- `Pagination.Root`: `activeColor`, `inactiveColor`.
- `Progress`: `indicatorColor` (`trackColor` is optional).
- `Sidebar.Provider`: `color`, `activeColor`.
- `Table.Root`: `headerColor`, `rowColor`.
- `Tabs.Root`: `activeColor`, `inactiveColor`.

Color is optional on `Input`, `InputOTP`, `ItemMedia`, `ScrollArea`, `Separator`, `SheetClose`, `Spinner`, `Textarea`, `Sonner`, and menu items.

## Choose by UI job

Use a component in place of the matching native control. Keep semantic HTML for structure, headings, paragraphs, lists, and text links.

- Actions: `Button` for `<button>`, `Button href` for a button-styled link. `ButtonGroup` for related actions.
- Navigation: `NavigationMenu` for menu behavior, plain `<nav>` links for simple inline navigation, `Tabs` for related panels, `Breadcrumb` for trails. Use `Sidebar` only when the user asks.
- Page header: center the primary links if the user asks, and put utilities such as `ThemePicker` at the right edge.
- Inputs: `Input`, `Textarea`, `Select`, `Slider` (range), `Calendar`, `RangeCalendar`, `InputOTP`.
- Choices: `Switch` for one setting, `Checkbox` for several of a kind, `RadioGroup` for one of a set, `Toggle` for one pressed state, `ToggleGroup` for grouped toggles.
- Forms: put each labeled control in `Field.Field`. Add `Field.Description` or `Field.Error` as needed. Set `aria-invalid` on a control to show that its value is invalid. Group with `Field.FieldSet` and `Field.Legend`. Use `InputGroup` for content attached to an input.
- Field rows: for a `Switch` or `Checkbox` beside its label, set `orientation="horizontal"` on `Field.Field`.
- `Select`: `Select.Root` needs `type="single"` or `type="multiple"`. `Select.Trigger` shows only what you put in it, so render the selected label yourself.
- Content: `Card` for a titled group, `Item` for a structured row, `Badge` for short status (not body text), `AspectRatio` for media proportions.
- Data: `Progress`, `Table`, `Pagination` for multiple pages.
- Messages: `Alert` in the page, `Errors` only in SvelteKit's `+error.svelte`, `Sonner` only when the user asks.
- Disclosure and overlays: `Collapsible` for one disclosure, `Accordion` for several, `AlertDialog` to confirm, `Dialog` for modal content, `Sheet` for an edge panel.
- Menus and help: `DropdownMenu` for button actions, `ContextMenu`, `Menubar` for app menus, `Popover` or `HoverCard` for extra content, `Tooltip` for a short label. Add a global `Command` palette only when the user asks.
- Media: `Image` for local images with generated metadata, `<img>` for remote or dynamic ones, `Avatar` for people, `Media` for video and audio, `Carousel` for a sequence.
- Other: `CodeBlock` for code, `Separator` for `<hr>`, `Kbd`, `QRCode`, `Resizable`, `ScrollArea`, `Skeleton` while content loads, `Spinner` while an action runs, `BackgroundPattern` for section backgrounds.
- Icons: import from `@lucide/svelte/icons/<name>`.

## Registry blocks

Blocks are not included in `add --all`. Check `./src/lib/components/` for them first.

- `ConfirmDialog`: `color`, `actionColor`, `cancelColor`.
- `CopyButton`: `value`, `color`, `variant` (`icon` or `text`).
- `PrivacyConsentBanner`: `color`, `actionColor`, `cancelColor`.

Blocks import from `#lib/components/<name>.svelte`, not from `ui/`. `ConfirmDialog` takes `title`, `description`, `onConfirm`, and `bind:open`. Pass the trigger as a snippet and spread `props` on it:

```svelte
<ConfirmDialog color="white" actionColor="red" cancelColor="white" onConfirm={remove}>
  {#snippet children({ props })}
    <Button color="red" {...props}>Delete project</Button>
  {/snippet}
</ConfirmDialog>
```

## Component notes

- Data tables: there is no `DataTable` component. For simple data, use `Table`. For sorting, filtering, pagination, or large data, use `createTable`, `FlexRender`, `renderComponent`, and `renderSnippet` from `#lib/components/ui/data-table/index.js` with `Table`. They are TanStack Table v9, so `createSvelteTable` does not exist.
- `Pagination`: set `isActive` on the current `Pagination.Link`.
- `Table` draws its own border and shadow. `headerColor` colors the head, and `rowColor` colors the rows. Choose both to stand out from the surface around the table.
- `BackgroundPattern` is only for the page's own full-width background, never a card or other surface. It fills its parent by default, so give the parent `relative isolate overflow-hidden` and put content in a `relative z-10` wrapper. Take all other values from the [pattern presets](composition-patterns.md#page-section-with-a-pattern).
- `Sonner`: import `Toaster` and `toastWithColor(color, message)` from the `sonner` folder. Check that the app renders a `Toaster`.
- `Chart` wraps LayerChart. Keep the whole chart in `Chart.Container`, pass `config`, and set a responsive size such as `class="h-64 w-full min-w-0 aspect-auto"`. Give the parent `min-w-0` and room for axis labels. Do not add `overflow-hidden`, which clips them. Use `neoretroColors` for chart colors.
- `Image`: pass `meta` for one image or `images` for a gallery. Never write metadata by hand. Run `bun run src/lib/components/ui/image/generate-meta.ts <source-dir> <assets-dir> <meta-dir>`. Put assets in `static/` if they need public URLs.
- `Media` wraps Video.js 10. Check its props for sources, `viewType`, poster, tracks, aspect ratio, and waveform data. To generate waveform data, run `bun run src/lib/components/ui/media/generate-waveform.ts <audio-file> <output.json>` (needs `ffmpeg`). For provider or player setup, read `./.agents/skills/videojs/SKILL.md`. For custom controls, read `./.agents/skills/videojs-ui/SKILL.md`.
- Dialogs, menus, selects, and popovers use Bits UI. Keep their trigger and content structure and state bindings. Do not replace their focus, keyboard, or portal behavior with custom markup.
