<script setup lang="ts">
import { ref, computed, watch, useId } from 'vue'
import { useFloatingPanel } from '@/composables/useFloatingPanel'
import { CalendarRange, ChevronLeft, ChevronRight, X } from '@lucide/vue'

export interface DateRange {
  start: string
  end: string
}

interface Props {
  modelValue: DateRange
  label?: string
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Select date range...'
})

const emit = defineEmits<{
  'update:modelValue': [value: DateRange]
}>()

const triggerId = useId()
const isOpen = ref(false)
const triggerRef = ref<HTMLElement | null>(null)
const { panelId, setPanelRef, panelStyle, teleportTarget, close } = useFloatingPanel(
  isOpen,
  triggerRef
)
const today = new Date()
const viewYear = ref(today.getFullYear())
const viewMonth = ref(today.getMonth())

watch(
  () => props.modelValue.start || props.modelValue.end,
  (value) => {
    const [year, month] = value.split('-').map(Number)
    if (year && month >= 1 && month <= 12) {
      viewYear.value = year
      viewMonth.value = month - 1
    }
  },
  { immediate: true }
)

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]
const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

const fmt = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const displayRange = computed(() => {
  if (!props.modelValue.start && !props.modelValue.end) return ''
  if (props.modelValue.start && !props.modelValue.end) return `${props.modelValue.start} → ...`
  return `${props.modelValue.start} → ${props.modelValue.end}`
})

