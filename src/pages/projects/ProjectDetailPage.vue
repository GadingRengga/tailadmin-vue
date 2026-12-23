<script setup lang="ts">
import { ref, computed } from 'vue'
import { sanitizeHtml } from '@/utils/sanitizeHtml'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import {
  ArrowLeft,
  Pencil,
  Send,
  FolderKanban,
  FileText,
  Clock,
  Image as ImageIcon,
  CheckSquare,
  Globe,
  Bell
} from '@lucide/vue'
import {
  BaseBadge,
  BaseButton,
  BaseInput,
  BaseProgress,
  BaseRangeSlider
} from '@/components/atoms'
import {
  AvatarGroup,
  BaseAccordion,
  BaseCard,
  BaseDrawer,
  BaseDropdown,
  BaseEmptyState,
  BaseFileUpload,
  BaseSelect,
  BaseTabs,
  BaseTimeline,
  ImageLightbox
} from '@/components/molecules'
import {
  useConfirm,
  useProjects,
  useToast,
  type ProjectPriority,
  type ProjectStatus
} from '@/composables'

const route = useRoute()
const router = useRouter()
const { getById, updateProject, addTimelineNote, deleteProject } = useProjects()
const { confirm } = useConfirm()
const { addToast } = useToast()

const project = computed(() => getById(String(route.params.id)))
const activeTab = ref('overview')

const noteTitle = ref('')
const noteDesc = ref('')

const showEditDrawer = ref(false)
const editForm = ref({
  status: 'Active' as ProjectStatus,
  priority: 'High' as ProjectPriority,
  progress: 50
})

const openEdit = () => {
  if (!project.value) return
  editForm.value = {
    status: project.value.status,
    priority: project.value.priority,
    progress: project.value.progress
  }
  showEditDrawer.value = true
}

const saveEdit = () => {
  if (!project.value) return
  updateProject(project.value.id, {
    status: editForm.value.status,
    priority: editForm.value.priority,
    progress: editForm.value.progress
  })
  showEditDrawer.value = false
  addToast('Project Updated', 'Changes have been saved.', 'success')
}

const submitNote = () => {
  if (!project.value || !noteTitle.value.trim()) return
  addTimelineNote(
    project.value.id,
    noteTitle.value.trim(),
    noteDesc.value.trim() || 'Logged from project detail view.'
  )
  noteTitle.value = ''
  noteDesc.value = ''
  addToast('Activity Logged', 'New entry added to project timeline.', 'success')
}

const handleDelete = async () => {
  if (!project.value) return
  const ok = await confirm({
    title: `Delete "${project.value.name}"?`,
    message: 'This action cannot be undone and will remove all project logs.',
    confirmText: 'Yes, Delete',
    variant: 'danger'
  })
  if (ok) {
    deleteProject(project.value.id)
    addToast('Project Deleted', 'Redirected back to projects list.', 'info')
    router.push('/projects')
  }
}

const statusVariant = (s: ProjectStatus) => {
  if (s === 'Completed') return 'success'
  if (s === 'Active') return 'primary'
  if (s === 'In Review') return 'warning'
  return 'neutral'
}

const deliverables = [
  {
    id: 'd1',
    title: 'Phase 1 — Discovery & Atomic Architecture',
    content: 'Design tokens, layout templates, authentication flow, and component library specification.'
  },
  {
    id: 'd2',
    title: 'Phase 2 — Core Modules & Data Workflows',
    content: 'Interactive DataTable, multi-criteria filters, create/edit forms, and CSV reporting.'
  },
  {
    id: 'd3',
    title: 'Phase 3 — QA, Accessibility & Launch',
    content: 'Responsive verification across mobile/tablet/desktop, unit testing, and production build.'
  }
]

const sampleGallery = [
  {
    src: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><defs><linearGradient id="p1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="%23465fff"/><stop offset="1" stop-color="%234f46e5"/></linearGradient></defs><rect width="800" height="450" fill="url(%23p1)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="sans-serif" font-size="34" font-weight="bold">UI Wireframe v2</text></svg>',
    alt: 'Wireframe',
    caption: 'Approved UI Wireframe v2'
  },
  {
    src: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><defs><linearGradient id="p2" x1="0" y1="0" x2="1" y2="1"><stop stop-color="%2310b981"/><stop offset="1" stop-color="%230ea5e9"/></linearGradient></defs><rect width="800" height="450" fill="url(%23p2)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="sans-serif" font-size="34" font-weight="bold">Architecture Diagram</text></svg>',
    alt: 'Architecture',
    caption: 'Frontend Atomic Architecture'
  }
]
</script>

