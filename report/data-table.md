---
name: data-table
title: Data Table
type: ui
category: data
import: "#lib/components/ui/data-table/index.js"
source: src/lib/registry/ui/data-table/
underlying: [@tanstack/svelte-table@9.3.8 createTable, FlexRender, renderComponent, renderSnippet]
---

# Data Table

## Overview

The `data-table` registry item ships no visual component. It ships one file, `data-table/index.ts`,
that re-exports four helpers from `@tanstack/svelte-table` v9: `createTable`, `FlexRender`,
`renderComponent` and `renderSnippet`. Everything you see (table, header, rows, paging) comes from the
`table`, `pagination` and `button` items, which you compose yourself.

Use it when a table needs sorting, filtering, row selection, column visibility or pagination with
TanStack Table's state model. Use `table` alone for static rows. Use `pagination` alone when the rows
are already sliced by the server.

## Install

`bun x shadcn-svelte@latest add data-table table pagination button`

Registry dependencies: none. Add `table`, `pagination` and
`button` yourself. npm dependency: `@tanstack/svelte-table@^9.3.8`
(listed under `devDependencies` in `registry.json`).

## Quick start

```svelte
<script lang="ts">
  import {
    createColumnHelper,
    createPaginatedRowModel,
    createSortedRowModel,
    rowPaginationFeature,
    rowSortingFeature,
    tableFeatures,
  } from '@tanstack/svelte-table';
  import * as DataTable from '#lib/components/ui/data-table/index.js';
  import * as Table from '#lib/components/ui/table/index.js';

  type Person = { id: string; name: string; amount: number };

  const features = tableFeatures({
    rowSortingFeature,
    rowPaginationFeature,
    sortedRowModel: createSortedRowModel(),
    paginatedRowModel: createPaginatedRowModel(),
  });

  const columnHelper = createColumnHelper<typeof features, Person>();
  const columns = columnHelper.columns([
    columnHelper.accessor('name', { header: 'Name' }),
    columnHelper.accessor('amount', { header: 'Amount' }),
  ]);

  const people: Person[] = [
    { id: '1', name: 'Abe', amount: 316 },
    { id: '2', name: 'Barney', amount: 242 },
  ];

  const table = DataTable.createTable({
    features,
    columns,
    get data() {
      return people;
    },
    getRowId: (row) => row.id,
    initialState: { pagination: { pageIndex: 0, pageSize: 10 } },
  });
</script>

<Table.Root headerColor="blue" rowColor="white">
  <Table.Header>
    {#each table.getHeaderGroups() as headerGroup (headerGroup.id)}
      <Table.Row>
        {#each headerGroup.headers as header (header.id)}
          <Table.Head>
            {#if !header.isPlaceholder}
              <DataTable.FlexRender {header} />
            {/if}
          </Table.Head>
        {/each}
      </Table.Row>
    {/each}
  </Table.Header>
  <Table.Body>
    {#each table.getRowModel().rows as row (row.id)}
      <Table.Row>
        {#each row.getVisibleCells() as cell (cell.id)}
          <Table.Cell>
            <DataTable.FlexRender {cell} />
          </Table.Cell>
        {/each}
      </Table.Row>
    {:else}
      <Table.Row>
        <Table.Cell colspan={columns.length} class="h-24 text-center">No results.</Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>
```

Sorting, filtering, selection and paging controls are in the Recipes section.

## Anatomy

| Export            | Kind             | Renders                                   | Required?                                                        |
| ----------------- | ---------------- | ----------------------------------------- | ---------------------------------------------------------------- |
| `createTable`     | function         | nothing (returns a table instance)        | yes (`features`, `columns`, `data`)                              |
| `FlexRender`      | Svelte component | the cell, header or footer content        | yes, one of `cell`, `header`, `footer`, or `content` + `context` |
| `renderComponent` | function         | a `RenderComponentConfig` for column defs | used inside column defs                                          |
| `renderSnippet`   | function         | a `RenderSnippetConfig` for column defs   | used inside column defs                                          |

The index re-exports exactly these four names from `@tanstack/svelte-table`.
Nothing else is exported and no types are re-exported (import types from `@tanstack/svelte-table`).

