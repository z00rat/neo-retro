---
name: range-calendar
title: Range Calendar
type: ui
category: forms
import: "#lib/components/ui/range-calendar/index.js"
source: src/lib/registry/ui/range-calendar/
underlying: [bits-ui@2.24.4 RangeCalendar, @internationalized/date@3.12.4]
---

# Range Calendar

## Overview

A calendar grid that selects a start and end date as one `{ start, end }` value. Day cells get range-start, range-middle and range-end styling. Use it for stays, leave requests, report periods, and filters over a date span.

Use `calendar` when one date is selected. Use a date-range field or picker (not in this registry) when the calendar must open from an input. Use two `calendar` instances or two date fields when the start and end need separate validation UI.

## Install

```sh
bun x shadcn-svelte@latest add range-calendar
```

Registry dependencies: `button`, `select`. npm devDependencies (`registry.json`): `@internationalized/date` (types and functions below come from it) and `@lucide/svelte` (the chevron icons). `bits-ui` is also needed.

## Quick start

```svelte
<script lang="ts">
  import type { DateValue } from '@internationalized/date';
  import * as RangeCalendar from '#lib/components/ui/range-calendar/index.js';

  let value = $state<{ start: DateValue | undefined; end: DateValue | undefined } | undefined>();
</script>

<RangeCalendar.Root bind:value color="white" selectedColor="blue" />
<p>{value?.start?.toString() ?? '-'} to {value?.end?.toString() ?? '-'}</p>
```

`color` and `selectedColor` are required (see Pitfalls).

## Anatomy

```
RangeCalendar.Root                    (wrapper, provides "calendarColors" context)
├── RangeCalendar.Months
│   ├── RangeCalendar.Nav
│   │   ├── RangeCalendar.PrevButton
│   │   └── RangeCalendar.NextButton
│   └── RangeCalendar.Month           (one per visible month)
│       ├── RangeCalendar.Header
│       │   ├── RangeCalendar.Caption          (label, or dropdowns via captionLayout)
│       │   │   ├── RangeCalendar.MonthSelect
│       │   │   └── RangeCalendar.YearSelect
│       └── RangeCalendar.Grid
│           ├── RangeCalendar.GridHead
│           │   └── RangeCalendar.GridRow
│           │       └── RangeCalendar.HeadCell
│           └── RangeCalendar.GridBody
│               └── RangeCalendar.GridRow
│                   └── RangeCalendar.Cell
│                       └── RangeCalendar.Day   (or the `day` snippet)
```

The wrapper `RangeCalendar.Root` renders the full tree from `months` and `weekdays`. Consumers normally only set root props and optionally the `day` snippet.

| part        | export names                    | renders                             | required?                               |
| ----------- | ------------------------------- | ----------------------------------- | --------------------------------------- |
| Root        | `Root`, `RangeCalendar` (alias) | `div` via Bits `RangeCalendar.Root` | yes                                     |
| Months      | `Months`                        | `div`                               | internal                                |
| Nav         | `Nav`                           | `nav`                               | internal                                |
| PrevButton  | `PrevButton`                    | `button` (Bits)                     | internal                                |
| NextButton  | `NextButton`                    | `button` (Bits)                     | internal                                |
| Month       | `Month`                         | `div`                               | internal                                |
| Header      | `Header`                        | Bits `Header` (`div`)               | internal                                |
| Caption     | `Caption`                       | fragment (label or selects)         | internal                                |
| MonthSelect | `MonthSelect`                   | `span` wrapping `Select.Root`       | internal                                |
| YearSelect  | `YearSelect`                    | `span` wrapping `Select.Root`       | internal                                |
| Heading     | `Heading`                       | Bits `Heading` (`div`)              | optional, only when composing           |
| Grid        | `Grid`                          | Bits `Grid` (`table`)               | internal                                |
| GridHead    | `GridHead`                      | Bits `GridHead` (`thead`)           | internal                                |
| GridBody    | `GridBody`                      | Bits `GridBody` (`tbody`)           | internal                                |
| GridRow     | `GridRow`                       | Bits `GridRow` (`tr`)               | internal                                |
| HeadCell    | `HeadCell`                      | Bits `HeadCell` (`th`)              | internal                                |
| Cell        | `Cell`                          | Bits `Cell` (`td`)                  | internal                                |
| Day         | `Day`                           | Bits `Day` (`div`)                  | internal (or replaced by `day` snippet) |

