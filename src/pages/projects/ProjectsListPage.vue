<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import {
  Plus,
  Download,
  RotateCcw,
  Trash2
} from '@lucide/vue'
import { BaseBadge, BaseButton, BaseProgress, BaseRangeSlider } from '@/components/atoms'
import {
  AvatarGroup,
  BaseDrawer,
  BaseDropdown,
  BaseSelect,
  StatCard
} from '@/components/molecules'
import { DataTable, type TableColumn } from '@/components/organisms'
import {
  useConfirm,
  useProjects,
  useToast,
  type ProjectItem,
  type ProjectPriority,
  type ProjectStatus
} from '@/composables'
import { downloadCsv } from '@/utils/exportCsv'

const router = useRouter()
const { projects, updateProject, deleteProject, deleteMany } = useProjects()
const { confirm } = useConfirm()
const { addToast } = useToast()

// Inline Table Header Filters
const categoryFilter = ref('')
const clientFilter = ref('')
const priorityFilter = ref('')
const statusFilter = ref('')
const selectedIds = ref<(string | number)[]>([])

watch(() => projects.value.map((project) => project.id), (ids) => {
  const existing = new Set(ids)
  selectedIds.value = selectedIds.value.filter((id) => existing.has(String(id)))
})

// Quick Edit Drawer
const editingProject = ref<ProjectItem | null>(null)
const showEditDrawer = computed({
  get: () => editingProject.value !== null,
  set: (val) => {
    if (!val) editingProject.value = null
  }
})

const filteredProjects = computed(() => {
  return projects.value.filter((p) => {
    if (categoryFilter.value && p.category !== categoryFilter.value) return false
    if (clientFilter.value && !p.client.toLowerCase().includes(clientFilter.value.toLowerCase())) return false
    if (priorityFilter.value && p.priority !== priorityFilter.value) return false
    if (statusFilter.value && p.status !== statusFilter.value) return false
    return true
  })
})

const totalProjects = computed(() => filteredProjects.value.length)
const activeCount = computed(() => filteredProjects.value.filter((project) => project.status === 'Active').length)
const totalBudget = computed(() => filteredProjects.value.reduce((sum, project) => sum + project.budget, 0))
const avgProgress = computed(() => totalProjects.value
  ? Math.round(filteredProjects.value.reduce((sum, project) => sum + project.progress, 0) / totalProjects.value)
  : 0
)

const hasActiveFilters = computed(() =>
  Boolean(categoryFilter.value || clientFilter.value || priorityFilter.value || statusFilter.value)
)

const activeFilterKeys = computed(() => {
  const keys: string[] = []
  if (categoryFilter.value) keys.push('name')
  if (clientFilter.value) keys.push('client')
  if (priorityFilter.value) keys.push('progress')
  if (statusFilter.value) keys.push('status')
  return keys
})

const resetFilters = () => {
  categoryFilter.value = ''
  clientFilter.value = ''
  priorityFilter.value = ''
  statusFilter.value = ''
}

const columns: TableColumn[] = [
  { key: 'name', label: 'Project', sortable: true },
  { key: 'client', label: 'Client', sortable: true },
  { key: 'team', label: 'Team' },
  { key: 'progress', label: 'Progress', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'budget', label: 'Budget', sortable: true, align: 'right' },
  { key: 'actions', label: 'Actions', align: 'right' }
]

const statusVariant = (s: ProjectStatus) => {
  if (s === 'Completed') return 'success'
  if (s === 'Active') return 'primary'
  if (s === 'In Review') return 'warning'
  return 'neutral'
}

const priorityVariant = (p: ProjectPriority) => {
  if (p === 'High') return 'danger'
  if (p === 'Medium') return 'warning'
  return 'neutral'
}

const handleRowAction = async (action: string, project: ProjectItem) => {
  if (action === 'detail') {
    router.push(`/projects/${project.id}`)
  } else if (action === 'edit') {
    editingProject.value = { ...project }
  } else if (action === 'delete') {
    const ok = await confirm({
      title: `Delete "${project.name}"?`,
      message: 'This project and its timeline history will be removed from the workspace.',
      confirmText: 'Delete Project',
      variant: 'danger'
    })
    if (ok) {
      deleteProject(project.id)
      addToast('Project Deleted', `${project.code} has been removed.`, 'info')
    }
  }
}