## Neo-Retro API

### createTable

Signature:

`createTable<TFeatures extends TableFeatures, TData extends RowData>(tableOptions: TableOptions<TFeatures, TData>): SvelteTable<TFeatures, TData>`

- Returns `SvelteTable`, which is `Table<TFeatures, TData>` from `@tanstack/table-core`.
- Call it during component initialization. It registers a `$effect.pre` that syncs options.
- The core reactivity feature is merged in automatically (`svelteReactivity()`).
- Options: see the Underlying API section.

### FlexRender

Props (one object shape only):

| Prop      | Type                           | Notes                                                                                                           |
| --------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `cell`    | `Cell`                         | From `row.getVisibleCells()`. Uses `aggregatedCell` when aggregated; renders nothing for grouping placeholders. |
| `header`  | `Header`                       | From `headerGroup.headers`.                                                                                     |
| `footer`  | `Header`                       | From a footer group, passed as `footer={header}`.                                                               |
| `content` | `ColumnDefTemplate`            | Lower-level form, used with `context`.                                                                          |
| `context` | `CellContext \| HeaderContext` | Lower-level form, `cell.getContext()` or `header.getContext()`.                                                 |

Rendering rules: string content is printed as text; a `renderComponent` result mounts its component
with its props; a `renderSnippet` result calls the snippet with its params; any other non-undefined
value is printed as is.

No data attributes and no classes are added. Styling comes from the `Table.*` parts you wrap it with.

### renderComponent

`renderComponent<TComponent extends Component<any>, TProps extends ComponentProps<TComponent>>(component: TComponent, props?: TProps): RenderComponentConfig<TComponent>`

Use it in a column's `cell` or `header` to render a Svelte component with props.

### renderSnippet

`renderSnippet<TProps>(snippet: Snippet<[TProps]>, params?: TProps): RenderSnippetConfig<TProps>`

The snippet must accept exactly one parameter object.

## Underlying API (@tanstack/svelte-table 9.3.8)

The wrapper re-exports four names from `@tanstack/svelte-table`: `createTable`, `FlexRender`, `renderComponent`
and `renderSnippet`. It does not re-export the rest of the package. `@tanstack/svelte-table` itself re-exports all of
`@tanstack/table-core` (feature objects, `tableFeatures`, row-model factories, `createTableState`,
`createTableHook`, the `App*` helper types). Import those from `@tanstack/svelte-table` directly; the
`#lib/components/ui/data-table/index.js` path does not provide them. The sections below cover the TanStack surface a
consumer needs.

### tableFeatures and feature registration

`tableFeatures({ ...features, ...rowModelSlots, ...registries })` returns the features object that
`createTable` needs. Slot-to-feature pairs are enforced by types, e.g.
`expandedRowModel` needs `rowExpandingFeature`, `facetedRowModel` needs `columnFacetingFeature`,
`groupedRowModel` needs `columnGroupingFeature`.

Stock feature objects (`features/`):

| Feature           | Import name               |
| ----------------- | ------------------------- |
| Cell selection    | `cellSelectionFeature`    |
| Cell spanning     | `cellSpanningFeature`     |
| Column faceting   | `columnFacetingFeature`   |
| Column filtering  | `columnFilteringFeature`  |
| Column grouping   | `columnGroupingFeature`   |
| Column ordering   | `columnOrderingFeature`   |
| Column pinning    | `columnPinningFeature`    |
| Column resizing   | `columnResizingFeature`   |
| Column sizing     | `columnSizingFeature`     |
| Column visibility | `columnVisibilityFeature` |
| Global filtering  | `globalFilteringFeature`  |
| Row aggregation   | `rowAggregationFeature`   |
| Row expanding     | `rowExpandingFeature`     |
| Row pagination    | `rowPaginationFeature`    |
| Row pinning       | `rowPinningFeature`       |
| Row selection     | `rowSelectionFeature`     |
| Row sorting       | `rowSortingFeature`       |

Also exported: `stockFeatures` (all of the above keyed by name), `coreFeatures` (`coreCellsFeature`,
`coreColumnsFeature`, `coreHeadersFeature`, `coreRowModelsFeature`, `coreRowsFeature`,
`coreTablesFeature`; added automatically).