Other exports: none (no functions, variants, types, or stores). `index.ts` exports `Root` and the alias `RangeCalendar`. Types are not re-exported; import `DateValue` from `@internationalized/date`. The range value type `DateRange` is `{ start: DateValue | undefined; end: DateValue | undefined }`. bits-ui re-exports it from its root, so `import type { DateRange } from 'bits-ui'` also works. The Quick start inlines the shape instead.

## Neo-Retro API

### RangeCalendar.Root

Props declared by the wrapper. Other Bits props are forwarded through `...restProps` (see Underlying API).

| prop                      | type                                                                                     | default                                        | required | bindable | what it does / why you would use it                                                                                                                    |
| ------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ref`                     | `HTMLDivElement \| null`                                                                 | `null`                                         | no       | yes      | Root element.                                                                                                                                          |
| `value`                   | `DateRange` (`{ start, end }`)                                                           | `undefined`                                    | no       | yes      | Selected range. `bind:value` for two-way binding.                                                                                                      |
| `onValueChange`           | `(value: DateRange) => void`                                                             | `undefined`                                    | no       | no       | Fires on every change to `value`, including the partial `{ start, end: undefined }` after the first click. Passed through.                             |
| `placeholder`             | `DateValue`                                                                              | today (Bits)                                   | no       | yes      | Month shown when no value is set.                                                                                                                      |
| `color`                   | `Color`                                                                                  | none                                           | **yes**  | no       | Hover color of days (`data-hover-color`) and root `data-color`. Must be from `$colors`.                                                                |
| `selectedColor`           | `Color`                                                                                  | none                                           | **yes**  | no       | Selected/range/today color (`data-active-color`) and nav/dropdown color.                                                                               |
| `class`                   | `string`                                                                                 | none                                           | no       | no       | Merged onto root via `cn`. Layout only.                                                                                                                |
| `weekdayFormat`           | Bits `weekday` format (`'short' \| 'long' \| 'narrow'`)                                  | `'short'` (wrapper; Bits `'narrow'`)           | no       | no       | Passed to Bits. `'short'` keeps only the first two characters of each label; `'long'` and `'narrow'` show the label as Bits returns it (see Pitfalls). |
| `locale`                  | `string`                                                                                 | `'en-US'`                                      | no       | no       | Locale for formatting.                                                                                                                                 |
| `captionLayout`           | `'label' \| 'dropdown' \| 'dropdown-months' \| 'dropdown-years'`                         | `'label'`                                      | no       | no       | Caption style.                                                                                                                                         |
| `monthFormat`             | `'short' \| 'long' \| 'narrow' \| 'numeric' \| '2-digit' \| ((month: number) => string)` | `'long'`, or `'short'` with a dropdown caption | no       | no       | Month name format.                                                                                                                                     |
| `yearFormat`              | `'numeric' \| '2-digit' \| ((year: number) => string)`                                   | `'numeric'`                                    | no       | no       | Year format.                                                                                                                                           |
| `months`                  | `number[]`                                                                               | `[1..12]` (Bits)                               | no       | no       | Month options for the month dropdown.                                                                                                                  |
| `years`                   | `number[]`                                                                               | Bits default                                   | no       | no       | Year options for the year dropdown.                                                                                                                    |
| `day`                     | `Snippet<[{ day: DateValue; outsideMonth: boolean }]>`                                   | `undefined`                                    | no       | no       | Replaces `RangeCalendar.Day` for every cell.                                                                                                           |
| `disableDaysOutsideMonth` | `boolean`                                                                                | `false`                                        | no       | no       | Neighbouring-month days render but cannot be selected.                                                                                                 |

Data attributes set by the wrapper: `data-color` on the root (from `color`). Bits adds `data-invalid`, `data-disabled`, `data-readonly`, `data-range-calendar-root`.

Color inheritance: `color` goes to `RangeCalendar.Day` as `data-hover-color`; `selectedColor` goes to `Day` as `data-active-color` and to nav buttons and dropdown selects as the nav color.

### RangeCalendar.Day

| prop    | type                          | default | required | bindable | what it does                                 |
| ------- | ----------------------------- | ------- | -------- | -------- | -------------------------------------------- |
| `ref`   | `HTMLDivElement \| null`      | `null`  | no       | yes      | Element ref.                                 |
| `class` | `string`                      | none    | no       | no       | Merged after built-in classes. Layout only.  |
| (rest)  | Bits `RangeCalendar.DayProps` |         | no       |          | Forwarded, including `children` and `child`. |

Sets `data-hover-color` and `data-active-color` from context. Range shape uses the range attributes: `data-range-start` (left-rounded), `data-range-end` (right-rounded), `data-range-middle` (square), and `data-range-start` + `data-range-end` on the same day (fully rounded). Selected, today, outside-month, disabled, unavailable and hover states are classes on this element.

### RangeCalendar.Cell

| prop    | type                           | default | required       | bindable | what it does                                       |
| ------- | ------------------------------ | ------- | -------------- | -------- | -------------------------------------------------- |
| `ref`   | `HTMLTableCellElement \| null` | `null`  | no             | yes      | Element ref.                                       |
| `date`  | `DateValue`                    | none    | **yes** (Bits) | no       | Cell date.                                         |
| `month` | `DateValue`                    | none    | **yes** (Bits) | no       | Month the cell renders in.                         |
| `class` | `string`                       | none    | no             | no       | Merged after `p-0 relative size-(--cell-size)...`. |

### RangeCalendar.MonthSelect and RangeCalendar.YearSelect (wrappers)

Same shape as the calendar wrappers: Bits props plus `onchange`, rendered as a registry `Select` with `color` from `selectedColor`.

| prop                         | type                                                                           | default                                                 | notes                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------- | ------------------------------------------------------------------------- |
| `ref`                        | `HTMLSelectElement \| null`                                                    | `null`                                                  | Bindable.                                                                 |
| `value`                      | `number \| undefined`                                                          | from Bits                                               | Selected month or year.                                                   |
| `onchange`                   | `(event: { currentTarget: { value: string \| number }; target: ... }) => void` | `undefined`                                             | Month value is string; year value is number. Also calls Bits' `onchange`. |
| `months` / `years`           | `number[]`                                                                     | Bits                                                    | Options.                                                                  |
| `monthFormat` / `yearFormat` | Bits formats                                                                   | Bits (`'narrow'` / `'numeric'`); caption passes its own |                                                                           |
| `class`                      | `string`                                                                       | none                                                    | Merged onto the `span`.                                                   |

Both read `calendarColors` from context and throw outside `RangeCalendar.Root`.

### Other parts

`Months`, `Nav`, `Month`, `Header`, `Heading`, `Grid`, `GridHead`, `GridBody`, `GridRow`, `HeadCell`, `PrevButton`, `NextButton`: `ref` (bindable), `class` (merged where the wrapper merges it), plus the element's Bits or HTML attributes. `GridBody` and `GridHead` do not merge `class` into their base classes; it passes through as is. `PrevButton` / `NextButton` read `calendarColors`, so they throw outside `RangeCalendar.Root`.

## Underlying API (bits-ui 2.24.4 RangeCalendar, @internationalized/date 3.12.4)

### RangeCalendar.Root (`RangeCalendarRootProps`)

Bits-level props. "Wrapper handling" column says what the wrapper does with them. HTML attributes of the root `div` (`id`, `aria-*`, `data-*`, DOM event handlers) reach the element through `restProps`; `children` and `child` are the exception, because the wrapper removes both from its props type.

| prop                      | type                                  | default (Bits)                       | bindable | wrapper handling                                                              |
| ------------------------- | ------------------------------------- | ------------------------------------ | -------- | ----------------------------------------------------------------------------- |
| `value`                   | `DateRange`                           | `undefined`                          | yes      | Forwarded with `bind:value`.                                                  |
| `onValueChange`           | `OnChangeFn<DateRange>`               | `undefined`                          | no       | Forwarded. Called from the `value` setter, so it runs on partial updates too. |
| `placeholder`             | `DateValue`                           | today                                | yes      | Forwarded with `bind:placeholder`.                                            |
| `onPlaceholderChange`     | `OnChangeFn<DateValue>`               | `undefined`                          | no       | Forwarded.                                                                    |
| `minDays`                 | `number`                              | `undefined`                          | no       | Forwarded. Minimum range length.                                              |
| `maxDays`                 | `number`                              | `undefined`                          | no       | Forwarded. Maximum range length.                                              |
| `preventDeselect`         | `boolean`                             | `false`                              | no       | Forwarded.                                                                    |
| `minValue`                | `DateValue`                           | `undefined`                          | no       | Forwarded.                                                                    |
| `maxValue`                | `DateValue`                           | `undefined`                          | no       | Forwarded.                                                                    |
| `disabled`                | `boolean`                             | `false`                              | no       | Forwarded.                                                                    |
| `pagedNavigation`         | `boolean`                             | `false`                              | no       | Forwarded. Needs `numberOfMonths > 1`.                                        |
| `weekStartsOn`            | `0..6`                                | `0`                                  | no       | Forwarded.                                                                    |
| `weekdayFormat`           | Bits weekday format                   | `'narrow'` (Bits); wrapper `'short'` | no       | Wrapper sets it.                                                              |
| `isDateDisabled`          | `(date: DateValue) => boolean`        | `undefined`                          | no       | Forwarded.                                                                    |
| `isDateUnavailable`       | `(date: DateValue) => boolean`        | `undefined`                          | no       | Forwarded.                                                                    |
| `fixedWeeks`              | `boolean`                             | `false`                              | no       | Forwarded.                                                                    |
| `numberOfMonths`          | `number`                              | `1`                                  | no       | Forwarded.                                                                    |
| `calendarLabel`           | `string`                              | `undefined`                          | no       | Forwarded. Hidden label for screen readers.                                   |
| `locale`                  | `string`                              | `'en'` (Bits)                        | no       | Wrapper sets `'en-US'`.                                                       |
| `readonly`                | `boolean`                             | `false`                              | no       | Forwarded.                                                                    |
| `disableDaysOutsideMonth` | `boolean`                             | `false`                              | no       | Wrapper sets `false` by default.                                              |
| `excludeDisabled`         | `boolean`                             | `false`                              | no       | Forwarded. Clears the range if a disabled date falls inside it.               |
| `onStartValueChange`      | `OnChangeFn<DateValue \| undefined>`  | `undefined`                          | no       | Forwarded. Fires on each start change, even before the range is complete.     |
| `onEndValueChange`        | `OnChangeFn<DateValue \| undefined>`  | `undefined`                          | no       | Forwarded. Same for the end.                                                  |
| `monthFormat`             | Bits union                            | `'long'`                             | no       | Wrapper sets it.                                                              |
| `yearFormat`              | Bits union                            | `'numeric'`                          | no       | Wrapper sets it (passes through).                                             |
| `child`                   | Snippet `{ props, months, weekdays }` | `undefined`                          | no       | Not usable: wrapper type omits `child` and `children`.                        |
| `children`                | Snippet `{ months, weekdays }`        | `undefined`                          | no       | Supplied by the wrapper.                                                      |
| `ref`                     | `HTMLDivElement \| null`              | `null`                               | yes      | Bound by the wrapper.                                                         |

Not present in the range types: `type`, `headingLevel`, `initialFocus`. Do not pass them.

Snippet props: `{ months: Month<DateValue>[]; weekdays: string[] }`. `Month` has `value`, `weeks`, `dates`.

Data attributes on Root: `data-invalid`, `data-disabled`, `data-readonly`, `data-range-calendar-root`.

### Cell and Day data attributes

Cell (`td`) and Day (`div`) both get: `data-disabled`, `data-unavailable`, `data-today`, `data-outside-month`, `data-outside-visible-months`, `data-focused`, `data-selected`, `data-value` (`YYYY-MM-DD`), `data-highlighted`, and the range attributes `data-range-start`, `data-range-end`, `data-range-middle`. Cell has `data-range-calendar-cell`; Day has `data-range-calendar-day`.

Cell and Day also set `data-selection-start` and `data-selection-end`. `data-highlighted` is set while the pointer or focus previews a range.

### Caption, MonthSelect, YearSelect, PrevButton, NextButton, Heading, Header, Grid, GridHead, GridBody, GridRow, HeadCell

Same as the Calendar: `ref`, `children`, `child`, and the data attributes Bits sets (`data-range-calendar-<part>`, plus `data-disabled` / `data-readonly` where listed). MonthSelect and YearSelect take `months` / `monthFormat` and `years` / `yearFormat` with the same defaults as the Calendar.

### Selection rules

- First click on an enabled date sets the start; `onStartValueChange` and `onValueChange` both fire with `{ start, end: undefined }`.
- Second click sets the end. If the second date is before the start, the two are swapped. If the range breaks `minDays`, `maxDays` or (with `excludeDisabled`) a disabled date inside it, the range resets to the clicked date as a new start.
- Clicking the start again clears the start (only while no end is set), unless `preventDeselect` is set. Clicking the end of a complete range clears both, under the same condition.
- Disabled and unavailable dates, and every date while `readonly`, ignore clicks.

### Other

- CSS variables: none documented by Bits.
- Methods: none exposed through the wrapper.

### @internationalized/date (3.12.4) helpers

| symbol             | signature                                      | use                                    |
| ------------------ | ---------------------------------------------- | -------------------------------------- |
| `DateValue`        | type                                           | the start and end values               |
| `CalendarDate`     | class                                          | `new CalendarDate(2026, 1, 15)`        |
| `parseDate`        | `(value: string) => CalendarDate`              | parse ISO strings                      |
| `today`            | `(timeZone: string) => CalendarDate`           | `today(getLocalTimeZone())`            |
| `getLocalTimeZone` | `() => string`                                 | local zone                             |
| `isEqualMonth`     | `(a: DateValue, b: DateValue) => boolean`      | used by the wrapper for `outsideMonth` |
| `isWeekend`        | `(date: DateValue, locale: string) => boolean` | for `isDateDisabled`                   |
| `DateFormatter`    | class                                          | used by the caption                    |

## Recipes

### Controlled range, read start and end

```svelte
<script lang="ts">
  import type { DateValue } from '@internationalized/date';
  import * as RangeCalendar from '#lib/components/ui/range-calendar/index.js';

  let value = $state<{ start: DateValue | undefined; end: DateValue | undefined } | undefined>();
