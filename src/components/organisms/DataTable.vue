<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import { useFloatingPanel } from '@/composables/useFloatingPanel'
import BasePagination from '@/components/molecules/BasePagination.vue'
import {
  Search,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
  Columns3,
  AlignJustify,
  ListFilter,
  Check
} from '@lucide/vue'
import BaseCheckbox from '@/components/atoms/BaseCheckbox.vue'
import BaseTooltip from '@/components/atoms/BaseTooltip.vue'

export interface TableColumn {
  key: string
  label: string
  sortable?: boolean
  sortType?: 'text' | 'number' | 'date'
  sortValue?: (row: Record<string, any>) => string | number | Date | null | undefined
  align?: 'left' | 'center' | 'right'
}

interface Props {
  columns: TableColumn[]
  rows: Record<string, any>[]
  searchable?: boolean
  selectable?: boolean
  activeFilterKeys?: string[]
  pageSize?: number
  selected?: (string | number)[]
}

const props = withDefaults(defineProps<Props>(), {
  searchable: true,
  selectable: true,
  activeFilterKeys: () => [],
  pageSize: 6
})

const emit = defineEmits<{
  'update:selected': [ids: (string | number)[]]
}>()

const searchQuery = ref('')
const sortKey = ref<string>('')
const sortAsc = ref(true)
const currentPage = ref(1)
const activePageSize = ref(Math.max(1, Math.floor(props.pageSize) || 6))
const density = ref<'comfortable' | 'compact'>('comfortable')
const hiddenColumnKeys = ref<string[]>([])
const showColMenu = ref(false)
const openColKey = ref<string | null>(null)
const columnAnchor = ref<HTMLElement | null>(null)
const visibilityAnchor = ref<HTMLElement | null>(null)
const columnOpen = computed({
  get: () => openColKey.value !== null,
  set: (value) => { if (!value) openColKey.value = null }
})
const activeColumn = computed(() => props.columns.find((column) => column.key === openColKey.value))
const {
  panelId: columnPanelId,
  setPanelRef: setColumnPanelRef,
  panelStyle: columnPanelStyle,
  teleportTarget: columnTarget,
  close: closeColumn
} = useFloatingPanel(columnOpen, columnAnchor)
const {
  panelId: visibilityPanelId,
  setPanelRef: setVisibilityPanelRef,
  panelStyle: visibilityPanelStyle,
  teleportTarget: visibilityTarget
} = useFloatingPanel(showColMenu, visibilityAnchor, { align: 'right' })
const internalSelected = ref<(string | number)[]>(props.selected ? [...props.selected] : [])

const pageSizeOptions = computed(() => Array.from(new Set([activePageSize.value, 5, 10, 25, 50])).sort((a, b) => a - b))

const visibleColumns = computed(() => props.columns.filter((c) => !hiddenColumnKeys.value.includes(c.key)))

const toggleColumn = (key: string) => {
  if (hiddenColumnKeys.value.includes(key)) {
    hiddenColumnKeys.value = hiddenColumnKeys.value.filter((k) => k !== key)
  } else if (visibleColumns.value.length > 1) {
    hiddenColumnKeys.value = [...hiddenColumnKeys.value, key]
  }
}

const selectedIds = computed({
  get: () => (props.selected !== undefined ? props.selected : internalSelected.value),
  set: (val) => {
    internalSelected.value = val
    emit('update:selected', val)
  }
})

const filteredRows = computed(() => {
  let data = [...props.rows]
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.trim().toLowerCase()
    data = data.filter((row) =>
      Object.values(row).some((val) => String(val).toLowerCase().includes(q))
    )
  }
  if (sortKey.value) {
    const column = props.columns.find((item) => item.key === sortKey.value)
    const valueFor = (row: Record<string, any>) => {
      const value = column?.sortValue ? column.sortValue(row) : row[sortKey.value]
      if (value === null || value === undefined || value === '') return null
      if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value.getTime()
      if (column?.sortType === 'date' || column?.sortType === 'number') {
        const parsed = column.sortType === 'date' ? Date.parse(String(value)) : Number(value)
        return Number.isFinite(parsed) ? parsed : null
      }
      return value
    }
    data.sort((a, b) => {
      const av = valueFor(a)
      const bv = valueFor(b)
      if (av === bv) return 0
      if (av === null) return 1
      if (bv === null) return -1
      const result = typeof av === 'number' && typeof bv === 'number'
        ? av - bv
        : String(av).localeCompare(String(bv), undefined, { numeric: true, sensitivity: 'base' })
      return sortAsc.value ? result : -result
    })
  }
  return data
})