Row-model slots (factories, each returns `(table) => () => RowModel`):

| Slot key in `tableFeatures` | Factory                       |
| --------------------------- | ----------------------------- |
| `coreRowModel`              | `createCoreRowModel()`        |
| `filteredRowModel`          | `createFilteredRowModel()`    |
| `sortedRowModel`            | `createSortedRowModel()`      |
| `paginatedRowModel`         | `createPaginatedRowModel()`   |
| `groupedRowModel`           | `createGroupedRowModel()`     |
| `expandedRowModel`          | `createExpandedRowModel()`    |
| `facetedRowModel`           | `createFacetedRowModel()`     |
| `facetedMinMaxValues`       | `createFacetedMinMaxValues()` |
| `facetedUniqueValues`       | `createFacetedUniqueValues()` |

Function registries: `filterFns` (built-ins `filterFn_equals`, `filterFn_equalsString`,
`filterFn_includesString`, `filterFn_arrIncludes`, `filterFn_between`, `filterFn_inNumberRange`, ...),
`sortFns` (`sortFn_alphanumeric`, `sortFn_text`, `sortFn_basic`, `sortFn_datetime`, case-sensitive
variants), `aggregationFns` (`aggregationFn_sum`, `aggregationFn_count`, ...). Type-only slots:
`tableMeta`, `columnMeta`, `filterMeta`.

### createTable options (`TableOptions`)

Core options:

- `features` (required), `data` (required, `ReadonlyArray<TData>`), `columns` (required),
  `defaultColumn`, `getRowId(row, index, parent?)`, `getSubRows(row, index)`, `initialState`,
  `state` (controlled, partial), `atoms` (external atoms), `autoResetAll`, `key`, `mergeOptions`,
  `meta`, `renderFallbackValue` (cell fallback when value is empty).
- `debugAll`, `debugTable`, `debugColumns`, `debugRows`, `debugHeaders`, `debugCells`, `debugCache`,
  and one `debug<Feature>` flag per feature.

Per feature (only available when the feature is in `tableFeatures`):

- Row pagination: `autoResetPageIndex`, `manualPagination`, `onPaginationChange`, `pageCount`, `rowCount`.
  State: `pagination: { pageIndex, pageSize }`. Default state is `{ pageIndex: 0, pageSize: 10 }`
  .
- Row sorting defaults: `autoResetSorting: false`, `isMultiSortEvent` is `e.shiftKey`, sort removal is allowed unless
  `enableSortingRemoval` is `false`.
- Row sorting: `autoResetSorting`, `enableMultiRemove`, `enableMultiSort`, `enableSorting`,
  `enableSortingRemoval`, `isMultiSortEvent`, `manualSorting`, `maxMultiSortColCount`,
  `onSortingChange`, `sortDescFirst`. State: `sorting: ColumnSort[]` (`{ id, desc }`).
- Column filtering: `enableColumnFilters`, `enableFilters`, `filterFromLeafRows`, `manualFiltering`,
  `maxLeafRowFilterDepth`, `onColumnFiltersChange`. State: `columnFilters: { id, value }[]`.
- Global filtering: `enableGlobalFilter`, `getColumnCanGlobalFilter`, `globalFilterFn`,
  `onGlobalFilterChange`. State: `globalFilter: any`.
- Row selection: `enableRowSelection` (boolean or `(row) => boolean`), `enableMultiRowSelection`,
  `enableRowRangeSelection`, `enableSubRowSelection`, `isRowRangeSelectionEvent`,
  `onRowSelectionChange`. State: `rowSelection: Record<string, true>`.
- Column visibility: `enableHiding`, `onColumnVisibilityChange`. State: `columnVisibility: Record<string, boolean>`.
- Column sizing: `onColumnSizingChange`. State: `columnSizing: Record<string, number>`. Column defaults are
  `size: 150`, `minSize: 20`, `maxSize: Number.MAX_SAFE_INTEGER`.
- Column resizing: `columnResizeMode` (`'onChange' | 'onEnd'`, default `'onEnd'`), `columnResizeDirection`
  (`'ltr' | 'rtl'`), `enableColumnResizing`, `onColumnResizingChange`.