</script>

<RangeCalendar.Root bind:value color="white" selectedColor="blue" />
```

### Set a range from code

```svelte
<script lang="ts">
  import { CalendarDate } from '@internationalized/date';
  import * as RangeCalendar from '#lib/components/ui/range-calendar/index.js';

  let value = $state({ start: new CalendarDate(2026, 3, 1), end: new CalendarDate(2026, 3, 7) });
</script>

<RangeCalendar.Root bind:value color="white" selectedColor="blue" />
```

### Limit the length of the range

```svelte
<RangeCalendar.Root color="white" selectedColor="blue" minDays={3} maxDays={7} />
```

`minDays` and `maxDays` are Bits props that the wrapper forwards. Both can be combined.

### Reset a range when a date inside it becomes disabled

```svelte
<script lang="ts">
  import { isWeekend } from '@internationalized/date';
  import * as RangeCalendar from '#lib/components/ui/range-calendar/index.js';
</script>

<RangeCalendar.Root color="white" selectedColor="blue" isDateDisabled={(d) => isWeekend(d, 'en-US')} excludeDisabled />
```

### Only react to the start date while the user picks

```svelte
<RangeCalendar.Root
  color="white"
  selectedColor="blue"
  onStartValueChange={(v) => console.log('start', v?.toString())}
  onEndValueChange={(v) => console.log('end', v?.toString())}