watch(() => props.pageSize, (size) => {
  activePageSize.value = Math.max(1, Math.floor(size) || 6)
  currentPage.value = 1
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredRows.value.length / activePageSize.value)))

watch([totalPages, activePageSize], () => {
  if (currentPage.value > totalPages.value) {
    currentPage.value = totalPages.value
  }
})

const paginatedRows = computed(() => {
  const start = (currentPage.value - 1) * activePageSize.value
  return filteredRows.value.slice(start, start + activePageSize.value)
})

const setSort = (key: string, asc: boolean) => {
  sortKey.value = key
  sortAsc.value = asc
  closeColumn(true)
}

const clearSort = () => {
  sortKey.value = ''
  closeColumn(true)
}

const toggleColPopover = async (key: string, event: MouseEvent) => {
  const anchor = event.currentTarget as HTMLElement
  const wasOpen = openColKey.value === key
  showColMenu.value = false
  openColKey.value = null
  await nextTick()
  if (!wasOpen && anchor.isConnected) {
    columnAnchor.value = anchor
    openColKey.value = key
  }
}

const isColActive = (key: string) => {
  return sortKey.value === key || props.activeFilterKeys.includes(key)
}

const allSelected = computed(() => {
  if (paginatedRows.value.length === 0) return false
  return paginatedRows.value.every((r) => selectedIds.value.includes(r.id))
})

const toggleAll = (val: boolean) => {
  if (val) {
    const ids = paginatedRows.value.map((r) => r.id)
    selectedIds.value = Array.from(new Set([...selectedIds.value, ...ids]))
  } else {
    const pageIds = new Set(paginatedRows.value.map((r) => r.id))
    selectedIds.value = selectedIds.value.filter((id) => !pageIds.has(id))
  }
}

const toggleRow = (id: string | number, val: boolean) => {
  if (val) {
    selectedIds.value = [...selectedIds.value, id]
  } else {
    selectedIds.value = selectedIds.value.filter((x) => x !== id)
  }
}
</script>