const handleBulkDelete = async () => {
  const ok = await confirm({
    title: `Delete ${selectedIds.value.length} selected project(s)?`,
    message: 'All selected projects will be permanently removed from this list.',
    confirmText: 'Delete Selected',
    variant: 'danger'
  })
  if (ok) {
    deleteMany(selectedIds.value)
    addToast('Bulk Delete Complete', `${selectedIds.value.length} project(s) removed.`, 'info')
    selectedIds.value = []
  }
}

const saveQuickEdit = () => {
  if (!editingProject.value) return
  updateProject(editingProject.value.id, {
    status: editingProject.value.status,
    priority: editingProject.value.priority,
    progress: editingProject.value.progress
  })
  addToast('Updated!', `${editingProject.value.name} saved.`, 'success')
  editingProject.value = null
}

const exportProjectsCsv = () => {
  downloadCsv(
    'projects-report.csv',
    [
      { key: 'code', label: 'Code' },
      { key: 'name', label: 'Project Name' },
      { key: 'client', label: 'Client' },
      { key: 'category', label: 'Category' },
      { key: 'status', label: 'Status' },
      { key: 'priority', label: 'Priority' },
      { key: 'progress', label: 'Progress (%)' },
      { key: 'budget', label: 'Budget ($)' },
      { key: 'dueDate', label: 'Due Date' }
    ],
    filteredProjects.value
  )
  addToast('Exported!', `${filteredProjects.value.length} project(s) exported to CSV.`, 'success')
}
</script>