- Column pinning: `enableColumnPinning`, `onColumnPinningChange`. State: `{ start: string[], end: string[] }`.
- Column ordering: `onColumnOrderChange`. State: `columnOrder: string[]`.
- Column grouping: `enableGrouping`, `groupedColumnMode` (`false | 'reorder' | 'remove'`, default `'reorder'`),
  `manualGrouping`, `onGroupingChange`. State: `grouping: string[]`.
- Row expanding: `autoResetExpanded`, `enableExpanding`, `getIsRowExpanded`, `getRowCanExpand`,
  `manualExpanding`, `onExpandedChange`, `paginateExpandedRows`. State: `expanded: true | Record<string, boolean>`.
- Row pinning: `enableRowPinning`, `keepPinnedRows`, `onRowPinningChange`. State: `{ top, bottom }`.
- Cell selection: `autoResetCellSelection`, `enableCellSelection`, `enableCellRangeSelection`,
  `enableMultiCellRangeSelection`, `enableCellSelectionDrag`, `isCellRangeSelectionEvent`,
  `isMultiCellRangeSelectionEvent`, `onCellSelectionChange`.
- Row selection defaults: `enableRowSelection`, `enableMultiRowSelection`, `enableRowRangeSelection` and
  `enableSubRowSelection` are all `true`.
- Cell selection defaults: `enableCellSelection` and `enableCellSelectionDrag` are `true`.
- Row aggregation, column faceting, cell spanning: options exist.

### Table API (instance methods and atoms)

Core: `reset()`, `setOptions(updater)`, `options`, `initialState`, `atoms` (per-slice `get()`), `baseAtoms`,
`store` (full state `get()`).

Headers and columns: `getHeaderGroups()`, `getFooterGroups()`, `getFlatHeaders()`, `getLeafHeaders()`,
`getAllColumns()`, `getAllFlatColumns()`, `getAllLeafColumns()`, `getAllLeafColumnsById()`,
`getAllFlatColumnsById()`, `getColumn(id)`, `getDefaultColumnDef()`.

Rows: `getRowModel()`, `getCoreRowModel()`, `getRow(id, searchAll?)`, `getRowId(...)`,
`getRowsInDisplayOrder()`, `getMaxSubRowDepth()`.

Pagination: `setPageIndex(updater)`, `setPageSize(updater)`, `setPagination(updater)`, `nextPage()`,
`previousPage()`, `firstPage()`, `lastPage()`, `getCanNextPage()`, `getCanPreviousPage()`,
`getCanLastPage()`, `getPageCount()`, `getRowCount()`, `getPageOptions()`, `resetPageIndex(defaultState?)`,
`resetPageSize(defaultState?)`, `resetPagination(defaultState?)`, `autoResetPageIndex()`,
`getPaginatedRowModel()`, `getPrePaginatedRowModel()`.

Sorting: `setSorting(updater)`, `resetSorting(defaultState?)`, `autoResetSorting()`,
`getSortedRowModel()`, `getPreSortedRowModel()`.

Filtering: `setColumnFilters(updater)`, `resetColumnFilters(defaultState?)`, `setGlobalFilter(updater)`,
`resetGlobalFilter(defaultState?)`, `getFilteredRowModel()`, `getPreFilteredRowModel()`,
`getGlobalFilterFn()`, `getGlobalAutoFilterFn()`.

Selection: `setRowSelection(updater)`, `resetRowSelection(defaultState?)`, `toggleAllRowsSelected(value?, opts?)`,
`toggleAllPageRowsSelected(value?, opts?)`, `getSelectedRowModel()`, `getSelectedRowIds()`,
`getIsAllRowsSelected()`, `getIsAllPageRowsSelected()`, `getIsSomeRowsSelected()`,
`getIsSomePageRowsSelected()`, `getToggleAllPageRowsSelectedHandler()`, `getToggleAllRowsSelectedHandler()`.

Visibility: `setColumnVisibility(updater)`, `resetColumnVisibility(defaultState?)`,
`toggleAllColumnsVisible(value?)`, `getVisibleLeafColumns()`, `getVisibleFlatColumns()`,
`getIsAllColumnsVisible()`, `getIsSomeColumnsVisible()`, `getToggleAllColumnsVisibilityHandler()`.