<template>
  <div
    class="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900"
  >
    <!-- Toolbar -->
    <div class="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800">
      <div v-if="searchable" class="relative w-full sm:max-w-xs">
        <Search class="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
        <input
          v-model="searchQuery"
          @input="currentPage = 1"
          type="text"
          placeholder="Filter records..."
          aria-label="Filter records"
          class="w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-3 text-theme-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 transition-colors hover:not-focus:border-gray-400 focus:border-brand-300 focus:outline-none focus:ring-4 focus:ring-brand-500/12 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
        />
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <span v-if="selectedIds.length > 0" class="text-theme-xs font-medium text-brand-600 dark:text-brand-400">
          {{ selectedIds.length }} selected
        </span>

        <!-- Density Toggle -->
        <BaseTooltip
          v-slot="{ tooltipId }"
          :text="`Switch to ${density === 'comfortable' ? 'compact' : 'comfortable'} density`"
        >
          <button
            type="button"
            :aria-describedby="tooltipId"
            @click="density = density === 'comfortable' ? 'compact' : 'comfortable'"
            class="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-theme-sm font-medium text-gray-700 shadow-theme-xs transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
            :aria-label="`Switch to ${density === 'comfortable' ? 'Compact' : 'Comfortable'} density`"
          >
            <AlignJustify class="h-3.5 w-3.5" />
            <span class="hidden sm:inline">{{ density === 'comfortable' ? 'Normal' : 'Compact' }}</span>
          </button>
        </BaseTooltip>

        <!-- Column Visibility Menu -->
        <div class="relative">
          <BaseTooltip v-slot="{ tooltipId }" text="Choose visible columns">
            <button
              type="button"
              :aria-describedby="tooltipId"
              ref="visibilityAnchor"
              :aria-expanded="showColMenu"
              :aria-controls="visibilityPanelId"
              aria-haspopup="dialog"
              aria-label="Choose visible columns"
              @click="showColMenu = !showColMenu; openColKey = null"
              class="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-theme-sm font-medium text-gray-700 shadow-theme-xs transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <Columns3 class="h-3.5 w-3.5" />
              <span class="hidden sm:inline">Columns</span>
            </button>
          </BaseTooltip>

          <Teleport :to="visibilityTarget">
            <div
              v-if="showColMenu"
              :id="visibilityPanelId"
              :ref="setVisibilityPanelRef"
              :style="visibilityPanelStyle"
              role="dialog"
              aria-label="Visible columns"
              tabindex="-1"
              class="w-48 rounded-xl border border-gray-200 bg-white p-2 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark"
            >
              <p class="mb-1.5 px-2 text-theme-xs font-medium text-gray-400">
                Toggle Columns
              </p>
              <div class="space-y-1">
                <div
                  v-for="col in columns"
                  :key="col.key"
                  class="rounded-lg px-2 py-1 hover:bg-gray-50 dark:hover:bg-white/5"
                >
                  <BaseCheckbox
                    :model-value="!hiddenColumnKeys.includes(col.key)"
                    :label="col.label"
                    @update:model-value="toggleColumn(col.key)"
                  />
                </div>
              </div>
            </div>
          </Teleport>
        </div>

        <slot name="toolbar" />
      </div>
    </div>

    <p v-if="visibleColumns.length > 3" class="px-4 py-2 text-theme-xs text-gray-500 sm:hidden dark:text-gray-400">
      Scroll horizontally to see all columns.
    </p>

    <!-- Table -->
    <div class="overflow-x-auto">
      <table class="w-full border-collapse text-left text-theme-sm"
        :style="{ minWidth: visibleColumns.length > 3 ? '640px' : undefined }">
        <thead>
          <tr class="border-b border-gray-100 bg-gray-50/70 text-theme-xs font-medium text-gray-500 dark:border-gray-800 dark:bg-gray-800/50 dark:text-gray-400">
            <th v-if="selectable" class="w-12 px-4 py-3">
              <BaseCheckbox aria-label="Select all rows on this page" :model-value="allSelected" @update:model-value="toggleAll" />
            </th>
            <th
              v-for="col in visibleColumns"
              :key="col.key"
              :aria-sort="col.sortable ? (sortKey === col.key ? (sortAsc ? 'ascending' : 'descending') : 'none') : undefined"
              :class="[
                'relative whitespace-nowrap px-4 py-3',
                col.align === 'right' ? 'text-right tabular-nums' : col.align === 'center' ? 'text-center' : 'text-left'
              ]"
            >
              <div
                :class="[
                  'inline-flex items-center gap-1.5',
                  col.align === 'right' ? 'justify-end' : col.align === 'center' ? 'justify-center' : 'justify-start'
                ]"
              >
                <span>{{ col.label }}</span>

                <!-- Unified Column Sort + Filter Trigger Button -->
                <BaseTooltip v-slot="{ tooltipId }" :text="`Sort & filter ${col.label}`">
                  <button
                    v-if="col.sortable || $slots[`filter-${col.key}`]"
                    type="button"
                    :aria-describedby="tooltipId"
                    @click.stop="toggleColPopover(col.key, $event)"
                    :aria-expanded="openColKey === col.key"
                    :aria-controls="columnPanelId"
                    aria-haspopup="dialog"
                    :aria-label="`Sort & filter ${col.label}`"
                    :class="[
                      'inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition',
                      isColActive(col.key)
                        ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/20 dark:text-brand-400'
                        : 'text-gray-400 hover:bg-gray-200/70 hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-gray-200'
                    ]"
                  >
                    <ArrowUp v-if="sortKey === col.key && sortAsc" class="h-3.5 w-3.5" />
                    <ArrowDown v-else-if="sortKey === col.key && !sortAsc" class="h-3.5 w-3.5" />
                    <ListFilter v-else-if="$slots[`filter-${col.key}`]" class="h-3.5 w-3.5" />
                    <ArrowUpDown v-else class="h-3.5 w-3.5" />
                  </button>
                </BaseTooltip>
              </div>

            </th>
          </tr>
        </thead>

        <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
          <tr
            v-for="row in paginatedRows"
            :key="row.id"
            class="transition-colors hover:bg-gray-50/80 dark:hover:bg-gray-800/40"
          >
            <td v-if="selectable" :class="['px-4', density === 'compact' ? 'py-2' : 'py-3.5']">
              <BaseCheckbox
                :model-value="selectedIds.includes(row.id)"
                :aria-label="`Select row ${row.id}`"
                @update:model-value="(v) => toggleRow(row.id, v)"
              />
            </td>
            <td
              v-for="col in visibleColumns"
              :key="col.key"
              :class="[
                'whitespace-nowrap px-4 text-gray-700 dark:text-gray-300',
                density === 'compact' ? 'py-2 text-theme-sm' : 'py-3.5',
                col.align === 'right' ? 'text-right tabular-nums' : col.align === 'center' ? 'text-center' : 'text-left'
              ]"
            >
              <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
                {{ row[col.key] }}
              </slot>
            </td>
          </tr>

          <tr v-if="paginatedRows.length === 0">
            <td :colspan="visibleColumns.length + (selectable ? 1 : 0)" class="py-10 text-center text-theme-sm text-gray-400">
              No matching records found.
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <Teleport :to="columnTarget">
      <!-- Column Header Dropdown Popover (Sort By + Column Filter) -->
      <Transition
        enter-active-class="transition duration-150 ease-out"
        enter-from-class="opacity-0 scale-95 -translate-y-1"
        enter-to-class="opacity-100 scale-100 translate-y-0"
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="activeColumn"
          :id="columnPanelId"
          :ref="setColumnPanelRef"
          :style="columnPanelStyle"
          role="dialog"
          :aria-label="`Sort and filter ${activeColumn.label}`"
          tabindex="-1"
          @click.stop
          :class="[
            'w-56 rounded-xl border border-gray-200 bg-white p-2.5 text-left font-normal normal-case tracking-normal text-gray-700 shadow-theme-lg dark:border-gray-700 dark:bg-gray-dark dark:text-gray-200'
          ]"
        >
          <!-- Sort By Section -->
          <div v-if="activeColumn.sortable" class="space-y-1">
            <p class="px-2 py-1 text-theme-xs font-medium text-gray-400">
              Sort By
            </p>
            <button
              type="button"
              @click="setSort(activeColumn.key, true)"
              :class="[
                'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-theme-xs font-medium transition',
                sortKey === activeColumn.key && sortAsc
                  ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
                  : 'hover:bg-gray-100 dark:hover:bg-white/5'
              ]"
            >
              <span class="inline-flex items-center gap-2">
                <ArrowUp class="h-3.5 w-3.5" /> Ascending (A → Z)
              </span>
              <Check v-if="sortKey === activeColumn.key && sortAsc" class="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              @click="setSort(activeColumn.key, false)"
              :class="[
                'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-theme-xs font-medium transition',
                sortKey === activeColumn.key && !sortAsc
                  ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
                  : 'hover:bg-gray-100 dark:hover:bg-white/5'
              ]"
            >
              <span class="inline-flex items-center gap-2">
                <ArrowDown class="h-3.5 w-3.5" /> Descending (Z → A)
              </span>
              <Check v-if="sortKey === activeColumn.key && !sortAsc" class="h-3.5 w-3.5" />
            </button>
            <button
              v-if="sortKey === activeColumn.key"
              type="button"
              @click="clearSort"
              class="w-full rounded-lg px-2.5 py-1 text-left text-theme-xs font-medium text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-white/5"
            >
              Reset Sort
            </button>
          </div>

          <!-- Column Filter Section -->
          <div
            v-if="$slots[`filter-${activeColumn.key}`]"
            :class="activeColumn.sortable ? 'mt-2 border-t border-gray-100 pt-2.5 dark:border-gray-800' : ''"
          >
            <p class="mb-1.5 px-1 text-theme-xs font-medium text-gray-400">
              Filter {{ activeColumn.label }}
            </p>
            <slot :name="`filter-${activeColumn.key}`" :close="() => closeColumn(true)" />
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Pagination & Page Size -->
    <div class="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-4 py-3 text-theme-xs text-gray-500 sm:flex-row dark:border-gray-800 dark:text-gray-400">
      <div class="flex flex-wrap items-center gap-3">
        <span>
          Showing {{ (currentPage - 1) * activePageSize + (paginatedRows.length ? 1 : 0) }} to
          {{ (currentPage - 1) * activePageSize + paginatedRows.length }} of {{ filteredRows.length }} entries
        </span>
        <label class="inline-flex items-center gap-1.5">
          <span>Rows:</span>
          <select
            v-model.number="activePageSize"
            @change="currentPage = 1"
            class="rounded-lg border border-gray-200 bg-white px-2 py-1 text-theme-sm font-medium text-gray-700 focus:border-brand-300 focus:outline-none focus:ring-4 focus:ring-brand-500/12 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
          >
            <option v-for="opt in pageSizeOptions" :key="opt" :value="opt">{{ opt }}</option>
          </select>
        </label>
      </div>

      <BasePagination v-model:page="currentPage" :total-pages="totalPages" />
    </div>
  </div>
</template>
