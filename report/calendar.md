---
name: calendar
title: Calendar
type: ui
category: forms
import: "#lib/components/ui/calendar/index.js"
source: src/lib/registry/ui/calendar/
underlying: [bits-ui@2.24.4 Calendar, @internationalized/date@3.12.4]
---

# Calendar

## Overview

A single-date calendar grid with month caption, previous/next navigation, optional month and year dropdowns, and per-day styling. Use it when the user picks one date and the date grid must be visible inline (booking forms, settings, filters).

Use `range-calendar` when the user picks a start and end date. Use a date picker (not in this registry) when the calendar must open from a field. Use a plain `<input type="date">` when a native picker is acceptable.

## Install

```sh
bun x shadcn-svelte@latest add calendar
```

Registry dependencies: `button`, `select`. npm dependencies: `@internationalized/date` (the `DateValue` type and the date functions shown below come from it) and `@lucide/svelte` (the chevron icons).

## Quick start

```svelte
<script lang="ts">
  import type { DateValue } from '@internationalized/date';
  import * as Calendar from '#lib/components/ui/calendar/index.js';

  let value = $state<DateValue | undefined>();
</script>

<Calendar.Root type="single" bind:value color="white" selectedColor="blue" /><p>{value?.toString() ?? 'none'}</p>
```

`color` and `selectedColor` are required (see Pitfalls).

## Anatomy

```
Calendar.Root                       (wrapper, provides "calendarColors" context)
├── Calendar.Months
│   ├── Calendar.Nav
│   │   ├── Calendar.PrevButton
│   │   └── Calendar.NextButton
│   └── Calendar.Month              (one per visible month)
│       ├── Calendar.Header
│       │   ├── Calendar.Caption    (label, or dropdowns, chosen by captionLayout)
│       │   │   ├── Calendar.MonthSelect   (dropdown layouts)
│       │   │   └── Calendar.YearSelect    (dropdown layouts)
│       └── Calendar.Grid
│           ├── Calendar.GridHead
│           │   └── Calendar.GridRow
│           │       └── Calendar.HeadCell
│           └── Calendar.GridBody
│               └── Calendar.GridRow
│                   └── Calendar.Cell
│                       └── Calendar.Day   (or the `day` snippet)
```

The wrapper `Calendar.Root` renders the whole tree itself from `months` and `weekdays` (Bits UI snippet). Consumers normally do not compose the tree by hand; they use the root props and the optional `day` snippet.

| part        | export names               | renders                            | required?                               |
| ----------- | -------------------------- | ---------------------------------- | --------------------------------------- |
| Root        | `Root`, `Calendar` (alias) | `div` via `CalendarPrimitive.Root` | yes                                     |
| Months      | `Months`                   | `div`                              | internal (rendered by Root)             |
| Nav         | `Nav`                      | `nav`                              | internal                                |
| PrevButton  | `PrevButton`               | `button` (Bits `PrevButton`)       | internal                                |
| NextButton  | `NextButton`               | `button` (Bits `NextButton`)       | internal                                |
| Month       | `Month`                    | `div`                              | internal                                |
| Header      | `Header`                   | Bits `Header` (`div`)              | internal                                |
| Caption     | `Caption`                  | fragment, renders label or selects | internal                                |
| MonthSelect | `MonthSelect`              | `span` wrapping `Select.Root`      | internal                                |
| YearSelect  | `YearSelect`               | `span` wrapping `Select.Root`      | internal                                |
| Heading     | `Heading`                  | Bits `Heading` (`div`)             | optional, only when composing           |
| Grid        | `Grid`                     | Bits `Grid` (`table`)              | internal                                |
| GridHead    | `GridHead`                 | Bits `GridHead` (`thead`)          | internal                                |
| GridBody    | `GridBody`                 | Bits `GridBody` (`tbody`)          | internal                                |
| GridRow     | `GridRow`                  | Bits `GridRow` (`tr`)              | internal                                |
| HeadCell    | `HeadCell`                 | Bits `HeadCell` (`th`)             | internal                                |
| Cell        | `Cell`                     | Bits `Cell` (`td`)                 | internal                                |
| Day         | `Day`                      | Bits `Day` (`div`)                 | internal (or replaced by `day` snippet) |

Other exports: none (no functions, variants, types, or stores). Types are not re-exported from the index; import `DateValue` from `@internationalized/date`.

## Neo-Retro API

### Calendar.Root

Props declared by the wrapper. Props not listed here are forwarded to `CalendarPrimitive.Root` (see Underlying API).