Other features add their own `set*`, `reset*`, `get*RowModel` and handler methods (sizing, pinning,
ordering, resizing, grouping, expanding, pinning rows, cell selection, faceting).

### Feature methods not listed above (table-core 9.3.8 types)

These names exist in the table-core 9.3.8 types. Most are table, row, column or header methods (`get…`, `set…`, `reset…`, `toggle…`, `can…`, `is…`); the
worker and atom names are advanced helpers. Check the owning feature's types for the signature before use.

- Row models: `getExpandedRowModel`, `getGroupedRowModel`, `getFacetedRowModel`, `getFacetedMinMaxValues`,
  `getFacetedUniqueValues`, `getGlobalFacetedRowModel`, `getGlobalFacetedMinMaxValues`, `getGlobalFacetedUniqueValues`,
  `getFilteredSelectedRowModel`, `getGroupedSelectedRowModel`, `getPreExpandedRowModel`, `getPreGroupedRowModel`,
  `getPreSelectedRowModel`.
- Pinning: `setColumnPinning`, `resetColumnPinning`, `setRowPinning`, `resetRowPinning`, `getPinnedLeafColumns`,
  `getPinnedVisibleLeafColumns`, `getIsSomeColumnsPinned`, `getIsSomeRowsPinned`, `getPinnedIndex`, `getTopRows`,
  `getCenterRows`, `getBottomRows`, `getCanPin`; regions `getStart*`, `getCenter*`, `getEnd*` for headers, footers,
  leaf columns, visible cells and visible leaf columns; `getStartTotalSize`, `getCenterTotalSize`, `getEndTotalSize`.
- Sizing and resizing: `setColumnSizing`, `resetColumnSizing`, `resetSize`, `resetHeaderSizeInfo`, `getTotalSize`,
  `getResizeHandler`, `getIsResizing`, `getCanResize`, `isResizingColumn`, `setColumnResizing`.
- Ordering: `setColumnOrder`, `resetColumnOrder`, `getOrderColumnsFn`, `getDefaultColumnOrderState`.
- Grouping: `setGrouping`, `resetGrouping`, `toggleGrouping`, `getToggleGroupingHandler`, `getGroupedIndex`,
  `getCanGroup`, `getDefaultGroupingState`.
- Expanding: `setExpanded`, `resetExpanded`, `toggleAllRowsExpanded`, `getToggleExpandedHandler`,
  `getToggleAllRowsExpandedHandler`, `getIsAllRowsExpanded`, `getIsSomeRowsExpanded`, `getIsAllParentsExpanded`,
  `getExpandedDepth`, `getCanSomeRowsExpand`, `getDefaultExpandedState`.
- Selection: `selectChildren`, `getIsAllSubRowsSelected`, `getCanSelectSubRows`, `getCanMultiSelect`, `isRowSelected`,
  `isSubRowSelected`, `getDefaultRowSelectionState`.
- Sorting helpers: `getNextSortingOrder`, `getFirstSortDir`, `getAutoSortDir`, `getAutoSortFn`, `getSortFn`,
  `getSortIndex`, `getCanMultiSort`, `getDefaultSortingState`, `getDefaultColumnFiltersState`.
- Filtering helpers: `getAutoFilterFn`, `getFilterFn`, `getCanGlobalFilter`, `getDefaultColumnVisibilityState`.
- Aggregation: `getAggregationFns`, `getAggregationValue`, `getAutoAggregationFn`, `manualAggregation`.
- Cell selection and spanning: `setCellSelection`, `resetCellSelection`, `selectCellRange`, `selectAllCells`,
  `setFocusedCell`, `getFocusedCell`, `getIsFocused`, `getSelectedCellIds`, `getSelectedCellCount`,
  `getSelectedCellRangesData`, `getCellSelectionBounds`, `getCellSelectionRowIds`, `getCellSelectionColumnIds`,
  `getSelectionStartHandler`, `getSelectionExtendHandler`, `getSelectionEdges`, `getRowSpan`, `getColSpan`,
  `getIsCovered`, `getCellSpanIndex`, `enableCellSpanning`, `getDefaultCellSelectionState`.
