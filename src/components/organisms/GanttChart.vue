<script setup lang="ts">
import { ref, computed } from 'vue'
import { Plus, Trash2 } from '@lucide/vue'
import BaseBadge from '@/components/atoms/BaseBadge.vue'
import BaseAvatar from '@/components/atoms/BaseAvatar.vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import BaseInput from '@/components/atoms/BaseInput.vue'
import BaseRangeSlider from '@/components/atoms/BaseRangeSlider.vue'
import BaseModal from '@/components/molecules/BaseModal.vue'
import BaseSelect from '@/components/molecules/BaseSelect.vue'

export interface GanttTask {
  id: number
  name: string
  assignee: string
  startDay: number // 1..20
  duration: number // days
  progress: number // 0..100
  status: 'On Track' | 'At Risk' | 'Completed'
  color: string
}

interface Props {
  modelValue?: GanttTask[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [tasks: GanttTask[]]
}>()

const totalDays = 20
const days = Array.from({ length: totalDays }, (_, i) => i + 1)
const todayDay = 9

const filterStatus = ref<string>('All')
const showAddModal = ref(false)
const editingTask = ref<GanttTask | null>(null)
const showEditModal = computed({
  get: () => editingTask.value !== null,
  set: (v) => {
    if (!v) editingTask.value = null
  }
})

const internalTasks = ref<GanttTask[]>([
  {
    id: 1,
    name: 'Project Kickoff & Architecture',
    assignee: 'Gading Pratama',
    startDay: 1,
    duration: 4,
    progress: 100,
    status: 'Completed',
    color: 'bg-success-500'
  },
  {
    id: 2,
    name: 'Atomic Design System Tokens',
    assignee: 'Alya Putri',
    startDay: 3,
    duration: 5,
    progress: 100,
    status: 'Completed',
    color: 'bg-brand-500'
  },
  {
    id: 3,
    name: 'Core UI Molecules & Inputs',
    assignee: 'Rizky Akbar',
    startDay: 6,
    duration: 6,
    progress: 75,
    status: 'On Track',
    color: 'bg-indigo-500'
  },
  {
    id: 4,
    name: 'Kanban, Gantt & Calendar Views',
    assignee: 'Gading Pratama',
    startDay: 8,
    duration: 7,
    progress: 55,
    status: 'On Track',
    color: 'bg-violet-500'
  },
  {
    id: 5,
    name: 'Auth & Security Integration',
    assignee: 'Nadia Kusuma',
    startDay: 11,
    duration: 5,
    progress: 30,
    status: 'At Risk',
    color: 'bg-warning-500'
  },
  {
    id: 6,
    name: 'QA Testing & Production Release',
    assignee: 'Rizky Akbar',
    startDay: 15,
    duration: 5,
    progress: 10,
    status: 'On Track',
    color: 'bg-blue-light-500'
  }
])

const tasks = computed({
  get: () => (props.modelValue !== undefined ? props.modelValue : internalTasks.value),
  set: (val) => {
    internalTasks.value = val
    emit('update:modelValue', val)
  }
})

const newMilestone = ref({
  name: '',
  assignee: 'Gading Pratama',
  startDay: '10',
  duration: '4',
  progress: '25',
  status: 'On Track' as GanttTask['status']
})

const filteredTasks = computed(() => {
  if (filterStatus.value === 'All') return tasks.value
  return tasks.value.filter((t) => t.status === filterStatus.value)
})

const statusVariant = (status: GanttTask['status']) => {
  if (status === 'Completed') return 'success'
  if (status === 'At Risk') return 'warning'
  return 'primary'
}

const colorForStatus = (status: GanttTask['status']) => {
  if (status === 'Completed') return 'bg-success-500'
  if (status === 'At Risk') return 'bg-warning-500'
  return 'bg-brand-500'
}

const openEdit = (task: GanttTask) => {
  editingTask.value = { ...task }
}

const saveEdit = () => {
  if (!editingTask.value) return
  const updated = {
    ...editingTask.value,
    status: editingTask.value.progress === 100 ? 'Completed' : editingTask.value.status,
    color: colorForStatus(editingTask.value.progress === 100 ? 'Completed' : editingTask.value.status)
  }
  tasks.value = tasks.value.map((t) => (t.id === updated.id ? updated : t))
  editingTask.value = null
}

const deleteEditing = () => {
  if (!editingTask.value) return
  tasks.value = tasks.value.filter((t) => t.id !== editingTask.value?.id)
  editingTask.value = null
}

const addMilestone = () => {
  if (!newMilestone.value.name.trim()) return
  const start = Math.min(totalDays, Math.max(1, Number(newMilestone.value.startDay) || 1))
  const dur = Math.min(totalDays - start + 1, Math.max(1, Number(newMilestone.value.duration) || 3))
  const prog = Math.min(100, Math.max(0, Number(newMilestone.value.progress) || 0))

  tasks.value = [
    ...tasks.value,
    {
      id: Date.now(),
      name: newMilestone.value.name,
      assignee: newMilestone.value.assignee,
      startDay: start,
      duration: dur,
      progress: prog,
      status: newMilestone.value.status,
      color: colorForStatus(newMilestone.value.status)
    }
  ]
  newMilestone.value.name = ''
  showAddModal.value = false
}
</script>

<template>
  <div class="rounded-2xl border border-gray-200/80 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-900">
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-4 sm:p-5 dark:border-gray-800">
      <div>
        <h3 class="text-base font-semibold text-gray-900 dark:text-white">Q4 Product Roadmap — Gantt Timeline</h3>
        <p class="text-theme-xs text-gray-500 dark:text-gray-400">Click any milestone bar or card to update progress &amp; status</p>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <div class="flex items-center gap-1 rounded-xl bg-gray-100 p-1 dark:bg-gray-800">
          <button
            v-for="tab in ['All', 'On Track', 'At Risk', 'Completed']"
            :key="tab"
            type="button"
            @click="filterStatus = tab"
            :class="[
              'rounded-lg px-2.5 py-1.5 text-theme-xs font-medium transition sm:px-3',
              filterStatus === tab
                ? 'bg-white text-gray-900 shadow-2xs dark:bg-gray-900 dark:text-white'
                : 'text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200'
            ]"
          >
            {{ tab }}
          </button>
        </div>

        <BaseButton variant="primary" size="sm" @click="showAddModal = true">
          <template #icon-left><Plus class="h-4 w-4" /></template>
          Add Milestone
        </BaseButton>
      </div>
    </div>

    <!-- Mobile & Tablet Card Timeline View (< lg) -->
    <div class="space-y-3 p-4 lg:hidden">
      <button
        v-for="task in filteredTasks"
        :key="`m-${task.id}`"
        type="button"
        @click="openEdit(task)"
        class="block w-full rounded-xl border border-gray-200/80 bg-gray-50/50 p-3.5 text-left transition hover:border-brand-300 dark:border-gray-800 dark:bg-white/[0.02]"
      >
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <p class="text-theme-sm font-semibold text-gray-900 dark:text-white">{{ task.name }}</p>
            <p class="mt-0.5 text-theme-xs text-gray-500 dark:text-gray-400">
              Day {{ task.startDay }} – {{ task.startDay + task.duration - 1 }} · {{ task.duration }}d
            </p>
          </div>
          <BaseBadge :variant="statusVariant(task.status)" size="sm">{{ task.status }}</BaseBadge>
        </div>

        <div class="mt-3 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <BaseAvatar :name="task.assignee" size="xs" />
            <span class="text-theme-xs text-gray-600 dark:text-gray-300">{{ task.assignee }}</span>
          </div>
          <span class="text-theme-xs font-semibold text-gray-700 dark:text-gray-200">{{ task.progress }}%</span>
        </div>

        <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
          <div :class="['h-full rounded-full transition-all', task.color]" :style="{ width: `${task.progress}%` }" />
        </div>
      </button>
    </div>

    <!-- Desktop Split Gantt Table (lg+) -->
    <div class="hidden overflow-x-auto lg:block">
      <div class="min-w-[960px]">
        <!-- Timeline Header -->
        <div class="grid grid-cols-12 border-b border-gray-100 bg-gray-50/70 text-theme-xs font-semibold text-gray-500 dark:border-gray-800 dark:bg-gray-800/50 dark:text-gray-400">
          <div class="col-span-5 grid grid-cols-12 border-r border-gray-200/70 px-4 py-3 dark:border-gray-800">
            <span class="col-span-6">Task Name</span>
            <span class="col-span-3">Owner</span>
            <span class="col-span-3 text-right">Status</span>
          </div>

          <div class="col-span-7 grid" :style="{ gridTemplateColumns: `repeat(${totalDays}, minmax(0, 1fr))` }">
            <div
              v-for="d in days"
              :key="d"
              :class="[
                'border-r border-gray-100 py-3 text-center text-theme-xs dark:border-gray-800/80',
                d === todayDay ? 'bg-brand-50 font-bold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400' : ''
              ]"
            >
              D{{ d }}
            </div>
          </div>
        </div>

        <!-- Rows -->
        <div class="divide-y divide-gray-100 dark:divide-gray-800">
          <div
            v-for="task in filteredTasks"
            :key="task.id"
            @click="openEdit(task)"
            class="grid cursor-pointer grid-cols-12 items-center transition-colors hover:bg-gray-50/70 dark:hover:bg-gray-800/30"
          >
            <!-- Left Info Columns -->
            <div class="col-span-5 grid grid-cols-12 items-center gap-2 border-r border-gray-200/70 px-4 py-3.5 dark:border-gray-800">
              <div class="col-span-6 min-w-0">
                <p class="truncate text-theme-sm font-medium text-gray-900 dark:text-white">{{ task.name }}</p>
                <p class="text-theme-xs text-gray-400">Day {{ task.startDay }} – {{ task.startDay + task.duration - 1 }} ({{ task.progress }}%)</p>
              </div>
              <div class="col-span-3 flex items-center gap-2 min-w-0">
                <BaseAvatar :name="task.assignee" size="xs" />
                <span class="truncate text-theme-xs text-gray-600 dark:text-gray-300">{{ task.assignee.split(' ')[0] }}</span>
              </div>
              <div class="col-span-3 text-right">
                <BaseBadge :variant="statusVariant(task.status)" size="sm">{{ task.status }}</BaseBadge>
              </div>
            </div>

            <!-- Right Timeline Bars -->
            <div
              class="relative col-span-7 grid h-full items-center py-3"
              :style="{ gridTemplateColumns: `repeat(${totalDays}, minmax(0, 1fr))` }"
            >
              <!-- Today Vertical Line -->
              <div
                class="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-brand-500/60"
                :style="{ left: `${((todayDay - 0.5) / totalDays) * 100}%` }"
              />

              <!-- Bar -->
              <div
                class="relative z-20 mx-0.5 h-7 overflow-hidden rounded-lg bg-gray-200/80 shadow-2xs transition hover:ring-2 hover:ring-brand-400 dark:bg-gray-700/70"
                :style="{
                  gridColumnStart: task.startDay,
                  gridColumnEnd: `span ${task.duration}`
                }"
                :title="`Click to edit ${task.name} (${task.progress}%)`"
              >
                <div
                  :class="['h-full rounded-lg transition-all duration-300 flex items-center px-2', task.color]"
                  :style="{ width: `${task.progress}%` }"
                >
                  <span class="truncate text-theme-xs font-semibold text-white">{{ task.progress }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Milestone Modal -->
    <BaseModal v-model="showAddModal" title="Add Roadmap Milestone" subtitle="Schedule a new task on the Gantt timeline">
      <div class="space-y-4">
        <BaseInput v-model="newMilestone.name" label="Milestone Name" placeholder="e.g. Performance Audit" required />
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <BaseInput v-model="newMilestone.assignee" label="Owner" placeholder="Gading Pratama" />
          <BaseSelect
            v-model="newMilestone.status"
            label="Status"
            :searchable="false"
            :options="[
              { label: 'On Track', value: 'On Track' },
              { label: 'At Risk', value: 'At Risk' },
              { label: 'Completed', value: 'Completed' }
            ]"
          />
        </div>
        <div class="grid grid-cols-3 gap-3">
          <BaseInput v-model="newMilestone.startDay" label="Start (1-20)" type="number" />
          <BaseInput v-model="newMilestone.duration" label="Days" type="number" />
          <BaseInput v-model="newMilestone.progress" label="Progress %" type="number" />
        </div>
      </div>
      <template #footer>
        <BaseButton variant="outline" @click="showAddModal = false">Cancel</BaseButton>
        <BaseButton variant="primary" @click="addMilestone">Add Milestone</BaseButton>
      </template>
    </BaseModal>

    <!-- Interactive Edit Milestone Modal -->
    <BaseModal v-model="showEditModal" title="Update Milestone Progress" subtitle="Adjust progress slider, status, or remove milestone">
      <div v-if="editingTask" class="space-y-4">
        <BaseInput v-model="editingTask.name" label="Milestone Name" />
        <BaseRangeSlider v-model="editingTask.progress" label="Completion Progress" unit="%" />
        <BaseSelect
          v-model="editingTask.status"
          label="Status"
          :searchable="false"
          :options="[
            { label: 'On Track', value: 'On Track' },
            { label: 'At Risk', value: 'At Risk' },
            { label: 'Completed', value: 'Completed' }
          ]"
        />
      </div>
      <template #footer>
        <BaseButton variant="danger" size="sm" @click="deleteEditing">
          <template #icon-left><Trash2 class="h-4 w-4" /></template>
          Delete
        </BaseButton>
        <BaseButton variant="outline" size="sm" @click="editingTask = null">Cancel</BaseButton>
        <BaseButton variant="primary" size="sm" @click="saveEdit">Save Changes</BaseButton>
      </template>
    </BaseModal>
  </div>
</template>
