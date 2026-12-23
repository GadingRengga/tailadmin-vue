<script setup lang="ts">
import { ref, computed } from 'vue'
import { ChevronLeft, ChevronRight, Plus, Trash2, Clock, Calendar as CalendarIcon } from '@lucide/vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import BaseBadge from '@/components/atoms/BaseBadge.vue'
import BaseModal from '@/components/molecules/BaseModal.vue'
import BaseInput from '@/components/atoms/BaseInput.vue'
import BaseSelect from '@/components/molecules/BaseSelect.vue'

export interface CalendarEvent {
  id: string
  title: string
  date: string // YYYY-MM-DD
  time: string
  category: 'Meeting' | 'Release' | 'Design' | 'Personal'
}

interface Props {
  modelValue?: CalendarEvent[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [events: CalendarEvent[]]
}>()

const today = new Date()
const viewYear = ref(today.getFullYear())
const viewMonth = ref(today.getMonth())

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]
const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const formatDate = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`

const internalEvents = ref<CalendarEvent[]>([
  { id: '1', title: 'Sprint Planning', date: formatDate(today.getFullYear(), today.getMonth(), 5), time: '09:30', category: 'Meeting' },
  { id: '2', title: 'Design System Review', date: formatDate(today.getFullYear(), today.getMonth(), 12), time: '14:00', category: 'Design' },
  { id: '3', title: 'v2.0 Production Release', date: formatDate(today.getFullYear(), today.getMonth(), today.getDate()), time: '16:00', category: 'Release' },
  { id: '4', title: 'Team Sync & Demo', date: formatDate(today.getFullYear(), today.getMonth(), 22), time: '10:00', category: 'Meeting' }
])

const events = computed({
  get: () => (props.modelValue !== undefined ? props.modelValue : internalEvents.value),
  set: (val) => {
    internalEvents.value = val
    emit('update:modelValue', val)
  }
})

const showAddModal = ref(false)
const selectedEvent = ref<CalendarEvent | null>(null)
const showDetailModal = computed({
  get: () => selectedEvent.value !== null,
  set: (val) => {
    if (!val) selectedEvent.value = null
  }
})

const newEvent = ref({
  title: '',
  date: formatDate(today.getFullYear(), today.getMonth(), today.getDate()),
  time: '10:00',
  category: 'Meeting' as CalendarEvent['category']
})

const calendarCells = computed(() => {
  const firstDay = new Date(viewYear.value, viewMonth.value, 1).getDay()
  const daysInMonth = new Date(viewYear.value, viewMonth.value + 1, 0).getDate()
  const prevDays = new Date(viewYear.value, viewMonth.value, 0).getDate()

  const cells: { day: number; dateStr: string; isCurrentMonth: boolean }[] = []

  for (let i = firstDay - 1; i >= 0; i--) {
    const d = prevDays - i
    const m = viewMonth.value === 0 ? 11 : viewMonth.value - 1
    const y = viewMonth.value === 0 ? viewYear.value - 1 : viewYear.value
    cells.push({ day: d, dateStr: formatDate(y, m, d), isCurrentMonth: false })
  }

  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, dateStr: formatDate(viewYear.value, viewMonth.value, d), isCurrentMonth: true })
  }

  const remaining = 42 - cells.length
  for (let d = 1; d <= remaining; d++) {
    const m = viewMonth.value === 11 ? 0 : viewMonth.value + 1
    const y = viewMonth.value === 11 ? viewYear.value + 1 : viewYear.value
    cells.push({ day: d, dateStr: formatDate(y, m, d), isCurrentMonth: false })
  }

  return cells
})

const todayStr = ref(formatDate(today.getFullYear(), today.getMonth(), today.getDate()))
const selectedMobileDate = ref(todayStr.value)

const getEventsForDate = (dateStr: string) => events.value.filter((e) => e.date === dateStr)
const mobileDayEvents = computed(() => getEventsForDate(selectedMobileDate.value))

const categoryStyle = (cat: CalendarEvent['category']) => {
  switch (cat) {
    case 'Release':
      return 'bg-success-50 text-success-700 border-success-200 dark:bg-success-500/15 dark:text-success-300 dark:border-success-500/30'
    case 'Design':
      return 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30'
    case 'Personal':
      return 'bg-warning-50 text-warning-700 border-warning-200 dark:bg-warning-500/15 dark:text-warning-300 dark:border-warning-500/30'
    default:
      return 'bg-brand-50 text-brand-700 border-brand-200 dark:bg-brand-500/15 dark:text-brand-300 dark:border-brand-500/30'
  }
}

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

const goToday = () => {
  const now = new Date()
  todayStr.value = formatDate(now.getFullYear(), now.getMonth(), now.getDate())
  selectedMobileDate.value = todayStr.value
  viewYear.value = now.getFullYear()
  viewMonth.value = now.getMonth()
}

const openAddForDate = (dateStr: string) => {
  newEvent.value.date = dateStr
  showAddModal.value = true
}

const addEvent = () => {
  if (!newEvent.value.title.trim()) return
  events.value = [
    ...events.value,
    {
      id: String(Date.now()),
      ...newEvent.value
    }
  ]
  newEvent.value.title = ''
  showAddModal.value = false
}

const deleteSelectedEvent = () => {
  if (!selectedEvent.value) return
  events.value = events.value.filter((e) => e.id !== selectedEvent.value?.id)
  selectedEvent.value = null
}
</script>

<template>
  <div class="rounded-2xl border border-gray-200/80 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-900">
    <!-- Toolbar -->
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 p-5 dark:border-gray-800">
      <div class="flex items-center gap-3">
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">
          {{ monthNames[viewMonth] }} {{ viewYear }}
        </h3>
        <div class="flex items-center gap-1">
          <button
            type="button"
            @click="prevMonth"
            class="rounded-xl border border-gray-200 p-1.5 text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>
          <button
            type="button"
            @click="goToday"
            class="rounded-xl border border-gray-200 px-2.5 py-1 text-theme-xs font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Today
          </button>
          <button
            type="button"
            @click="nextMonth"
            class="rounded-xl border border-gray-200 p-1.5 text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <ChevronRight class="h-4 w-4" />
          </button>
        </div>
      </div>

      <BaseButton variant="primary" size="sm" @click="showAddModal = true">
        <template #icon-left><Plus class="h-4 w-4" /></template>
        Add Event
      </BaseButton>
    </div>

    <!-- Day headers -->
    <div class="grid grid-cols-7 border-b border-gray-100 bg-gray-50/70 text-center text-theme-xs font-semibold uppercase tracking-wider text-gray-500 sm:text-theme-xs dark:border-gray-800 dark:bg-gray-800/40 dark:text-gray-400">
      <div v-for="d in dayNames" :key="d" class="py-2.5 sm:py-3">{{ d }}</div>
    </div>

    <!-- Desktop/Tablet Rich Month Grid (md+) -->
    <div class="hidden grid-cols-7 divide-x divide-y divide-gray-100 md:grid dark:divide-gray-800">
      <div
        v-for="(cell, idx) in calendarCells"
        :key="idx"
        @click="openAddForDate(cell.dateStr)"
        :class="[
          'min-h-[110px] cursor-pointer p-2 transition hover:bg-gray-50/80 dark:hover:bg-gray-800/30',
          !cell.isCurrentMonth ? 'bg-gray-50/40 text-gray-400 dark:bg-gray-950/30 dark:text-gray-600' : ''
        ]"
      >
        <div class="mb-1.5 flex items-center justify-between">
          <span
            :class="[
              'inline-flex h-7 w-7 items-center justify-center rounded-full text-theme-xs font-semibold',
              cell.dateStr === todayStr
                ? 'bg-brand-500 text-white shadow-theme-sm shadow-brand-500/30'
                : 'text-gray-700 dark:text-gray-300'
            ]"
          >
            {{ cell.day }}
          </span>
        </div>

        <div class="space-y-1">
          <button
            v-for="ev in getEventsForDate(cell.dateStr)"
            :key="ev.id"
            type="button"
            @click.stop="selectedEvent = ev"
            :class="[
              'block w-full truncate rounded-lg border px-2 py-1 text-left text-theme-xs font-medium transition hover:opacity-85',
              categoryStyle(ev.category)
            ]"
          >
            <span class="opacity-75 mr-1">{{ ev.time }}</span>{{ ev.title }}
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Compact Calendar + Agenda List (< md) -->
    <div class="md:hidden">
      <div class="grid grid-cols-7 gap-1 p-2.5">
        <button
          v-for="(cell, idx) in calendarCells"
          :key="`m-${idx}`"
          type="button"
          @click="selectedMobileDate = cell.dateStr"
          :class="[
            'flex flex-col items-center justify-center rounded-xl py-2 text-theme-xs font-medium transition',
            cell.dateStr === selectedMobileDate
              ? 'bg-brand-500 text-white shadow-theme-sm'
              : cell.dateStr === todayStr
                ? 'border border-brand-400 text-brand-600 dark:text-brand-400'
                : cell.isCurrentMonth
                  ? 'text-gray-800 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800'
                  : 'text-gray-400 dark:text-gray-600'
          ]"
        >
          <span>{{ cell.day }}</span>
          <span class="mt-1 flex h-1.5 items-center gap-0.5">
            <span
              v-for="ev in getEventsForDate(cell.dateStr).slice(0, 3)"
              :key="ev.id"
              :class="[
                'h-1.5 w-1.5 rounded-full',
                cell.dateStr === selectedMobileDate ? 'bg-white' : 'bg-brand-500'
              ]"
            />
          </span>
        </button>
      </div>

      <div class="border-t border-gray-100 p-4 dark:border-gray-800">
        <div class="mb-3 flex items-center justify-between">
          <p class="text-theme-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Agenda · {{ selectedMobileDate }}
          </p>
          <button
            type="button"
            @click="openAddForDate(selectedMobileDate)"
            class="text-theme-xs font-semibold text-brand-500 hover:text-brand-600"
          >
            + Add on this day
          </button>
        </div>

        <div v-if="mobileDayEvents.length > 0" class="space-y-2">
          <button
            v-for="ev in mobileDayEvents"
            :key="ev.id"
            type="button"
            @click="selectedEvent = ev"
            class="flex w-full items-center justify-between gap-3 rounded-xl border border-gray-200 bg-gray-50/70 p-3 text-left transition hover:border-brand-300 dark:border-gray-800 dark:bg-white/[0.02]"
          >
            <div class="min-w-0">
              <p class="truncate text-theme-sm font-semibold text-gray-900 dark:text-white">{{ ev.title }}</p>
              <p class="mt-0.5 text-theme-xs text-gray-500 dark:text-gray-400">{{ ev.time }}</p>
            </div>
            <BaseBadge variant="primary" size="sm">{{ ev.category }}</BaseBadge>
          </button>
        </div>
        <p v-else class="py-4 text-center text-theme-xs text-gray-400">
          No events scheduled for this date.
        </p>
      </div>
    </div>

    <!-- Add Event Modal -->
    <BaseModal v-model="showAddModal" title="Schedule New Event" subtitle="Add an event to your team calendar">
      <div class="space-y-4">
        <BaseInput v-model="newEvent.title" label="Event Title" placeholder="e.g. Q4 Design Review" required />
        <div class="grid grid-cols-2 gap-4">
          <BaseInput v-model="newEvent.date" label="Date" type="date" />
          <BaseInput v-model="newEvent.time" label="Time" type="time" />
        </div>
        <BaseSelect
          v-model="newEvent.category"
          label="Category"
          :searchable="false"
          :options="[
            { label: 'Meeting', value: 'Meeting' },
            { label: 'Design', value: 'Design' },
            { label: 'Release', value: 'Release' },
            { label: 'Personal', value: 'Personal' }
          ]"
        />
      </div>
      <template #footer>
        <BaseButton variant="outline" @click="showAddModal = false">Cancel</BaseButton>
        <BaseButton variant="primary" @click="addEvent">Save Event</BaseButton>
      </template>
    </BaseModal>

    <!-- Event Detail Modal -->
    <BaseModal v-model="showDetailModal" size="sm" :title="selectedEvent?.title || 'Event Details'">
      <div v-if="selectedEvent" class="space-y-3 text-theme-sm text-gray-600 dark:text-gray-300">
        <div>
          <BaseBadge variant="primary">{{ selectedEvent.category }}</BaseBadge>
        </div>
        <div class="flex items-center gap-2">
          <CalendarIcon class="h-4 w-4 text-gray-400" />
          <span>{{ selectedEvent.date }}</span>
        </div>
        <div class="flex items-center gap-2">
          <Clock class="h-4 w-4 text-gray-400" />
          <span>{{ selectedEvent.time }}</span>
        </div>
      </div>
      <template #footer>
        <BaseButton variant="danger" size="sm" @click="deleteSelectedEvent">
          <template #icon-left><Trash2 class="h-4 w-4" /></template>
          Delete
        </BaseButton>
        <BaseButton variant="outline" size="sm" @click="selectedEvent = null">Close</BaseButton>
      </template>
    </BaseModal>
  </div>
</template>