- Visibility handlers: `getToggleVisibilityHandler`, `getAllCellsByColumnId`, `getVisibleCellsByColumnId`.
- Initial and default state helpers: `getInitialState`, `getInitialTableState`, `getDefaultTableOptions`,
  `getDefaultPaginationState`, `getDefaultColumnPinningState`, `getDefaultColumnResizingState`,
  `getDefaultColumnSizingState`, `getDefaultColumnSizingColumnDef`, `setStateSlice`, `resetTableInstanceData`.
- Workers and atoms (advanced): `createWorker`, `createWorkerRowModel`, `createTableWorker`,
  `getTableWorkerBridge`, `createAtom`, `createReadonlyAtom`, `createWritableAtom`, `createOptionsStore`.

### Row, Cell, Column, Header

- Row: `id`, `index`, `original`, `depth`, `subRows`, `parentId`, `getValue(columnId)`,
  `renderValue(columnId)`, `getVisibleCells()`, `getAllCells()`, `getLeafRows()`, `getParentRow()`,
  `getParentRows()`, `getUniqueValues(columnId)`, `getIsSelected()`, `getCanSelect()`,
  `getIsSomeSelected()`, `toggleSelected(value?, opts?)`, `getToggleSelectedHandler(opts?)`,
  `getIsExpanded()`, `toggleExpanded(expanded?)`, `getCanExpand()`, `getIsPinned()`, `pin(...)`.
- Cell: `id`, `row`, `column`, `table`, `getValue()`, `renderValue()`, `getContext()` (for `FlexRender`
  and column defs), `getIsPlaceholder()`, `getIsAggregated()`, `getIsGrouped()`.
- Column: `id`, `columnDef`, `depth`, `parent`, `columns`, `accessorFn`, `getFlatColumns()`,
  `getLeafColumns()`, `getIsVisible()`, `toggleVisibility(value?)`, `getCanHide()`, `getCanSort()`,
  `getIsSorted()`, `getToggleSortingHandler()`, `toggleSorting(desc?, isMulti?)`, `clearSorting()`,
  `getFilterValue()`, `setFilterValue(updater)`, `getCanFilter()`, `getIsFiltered()`, `getSize()`.
- Header: `id`, `index`, `column`, `colSpan`, `rowSpan`, `depth`, `headerGroup`, `isPlaceholder`,
  `subHeaders`, `placeholderId`, `getContext()`, `getLeafHeaders()`.

### Column definitions

`columnHelper` (from `createColumnHelper<typeof features, TData>()`): `accessor(key | fn, def)`,
`display(def)`, `group(def)`, `columns([...])`.

Column def keys (core): `id`, `header` (string or template), `accessorKey` or `accessorFn`, `cell`,
`footer`, `columns` (group), `meta`, `getUniqueValues`.

Feature keys (only when the feature is in `tableFeatures`): `enableSorting`, `sortFn`, `sortDescFirst`,
`sortUndefined`, `invertSorting`, `enableMultiSort`, `enableColumnFilter`, `filterFn`,
`enableGlobalFilter`, `enableHiding`, `size`, `minSize`, `maxSize`, `enableResizing`, `enablePinning`,
`enableGrouping`, `getGroupingValue`, `enableCellSelection`.

Templates: `cell`, `header` and `footer` accept a string, or a function `(context) => value` that
returns a `renderComponent(...)`, a `renderSnippet(...)`, or a plain value.

### FlexRender, renderComponent, renderSnippet

As described in the Neo-Retro API section.

### Atoms and reactivity

`table.atoms.<slice>.get()` and `table.store.get()` participate in Svelte dependency tracking when read in
templates, `$derived`, or `$effect`. The adapter syncs options in
`$effect.pre`, so reactive option getters (such as `get data()`) are applied before DOM reads.

## Recipes

- **Sortable header.** Use the column's toggle handler on a button inside the head:
  `<button onclick={header.column.getToggleSortingHandler()}><DataTable.FlexRender {header} /></button>`
  Show the direction from `header.column.getIsSorted()`.
