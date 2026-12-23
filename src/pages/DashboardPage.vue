<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Plus } from '@lucide/vue'
import { BaseBadge, BaseProgress } from '@/components/atoms'
import { StatCard } from '@/components/molecules'
import DataTable, { type TableColumn } from '@/components/organisms/DataTable.vue'
import { useProjects, useI18n, type ProjectStatus } from '@/composables'

const { projects } = useProjects()
const { t } = useI18n()

const activeProjects = computed(() => projects.value.filter((project) => project.status === 'Active'))
const completedProjects = computed(() => projects.value.filter((project) => project.status === 'Completed'))
const allocatedBudget = computed(() => projects.value.reduce((sum, project) => sum + project.budget, 0))
const averageProgress = computed(() =>
  projects.value.length
    ? Math.round(projects.value.reduce((sum, project) => sum + project.progress, 0) / projects.value.length)
    : 0
)
const upcomingProjects = computed(() =>
  projects.value
    .filter((project) => project.status !== 'Completed' && project.dueDate)
    .slice()
    .sort((first, second) => first.dueDate.localeCompare(second.dueDate))
    .slice(0, 4)
)

const statuses: ProjectStatus[] = ['Active', 'In Review', 'On Hold', 'Completed']
const statusCounts = computed(() =>
  statuses.map((status) => ({
    status,
    count: projects.value.filter((project) => project.status === status).length
  }))
)

const columns: TableColumn[] = [
  { key: 'name', label: 'Project', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'dueDate', label: 'Due date', sortable: true, sortType: 'date' },
  { key: 'progress', label: 'Progress', sortable: true, sortType: 'number', align: 'right' }
]

const statusVariant = (status: ProjectStatus) => {
  if (status === 'Completed') return 'success'
  if (status === 'Active') return 'primary'
  if (status === 'In Review') return 'warning'
  return 'neutral'
}

const formatDate = (value: string) =>
  value
    ? new Date(`${value}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : 'No date'
</script>

<template>
  <div class="space-y-8">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight text-gray-950 dark:text-white">
          {{ t('dashboard.title') }}
        </h1>
        <p class="mt-1.5 max-w-2xl text-theme-sm leading-6 text-gray-600 dark:text-gray-400">
          {{ t('dashboard.subtitle') }}
        </p>
      </div>
      <RouterLink
        to="/projects/create"
        class="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-brand-500 px-4 py-2 text-theme-sm font-medium text-white transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/12 sm:self-auto"
      >
        <Plus class="h-4 w-4" aria-hidden="true" /> New project
      </RouterLink>
    </div>

    <section
      aria-label="Portfolio summary"
      class="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 xl:grid-cols-4 dark:border-gray-800 dark:bg-gray-800"
    >
      <StatCard
        title="Total projects"
        :value="projects.length"
        subtitle="Across the workspace"
        :bordered="false"
      />
      <StatCard
        title="Active projects"
        :value="activeProjects.length"
        :subtitle="`${completedProjects.length} completed`"
        :bordered="false"
      />
      <StatCard
        title="Allocated budget"
        :value="
          allocatedBudget.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
          })
        "
        subtitle="USD · all projects"
        :bordered="false"
      />
      <StatCard
        title="Average progress"
        :value="`${averageProgress}%`"
        subtitle="Mean across all projects"
        :bordered="false"
      />
    </section>

    <div class="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_18rem]">
      <section class="min-w-0" aria-labelledby="projects-heading">
        <div class="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 id="projects-heading" class="text-base font-semibold text-gray-950 dark:text-white">
              Project portfolio
            </h2>
            <p class="mt-1 text-theme-sm text-gray-500 dark:text-gray-400">
              Status, deadlines, and progress in one place.
            </p>
          </div>
          <RouterLink
            to="/projects"
            class="shrink-0 text-theme-sm font-medium text-brand-700 hover:underline dark:text-brand-400"
            >View all projects</RouterLink
          >
        </div>
        <DataTable :columns="columns" :rows="projects" :page-size="5" :selectable="false">
          <template #cell-name="{ row }">
            <RouterLink
              :to="`/projects/${row.id}`"
              class="block min-w-52 max-w-72 whitespace-normal font-medium text-gray-950 hover:text-brand-700 dark:text-gray-100 dark:hover:text-brand-400"
            >
              {{ row.name }}
              <span class="mt-1 block text-theme-xs font-normal text-gray-500 dark:text-gray-400">{{
                row.client
              }}</span>
            </RouterLink>
          </template>
          <template #cell-status="{ value }"
            ><BaseBadge :variant="statusVariant(value)" dot>{{ value }}</BaseBadge></template
          >
          <template #cell-dueDate="{ value }"
            ><span class="tabular-nums">{{ formatDate(value) }}</span></template
          >
          <template #cell-progress="{ value }">
            <div class="ml-auto flex w-28 items-center gap-3">
              <BaseProgress :value="value" :show-value="false" size="sm" class="flex-1" />
              <span class="w-9 text-right text-theme-xs tabular-nums">{{ value }}%</span>
            </div>
          </template>
        </DataTable>
      </section>

      <aside class="grid gap-8 sm:grid-cols-2 xl:grid-cols-1">
        <section aria-labelledby="deadlines-heading">
          <h2 id="deadlines-heading" class="text-base font-semibold text-gray-950 dark:text-white">
            Next deadlines
          </h2>
          <p class="mt-1 text-theme-sm text-gray-500 dark:text-gray-400">Unfinished projects, earliest first.</p>
          <ul class="mt-4 divide-y divide-gray-200 dark:divide-gray-800">
            <li v-for="project in upcomingProjects" :key="project.id" class="py-3.5 first:pt-0">
              <RouterLink
                :to="`/projects/${project.id}`"
                class="group flex items-start justify-between gap-3"
              >
                <span class="min-w-0">
                  <span
                    class="block text-theme-sm font-medium leading-5 text-gray-800 group-hover:text-brand-700 dark:text-gray-200 dark:group-hover:text-brand-400"
                    >{{ project.name }}</span
                  >
                  <span class="mt-1 block text-theme-xs text-gray-500 dark:text-gray-400">{{
                    project.client
                  }}</span>
                </span>
                <time
                  :datetime="project.dueDate"
                  class="shrink-0 pt-0.5 text-theme-xs tabular-nums text-gray-600 dark:text-gray-400"
                  >{{ formatDate(project.dueDate) }}</time
                >
              </RouterLink>
            </li>
          </ul>
          <p v-if="!upcomingProjects.length" class="mt-4 text-theme-sm text-gray-500">No upcoming deadlines.</p>
        </section>
        <section aria-labelledby="status-heading">
          <h2 id="status-heading" class="text-base font-semibold text-gray-950 dark:text-white">By status</h2>
          <div class="mt-4 space-y-4">
            <div v-for="item in statusCounts" :key="item.status">
              <div class="mb-1.5 flex items-center justify-between text-theme-sm">
                <span class="text-gray-600 dark:text-gray-400">{{ item.status }}</span>
                <span class="tabular-nums text-gray-900 dark:text-gray-100">{{ item.count }}</span>
              </div>
              <BaseProgress
                :value="projects.length ? (item.count / projects.length) * 100 : 0"
                :show-value="false"
                size="sm"
                :variant="item.status === 'Completed' ? 'success' : 'primary'"
              />
            </div>
          </div>
        </section>
      </aside>
    </div>
  </div>
</template>