const cells = computed(() => {
  const firstDay = new Date(viewYear.value, viewMonth.value, 1).getDay()
  const daysInMonth = new Date(viewYear.value, viewMonth.value + 1, 0).getDate()
  const list: { day: number; dateStr: string; current: boolean }[] = []

  for (let i = 0; i < firstDay; i++) {
    list.push({ day: 0, dateStr: '', current: false })
  }
  for (let d = 1; d <= daysInMonth; d++) {
    list.push({
      day: d,
      dateStr: `${viewYear.value}-${String(viewMonth.value + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
      current: true
    })
  }
  return list
})

const selectDay = (dateStr: string) => {
  if (!dateStr) return
  const { start, end } = props.modelValue
  if (!start || (start && end)) {
    emit('update:modelValue', { start: dateStr, end: '' })
  } else if (dateStr < start) {
    emit('update:modelValue', { start: dateStr, end: start })
    close(true)
  } else {
    emit('update:modelValue', { start, end: dateStr })
    close(true)
  }
}

const applyPreset = (daysBack: number) => {
  const end = new Date()
  const start = new Date()
  start.setDate(end.getDate() - daysBack + 1)
  emit('update:modelValue', { start: fmt(start), end: fmt(end) })
  close(true)
}

const isInRange = (dateStr: string) => {
  if (!dateStr || !props.modelValue.start || !props.modelValue.end) return false
  return dateStr > props.modelValue.start && dateStr < props.modelValue.end
}

const isEdge = (dateStr: string) =>
  Boolean(dateStr) && (dateStr === props.modelValue.start || dateStr === props.modelValue.end)

const prevMonth = () => {
  if (viewMonth.value === 0) {
    viewMonth.value = 11
    viewYear.value--
  } else {
    viewMonth.value--
  }
}

const nextMonth = () => {
  if (viewMonth.value === 11) {
    viewMonth.value = 0
    viewYear.value++
  } else {
    viewMonth.value++
  }
}
</script>

<template>
  <div class="relative w-full space-y-1.5">
    <label v-if="label" :for="triggerId" class="block text-theme-sm font-medium text-gray-700 dark:text-gray-300">
      {{ label }}
    </label>

    <div class="relative">
      <button
        ref="triggerRef"
        :id="triggerId"
        :aria-label="label || placeholder"
        @keydown.down.prevent="isOpen = true"
        type="button"
        :aria-expanded="isOpen"
        :aria-controls="panelId"
        aria-haspopup="dialog"
        @click="isOpen = !isOpen"
        :class="[
          'flex w-full items-center justify-between gap-2 rounded-lg border bg-white shadow-theme-xs py-2.5 pl-3.5 pr-10 text-left text-theme-sm transition-colors duration-150 focus:outline-none focus:ring-4 focus:ring-brand-500/12 dark:bg-gray-900',
          isOpen
            ? 'border-brand-300 ring-4 ring-brand-500/12 dark:border-brand-800'
            : 'border-gray-300 enabled:hover:not-focus:border-gray-400 focus:border-brand-300 dark:border-gray-700 dark:enabled:hover:not-focus:border-gray-600 dark:focus:border-brand-800'
        ]"
      >
        <span class="flex items-center gap-2.5 truncate">
          <CalendarRange class="h-4 w-4 shrink-0 text-gray-400" />
          <span :class="displayRange ? 'font-medium text-gray-900 dark:text-white' : 'text-gray-400'">
            {{ displayRange || placeholder }}
          </span>
        </span>
      </button>
      <button
        v-if="displayRange"
        type="button"
        aria-label="Clear date range"
        class="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
        @click="emit('update:modelValue', { start: '', end: '' })"
      >
        <X class="h-4 w-4" aria-hidden="true" />
      </button>
    </div>

    <Teleport :to="teleportTarget">
      <div
        v-if="isOpen"
        :id="panelId"
        :ref="setPanelRef"
        tabindex="-1"
        :style="panelStyle"
        role="dialog"
        :aria-label="label || 'Select date range'"
        class="w-[min(21rem,calc(100vw-2rem))] rounded-xl border border-gray-200 bg-white p-4 shadow-theme-lg dark:border-gray-700 dark:bg-gray-900"
      >
        <div class="mb-3 flex flex-wrap gap-1.5 border-b border-gray-100 pb-3 dark:border-gray-800">
          <button
            type="button"
            @click="applyPreset(7)"
            class="rounded-lg bg-gray-100 px-2.5 py-1 text-theme-xs font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-600 dark:bg-gray-800 dark:text-gray-300"
          >
            Last 7 Days
          </button>
          <button
            type="button"
            @click="applyPreset(30)"
            class="rounded-lg bg-gray-100 px-2.5 py-1 text-theme-xs font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-600 dark:bg-gray-800 dark:text-gray-300"
          >
            Last 30 Days
          </button>
        </div>

        <div class="mb-3 flex items-center justify-between">
          <button type="button" aria-label="Previous month" @click="prevMonth" class="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800">
            <ChevronLeft class="h-4 w-4" />
          </button>
          <span class="text-theme-sm font-semibold text-gray-900 dark:text-white">
            {{ monthNames[viewMonth] }} {{ viewYear }}
          </span>
          <button type="button" aria-label="Next month" @click="nextMonth" class="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800">
            <ChevronRight class="h-4 w-4" />
          </button>
        </div>

        <div class="mb-1 grid grid-cols-7 text-center text-theme-xs font-semibold text-gray-400">
          <span v-for="d in dayNames" :key="d">{{ d }}</span>
        </div>

        <div class="grid grid-cols-7 gap-y-1">
          <button
            v-for="(c, idx) in cells"
            :key="idx"
            type="button"
            :disabled="!c.current"
            @click="selectDay(c.dateStr)"
            :aria-label="c.dateStr || undefined"
            :aria-pressed="isEdge(c.dateStr)"
            :class="[
              'h-8 text-theme-xs font-medium transition',
              !c.current ? 'invisible' : '',
              isEdge(c.dateStr)
                ? 'rounded-lg bg-brand-500 text-white'
                : isInRange(c.dateStr)
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300'
                  : 'rounded-lg text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800'
            ]"
          >
            {{ c.day || '' }}
          </button>
        </div>
      </div>
    </Teleport>
  </div>
</template>
