<script setup lang="ts">
import { ref, computed, watch, useId } from 'vue'
import { useFloatingPanel } from '@/composables/useFloatingPanel'
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from '@lucide/vue'

interface Props {
  modelValue?: string
  label?: string
  placeholder?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  placeholder: 'Select date...',
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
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
  () => props.modelValue,
  (val) => {
    if (!val) return
    const [y, m] = val.split('-').map(Number)
    if (y && m && m >= 1 && m <= 12) {
      viewYear.value = y
      viewMonth.value = m - 1
    }
  },
  { immediate: true }
)

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

const formattedDisplay = computed(() => {
  if (!props.modelValue) return ''
  const [y, m, d] = props.modelValue.split('-').map(Number)
  if (!y || !m || !d) return props.modelValue
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
})

const calendarDays = computed(() => {
  const firstDay = new Date(viewYear.value, viewMonth.value, 1).getDay()
  const daysInMonth = new Date(viewYear.value, viewMonth.value + 1, 0).getDate()
  const prevMonthDays = new Date(viewYear.value, viewMonth.value, 0).getDate()

  const cells: { day: number; currentMonth: boolean; dateStr: string }[] = []

  for (let i = firstDay - 1; i >= 0; i--) {
    const d = prevMonthDays - i
    const m = viewMonth.value === 0 ? 12 : viewMonth.value
    const y = viewMonth.value === 0 ? viewYear.value - 1 : viewYear.value
    cells.push({
      day: d,
      currentMonth: false,
      dateStr: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    })
  }

  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      currentMonth: true,
      dateStr: `${viewYear.value}-${String(viewMonth.value + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    })
  }

  const remaining = 42 - cells.length
  for (let d = 1; d <= remaining; d++) {
    const m = viewMonth.value === 11 ? 1 : viewMonth.value + 2
    const y = viewMonth.value === 11 ? viewYear.value + 1 : viewYear.value
    cells.push({
      day: d,
      currentMonth: false,
      dateStr: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    })
  }

  return cells
})

const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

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

const selectDate = (dateStr: string) => {
  if (props.disabled) return
  emit('update:modelValue', dateStr)
  close(true)
}

watch(() => props.disabled, (disabled) => {
  if (disabled) close()
})

const selectToday = () => {
  viewYear.value = today.getFullYear()
  viewMonth.value = today.getMonth()
  selectDate(todayStr)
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
        :disabled="disabled"
        @click="isOpen = !isOpen"
        :class="[
          'flex w-full items-center justify-between rounded-lg border bg-white shadow-theme-xs py-2.5 pl-3.5 pr-10 text-left text-theme-sm transition-colors duration-150 focus:outline-none focus:ring-4 focus:ring-brand-500/12 dark:bg-gray-900',
          isOpen
            ? 'border-brand-300 ring-4 ring-brand-500/12 dark:border-brand-800'
            : 'border-gray-300 enabled:hover:not-focus:border-gray-400 focus:border-brand-300 dark:border-gray-700 dark:enabled:hover:not-focus:border-gray-600 dark:focus:border-brand-800'
        ]"
      >
        <div class="flex items-center gap-2.5">
          <CalendarIcon class="h-4 w-4 text-gray-400" />
          <span :class="formattedDisplay ? 'text-gray-900 dark:text-gray-100' : 'text-gray-400'">
            {{ formattedDisplay || placeholder }}
          </span>
        </div>
      </button>
      <button
        v-if="modelValue"
        type="button"
        :disabled="disabled"
        aria-label="Clear date"
        class="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-400 hover:text-gray-600 disabled:opacity-50 dark:hover:text-gray-200"
        @click="emit('update:modelValue', '')"
      >
        <X class="h-4 w-4" aria-hidden="true" />
      </button>
    </div>

    <Teleport :to="teleportTarget">
      <Transition
        enter-active-class="transition duration-150 ease-out"
        enter-from-class="opacity-0 -translate-y-1 scale-95"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isOpen"
          :id="panelId"
          :ref="setPanelRef"
          tabindex="-1"
          :style="panelStyle"
          role="dialog"
          :aria-label="label || 'Select date'"
          class="w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-gray-200 bg-white p-3.5 shadow-theme-lg sm:p-4 dark:border-gray-700 dark:bg-gray-900"
        >
          <div class="mb-3 flex items-center justify-between">
            <button
              type="button"
              @click="prevMonth"
              aria-label="Previous month"
              class="rounded-xl p-1.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <ChevronLeft class="h-4 w-4" />
            </button>
            <span class="text-theme-sm font-semibold text-gray-900 dark:text-white">
              {{ monthNames[viewMonth] }} {{ viewYear }}
            </span>
            <button
              type="button"
              @click="nextMonth"
              aria-label="Next month"
              class="rounded-xl p-1.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <ChevronRight class="h-4 w-4" />
            </button>
          </div>

          <div class="mb-1.5 grid grid-cols-7 text-center">
            <span v-for="d in dayNames" :key="d" class="text-theme-xs font-semibold text-gray-400">
              {{ d }}
            </span>
          </div>

          <div class="grid grid-cols-7 gap-1">
            <button
              v-for="(cell, idx) in calendarDays"
              :key="idx"
              type="button"
              @click="selectDate(cell.dateStr)"
              :aria-label="cell.dateStr"
              :aria-pressed="cell.dateStr === modelValue"
              :class="[
                'flex h-8 w-8 items-center justify-center rounded-xl text-theme-xs font-medium transition',
                cell.dateStr === modelValue
                  ? 'bg-brand-500 text-white shadow-theme-sm shadow-brand-500/30'
                  : cell.dateStr === todayStr
                    ? 'border border-brand-400 text-brand-600 dark:text-brand-400'
                    : cell.currentMonth
                      ? 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800'
                      : 'text-gray-300 hover:bg-gray-50 dark:text-gray-600 dark:hover:bg-gray-800/50'
              ]"
            >
              {{ cell.day }}
            </button>
          </div>

          <div class="mt-3 flex items-center justify-between border-t border-gray-100 pt-2.5 dark:border-gray-800">
            <button
              type="button"
              @click="selectToday"
              class="text-theme-xs font-semibold text-brand-500 hover:text-brand-600"
            >
              Today
            </button>
            <button
              type="button"
              @click="close(true)"
              class="text-theme-xs font-medium text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              Close
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
