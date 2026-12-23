<script setup lang="ts">
import { ref, computed } from 'vue'
import { Plus, MessageSquare, Paperclip, Calendar as CalendarIcon, Trash2, ChevronLeft, ChevronRight } from '@lucide/vue'
import BaseBadge from '@/components/atoms/BaseBadge.vue'
import BaseAvatar from '@/components/atoms/BaseAvatar.vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import BaseModal from '@/components/molecules/BaseModal.vue'
import BaseInput from '@/components/atoms/BaseInput.vue'
import BaseSelect from '@/components/molecules/BaseSelect.vue'

export interface KanbanTask {
  id: string
  title: string
  tag: string
  priority: 'Low' | 'Medium' | 'High'
  assignee: string
  dueDate: string
  comments: number
  attachments: number
  columnId: string
}

export interface KanbanColumn {
  id: string
  title: string
  dotColor: string
}

interface Props {
  modelValue?: KanbanTask[]
  columns?: KanbanColumn[]
}

const defaultColumns: KanbanColumn[] = [
  { id: 'backlog', title: 'Backlog', dotColor: 'bg-gray-400' },
  { id: 'in_progress', title: 'In Progress', dotColor: 'bg-brand-500' },
  { id: 'review', title: 'In Review', dotColor: 'bg-warning-500' },
  { id: 'done', title: 'Completed', dotColor: 'bg-success-500' }
]

const defaultTasks: KanbanTask[] = [
  {
    id: 'TASK-101',
    title: 'Design Atomic Design token architecture',
    tag: 'Design System',
    priority: 'High',
    assignee: 'Gading Pratama',
    dueDate: 'Nov 28',
    comments: 5,
    attachments: 2,
    columnId: 'done'
  },
  {
    id: 'TASK-102',
    title: 'Implement draggable Kanban board columns',
    tag: 'Frontend',
    priority: 'High',
    assignee: 'Alya Putri',
    dueDate: 'Nov 30',
    comments: 3,
    attachments: 1,
    columnId: 'in_progress'
  },
  {
    id: 'TASK-103',
    title: 'Build interactive Gantt timeline table',
    tag: 'Analytics',
    priority: 'Medium',
    assignee: 'Rizky Akbar',
    dueDate: 'Dec 02',
    comments: 2,
    attachments: 4,
    columnId: 'in_progress'
  },
  {
    id: 'TASK-104',
    title: 'Integrate OAuth2 & SSO login flow',
    tag: 'Security',
    priority: 'High',
    assignee: 'Nadia Kusuma',
    dueDate: 'Dec 04',
    comments: 7,
    attachments: 2,
    columnId: 'review'
  },
  {
    id: 'TASK-105',
    title: 'Add dark mode contrast audit across modals',
    tag: 'QA',
    priority: 'Low',
    assignee: 'Gading Pratama',
    dueDate: 'Dec 08',
    comments: 1,
    attachments: 0,
    columnId: 'backlog'
  }
]

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [tasks: KanbanTask[]]
}>()

const activeColumns = computed(() => props.columns ?? defaultColumns)
const internalTasks = ref<KanbanTask[]>(defaultTasks)
let taskSequence = 100 + defaultTasks.length

const tasks = computed({
  get: () => (props.modelValue !== undefined ? props.modelValue : internalTasks.value),
  set: (val) => {
    internalTasks.value = val
    emit('update:modelValue', val)
  }
})

const draggedTaskId = ref<string | null>(null)
const dragOverCol = ref<string | null>(null)

const showAddModal = ref(false)
const newTask = ref({
  title: '',
  tag: 'Frontend',
  priority: 'Medium' as 'Low' | 'Medium' | 'High',
  assignee: 'Gading Pratama',
  columnId: 'backlog'
})

const getTasksByColumn = (colId: string) => tasks.value.filter((t) => t.columnId === colId)

const onDragStart = (taskId: string) => {
  draggedTaskId.value = taskId
}

const moveTaskToColumn = (taskId: string, colId: string) => {
  tasks.value = tasks.value.map((t) => (t.id === taskId ? { ...t, columnId: colId } : t))
}

const shiftTaskColumn = (task: KanbanTask, direction: -1 | 1) => {
  const idx = activeColumns.value.findIndex((c) => c.id === task.columnId)
  const target = activeColumns.value[idx + direction]
  if (target) moveTaskToColumn(task.id, target.id)
}

const deleteTask = (taskId: string) => {
  tasks.value = tasks.value.filter((t) => t.id !== taskId)
}

const onDrop = (colId: string) => {
  if (draggedTaskId.value) {
    moveTaskToColumn(draggedTaskId.value, colId)
  }
  draggedTaskId.value = null
  dragOverCol.value = null
}

const priorityVariant = (p: KanbanTask['priority']) => {
  if (p === 'High') return 'danger'
  if (p === 'Medium') return 'warning'
  return 'neutral'
}

const openAddModal = (colId: string) => {
  newTask.value.columnId = colId
  showAddModal.value = true
}

const addTask = () => {
  if (!newTask.value.title.trim()) return
  let id: string
  do {
    id = `TASK-${++taskSequence}`
  } while (tasks.value.some((task) => task.id === id))

  tasks.value = [
    ...tasks.value,
    {
      id,
      title: newTask.value.title,
      tag: newTask.value.tag,
      priority: newTask.value.priority,
      assignee: newTask.value.assignee,
      dueDate: 'Dec 12',
      comments: 0,
      attachments: 0,
      columnId: newTask.value.columnId
    }
  ]
  newTask.value.title = ''
  showAddModal.value = false
}
</script>