- **Global search.** `<input value={table.atoms.globalFilter.get() || ''} oninput={(e) => table.setGlobalFilter(e.currentTarget.value)} />`.
- **Column filter from a select.** `table.getColumn('status')?.setFilterValue(value)` with
  `columnHelper.accessor('status', { filterFn: filterFn_equalsString })`; clear with `setFilterValue(undefined)`.
- **Row selection.** Add a `display` column whose `header` is a checkbox bound to
  `table.getIsAllPageRowsSelected()` and whose `cell` is a checkbox bound to `row.getIsSelected()`. Read
  selected rows with `table.getSelectedRowModel().flatRows`.
- **Paging with the Pagination item.** Read counts from the table and bind the page:
  `<Pagination.Root count={table.getFilteredRowModel().rows.length} perPage={table.atoms.pagination.get().pageSize} bind:page={pageWrapper.current}>`,
  where `pageWrapper` is a `$state` object with a getter returning `pageIndex + 1` and a setter calling
  `table.setPageIndex(value - 1)`.
- **Page size.** `table.setPageSize(n)`; reset to the first page after a filter with `table.setPageIndex(0)`.
- **Column visibility toggles.** `table.getAllLeafColumns()` and `col.toggleVisibility(!!checked)`.
- **Custom cell component.** `cell: (info) => renderComponent(StatusBadge, { status: info.getValue() })`.
- **Snippet cell.** `cell: (info) => renderSnippet(nameCell, { name: info.getValue() })`, where `nameCell`
  is a snippet with one parameter.
- **Reset everything.** `resetGlobalFilter()`, `resetColumnFilters()`, `resetSorting()`,
  `resetRowSelection()`, `setPageIndex(0)`.
- **Batch action.** `table.getSelectedRowModel().flatRows.map((r) => r.original.id)`, then update the
  data array and call `resetRowSelection()`.

- **Server-side paging and sorting.** Set `manualPagination: true` and `manualSorting: true`, set `rowCount` or
  `pageCount` from the server response, and handle `onPaginationChange` / `onSortingChange` by fetching. Keep
  `state` controlled (see the next recipe) so the UI and the request agree.
- **Controlled state.** Pass `state: { get sorting() { return sorting; }, ... }` and `onSortingChange: (u) => { sorting = typeof u === 'function' ? u(sorting) : u; }`.
  The same pattern works for every `on*Change` option. `initialState` sets starting values without control.
- **Expanding rows.** `enableExpanding: true` (with `getSubRows` in the data), then a toggle button in a cell:
  `onclick={row.getToggleExpandedHandler()}`. `table.setExpanded(true)` expands all.
- **Grouping.** Set `enableGrouping: true`, then `table.setGrouping(['status'])` or
  `column.toggleGrouping()`. Use `groupedColumnMode: 'remove'` to hide grouped columns.
- **Column pinning.** `enableColumnPinning: true` and `column.pin('left')`, or `table.setColumnPinning({ left: ['select'] })`.
  Read pinned columns with `table.getStartLeafColumns()`, `table.getPinnedLeafColumns()` (see the feature method list).
- **Row pinning.** `enableRowPinning: true` and `row.pin('top')`; `table.setRowPinning({ top: [id] })` for several rows.
  Use `keepPinnedRows` to decide whether pinned rows stay in the body.
- **Column sizing and resizing.** `enableColumnResizing: true` (default mode `onEnd`). Render a handle with
  `onmousedown={header.getResizeHandler()}` and a width from `header.getSize()`. `table.setColumnSizing({ name: 240 })`
  sets a width. `columnResizeMode: 'onChange'` updates while dragging.
- **Column order.** `table.setColumnOrder(['name', 'status', 'select'])`, or drag handlers from the TanStack
  column-ordering guide. `resetColumnOrder()` restores the defaults.
- **Column visibility toggle all.** `table.toggleAllColumnsVisible(true)`.
- **Cell selection and spanning.** `enableCellSelection: true`, and `cell` spanning with `getRowSpan()` / `getColSpan()`
  in the cell render. The selection handlers are the
  `getSelectionStartHandler` / `getSelectionExtendHandler` methods above.