<template>
  <div v-if="!project">
    <BaseEmptyState
      title="Project Not Found"
      description="The project you are looking for may have been deleted or the URL is invalid."
    >
      <template #icon><FolderKanban class="h-7 w-7" /></template>
      <template #action>
        <RouterLink to="/projects">
          <BaseButton variant="primary" size="sm">Back to Projects</BaseButton>
        </RouterLink>
      </template>
    </BaseEmptyState>
  </div>

  <div v-else class="space-y-8">
    <header class="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
      <div class="min-w-0">
        <div class="mb-2 flex flex-wrap items-center gap-3">
          <span class="text-theme-xs font-medium tabular-nums text-gray-500 dark:text-gray-400">{{
            project.code
          }}</span>
          <BaseBadge :variant="statusVariant(project.status)" dot>{{ project.status }}</BaseBadge>
          <span class="text-theme-xs text-gray-500 dark:text-gray-400">{{ project.priority }} priority</span>
        </div>
        <h1 class="text-2xl font-semibold leading-tight tracking-tight text-gray-950 dark:text-white">
          {{ project.name }}
        </h1>
        <p class="mt-2 text-theme-sm text-gray-600 dark:text-gray-400">
          {{ project.client }} · {{ project.category }}
        </p>
      </div>
      <div class="flex shrink-0 items-center gap-2">
        <BaseButton variant="outline" size="sm" @click="openEdit">
          <template #icon-left><Pencil class="h-4 w-4" /></template>
          Edit project
        </BaseButton>
        <BaseDropdown
          :items="[{ id: 'delete', label: 'Delete project', danger: true }]"
          @select="handleDelete()"
        />
      </div>
    </header>

    <section
      aria-label="Project details"
      class="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 sm:grid-cols-2 xl:grid-cols-4 dark:border-gray-800 dark:bg-gray-800"
    >
      <div class="bg-white p-5 dark:bg-gray-900">
        <p class="text-theme-sm text-gray-500 dark:text-gray-400">Allocated budget</p>
        <p class="mt-3 text-2xl font-semibold tabular-nums text-gray-950 dark:text-white">
          ${{ project.budget.toLocaleString() }}
        </p>
        <p class="mt-1 text-theme-xs text-gray-500">USD</p>
      </div>
      <div class="bg-white p-5 dark:bg-gray-900">
        <p class="text-theme-sm text-gray-500 dark:text-gray-400">Progress</p>
        <p class="mt-3 text-2xl font-semibold tabular-nums text-gray-950 dark:text-white">
          {{ project.progress }}%
        </p>
        <BaseProgress
          :value="project.progress"
          :show-value="false"
          size="sm"
          class="mt-3"
          :variant="project.progress === 100 ? 'success' : 'primary'"
        />
      </div>
      <div class="bg-white p-5 dark:bg-gray-900">
        <p class="text-theme-sm text-gray-500 dark:text-gray-400">Schedule</p>
        <dl class="mt-3 space-y-2 text-theme-xs tabular-nums">
          <div class="flex justify-between gap-3">
            <dt class="text-gray-500">Start</dt>
            <dd class="text-gray-900 dark:text-gray-100">{{ project.startDate || 'Not set' }}</dd>
          </div>
          <div class="flex justify-between gap-3">
            <dt class="text-gray-500">Due</dt>
            <dd class="text-gray-900 dark:text-gray-100">{{ project.dueDate || 'Not set' }}</dd>
          </div>
        </dl>
      </div>
      <div class="bg-white p-5 dark:bg-gray-900">
        <p class="text-theme-sm text-gray-500 dark:text-gray-400">Project team</p>
        <AvatarGroup :members="project.team" :max="4" size="sm" class="mt-4" />
      </div>
    </section>

    <!-- Tabbed Workspace with Icons & Smooth Transition -->
    <BaseCard>
      <BaseTabs
        v-model="activeTab"
        :tabs="[
          { id: 'overview', label: 'Overview & Scope', icon: FileText },
          { id: 'timeline', label: 'Activity Timeline', icon: Clock, badge: project.timeline.length },
          { id: 'files', label: 'Assets & Files', icon: ImageIcon },
          { id: 'deliverables', label: 'Deliverables', icon: CheckSquare, badge: deliverables.length }
        ]"
      >
        <Transition
          mode="out-in"
          enter-active-class="transition duration-150 ease-out"
          enter-from-class="opacity-0 translate-y-1"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-100 ease-in"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <!-- Overview -->
          <div v-if="activeTab === 'overview'" key="overview" class="grid gap-6 lg:grid-cols-3">
            <div class="space-y-3 lg:col-span-2">
              <h3 class="text-theme-sm font-semibold text-gray-900 dark:text-white">Project Specification</h3>
              <div
                class="rounded-2xl border border-gray-100 bg-gray-50/70 p-5 text-theme-sm leading-relaxed text-gray-700 dark:border-gray-800 dark:bg-white/[0.02] dark:text-gray-300 [&_ul]:mt-2.5 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5"
                v-html="sanitizeHtml(project.descriptionHtml)"
              />
            </div>

            <div>
              <div class="rounded-2xl border border-gray-200/80 bg-gray-50/70 p-5 dark:border-gray-800 dark:bg-white/[0.02]">
                <p class="text-theme-xs font-semibold uppercase tracking-wider text-gray-400">Project Metadata</p>
                <dl class="mt-4 divide-y divide-gray-200/70 text-theme-xs dark:divide-gray-800">
                  <div class="flex items-center justify-between py-2.5">
                    <dt class="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                      <Globe class="h-3.5 w-3.5" /> Visibility
                    </dt>
                    <dd class="font-semibold capitalize text-gray-900 dark:text-white">{{ project.visibility }}</dd>
                  </div>
                  <div class="flex items-center justify-between py-2.5">
                    <dt class="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                      <Clock class="h-3.5 w-3.5" /> Kickoff Time
                    </dt>
                    <dd class="font-semibold text-gray-900 dark:text-white">{{ project.kickoffTime }}</dd>
                  </div>
                  <div class="flex items-center justify-between py-2.5">
                    <dt class="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                      <Bell class="h-3.5 w-3.5" /> Slack Alerts
                    </dt>
                    <dd>
                      <BaseBadge :variant="project.slackAlerts ? 'success' : 'neutral'" size="sm">
                        {{ project.slackAlerts ? 'Enabled' : 'Disabled' }}
                      </BaseBadge>
                    </dd>
                  </div>
                </dl>

                <div class="mt-4 border-t border-gray-200/70 pt-4 dark:border-gray-800">
                  <p class="mb-2 text-theme-xs font-medium text-gray-500 dark:text-gray-400">Tags</p>
                  <div class="flex flex-wrap gap-1.5">
                    <BaseBadge v-for="t in project.tags" :key="t" variant="primary" size="sm">{{ t }}</BaseBadge>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Timeline -->
          <div v-else-if="activeTab === 'timeline'" key="timeline" class="grid gap-6 lg:grid-cols-3">
            <div class="lg:col-span-2">
              <BaseTimeline :items="project.timeline" />
            </div>

            <div class="h-fit space-y-3 rounded-2xl border border-gray-200/80 bg-gray-50/70 p-5 dark:border-gray-800 dark:bg-white/[0.02]">
              <h4 class="text-theme-sm font-semibold text-gray-900 dark:text-white">Log Activity Note</h4>
              <BaseInput v-model="noteTitle" label="Title" placeholder="e.g. Client feedback received" />
              <BaseInput v-model="noteDesc" label="Details" placeholder="Short summary..." />
              <BaseButton variant="primary" size="sm" block @click="submitNote">
                <template #icon-left><Send class="h-3.5 w-3.5" /></template>
                Add to Timeline
              </BaseButton>
            </div>
          </div>

          <!-- Files & Lightbox -->
          <div v-else-if="activeTab === 'files'" key="files" class="grid gap-6 lg:grid-cols-2">
            <div>
              <h3 class="mb-3 text-theme-sm font-semibold text-gray-900 dark:text-white">Approved Visual Assets</h3>
              <ImageLightbox :images="sampleGallery" />
            </div>
            <div>
              <BaseFileUpload
                label="Upload New Deliverable"
                hint="PNG, JPG, WebP, or PDF"
                @change="(f) => addToast('Files Attached', `${f.length} file(s) ready.`, 'success')"
              />
            </div>
          </div>

          <!-- Deliverables -->
          <div v-else key="deliverables">
            <BaseAccordion :items="deliverables" :default-open="['d1']" />
          </div>
        </Transition>
      </BaseTabs>
    </BaseCard>

    <!-- Bottom Navigation Bar -->
    <div class="flex items-center justify-between border-t border-gray-200 pt-5 dark:border-gray-800">
      <RouterLink to="/projects">
        <BaseButton variant="outline" size="sm">
          <template #icon-left><ArrowLeft class="h-4 w-4" /></template>
          Back to Projects
        </BaseButton>
      </RouterLink>
    </div>

    <!-- Edit Drawer -->
    <BaseDrawer v-model="showEditDrawer" title="Edit Project Status" :subtitle="project.code">
      <div class="space-y-5">
        <BaseSelect
          v-model="editForm.status"
          label="Status"
          :searchable="false"
          :options="[
            { label: 'Active', value: 'Active' },
            { label: 'In Review', value: 'In Review' },
            { label: 'Completed', value: 'Completed' },
            { label: 'On Hold', value: 'On Hold' }
          ]"
        />
        <BaseSelect
          v-model="editForm.priority"
          label="Priority"
          :searchable="false"
          :options="[
            { label: 'High', value: 'High' },
            { label: 'Medium', value: 'Medium' },
            { label: 'Low', value: 'Low' }
          ]"
        />
        <BaseRangeSlider v-model="editForm.progress" label="Completion Progress" unit="%" />
      </div>
      <template #footer>
        <BaseButton variant="outline" size="sm" @click="showEditDrawer = false">Cancel</BaseButton>
        <BaseButton variant="primary" size="sm" @click="saveEdit">Save Changes</BaseButton>
      </template>
    </BaseDrawer>
  </div>
</template>