<template>
  <div>
    <div class="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
      <div
        v-for="(col, colIndex) in activeColumns"
        :key="col.id"
        @dragover.prevent="dragOverCol = col.id"
        @dragleave="dragOverCol = null"
        @drop="onDrop(col.id)"
        :class="[
          'flex flex-col rounded-2xl border p-4 transition-colors',
          dragOverCol === col.id
            ? 'border-brand-400 bg-brand-50/40 dark:border-brand-500/50 dark:bg-brand-500/10'
            : 'border-gray-200/80 bg-gray-100/70 dark:border-gray-800 dark:bg-gray-900/60'
        ]"
      >
        <div class="mb-4 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="h-2.5 w-2.5 rounded-full" :class="col.dotColor" />
            <h3 class="text-theme-sm font-semibold text-gray-800 dark:text-gray-100">{{ col.title }}</h3>
            <span class="rounded-full bg-white px-2 py-0.5 text-theme-xs font-semibold text-gray-600 shadow-2xs dark:bg-gray-800 dark:text-gray-300">
              {{ getTasksByColumn(col.id).length }}
            </span>
          </div>
          <button
            type="button"
            @click="openAddModal(col.id)"
            class="rounded-lg p-1 text-gray-400 hover:bg-white hover:text-gray-700 dark:hover:bg-gray-800 dark:hover:text-gray-200"
            title="Add task"
          >
            <Plus class="h-4 w-4" />
          </button>
        </div>

        <div class="flex flex-1 flex-col gap-3 min-h-[220px]">
          <div
            v-for="task in getTasksByColumn(col.id)"
            :key="task.id"
            draggable="true"
            @dragstart="onDragStart(task.id)"
            class="group cursor-grab rounded-xl border border-gray-200/80 bg-white p-4 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-md active:cursor-grabbing dark:border-gray-800 dark:bg-gray-900"
          >
            <div class="mb-2.5 flex items-center justify-between gap-2">
              <span class="text-theme-xs font-semibold text-gray-400">{{ task.id }}</span>
              <div class="flex items-center gap-1.5">
                <BaseBadge :variant="priorityVariant(task.priority)" size="sm">
                  {{ task.priority }}
                </BaseBadge>
                <button
                  type="button"
                  @click="deleteTask(task.id)"
                  class="rounded-md p-1 text-gray-400 opacity-100 transition hover:bg-error-50 hover:text-error-500 md:opacity-0 md:group-hover:opacity-100 dark:hover:bg-error-500/10"
                  title="Delete task"
                >
                  <Trash2 class="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <h4 class="text-theme-sm font-semibold text-gray-900 dark:text-white leading-snug">
              {{ task.title }}
            </h4>

            <div class="mt-2.5 flex items-center justify-between">
              <span class="inline-block rounded-md bg-gray-100 px-2 py-0.5 text-theme-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                {{ task.tag }}
              </span>

              <!-- Touch/Keyboard friendly quick move (always visible on mobile/tablet) -->
              <div class="flex items-center gap-0.5 opacity-100 transition md:opacity-0 md:group-hover:opacity-100">
                <button
                  v-if="colIndex > 0"
                  type="button"
                  @click="shiftTaskColumn(task, -1)"
                  class="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800"
                  title="Move left"
                >
                  <ChevronLeft class="h-3.5 w-3.5" />
                </button>
                <button
                  v-if="colIndex < activeColumns.length - 1"
                  type="button"
                  @click="shiftTaskColumn(task, 1)"
                  class="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800"
                  title="Move right"
                >
                  <ChevronRight class="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div class="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 dark:border-gray-800">
              <div class="flex items-center gap-3 text-theme-xs text-gray-400">
                <span class="inline-flex items-center gap-1">
                  <MessageSquare class="h-3.5 w-3.5" /> {{ task.comments }}
                </span>
                <span class="inline-flex items-center gap-1">
                  <Paperclip class="h-3.5 w-3.5" /> {{ task.attachments }}
                </span>
                <span class="inline-flex items-center gap-1">
                  <CalendarIcon class="h-3.5 w-3.5" /> {{ task.dueDate }}
                </span>
              </div>
              <BaseAvatar :name="task.assignee" size="xs" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <BaseModal v-model="showAddModal" title="Add Kanban Task" subtitle="Create a new card on the board">
      <div class="space-y-4">
        <BaseInput v-model="newTask.title" label="Task Title" placeholder="e.g. Refactor dashboard widgets" required />
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <BaseInput v-model="newTask.tag" label="Tag / Category" placeholder="Frontend" />
          <BaseSelect
            v-model="newTask.priority"
            label="Priority"
            :searchable="false"
            :options="[
              { label: 'Low', value: 'Low' },
              { label: 'Medium', value: 'Medium' },
              { label: 'High', value: 'High' }
            ]"
          />
        </div>
      </div>
      <template #footer>
        <BaseButton variant="outline" @click="showAddModal = false">Cancel</BaseButton>
        <BaseButton variant="primary" @click="addTask">Create Task</BaseButton>
      </template>
    </BaseModal>
  </div>
</template>