| prop                      | type                                                                                     | default                                                            | required | bindable | what it does / why you would use it                                                                                                                                    |
| ------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | -------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ref`                     | `HTMLDivElement \| null`                                                                 | `null`                                                             | no       | yes      | Root element.                                                                                                                                                          |
| `value`                   | `DateValue`                                                                              | `undefined`                                                        | no       | yes      | Selected date. `bind:value` for two-way binding.                                                                                                                       |
| `onValueChange`           | `(value: DateValue \| undefined) => void`                                                | `undefined`                                                        | no       | no       | Fires on selection change. Passed through to Bits.                                                                                                                     |
| `type`                    | `'single'`                                                                               | `'single'`                                                         | no       | no       | Only `single` is typed. `multiple` is not supported by this wrapper.                                                                                                   |
| `placeholder`             | `DateValue`                                                                              | today (set by Bits)                                                | no       | yes      | Month shown when `value` is empty. Also used by caption dropdowns.                                                                                                     |
| `color`                   | `Color`                                                                                  | none                                                               | **yes**  | no       | Hover color of days (`data-hover-color`) and root color (`data-color`). Must be one of `$colors`.                                                                      |
| `selectedColor`           | `Color`                                                                                  | none                                                               | **yes**  | no       | Selected/today day color (`data-active-color`) and color of nav buttons and dropdown triggers.                                                                         |
| `class`                   | `string`                                                                                 | none                                                               | no       | no       | Merged with the root class. Use for layout only.                                                                                                                       |
| `weekdayFormat`           | `'short' \| 'long' \| 'narrow'` (Bits type: `Intl.DateTimeFormatOptions["weekday"]`)     | `'short'`                                                          | no       | no       | Weekday strings passed to Bits. `'short'` shows only the first two characters of each label; `'long'` and `'narrow'` show the label as Bits returns it (see Pitfalls). |
| `locale`                  | `string`                                                                                 | `'en-US'`                                                          | no       | no       | Locale for month/year/weekday formatting.                                                                                                                              |
| `captionLayout`           | `'label' \| 'dropdown' \| 'dropdown-months' \| 'dropdown-years'`                         | `'label'`                                                          | no       | no       | Caption: plain label, month+year dropdowns, only month dropdown, or only year dropdown.                                                                                |
| `monthFormat`             | `'short' \| 'long' \| 'narrow' \| 'numeric' \| '2-digit' \| ((month: number) => string)` | `'long'`, or `'short'` when `captionLayout` starts with `dropdown` | no       | no       | Month name format in the caption and the month select.                                                                                                                 |
| `yearFormat`              | `'numeric' \| '2-digit' \| ((year: number) => string)`                                   | `'numeric'`                                                        | no       | no       | Year format in the caption and the year select.                                                                                                                        |
| `months`                  | `number[]` (Bits `MonthSelectProps["months"]`)                                           | `[1..12]` (Bits)                                                   | no       | no       | Month numbers offered in the month dropdown. Used only when `captionLayout` shows a month dropdown.                                                                    |
| `years`                   | `number[]` (Bits `YearSelectProps["years"]`)                                             | Bits default                                                       | no       | no       | Years offered in the year dropdown. Used only when `captionLayout` shows a year dropdown.                                                                              |
| `day`                     | `Snippet<[{ day: DateValue; outsideMonth: boolean }]>`                                   | `undefined`                                                        | no       | no       | Replaces the default `Calendar.Day` for every cell. Receives the cell date and whether it is outside the shown month.                                                  |
| `disableDaysOutsideMonth` | `boolean`                                                                                | `false`                                                            | no       | no       | Makes days from neighbouring months unselectable (they still render).                                                                                                  |

Data attributes set by the wrapper root: `data-color` (from `color`). Bits adds `data-invalid`, `data-disabled`, `data-readonly`, `data-calendar-root` (see Underlying API).

Snippet props: `children` snippet is supplied by the wrapper and is not user-facing. The `day` snippet is the only user snippet.

Color inheritance (read by children through the root's `calendarColors` context):

- `color` goes to `Calendar.Day` as `data-hover-color`.
- `selectedColor` goes to `Calendar.Day` as `data-active-color`, and to `PrevButton`, `NextButton`, `MonthSelect`, `YearSelect` as `navColor` / `color` on their `Select.Root`.

### Calendar.Day

| prop    | type                     | default | required | bindable | what it does                                                                     |
| ------- | ------------------------ | ------- | -------- | -------- | -------------------------------------------------------------------------------- |
| `ref`   | `HTMLDivElement \| null` | `null`  | no       | yes      | Element ref.                                                                     |
| `class` | `string`                 | none    | no       | no       | Merged after the built-in classes. Layout only.                                  |
| (rest)  | Bits `DayProps`          |         | no       |          | Forwarded to `CalendarPrimitive.Day`, including `children` and `child` snippets. |

Sets `data-hover-color` and `data-active-color` from context. Styling: selected, today, outside-month, disabled, unavailable and hover states are classes on this element.

### Calendar.Cell

| prop    | type                           | default | required       | bindable | what it does                                                |
| ------- | ------------------------------ | ------- | -------------- | -------- | ----------------------------------------------------------- |
| `ref`   | `HTMLTableCellElement \| null` | `null`  | no             | yes      | Element ref.                                                |
| `date`  | `DateValue`                    | none    | **yes** (Bits) | no       | Cell date. Supplied by the wrapper.                         |
| `month` | `DateValue`                    | none    | **yes** (Bits) | no       | Month the cell is rendered in. Supplied by the wrapper.     |
| `class` | `string`                       | none    | no             | no       | Merged after built-in `p-0 relative size-(--cell-size)...`. |

### Calendar.Caption (internal)

Not meant for direct use; the wrapper passes `captionLayout`, `months`, `monthFormat`, `years`, `yearFormat`, `month`, `placeholder`, `locale`, `monthIndex`. Renders the label as `{formatMonth} {formatYear}` or the dropdowns. Exported, so a custom layout could use it, but it expects the wrapper context and props above.

### Calendar.MonthSelect and Calendar.YearSelect

Wrappers around Bits `MonthSelect` / `YearSelect` that render the registry `Select` (color from `selectedColor`). They accept Bits props plus `onchange`.

| prop                        | type                                                                           | default                                                    | required | bindable | what it does                                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------- | -------- | -------- | --------------------------------------------------------------------------------------------------------------- |
| `ref`                       | `HTMLSelectElement \| null`                                                    | `null`                                                     | no       | yes      | Ref of the Bits select (the hidden native element; the visible one is the registry trigger).                    |
| `value`                     | `number \| undefined`                                                          | from Bits                                                  | no       | no       | Selected month or year number.                                                                                  |
| `onchange`                  | `(event: { currentTarget: { value: string \| number }; target: ... }) => void` | `undefined`                                                | no       | no       | Wrapper callback. Month event value is a string; year event value is a number. Both also call Bits' `onchange`. |
| `months` (MonthSelect)      | `number[]`                                                                     | `[1..12]`                                                  | no       | no       | Forwarded to Bits.                                                                                              |
| `monthFormat` (MonthSelect) | Bits `monthFormat`                                                             | `'narrow'` (Bits); the caption always passes its own value | no       | no       | Forwarded to Bits.                                                                                              |
| `years` (YearSelect)        | `number[]`                                                                     | Bits default                                               | no       | no       | Forwarded to Bits.                                                                                              |
| `yearFormat` (YearSelect)   | Bits `yearFormat`                                                              | `'numeric'`                                                | no       | no       | Forwarded to Bits.                                                                                              |
| `class`                     | `string`                                                                       | none                                                       | no       | no       | Merged onto the `span` wrapper.                                                                                 |

Both read `calendarColors` from context; they throw if rendered outside a registry `Calendar.Root`.

### Other parts (no props beyond Bits)

`Months`, `Nav`, `Month`, `Header`, `Heading`, `Grid`, `GridHead`, `GridBody`, `GridRow`, `HeadCell`, `PrevButton`, `NextButton`: each accepts `ref` (bindable), `class` (merged), and the Bits or HTML attributes of its element. `PrevButton` / `NextButton` also take Bits `children` (defaults to a lucide chevron icon) and `child`. `NextButton` and `PrevButton` read `calendarColors` and throw outside `Calendar.Root`.

Notes per part:

- `Months`, `Month`, `Nav`: plain `div` / `nav` with `class` merged. `Month` and `Months` take `children` (HTML snippet).
- `Heading`: Bits `Heading`, a `div`, takes `children` and `child`.
- `Grid`, `GridHead`, `GridBody`, `GridRow`, `HeadCell`, `Cell`: table elements from Bits.

## Underlying API (bits-ui 2.24.4 Calendar, @internationalized/date 3.12.4)

### Calendar.Root (`CalendarRootProps`)

Wrapper passes all of these through (via `...restProps`) unless listed in the wrapper table above, which overrides them. Passed-through means the wrapper does not change it. HTML attributes of the root `div` (`id`, `aria-*`, `data-*`, DOM event handlers such as `onclick`) also reach the element through `restProps`; `children` and `child` are the exception (the wrapper removes both from the type and supplies its own children).

| prop                      | type                                    | default (Bits)                                                                                                                                                                                                                                         | bindable | wrapper handling                                                                                                     |
| ------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- | -------------------------------------------------------------------------------------------------------------------- |
| `type`                    | `'single' \| 'multiple'` (required)     | `undefined`                                                                                                                                                                                                                                            | no       | Fixed to `'single'`.                                                                                                 |
| `value`                   | `DateValue \| DateValue[]`              | `undefined`                                                                                                                                                                                                                                            | yes      | Typed as `DateValue`; `bind:value` forwarded.                                                                        |
| `onValueChange`           | `OnChangeFn<DateValue \| undefined>`    | `undefined`                                                                                                                                                                                                                                            | no       | Forwarded.                                                                                                           |
| `placeholder`             | `DateValue`                             | today (Bits `defaultPlaceholder`). If that default date is disabled, Bits moves it to the first enabled date in view. When `minValue`/`maxValue` apply, the default is the closest allowed date to today. Bits keeps it equal to the selected `value`. | yes      | `bind:` forwarded.                                                                                                   |
| `onPlaceholderChange`     | `OnChangeFn<DateValue>`                 | `undefined`                                                                                                                                                                                                                                            | no       | Passed through.                                                                                                      |
| `preventDeselect`         | `boolean`                               | `false`                                                                                                                                                                                                                                                | no       | Passed through.                                                                                                      |
| `minValue`                | `DateValue`                             | `undefined`                                                                                                                                                                                                                                            | no       | Passed through.                                                                                                      |
| `maxValue`                | `DateValue`                             | `undefined`                                                                                                                                                                                                                                            | no       | Passed through.                                                                                                      |
| `disabled`                | `boolean`                               | `false`                                                                                                                                                                                                                                                | no       | Passed through.                                                                                                      |
| `readonly`                | `boolean`                               | `false`                                                                                                                                                                                                                                                | no       | Passed through.                                                                                                      |
| `pagedNavigation`         | `boolean`                               | `false`                                                                                                                                                                                                                                                | no       | Passed through. Matters only with `numberOfMonths > 1`.                                                              |
| `weekStartsOn`            | `number` 0-6 (type `WeekStartsOn`)      | `0` (Sunday)                                                                                                                                                                                                                                           | no       | Passed through.                                                                                                      |
| `weekdayFormat`           | `Intl.DateTimeFormatOptions["weekday"]` | `'narrow'` (Bits)                                                                                                                                                                                                                                      | no       | Wrapper defaults it to `'short'`. Only `'short'` slices labels to 2 chars; other values pass the Bits label through. |
| `isDateDisabled`          | `DateMatcher`                           | `undefined`                                                                                                                                                                                                                                            | no       | Passed through.                                                                                                      |
| `isDateUnavailable`       | `DateMatcher`                           | `undefined`                                                                                                                                                                                                                                            | no       | Passed through.                                                                                                      |
| `fixedWeeks`              | `boolean`                               | `false`                                                                                                                                                                                                                                                | no       | Passed through.                                                                                                      |
| `numberOfMonths`          | `number`                                | `1`                                                                                                                                                                                                                                                    | no       | Passed through. Wrapper's `months` snippet renders one `Month` per visible month.                                    |
| `calendarLabel`           | `string`                                | `undefined`                                                                                                                                                                                                                                            | no       | Passed through. Hidden heading text for screen readers.                                                              |
| `headingLevel`            | `1..6`                                  | `2`                                                                                                                                                                                                                                                    | no       | Passed through.                                                                                                      |
| `locale`                  | `string`                                | `'en'` (Bits)                                                                                                                                                                                                                                          | no       | Wrapper sets `'en-US'`.                                                                                              |
| `initialFocus`            | `boolean`                               | `false`                                                                                                                                                                                                                                                | no       | Passed through.                                                                                                      |
| `disableDaysOutsideMonth` | `boolean`                               | `false`                                                                                                                                                                                                                                                | no       | Wrapper sets `false` by default.                                                                                     |
| `maxDays`                 | `number`                                | `undefined`                                                                                                                                                                                                                                            | no       | Passed through. Only meaningful with `type="multiple"`, which this wrapper does not accept.                          |
| `monthFormat`             | Bits union                              | `'long'`                                                                                                                                                                                                                                               | no       | Wrapper computes it (see wrapper table).                                                                             |
| `yearFormat`              | Bits union                              | `'numeric'`                                                                                                                                                                                                                                            | no       | Passed through by wrapper.                                                                                           |
| `child`                   | Snippet `{ props, months, weekdays }`   | `undefined`                                                                                                                                                                                                                                            | no       | Omitted by the wrapper type (`WithoutChildrenOrChild`), so it cannot be passed to `Calendar.Root`.                   |
| `children`                | Snippet `{ months, weekdays }`          | `undefined`                                                                                                                                                                                                                                            | no       | Omitted from wrapper props (`WithoutChildrenOrChild`); wrapper supplies it.                                          |
| `ref`                     | `HTMLDivElement \| null`                | `null`                                                                                                                                                                                                                                                 | yes      | Wrapper binds it.                                                                                                    |

Snippet props on Bits Root: `{ months: Month<DateValue>[]; weekdays: string[] }`. `Month` has `value`, `weeks` (`T[][]`), and `dates`.

Data attributes on Root: `data-invalid` (when the selected date is unavailable), `data-disabled`, `data-readonly`, `data-calendar-root`.

### Calendar.Cell / Day data attributes

Cell (`td`) and Day (`div`) both get: `data-disabled`, `data-unavailable`, `data-today`, `data-outside-month`, `data-outside-visible-months`, `data-focused`, `data-selected`, `data-value` (`YYYY-MM-DD`), and `data-calendar-cell` / `data-calendar-day`. Day also gets `data-bits-day`.

### Calendar.Cell props

`date: DateValue` (required in practice), `month: DateValue`. Snippet props `{ disabled, unavailable, selected }`.

### Calendar.Day props

No props beyond common `ref`, `children`, `child`. Snippet props `{ disabled, unavailable, selected, day: string }`.

### Calendar.MonthSelect

| prop                 | type                                                                                     | default           | notes                                                                                                               |
| -------------------- | ---------------------------------------------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------- |
| `months`             | `number[]`                                                                               | `[1..12]`         | Options.                                                                                                            |
| `monthFormat`        | `'narrow' \| 'short' \| 'long' \| 'numeric' \| '2-digit' \| ((month: number) => string)` | `'narrow'` (Bits) | Wrapper passes its own.                                                                                             |
| `ref`                | `HTMLSelectElement`                                                                      | `null`            | Bindable.                                                                                                           |
| `children` / `child` | snippets                                                                                 |                   | Wrapper uses `child` with `props`, `monthItems`, `selectedMonthItem`. Items are `{ value: number; label: string }`. |

Data attributes: `data-disabled`, `data-calendar-month-select`.

### Calendar.YearSelect

| prop                 | type                                                   | default                                                                                 | notes                                                               |
| -------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `years`              | `number[]`                                             | current (or placeholder) year + 10, minus 100 years, limited by `minValue` / `maxValue` | Options.                                                            |
| `yearFormat`         | `'numeric' \| '2-digit' \| ((year: number) => string)` | `'numeric'`                                                                             |                                                                     |
| `ref`                | `HTMLSelectElement`                                    | `null`                                                                                  | Bindable.                                                           |
| `children` / `child` | snippets                                               |                                                                                         | Wrapper uses `child` with `props`, `yearItems`, `selectedYearItem`. |

Data attributes: `data-disabled`, `data-calendar-year-select`.

### Other parts (Bits)

- Header, Heading, PrevButton, NextButton, Grid, GridHead, GridBody, GridRow, HeadCell, Cell, Day, MonthSelect, YearSelect: `ref` (bindable), `children`, `child`. Each part sets its own marker attribute, e.g. `data-calendar-header`, `data-calendar-heading`, `data-calendar-grid`, `data-calendar-grid-body`, `data-calendar-grid-head`, `data-calendar-grid-row`, `data-calendar-head-cell`, `data-calendar-cell`, `data-calendar-day`, `data-calendar-prev-button`, `data-calendar-next-button`, `data-calendar-month-select`, `data-calendar-year-select`.
- Header, Heading, Grid, GridBody, GridHead, GridRow, HeadCell: `data-disabled` and `data-readonly` when the root is disabled or readonly. PrevButton and NextButton: `data-disabled` only. Cell and Day: the day-state attributes listed above (`data-disabled`, `data-unavailable`, `data-today`, and so on).
- Heading `child` and `children` receive the snippet props `{ headingValue: string }`. Its text is `calendarLabel` followed by the visible month and year (see Accessibility).
- MonthSelect / YearSelect `child` and `children` receive `{ monthItems | yearItems, selectedMonthItem | selectedYearItem }`, items `{ value: number; label: string; disabled?: boolean }`.

Bits state methods (`nextPage`, `prevPage`) exist on the root state, but the wrapper does not expose them.

## @internationalized/date helpers

Helpers from `@internationalized/date` (3.12.4) that the wrapper uses or that are useful with it:

| symbol                     | signature                                                                         | use                                                                   |
| -------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `DateValue`                | type union of date objects                                                        | type of `value`, `placeholder`, `minValue`, `maxValue`                |
| `CalendarDate`             | class                                                                             | `new CalendarDate(2026, 1, 15)`                                       |
| `parseDate`                | `(value: string) => CalendarDate`                                                 | `parseDate('2026-01-15')`                                             |
| `today`                    | `(timeZone: string) => CalendarDate`                                              | `today(getLocalTimeZone())`                                           |
| `getLocalTimeZone`         | `() => string`                                                                    | local zone name                                                       |
| `isEqualMonth`             | `(a: DateValue, b: DateValue) => boolean`                                         | used by the wrapper to set `outsideMonth`                             |
| `isSameDay`                | `(a: DateValue, b: DateValue) => boolean`                                         | compare dates                                                         |
| `isWeekend`                | `(date: DateValue, locale: string) => boolean`                                    | for `isDateDisabled`                                                  |
| `DateFormatter`            | class (`new DateFormatter(locale, options).format(date)`)                         | used by the caption                                                   |
| `CalendarDateTime`         | class (date plus time, no zone)                                                   | accepted by `placeholder` and `value` types (`DateValue` includes it) |
| `parseDateTime`            | `(value: string) => CalendarDateTime`                                             | parse an ISO string with a time part                                  |
| `startOfWeek`              | `(date, locale, firstDayOfWeek?) => DateValue`                                    | first day of the week, as the locale defines it                       |
| `isSameMonth`              | `(a: DateValue, b: DateValue) => boolean`                                         | compare year and month                                                |
| `add` / `subtract` / `set` | methods on `CalendarDate`, e.g. `date.add({ days: 7 })`, `date.set({ month: 8 })` | step through dates; they return new immutable objects                 |

## Recipes

### Controlled value, set today from code

```svelte
<script lang="ts">
  import { getLocalTimeZone, today, type DateValue } from '@internationalized/date';
  import * as Calendar from '#lib/components/ui/calendar/index.js';

  let value = $state<DateValue | undefined>();