<template>
  <div class="space-y-8">
    <!-- Module Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">Projects</h1>
        <p class="mt-1 text-theme-sm text-gray-500 dark:text-gray-400">
          Manage delivery, budgets, and the people working on each project.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <BaseButton variant="outline" size="sm" @click="exportProjectsCsv">
          <template #icon-left><Download class="h-4 w-4" /></template>
          Export CSV
        </BaseButton>
        <RouterLink to="/projects/create">
          <BaseButton variant="primary" size="sm">
            <template #icon-left><Plus class="h-4 w-4" /></template>
            Create Project
          </BaseButton>
        </RouterLink>
      </div>
    </div>

    <section aria-label="Project summary" class="space-y-2">
      <p class="text-theme-xs text-gray-500 dark:text-gray-400">
        {{ hasActiveFilters ? 'Summary for the selected column filters. Table search narrows the rows below.' : 'Summary across all projects. Table search narrows the rows below.' }}
      </p>
      <div class="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 xl:grid-cols-4 dark:border-gray-800 dark:bg-gray-800">
        <StatCard title="Projects" :value="totalProjects" :bordered="false" />
        <StatCard title="Active projects" :value="activeCount" :bordered="false" />
        <StatCard title="Allocated budget" :value="`$${totalBudget.toLocaleString()}`" subtitle="USD" :bordered="false" />
        <StatCard title="Average progress" :value="`${avgProgress}%`" subtitle="Mean across these projects" :bordered="false" />
      </div>
    </section>

    <!-- Main DataTable with Unified thead Column Sort & Filter Dropdowns -->
    <DataTable
      v-model:selected="selectedIds"
      :columns="columns"
      :rows="filteredProjects"
      :active-filter-keys="activeFilterKeys"
      :page-size="5"
    >
      <template #toolbar>
        <BaseButton
          v-if="hasActiveFilters"
          variant="ghost"
          size="xs"
          @click="resetFilters"
        >
          <template #icon-left><RotateCcw class="h-3.5 w-3.5" /></template>
          Reset Filters
        </BaseButton>
        <BaseButton
          v-if="selectedIds.length > 0"
          variant="danger"
          size="xs"
          @click="handleBulkDelete"
        >
          <template #icon-left><Trash2 class="h-3.5 w-3.5" /></template>
          Delete ({{ selectedIds.length }})
        </BaseButton>
      </template>

      <!-- Per-Column Header Popover Filters -->
      <template #filter-name="{ close }">
        <div class="space-y-1">
          <button
            v-for="cat in ['', 'Web Platform', 'E-Commerce', 'SaaS Product']"
            :key="cat || 'all'"
            type="button"
            @click="categoryFilter = cat; close()"
            :class="[
              'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-theme-xs font-medium transition',
              categoryFilter === cat
                ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
                : 'hover:bg-gray-100 dark:hover:bg-white/5'
            ]"
          >
            <span>{{ cat || 'All Categories' }}</span>
          </button>
        </div>
      </template>

      <template #filter-client>
        <input
          v-model="clientFilter"
          type="text"
          placeholder="Search client name..."
          class="w-full rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-theme-xs text-gray-800 placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
        />
      </template>

      <template #filter-progress="{ close }">
        <div class="space-y-1">
          <button
            v-for="prio in ['', 'High', 'Medium', 'Low']"
            :key="prio || 'all'"
            type="button"
            @click="priorityFilter = prio; close()"
            :class="[
              'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-theme-xs font-medium transition',
              priorityFilter === prio
                ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
                : 'hover:bg-gray-100 dark:hover:bg-white/5'
            ]"
          >
            <span>{{ prio ? `${prio} Priority` : 'All Priorities' }}</span>
          </button>
        </div>
      </template>

      <template #filter-status="{ close }">
        <div class="space-y-1">
          <button
            v-for="st in ['', 'Active', 'In Review', 'Completed', 'On Hold']"
            :key="st || 'all'"
            type="button"
            @click="statusFilter = st; close()"
            :class="[
              'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-theme-xs font-medium transition',
              statusFilter === st
                ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
                : 'hover:bg-gray-100 dark:hover:bg-white/5'
            ]"
          >
            <span>{{ st || 'All Statuses' }}</span>
          </button>
        </div>
      </template>

      <!-- Table Cells -->
      <template #cell-name="{ row }">
        <RouterLink :to="`/projects/${row.id}`" class="group block max-w-80 whitespace-normal">
          <div class="flex items-center gap-2">
            <span class="font-semibold text-gray-900 transition group-hover:text-brand-500 dark:text-white">
              {{ row.name }}
            </span>
            <BaseBadge :variant="priorityVariant(row.priority)" size="sm">{{ row.priority }}</BaseBadge>
          </div>
          <p class="mt-0.5 text-theme-xs text-gray-400">{{ row.code }} · {{ row.category }} · Due {{ row.dueDate }}</p>
        </RouterLink>
      </template>

      <template #cell-team="{ row }">
        <AvatarGroup :members="row.team" :max="3" size="xs" />
      </template>

      <template #cell-progress="{ row }">
        <div class="w-32">
          <BaseProgress
            :value="row.progress"
            size="sm"
            :variant="row.progress === 100 ? 'success' : row.progress < 40 ? 'warning' : 'primary'"
          />
        </div>
      </template>

      <template #cell-status="{ value }">
        <BaseBadge :variant="statusVariant(value)" dot>{{ value }}</BaseBadge>
      </template>

      <template #cell-budget="{ value }">
        <span class="font-semibold text-gray-900 dark:text-white">${{ Number(value).toLocaleString() }}</span>
      </template>

      <template #cell-actions="{ row }">
        <div class="flex justify-end">
          <BaseDropdown
            :items="[
              { id: 'detail', label: 'View Detail' },
              { id: 'edit', label: 'Quick Edit' },
              { id: 'div', label: '', divider: true },
              { id: 'delete', label: 'Delete Project', danger: true }
            ]"
            @select="(action) => handleRowAction(action, row as ProjectItem)"
          />
        </div>
      </template>
    </DataTable>

    <!-- Quick Edit Slide-Over Drawer -->
    <BaseDrawer
      v-model="showEditDrawer"
      :title="editingProject?.name || 'Quick Edit Project'"
      :subtitle="editingProject ? `${editingProject.code} · ${editingProject.client}` : ''"
    >
      <div v-if="editingProject" class="space-y-5">
        <BaseSelect
          v-model="editingProject.status"
          label="Project Status"
          :searchable="false"
          :options="[
            { label: 'Active', value: 'Active' },
            { label: 'In Review', value: 'In Review' },
            { label: 'Completed', value: 'Completed' },
            { label: 'On Hold', value: 'On Hold' }
          ]"
        />
        <BaseSelect
          v-model="editingProject.priority"
          label="Priority Level"
          :searchable="false"
          :options="[
            { label: 'High', value: 'High' },
            { label: 'Medium', value: 'Medium' },
            { label: 'Low', value: 'Low' }
          ]"
        />
        <BaseRangeSlider v-model="editingProject.progress" label="Completion Progress" unit="%" />
      </div>
      <template #footer>
        <BaseButton variant="outline" size="sm" @click="editingProject = null">Cancel</BaseButton>
        <BaseButton variant="primary" size="sm" @click="saveQuickEdit">Save Changes</BaseButton>
      </template>
    </BaseDrawer>
  </div>
</template>
