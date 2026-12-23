# Component Usage Guide

Read the [design system](DESIGN_SYSTEM.md) for styling and [architecture](ARCHITECTURE.md) for logic placement. The examples below use existing APIs; illustrative text in new features still needs EN/ID dictionary entries when the feature is translated.

## Choosing a component

| Need | Components |
| --- | --- |
| Actions, basic inputs, status | `BaseButton`, `BaseInput`, `BaseTextarea`, `BaseBadge`. |
| Selection and settings | `BaseSelect`, `BaseCheckbox`, `BaseRadioGroup`, `BaseSwitch`. |
| Dates, ranges, times | `BaseDatePicker`, `BaseDateRangePicker`, `BaseTimePicker`. |
| Containers and content navigation | `BaseCard`, `BaseTabs`, `BaseAccordion`, `StatCard`. |
| Help and messages | `BaseTooltip`, `BaseAlert`, `BaseEmptyState`, toasts through `useToast`. |
| Action menus | `BaseDropdown`; use `BasePopover` for more flexible interactive content. |
| Dialogs or side panels | `BaseModal`, `BaseDrawer`; global confirmation through `useConfirm`. |
| Tables and pagination | `DataTable`; `BasePagination` when pagination is managed outside the table. |
| Multi-step forms | `FormWizard`. |
| Files, HTML, images | `BaseFileUpload`, `RichTextEditor`, `ImageLightbox`. |
| Workspace data | `KanbanBoard`, `GanttChart`, `CalendarView`, `TreeView`. |
| Avatars and indicators | `BaseAvatar`, `AvatarGroup`, `BaseProgress`, `BaseRangeSlider`, `BaseSkeleton`, `BaseSpinner`, `BaseOtpInput`, `BaseTagInput`, `BaseTimeline`. |

See `KitchenSinkPage.vue` (`/trial`), `FormElementsPage.vue`, and `UiComponentsPage.vue` for actual compositions. Read component `defineProps`, `defineEmits`, slots, and types before using options not documented here.

## Imports and basic contracts

```ts
import { BaseButton, BaseInput, BaseTooltip } from '@/components/atoms'
import { BaseCard, BaseModal, BaseSelect } from '@/components/molecules'
import { DataTable, type TableColumn } from '@/components/organisms'
import { useForm, rules, useToast } from '@/composables'
```

- `BaseButton`: variants `primary | secondary | outline | ghost | danger | success`; sizes `xs | sm | md | lg`; props `type`, `disabled`, `loading`, `block`, `rounded`. Slots: `icon-left`, default, and `icon-right`. The default is `type="button"`; form submission requires `type="submit"`.
- `BaseInput`: `v-model` emits a string even though the `modelValue` prop accepts strings/numbers. Convert numbers in the owning form when needed. Supports `label`, `type`, `placeholder`, `hint`, `error`, `disabled`, `required`, `clearable`, and icon slots.
- `BaseTextarea`: string `v-model`; use `maxLength` for the built-in character counter.
- `BaseCheckbox` and `BaseSwitch`: boolean `v-model`. `BaseRadioGroup` accepts string/number values and `{ label, value, description? }` options.
- `BaseBadge`: `primary | success | warning | danger | info | neutral`; sizes `sm | md`; `dot` and `pill` options. Use `danger`, not `error`, in component APIs.
- `BaseCard`: `title`, `subtitle`, `padding`, `hoverable`, `bordered`; default, `header`, `actions`, and `footer` slots. Headers/footers are not string props that render HTML.

## Forms and validation

`useForm` does not send requests or update `isSubmitting` automatically. Use `try/finally` for real async operations and show success only after a successful response. Browser/client validation does not replace server validation.

This local form checks values without claiming server persistence:

```vue
<script setup lang="ts">
import { BaseButton, BaseInput } from '@/components/atoms'
import { BaseCard } from '@/components/molecules'
import { useForm, rules, useToast } from '@/composables'

const { values, errors, validate } = useForm(
  { email: '' },
  { email: [rules.required(), rules.email()] }
)
const { addToast } = useToast()

const review = () => {
  if (!validate()) return
  addToast('Valid email', values.email, 'info')
}
</script>

<template>
  <BaseCard title="Email">
    <form class="space-y-4" @submit.prevent="review">
      <BaseInput
        v-model="values.email"
        label="Email"
        type="email"
        autocomplete="email"
        :error="errors.email"
        required
      />
      <BaseButton type="submit">Review</BaseButton>
    </form>
  </BaseCard>
</template>
```