</script>

<Calendar.Root type="single" bind:value color="white" selectedColor="blue" />
<button onclick={() => (value = today(getLocalTimeZone()))}>Today</button>
```

### Listen to changes instead of binding

```svelte
<Calendar.Root type="single" color="white" selectedColor="blue" onValueChange={(v) => console.log(v?.toString())} />
```

### Limit the range of selectable dates

```svelte
<script lang="ts">
  import { CalendarDate, isWeekend } from '@internationalized/date';
  import * as Calendar from '#lib/components/ui/calendar/index.js';
</script>

<Calendar.Root
  type="single"
  color="white"
  selectedColor="blue"
  minValue={new CalendarDate(2026, 1, 1)}
  maxValue={new CalendarDate(2026, 12, 31)}
  isDateDisabled={(d) => isWeekend(d, 'en-US')}
/>
```

`isDateUnavailable` marks dates that stay focusable and selectable but show `data-unavailable` (with a line-through in the registry styles).

### Dropdown navigation

```svelte
<Calendar.Root type="single" color="white" selectedColor="magenta" captionLayout="dropdown" />
```

`dropdown` shows month and year selects; `dropdown-months` and `dropdown-years` show one select plus the other value as text. Restrict the options with `months={[1, 2, 3, 4]}` or `years={[2025, 2026, 2027]}`.

### Two months at once

```svelte
<Calendar.Root type="single" color="white" selectedColor="blue" numberOfMonths={2} pagedNavigation />
```

### Custom day rendering

```svelte
<Calendar.Root type="single" color="white" selectedColor="blue">
  {#snippet day({ day, outsideMonth })}
    <span class={outsideMonth ? 'opacity-40' : ''}>{day.day}</span>
  {/snippet}
</Calendar.Root>
```

Replacing `Day` removes its selected/today background. See Pitfalls.

### Fixed six-week grid

```svelte
<Calendar.Root type="single" color="white" selectedColor="blue" fixedWeeks disableDaysOutsideMonth={false} />
```

Bits renders neighbouring-month days to fill six rows; `disableDaysOutsideMonth` stops them from being selected.

### Different locale and week start

```svelte
<Calendar.Root type="single" color="white" selectedColor="blue" locale="fr-FR" weekStartsOn={1} />
```

With the default `weekdayFormat="short"`, the wrapper slices weekday labels to `weekday.slice(0, 2)`, so locales whose short names are longer than two characters are cut. Use `weekdayFormat="narrow"` or `"long"` to show the labels Bits returns instead.

### Placeholder controls which month is shown when empty

```svelte
<script lang="ts">
  import { CalendarDate, type DateValue } from '@internationalized/date';
  import * as Calendar from '#lib/components/ui/calendar/index.js';

  let placeholder = $state<DateValue>(new CalendarDate(2026, 6, 1));
</script>

<Calendar.Root type="single" color="white" selectedColor="blue" bind:placeholder />
```

### Responsive width

```svelte
<div class="max-w-xs w-full">
  <Calendar.Root type="single" color="white" selectedColor="blue" class="w-full" />
</div>
```

Use `class` for layout only; the colors and border come from the registry.

### Value from a database string

```svelte
<script lang="ts">
  import { parseDate, type DateValue } from '@internationalized/date';
  import * as Calendar from '#lib/components/ui/calendar/index.js';

  // came from an API as ISO 8601
  const saved = '2026-08-03';
  let value = $state<DateValue | undefined>(parseDate(saved));
</script>

<Calendar.Root type="single" bind:value color="white" selectedColor="blue" />
```

`parseDate` turns a date-only ISO string into a `CalendarDate`. For a string with a time part, use `parseDateTime`, which returns a `CalendarDateTime`.

### Validation with minValue and maxValue

```svelte
<script lang="ts">
  import { getLocalTimeZone, today, type DateValue } from '@internationalized/date';
  import * as Calendar from '#lib/components/ui/calendar/index.js';

  const now = today(getLocalTimeZone());
  let value = $state<DateValue | undefined>(now.subtract({ days: 1 }));
</script>

<Calendar.Root
  type="single"
  bind:value
  color="white"
  selectedColor="blue"
  minValue={now}
  maxValue={now.add({ days: 30 })}
/>
```

A value outside `minValue`/`maxValue` makes the root invalid: Bits sets `data-invalid` on the root. Show the message yourself, for example with a `<p>` that reads `data-invalid` through CSS or your own state. The registry does not render an error text.

### Fully controlled value (function binding)

```svelte
<script lang="ts">
  import type { DateValue } from '@internationalized/date';
  import * as Calendar from '#lib/components/ui/calendar/index.js';

  let stored = $state<DateValue | undefined>();
  function getValue() {
    return stored;
  }
  function setValue(next: DateValue | undefined) {
    stored = next; // validate or reject here
  }
</script>

<Calendar.Root type="single" bind:value={getValue, setValue} color="white" selectedColor="blue" />
```

Bits documents function bindings for `value`.

### Dim days outside the month, keep selection

```svelte
<Calendar.Root type="single" color="white" selectedColor="blue" disableDaysOutsideMonth>
  {#snippet day({ day, outsideMonth })}
    <span class={outsideMonth ? 'opacity-40' : ''}>{day.day}</span>
  {/snippet}
</Calendar.Root>
```

`disableDaysOutsideMonth` makes those cells disabled (`data-disabled`), so they cannot be picked. A custom `day` snippet also drops the built-in selected and today styling (see Pitfalls).

## Styling and theming

- `color`: name from `$colors` (see `_shared.md`). Sets `data-color` on the root and `data-hover-color` on each day. The root uses `neoretro-clr` so it reads the theme variables.
- `selectedColor`: sets `data-active-color` on each day (selected and today backgrounds use `bg-clr-active` / `text-on-clr-active`) and the nav buttons and dropdown triggers.
- Shadow and border on the root: `neoretro-shadow rounded neoretro-border`.
- Sizing: `--cell-size` is `--spacing(10)` (2.5rem, 40px), or `--spacing(20)` (5rem) when `weekdayFormat="long"` so full weekday names fit. Override it only with `class` if you must, e.g. `class="[--cell-size:--spacing(12)]"` (layout only; it changes spacing, not color).
- Animations: none in the wrapper; transitions come from `buttonVariants` (`transition-all`) on nav buttons.
- Classes you may pass with `class`: layout (width, max-width, margin, padding of the root, gap). Do not pass `bg-*`, `border-*`, `shadow-*`, `rounded-*`. The wrapper's `in-data-[slot=card-content]:bg-transparent` and `in-data-[slot=popover-content]:bg-transparent` make the root transparent inside a card or popover.

## Accessibility and keyboard

- The grid is a table (`table`, `thead`, `tbody`, `tr`, `th`, `td`) from Bits, so screen readers announce it as a grid.
- `calendarLabel` (Bits prop, passed through) sets the hidden heading text. Bits builds it as `` `${calendarLabel} ${headingValue}` `` where `headingValue` is the visible month and year. Without it the heading has no label of its own; supply it (e.g. `calendarLabel="Start date"`).
- `headingLevel` (passed through) sets the heading level of that hidden heading; Bits default 2.
- Nav buttons are `button`s with the registry's `neoretro-focus` ring. Dropdowns use the registry `Select`, so their keyboard behavior is the `select` item's.
- Disabled days carry `data-disabled`; unavailable days carry `data-unavailable`. Both show visually (`neoretro-disable`, line-through).
- Keyboard on a focused day: Arrow Left/Right move focus one day, Arrow Up/Down move it 7 days (one week), Enter and Space select the focused day. Other keys (Home, End, PageUp, PageDown) are not handled by the grid's key handler, so they do nothing in the grid.
- The consumer must supply the `calendarLabel` and any visible label for the field.

## Pitfalls

- **`color` and `selectedColor` are required.** Neither has a default. Omitting either is a type error and the rendered colors are undefined.
- **Only `type="single"`.** The wrapper accepts only single selection; `type="multiple"` does not compile. Use the Bits `Calendar` directly for multiple dates.
- **`day` snippet replaces `Calendar.Day`.** The selected, today, hover and focus backgrounds are classes on `Day`. A custom `day` snippet renders only what you put in it; `data-selected` on the `Cell` is set, but nothing styles it. Style the snippet yourself or accept the loss.
- **Weekday labels depend on `weekdayFormat`.** Only when `weekdayFormat` is `'short'` (the default) is each label sliced to two characters, so "Monday" shows as "Mo" and labels in some locales are cut to meaningless pairs. `'long'` and `'narrow'` show the Bits label unchanged. Long labels can make the header columns uneven.
- **Wrapper defaults differ from Bits.** The wrapper defaults are `locale='en-US'` and `weekdayFormat='short'`. Bits defaults are `'en'` and `'narrow'`.
- **Parts that read context throw outside the registry root.** `Calendar.Day`, `PrevButton`, `NextButton`, `MonthSelect` and `YearSelect` read the root's context at render. Using them without the registry `Calendar.Root` above them crashes.
- **The wrapper owns the grid; `children` cannot be passed.** `Calendar.Root` removes `children` and `child` from its props type (`WithoutChildrenOrChild`) and renders its own tree. The Bits "Custom Composition" pattern (`{#snippet children({ months, weekdays })}` with your own `Calendar.Header`, `Calendar.Grid`, and so on) therefore cannot be used with this wrapper. To lay out the parts yourself, import Bits `Calendar` from `bits-ui` directly.
- **`disableDaysOutsideMonth` only blocks selection.** The outside-month days still render; the wrapper passes `outsideMonth` to a custom `day` snippet so you can dim them (see Recipes).
- **Dropdown caption updates the placeholder, not the value.** Changing the month or year in the dropdown moves the view (placeholder), not the selected date. This is intended, but users may expect the value to change.
- **`@internationalized/date` is needed at runtime.** The wrapper imports it, and consumers use `DateValue` from it.
- **Index exports.** The index exports `Root` and the alias `Calendar`; no types or helpers.

## Playground spec

```json
{
  "component": "calendar",
  "events": [
    { "name": "onValueChange", "part": "Calendar.Root", "signature": "(value: DateValue | undefined) => void" },
    { "name": "onPlaceholderChange", "part": "Calendar.Root", "signature": "(value: DateValue) => void" }
  ],
  "parts": [
    {
      "part": "Calendar.Root",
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
          "description": "Selected and today color, and nav/dropdown color. Required."
        },
        {
          "name": "value",
          "type": "DateValue",
          "control": "date",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Selected date (bind:value)."
        },
        {
          "name": "placeholder",
          "type": "DateValue",
          "control": "date",
          "default": null,
          "required": false,
          "bindable": true,
          "description": "Month shown when no value is selected. Bits default: today."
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
          "description": "Selected date cannot be cleared by clicking it again. Bits default false."
        },
        {
          "name": "initialFocus",
          "type": "boolean",
          "control": "boolean",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Focus the selected or today day on mount. Bits default false."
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
          "name": "headingLevel",
          "type": "1 | 2 | 3 | 4 | 5 | 6",
          "control": "number",
          "min": 1,
          "max": 6,
          "step": 1,
          "default": 2,
          "required": false,
          "bindable": false,
          "description": "Heading level of the hidden label. Bits default 2."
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
          "type": "(value: DateValue | undefined) => void",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Callback on selection change. Not editable in playground."
        }
      ]
    }
  ],
  "presets": [
    { "name": "default", "props": { "Calendar.Root": { "color": "white", "selectedColor": "blue" } } },
    {
      "name": "dropdown",
      "props": { "Calendar.Root": { "color": "white", "selectedColor": "magenta", "captionLayout": "dropdown" } }
    }
  ],
  "slots": []
}
```