/>
```

`onValueChange` also fires for the partial `{ start, end: undefined }` state. Check `value.end` for a complete range, or use the start and end callbacks for per-field updates.

### Bounds

```svelte
<script lang="ts">
  import { CalendarDate } from '@internationalized/date';
  import * as RangeCalendar from '#lib/components/ui/range-calendar/index.js';
</script>

<RangeCalendar.Root
  color="white"
  selectedColor="blue"
  minValue={new CalendarDate(2026, 1, 1)}
  maxValue={new CalendarDate(2026, 12, 31)}
/>
```

### Two months, paged navigation

```svelte
<RangeCalendar.Root color="white" selectedColor="blue" numberOfMonths={2} pagedNavigation />
```

### Dropdown caption

```svelte
<RangeCalendar.Root color="white" selectedColor="magenta" captionLayout="dropdown" />
```

Months and years are offered by the Bits defaults unless `months` or `years` is given.

### Custom day rendering

```svelte
<RangeCalendar.Root color="white" selectedColor="blue">
  {#snippet day({ day, outsideMonth })}
    <span class={outsideMonth ? 'opacity-40' : ''}>{day.day}</span>
  {/snippet}
</RangeCalendar.Root>
```

Replacing `Day` also removes the range-shape classes. See Pitfalls.

### Calendar with a presentation label

```svelte
<RangeCalendar.Root color="white" selectedColor="blue" calendarLabel="Trip dates" />
```

`calendarLabel` is the accessible name (hidden heading); the visible label belongs to your form layout.

## Styling and theming

- `color` and `selectedColor`: same behavior as the calendar. The day range span uses `bg-clr-active` for selected days (range middle, start and end all become `data-selected`).
- Range shape classes on Day: `data-range-start` gets left rounding (`rounded-l`, `rounded-r-none`), `data-range-end` right rounding, `data-range-middle` square corners, and a single-day range (`[data-range-start][data-range-end]`) is fully rounded.
- Root: `neoretro-shadow rounded neoretro-border neoretro-clr p-3 [--cell-size:--spacing(10)]`, or `[--cell-size:--spacing(20)]` when `weekdayFormat="long"`.
- `class` on the root: layout only. Do not pass `bg-*`, `border-*`, `shadow-*`, `rounded-*`.
- Animations: none from the wrapper; nav buttons use `buttonVariants` (`transition-all`).

## Accessibility and keyboard

- The grid is a table (Bits `table`, `thead`, `tbody`, `tr`, `th`, `td`).
- `calendarLabel` gives the hidden heading its text; Bits appends the month and year. Without it the grid has no accessible name. Supply it.
- Disabled days carry `data-disabled`; unavailable days carry `data-unavailable` (styled with line-through).
- Keyboard on a focused day uses the shared Bits handler (also used by Calendar): Arrow Left/Right move one day, Arrow Up/Down move seven days, Enter and Space pick the focused day. Home, End, PageUp and PageDown are not handled.
- Range start and end are announced only through the cell's selected state and the calendar label; nothing else in the wrapper announces them. The consumer should present the chosen range in visible text (as in the Quick start) for screen readers.

## Pitfalls

- **`color` and `selectedColor` are required**: they have no defaults.
- **Value is a range object, not a date**: `value` is `DateRange` (`{ start, end }`), not `DateValue`. `undefined` is accepted; `{ start: undefined, end: undefined }` is also a valid empty value.
- **`type` is not a Bits prop here**: the range root has no `type`, `headingLevel` or `initialFocus`. Passing them is a type error.
- **`day` snippet replaces `Day`**: range-shape and selected backgrounds are classes on `Day`, so a custom snippet loses them.
- **Weekday labels depend on `weekdayFormat`**: the wrapper slices each label to two characters only when `weekdayFormat` is `'short'` (the default), so "Monday" shows as "Mo" and labels in some locales are cut to meaningless pairs. `'long'` and `'narrow'` show the Bits label unchanged. Long labels make the header columns uneven.
- **Default locale and weekday format differ from Bits**: wrapper defaults `locale='en-US'` and `weekdayFormat='short'`. Bits defaults are `'en'` and `'narrow'`.
- **Context-dependent parts throw outside the registry root**: Day, the prev and next buttons, and the month and year selects read `calendarColors` at render.
- **`onValueChange` fires on partial selections**: after the first click, `value` is `{ start, end: undefined }` and `onValueChange` receives it. Check `value.end` before treating the range as complete, or use `onStartValueChange` and `onEndValueChange` for per-field callbacks.

- **`@internationalized/date` and `@lucide/svelte` are devDependencies**: consumers must install them.
- **Index exports**: `index.ts` exports `Root` and the alias `RangeCalendar`. No types, no helpers.

## Playground spec

```json
{
  "component": "range-calendar",
  "events": [
    { "name": "onValueChange", "part": "RangeCalendar.Root", "signature": "(value: DateRange) => void" },
    {
      "name": "onStartValueChange",
      "part": "RangeCalendar.Root",
      "signature": "(value: DateValue | undefined) => void"
    },
    { "name": "onEndValueChange", "part": "RangeCalendar.Root", "signature": "(value: DateValue | undefined) => void" },
    { "name": "onPlaceholderChange", "part": "RangeCalendar.Root", "signature": "(value: DateValue) => void" }
  ],
  "parts": [
    {
      "part": "RangeCalendar.Root",
      "props": [
        {
          "name": "color",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Hover color of days and root color (data-color). Required."
        },
        {
          "name": "selectedColor",
          "type": "Color",
          "control": "color",
          "options": "$colors",
          "default": null,
          "required": true,
          "bindable": false,
          "description": "Selected and range color, and nav/dropdown color. Required."
        },
        {
          "name": "value",
          "type": "DateRange",
          "control": "json",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Selected range as { start, end } (bind:value). Dates as ISO strings in the playground."
        },
        {
          "name": "placeholder",
          "type": "DateValue",
          "control": "date",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Month shown when no range is set. Bits default: today."
        },
        {
          "name": "minValue",
          "type": "DateValue",
          "control": "date",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Earliest selectable date."
        },
        {
          "name": "maxValue",
          "type": "DateValue",
          "control": "date",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Latest selectable date."
        },
        {
          "name": "minDays",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 60,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Minimum range length. Bits default: none."
        },
        {
          "name": "maxDays",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 60,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Maximum range length. Bits default: none."
        },
        {
          "name": "excludeDisabled",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Clear the range if a disabled date falls inside it."
        },
        {
          "name": "captionLayout",
          "type": "'label' | 'dropdown' | 'dropdown-months' | 'dropdown-years'",
          "control": "select",
          "options": ["label", "dropdown", "dropdown-months", "dropdown-years"],
          "default": "label",
          "required": false,
          "bindable": false,
          "description": "Caption layout."
        },
        {
          "name": "weekdayFormat",
          "type": "'short' | 'long' | 'narrow'",
          "control": "select",
          "options": ["short", "long", "narrow"],
          "default": "short",
          "required": false,
          "bindable": false,
          "description": "Weekday format passed to Bits. `short` shows the first 2 characters of each label; `long` and `narrow` show the label as-is."
        },
        {
          "name": "monthFormat",
          "type": "'short' | 'long' | 'narrow' | 'numeric' | '2-digit'",
          "control": "select",
          "options": ["short", "long", "narrow", "numeric", "2-digit"],
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Month format. Default: long, or short with a dropdown caption."
        },
        {
          "name": "yearFormat",
          "type": "'numeric' | '2-digit'",
          "control": "select",
          "options": ["numeric", "2-digit"],
          "default": "numeric",
          "required": false,
          "bindable": false,
          "description": "Year format."
        },
        {
          "name": "locale",
          "type": "string",
          "control": "text",
          "default": "en-US",
          "required": false,
          "bindable": false,
          "description": "Locale for formatting."
        },
        {
          "name": "numberOfMonths",
          "type": "number",
          "control": "number",
          "min": 1,
          "max": 3,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Months shown at once. Bits default 1."
        },
        {
          "name": "pagedNavigation",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Nav moves all visible months. Bits default false."
        },
        {
          "name": "fixedWeeks",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Always show 6 weeks. Bits default false."
        },
        {
          "name": "disableDaysOutsideMonth",
          "type": "boolean",
          "control": "boolean",
          "default": false,
          "required": false,
          "bindable": false,
          "description": "Outside-month days are not selectable."
        },
        {
          "name": "disabled",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Disable the whole calendar. Bits default false."
        },
        {
          "name": "readonly",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Focusable but not selectable. Bits default false."
        },
        {
          "name": "preventDeselect",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Selected range cannot be cleared by re-clicking. Bits default false."
        },
        {
          "name": "weekStartsOn",
          "type": "0 | 1 | 2 | 3 | 4 | 5 | 6",
          "control": "number",
          "min": 0,
          "max": 6,
          "step": 1,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "First day of the week (0 = Sunday). Bits default 0."
        },
        {
          "name": "calendarLabel",
          "type": "string",
          "control": "text",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Accessible label for the hidden heading."
        },
        {
          "name": "isDateDisabled",
          "type": "DateMatcher",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Function. Not editable in playground."
        },
        {
          "name": "isDateUnavailable",
          "type": "DateMatcher",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Function. Not editable in playground."
        },
        {
          "name": "months",
          "type": "number[]",
          "control": "json",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Month numbers offered in the month dropdown."
        },
        {
          "name": "years",
          "type": "number[]",
          "control": "json",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Years offered in the year dropdown."
        },
        {
          "name": "day",
          "type": "Snippet",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Custom day snippet. Not editable in playground."
        },
        {
          "name": "onValueChange",
          "type": "(value: DateRange) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Callback on every value change, partial ranges included. Not editable in playground."
        },
        {
          "name": "onStartValueChange",
          "type": "(value: DateValue | undefined) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Callback when the start changes. Not editable in playground."
        },
        {
          "name": "onEndValueChange",
          "type": "(value: DateValue | undefined) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Callback when the end changes. Not editable in playground."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "RangeCalendar.Root": { "color": "white", "selectedColor": "blue" } } },
    {
      "name": "dropdown",
      "props": { "RangeCalendar.Root": { "color": "yellow", "selectedColor": "magenta", "captionLayout": "dropdown" } }
    }
  ],
  "slots": []
}
```