Available rules: `required(message?)`, `email(message?)`, `minLength(min, message?)`, and `matchField(field, message?)`. `rules.required()` does not reject boolean `false`; checkbox consent must be checked explicitly or with an appropriate validator.

## Selects and pickers

`BaseSelect` uses `{ label, value, description? }` options; `value` must be a string/number. Single selection uses string/number/null; multiple selection uses an array of strings/numbers. Clearing single selection emits `null`; clearing multiple selection emits `[]`. The model must allow those empty values.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  BaseSelect,
  BaseDatePicker,
  BaseDateRangePicker,
  BaseTimePicker,
  type DateRange,
  type SelectOption
} from '@/components/molecules'

const role = ref<string | number | null>(null)
const tags = ref<(string | number)[]>([])
const options: SelectOption[] = [
  { label: 'Design', value: 'design' },
  { label: 'Engineering', value: 'engineering' }
]
const date = ref('')
const range = ref<DateRange>({ start: '', end: '' })
const time = ref('09:00')
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <BaseSelect v-model="role" label="Role" :options="options" />
    <BaseSelect v-model="tags" label="Tags" :options="options" multiple />
    <BaseDatePicker v-model="date" label="Date" />
    <BaseDateRangePicker v-model="range" label="Date range" />
    <BaseTimePicker v-model="time" label="Time" :use24h="false" />
  </div>
</template>
```

Dates are stored as `YYYY-MM-DD` strings, not `Date` objects. A range is `{ start, end }`. Times remain 24-hour `HH:mm` values even when the display uses AM/PM. Do not change storage contracts just to format the display.

## Tooltips, dropdowns, and popovers

Tooltips do not accept a `label` prop; use `text` and `position="top|bottom|left|right"`. Connect the ID exposed by the slot to the focusable control, not the decorative icon.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Pencil } from '@lucide/vue'
import { BaseButton, BaseTooltip } from '@/components/atoms'
import { BaseDropdown, BaseModal, BasePopover, type DropdownItem } from '@/components/molecules'

const showDetails = ref(false)
const items: DropdownItem[] = [{ id: 'details', label: 'View details' }]
const handleAction = (id: string) => {
  if (id === 'details') showDetails.value = true
}
</script>

<template>
  <div class="flex items-center gap-2">
    <BaseTooltip v-slot="{ tooltipId }" text="Edit" position="bottom">
      <BaseButton
        variant="outline"
        :aria-describedby="tooltipId"
        aria-label="Edit"
        @click="showDetails = true"
      >
        <Pencil class="h-4 w-4" aria-hidden="true" />
      </BaseButton>
    </BaseTooltip>
    <BaseDropdown :items="items" @select="handleAction" />
    <BasePopover title="Help">
      <template #trigger="{ triggerProps }">
        <BaseButton v-bind="triggerProps" variant="outline">Help</BaseButton>
      </template>
      <p>Choose an action to continue.</p>
    </BasePopover>
  </div>
  <BaseModal v-model="showDetails" title="Details">
    <p class="text-theme-sm text-gray-600 dark:text-gray-400">Selected item details.</p>
  </BaseModal>
</template>
```

`BaseDropdown` accepts `items` and `align="left|right"`; `select` emits a **string ID**, not an item object. Items use `{ id, label, danger?, divider? }`. For a custom trigger, use the `trigger` slot, a native button/`BaseButton`, and `v-bind="triggerProps"`. The dropdown/popover wrapper already handles clicks; do not add another toggle handler that reverses the state twice.

## Modals, drawers, and confirmation

- `BaseModal`: boolean `v-model`, `title`, `subtitle`, `size="sm|md|lg|xl"`, and `closeOnBackdrop` (default `true`).
- `BaseDrawer`: boolean `v-model`, `title`, `subtitle`, `position="right|left"`, and a `width` class such as `max-w-md`.
- Both have default and `footer` slots; `BaseModal` also provides a `header` slot.
- `closeOnBackdrop="false"` must use a boolean binding: `:close-on-backdrop="false"`. This option does not disable Escape.
- Preserve the overlay helper and accessible close button. Do not duplicate global hosts or force focus using additional timeouts.

Example confirmation for demo project data on a page inside `AdminLayout`:

```ts
import { useConfirm, useProjects, useToast } from '@/composables'

const { confirm } = useConfirm()
const { deleteProject } = useProjects()
const { addToast } = useToast()

const removeProject = async (id: string) => {
  const accepted = await confirm({
    title: 'Delete project?',
    message: 'This removes the project from the current demo session.',
    confirmText: 'Delete',
    cancelText: 'Cancel',
    variant: 'danger'
  })

  if (!accepted) return
  deleteProject(id)
  addToast('Project removed', undefined, 'success')
}
```

For API integrations, replace the demo operation with an awaited request and handle failures. `useConfirm` requires the `ConfirmDialog` already mounted in the admin layout.

## DataTable and filters

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { BaseBadge } from '@/components/atoms'
import { DataTable, type TableColumn } from '@/components/organisms'

const selected = ref<(string | number)[]>([])
const rows = ref([
  { id: 'project-1', name: 'Website redesign', status: 'Active' }
])
const columns: TableColumn[] = [
  { key: 'name', label: 'Project', sortable: true },
  { key: 'status', label: 'Status', sortable: true }
]
</script>

<template>
  <DataTable
    v-model:selected="selected"
    :columns="columns"
    :rows="rows"
    :page-size="10"
  >
    <template #cell-status="{ value }">
      <BaseBadge variant="primary">{{ value }}</BaseBadge>
    </template>
  </DataTable>
</template>
```

- Every row must have a unique, stable `id` (string/number). Selection contains IDs, not row objects or indices.
- Main props: `columns`, `rows`, `searchable`, `selectable`, `activeFilterKeys`, `pageSize`, `selected`. Use `:selectable="false"` for a table without checkboxes.
- Columns: `key`, `label`, `sortable?`, `sortType?: 'text' | 'number' | 'date'`, `sortValue?`, `align?: 'left' | 'center' | 'right'`.
- The `cell-<key>` slot receives `{ row, value }`; use the `toolbar` slot for additional actions.
- The `filter-<key>` slot receives `{ close }`. The owning page manages filter values and filtered rows. `activeFilterKeys` only marks filtered columns; it does not apply domain filters.
- Built-in search, sorting, density, column visibility, and pagination run on the client. The component has no server-pagination/remote-total contract yet.
- Internal search is not exposed as `v-model:search` or a filtered-results event. External summaries/exports must explain their scope; do not claim they follow internal search unless they are connected to it.
- Standalone `BasePagination` uses `v-model:page` and `totalPages`, not a plain `v-model`. Do not add a second paginator below `DataTable` without a specific need.

## Tabs, wizards, and domain components

| Component | Important contract |
| --- | --- |
| `BaseTabs` | String ID `v-model`; `tabs: TabItem[]`; variants `underline`, `pill`, `bordered`, `vertical`; a default slot without scoped props. The caller renders tab content based on its own `v-model` value. |
| `FormWizard` | Zero-based numeric `v-model:current-step`; `steps: WizardStep[]`; `step-0`, `step-1`, etc. slots; `complete` event. `beforeNext(stepIndex)` can return a boolean/Promise to validate before advancing. |
| `KanbanBoard` | `v-model` is `KanbanTask[]`, not a columns object. Configure columns through `columns: KanbanColumn[]`. |
| `GanttChart` | `v-model` is `GanttTask[]`; the demo timeline uses `startDay` and `duration`, not ISO dates. |
| `CalendarView` | `v-model` is `CalendarEvent[]`; the date field is `YYYY-MM-DD`, time is a string, and categories follow the type union. |
| `TreeView` | `nodes: TreeNode[]`, `selectedId`, and a `select` event emitting the node. Selection does not use `v-model`. |
| `RichTextEditor` | HTML string `v-model`; retain sanitization at the appropriate rendering/persistence boundaries. |
| `BaseFileUpload` | The `change` event emits `File[]`; it is not a `v-model` or a server upload result. Limits: `accept`, `multiple`, `maxSizeMB`, `maxFiles`; progress is simulated by default. |

Import domain types from the organisms barrel, then read their definitions before mapping API responses. Do not treat projects, Kanban tasks, Gantt tasks, and calendar events as interchangeable models just because they display titles/statuses.

## Before finishing a change

Review empty models, labels/hints/errors, disabled/loading states, event names, slot props, stable IDs, EN/ID usage, and dark-mode counterparts. For overlays, inspect outside clicks, Escape, focus order, and popup placement in small viewports. Follow the verification boundaries in [AGENTS.md](../AGENTS.md); these documentation examples are not instructions to run test suites or builds.