- **Virtualization.** Not covered by this item. TanStack pairs the table with a separate virtualizer.
- **Faceting and fuzzy filtering.** `columnFacetingFeature` provides `getFacetedUniqueValues()` and
  `getFacetedMinMaxValues()` for filter UIs; fuzzy filter and sort helpers are not present in table-core 9.3.8, so do not use them with this version.

## Styling and theming

- All colors and borders come from `Table.*` and `Pagination.*`. `FlexRender` adds no classes.
- Column-specific layout goes through `columnDef` cell/header templates wrapping elements that carry `class`.
- Use `Table.Head`/`Table.Cell` `class` props for width (`w-12`), alignment and padding.
- Badges, buttons and checkboxes inside cells keep their own `color` props.

## Accessibility and keyboard

- Sort controls must be real `<button>`s. Add an `aria-sort` on the `Table.Head`
  if you want screen readers to hear the sort state; the wrapper does not set it.
- Selection checkboxes need an accessible name (for example `aria-label="Select row"`).
- Pagination inherits `role="navigation"` and its label from `Pagination.Root`; the root is a `div`, not a `nav`.
- The table itself gives standard table semantics only when you use `Table.*` parts.

## Pitfalls

- **Installing only `data-table` is not enough.** The item has no registry dependencies,
  but the full example imports `table`, `pagination`, `button`, `badge`, `card`, `checkbox`,
  `dropdown-menu`, `input-group` and `select`, plus `@lucide/svelte` icons. Installing only `data-table` gives you `index.ts` and
  nothing to render it with.
- **Install target.** The CLI writes the file to `data-table/index.ts`.
- **Call `createTable` at init.** It registers a `$effect.pre`. Calling it from
  a plain module function, outside a component, is not supported by the adapter.
- **Pass data as a getter.** Use `get data() { return data; }` so option sync sees new arrays.
- **Read reactive state through atoms.** `table.getRowModel()` is fine inside `{#each}`, but read
  pagination and selection values with `table.atoms.<slice>.get()` inside `$derived`/templates.
- **Pagination count.** Pass the filtered row count (`getFilteredRowModel().rows.length`), not the full
  data length, or paging controls go out of sync with filters.
- **FlexRender shape.** Pass exactly one of `cell`, `header`, `footer`, or `content` + `context`
  . Lowercase `flexRender` does not exist in v9; `<FlexRender />` is the
  component (TanStack Svelte migration guide).
- **Placeholders.** Check `header.isPlaceholder` before rendering a header unless spanning headers are
  intentional (TanStack FlexRender guide).
- **Slot-feature pairs are type-checked.** Adding a row-model slot without its feature is a type error
  ; the feature must be in the object passed to `tableFeatures`.
- **Default page size.** Pagination starts at `pageSize: 10`.
  Set `initialState.pagination`
  explicitly to be safe.
- **Only four names come through the wrapper.** `createTableHook`, `createTableState`, `tableFeatures`, the
  feature objects and the row-model factories are not re-exported by `#lib/components/ui/data-table/index.js`.
  Import them from `@tanstack/svelte-table`, which is a registry devDependency.
- **Deviation from shadcn-svelte.** shadcn-svelte's data-table is a copy-paste recipe built on
  `@tanstack/table-core` with `flexRender`; this item is a re-export of the v9 Svelte adapter.

## Playground spec

```json
{
  "component": "data-table",
  "events": [],
  "parts": [
    {
      "part": "FlexRender",
      "props": [
        {
          "name": "content",
          "type": "ColumnDefTemplate",
          "control": "text",
          "options": null,
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Plain text content rendered directly. Use cell, header or footer for table objects."
        }
      ]
    },
    {
      "part": "createTable",
      "props": [
        {
          "name": "initialState",
          "type": "Partial<TableState>",
          "control": "json",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Initial state, for example pagination pageIndex and pageSize."
        },
        {
          "name": "getRowId",
          "type": "(row, index, parent?) => string",
          "control": "none",
          "default": null,
          "required": false,
          "bindable": false,
          "description": "Stable row id function."
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "default",
      "props": {
        "FlexRender": { "content": "Row value" },
        "createTable": { "initialState": { "pagination": { "pageIndex": 0, "pageSize": 10 } } }
      }
    }
  ],
  "slots": []
}
```
