<script setup lang="ts">
import { ref } from 'vue'
import {
  DollarSign,
  Users,
  Layers,
  Sparkles,
  Mail,
  Lock
} from '@lucide/vue'
import {
  BaseAvatar,
  BaseBadge,
  BaseButton,
  BaseCheckbox,
  BaseInput,
  BaseOtpInput,
  BaseProgress,
  BaseRadioGroup,
  BaseRangeSlider,
  BaseSkeleton,
  BaseSpinner,
  BaseSwitch,
  BaseTagInput,
  BaseTextarea,
  BaseTooltip
} from '@/components/atoms'
import {
  AvatarGroup,
  BaseAccordion,
  BaseAlert,
  BaseCard,
  BaseDatePicker,
  BaseDateRangePicker,
  BaseDrawer,
  BaseDropdown,
  BaseEmptyState,
  BaseFileUpload,
  BaseModal,
  BasePagination,
  BasePopover,
  BaseSelect,
  BaseTabs,
  BaseTimePicker,
  BaseTimeline,
  ImageLightbox,
  StatCard
} from '@/components/molecules'
import {
  AnalyticsChart,
  CalendarView,
  DataTable,
  FormWizard,
  GanttChart,
  KanbanBoard,
  RichTextEditor,
  TreeView,
  type TableColumn,
  type TreeNode,
  type WizardStep
} from '@/components/organisms'
import { useToast, useConfirm } from '@/composables'

const { addToast } = useToast()
const { confirm } = useConfirm()

// Atoms & Molecules state
const sampleText = ref('TailAdmin Vue Trial')
const sampleEmail = ref('trial@tailadmin.dev')
const samplePassword = ref('Password123!')
const switchEnabled = ref(true)
const checkboxChecked = ref(true)

const selectedRole = ref<string | null>('architect')
const selectedStack = ref<string[]>(['vue', 'tailwind', 'ts'])
const selectedDate = ref('2026-11-24')
const selectedTime24 = ref('14:30')
const selectedTime12 = ref('09:15')

const showModal = ref(false)
const showDrawer = ref(false)
const sampleNotes = ref('Built with TailAdmin v2 tokens and Vue 3 Atomic Design.')
const selectedPlan = ref<string | number>('pro')
const activeTab = ref('overview')
const accordionItems = [
  {
    id: 'acc-1',
    title: 'Apakah starter kit ini sudah menggunakan Atomic Design?',
    content: 'Ya, seluruh komponen dipisahkan ke folder atoms, molecules, organisms, dan templates dengan barrel exports.'
  },
  {
    id: 'acc-2',
    title: 'Apakah semua komponen mendukung Dark Mode?',
    content: 'Semua komponen mendukung Light & Dark Mode menggunakan Tailwind CSS v4 custom variant dan persistensi localStorage.'
  }
]

// Specialized components state
const otpCode = ref('465')
const tagList = ref(['Vue 3', 'TailAdmin', 'Atomic'])
const budgetRange = ref(65)
const dateRange = ref({ start: '2026-11-18', end: '2026-11-24' })
const standalonePage = ref(2)
const richHtml = ref('<p>Welcome to <strong>TailAdmin Vue</strong> rich text editor! Try formatting this text.</p>')
const selectedTreeId = ref('btn')

const teamMembers = [
  { name: 'Gading Pratama' },
  { name: 'Alya Putri', color: 'bg-success-500 text-white' },
  { name: 'Rizky Akbar', color: 'bg-violet-500 text-white' },
  { name: 'Nadia Kusuma', color: 'bg-warning-500 text-white' },
  { name: 'Budi Santoso', color: 'bg-error-500 text-white' },
  { name: 'Citra Dewi', color: 'bg-blue-light-500 text-white' }
]

const timelineItems = [
  { id: 1, title: 'Design approved', description: 'The project owner approved the revised dashboard layout.', time: 'Just now', badge: 'Approval', variant: 'success' as const },
  { id: 2, title: 'Prototype shared', description: 'The team shared a preview for stakeholder feedback.', time: '2h ago', badge: 'Design', variant: 'primary' as const },
  { id: 3, title: 'Review scheduled', description: 'The next project review is awaiting confirmation.', time: 'Yesterday', badge: 'Pending', variant: 'warning' as const }
]

const treeNodes: TreeNode[] = [
  {
    id: 'root',
    label: 'src/components',
    badge: '49',
    children: [
      {
        id: 'atoms',
        label: 'atoms',
        badge: '15',
        children: [
          { id: 'btn', label: 'BaseButton.vue' },
          { id: 'otp', label: 'BaseOtpInput.vue' },
          { id: 'tag', label: 'BaseTagInput.vue' }
        ]
      },
      {
        id: 'molecules',
        label: 'molecules',
        badge: '21',
        children: [
          { id: 'drp', label: 'BaseDateRangePicker.vue' },
          { id: 'cfm', label: 'ConfirmDialog.vue' }
        ]
      },
      {
        id: 'organisms',
        label: 'organisms',
        badge: '13',
        children: [
          { id: 'rte', label: 'RichTextEditor.vue' },
          { id: 'tree', label: 'TreeView.vue' }
        ]
      }
    ]
  }
]

const galleryImages = [
  {
    src: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop stop-color="%23465fff"/><stop offset="1" stop-color="%237c3aed"/></linearGradient></defs><rect width="800" height="450" fill="url(%23a)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="sans-serif" font-size="36" font-weight="bold">Dashboard Analytics Preview</text></svg>',
    alt: 'Dashboard Preview',
    caption: 'TailAdmin Vue — Dashboard Analytics Preview'
  },
  {
    src: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop stop-color="%2310b981"/><stop offset="1" stop-color="%230ea5e9"/></linearGradient></defs><rect width="800" height="450" fill="url(%23b)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="sans-serif" font-size="36" font-weight="bold">Atomic Design System</text></svg>',
    alt: 'Atomic Design',
    caption: 'TailAdmin Vue — Atomic Design Architecture'
  },
  {
    src: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><defs><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop stop-color="%23f59e0b"/><stop offset="1" stop-color="%23e11d48"/></linearGradient></defs><rect width="800" height="450" fill="url(%23c)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="sans-serif" font-size="36" font-weight="bold">Kanban &amp; Gantt Suite</text></svg>',
    alt: 'Kanban Suite',
    caption: 'TailAdmin Vue — Interactive Workspace Suite'
  }
]

const triggerConfirm = async () => {
  const ok = await confirm({
    title: 'Delete Workspace Snapshot?',
    message: 'This action uses the global Promise-based useConfirm() composable.',
    confirmText: 'Yes, Delete',
    variant: 'danger'
  })
  addToast(ok ? 'Confirmed!' : 'Cancelled', ok ? 'User clicked confirm.' : 'Action was cancelled.', ok ? 'success' : 'info')
}

// Wizard state
const wizardStep = ref(0)
const wizardSteps: WizardStep[] = [
  { id: 's1', title: 'Basic Info', description: 'Title & owner' },
  { id: 's2', title: 'Schedule', description: 'Date & time' },
  { id: 's3', title: 'Confirm', description: 'Review & run' }
]
const wizardTitle = ref('Atomic Trial Sprint')
const wizardOwner = ref('Gading Pratama')

// DataTable state
const selectedRows = ref<(string | number)[]>([])
const tableColumns: TableColumn[] = [
  { key: 'code', label: 'Code', sortable: true },
  { key: 'component', label: 'Component', sortable: true },
  { key: 'layer', label: 'Atomic Layer', sortable: true },
  { key: 'status', label: 'Status', sortable: true }
]
const tableRows = ref([
  { id: 1, code: 'ATM-01', component: 'BaseButton & BaseInput', layer: 'Atom', status: 'Ready' },
  { id: 2, code: 'MOL-01', component: 'BaseSelect, DatePicker & TimePicker', layer: 'Molecule', status: 'Ready' },
  { id: 3, code: 'ORG-01', component: 'FormWizard & DataTable', layer: 'Organism', status: 'Ready' },
  { id: 4, code: 'ORG-02', component: 'KanbanBoard, GanttChart & CalendarView', layer: 'Organism', status: 'Ready' }
])

const sections = [
  { id: 'atoms', label: 'Atoms' },
  { id: 'molecules', label: 'Molecules & Pickers' },
  { id: 'wizard', label: 'Form Wizard' },
  { id: 'datatable', label: 'Data Table' },
  { id: 'kanban', label: 'Kanban Board' },
  { id: 'gantt', label: 'Gantt Chart' },
  { id: 'calendar', label: 'Calendar' }
]
</script>

<template>
  <div class="space-y-8 pb-12">
    <!-- Hero Header -->
    <div class="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-gray-900">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="space-y-1">
          <h1 class="text-2xl font-semibold text-gray-800 dark:text-white/90">Component gallery</h1>
          <p class="text-theme-sm text-gray-500 dark:text-gray-400">
            Seluruh komponen Atoms, Molecules, dan Organisms dipanggil dalam 1 halaman untuk uji coba interaktif.
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <BaseButton
            variant="secondary"
            size="sm"
            @click="addToast('Trial Toast Active!', 'Semua komponen berjalan normal.', 'success')"
          >
            Test Toast
          </BaseButton>
          <BaseButton variant="outline" size="sm" @click="showModal = true">
            Test Modal
          </BaseButton>
        </div>
      </div>

      <!-- Quick Jump Links -->
      <div class="mt-5 flex flex-wrap gap-2 border-t border-gray-200 dark:border-gray-800 pt-4">
        <a
          v-for="sec in sections"
          :key="sec.id"
          :href="`#${sec.id}`"
          class="rounded-lg px-3 py-2 text-theme-sm font-medium text-gray-600 transition-colors hover:bg-brand-50 hover:text-brand-500 dark:text-gray-400 dark:hover:bg-brand-500/12 dark:hover:text-brand-400"
        >
          # {{ sec.label }}
        </a>
      </div>
    </div>

    <!-- 1. ATOMS -->
    <section id="atoms" class="scroll-mt-20 space-y-4">
      <h2 class="text-lg font-semibold text-gray-800 dark:text-white">1. Atoms</h2>

      <BaseCard title="Buttons, Badges, Avatars, Spinner & Inputs" subtitle="Imported from @/components/atoms">
        <div class="space-y-6">
          <!-- Buttons -->
          <div class="flex flex-wrap items-center gap-2.5">
            <BaseButton variant="primary">Primary</BaseButton>
            <BaseButton variant="secondary">Secondary</BaseButton>
            <BaseButton variant="outline">Outline</BaseButton>
            <BaseButton variant="ghost">Ghost</BaseButton>
            <BaseButton variant="success">Success</BaseButton>
            <BaseButton variant="danger">Danger</BaseButton>
            <BaseButton variant="primary" loading>Loading</BaseButton>
            <BaseSpinner size="md" class="text-brand-500 ml-2" />
          </div>

          <!-- Badges & Avatars -->
          <div class="flex flex-wrap items-center justify-between gap-4 border-y border-gray-100 py-4 dark:border-gray-800">
            <div class="flex flex-wrap gap-2">
              <BaseBadge variant="primary" dot>Primary</BaseBadge>
              <BaseBadge variant="success" dot>Success</BaseBadge>
              <BaseBadge variant="warning" dot>Warning</BaseBadge>
              <BaseBadge variant="danger" dot>Danger</BaseBadge>
              <BaseBadge variant="info">Info</BaseBadge>
              <BaseBadge variant="neutral">Neutral</BaseBadge>
            </div>
            <div class="flex items-center gap-3">
              <BaseAvatar name="Gading Pratama" size="sm" status="online" />
              <BaseAvatar name="Alya Putri" size="md" status="busy" color="bg-success-500 text-white" />
              <BaseAvatar name="Rizky Akbar" size="md" status="away" color="bg-violet-500 text-white" />
            </div>
          </div>

          <!-- Inputs, Switch, Checkbox -->
          <div class="grid gap-4 md:grid-cols-3">
            <BaseInput v-model="sampleText" label="Text Input (Clearable)" clearable />
            <BaseInput v-model="sampleEmail" label="Email Input" type="email">
              <template #icon-left><Mail class="h-4 w-4" /></template>
            </BaseInput>
            <BaseInput v-model="samplePassword" label="Password Input" type="password">
              <template #icon-left><Lock class="h-4 w-4" /></template>
            </BaseInput>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-4 pt-1">
            <BaseSwitch
              v-model="switchEnabled"
              label="Enable Live Trial Mode"
              description="Toggle state reactive langsung di halaman ini"
            />
            <BaseCheckbox v-model="checkboxChecked" label="Confirm Atomic Design standards" />
          </div>

          <!-- Textarea, RadioGroup, Progress, Skeleton & Tooltip -->
          <div class="grid gap-5 border-t border-gray-100 pt-5 dark:border-gray-800 lg:grid-cols-2">
            <BaseTextarea
              v-model="sampleNotes"
              label="Textarea with Counter"
              :max-length="160"
              hint="Supports character counter and validation states."
            />
            <BaseRadioGroup
              v-model="selectedPlan"
              label="Radio Group (Card Variant)"
              variant="card"
              direction="row"
              :options="[
                { label: 'Starter', value: 'starter', description: 'Free forever' },
                { label: 'Pro Team', value: 'pro', description: '$29 / month' }
              ]"
            />
          </div>

          <div class="grid gap-5 border-t border-gray-100 pt-5 dark:border-gray-800 md:grid-cols-2">
            <div class="space-y-3">
              <BaseProgress :value="82" label="Sprint Completion" variant="primary" />
              <BaseProgress :value="100" label="Build Health" variant="success" size="sm" />
              <BaseProgress :value="45" label="Storage Quota" variant="warning" size="sm" />
            </div>

            <div class="space-y-3">
              <div class="flex items-center gap-3">
                <BaseSkeleton variant="circle" width="42px" height="42px" />
                <div class="flex-1 space-y-2">
                  <BaseSkeleton width="60%" />
                  <BaseSkeleton width="90%" height="10px" />
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-3 pt-1">
                <BaseTooltip v-slot="{ tooltipId }" text="Tooltip on top" position="top">
                  <BaseButton :aria-describedby="tooltipId" variant="outline" size="xs">Hover Top Tooltip</BaseButton>
                </BaseTooltip>
                <BaseTooltip v-slot="{ tooltipId }" text="Tooltip on right" position="right">
                  <BaseButton :aria-describedby="tooltipId" variant="outline" size="xs">Hover Right Tooltip</BaseButton>
                </BaseTooltip>
              </div>
            </div>
          </div>
        </div>
      </BaseCard>
    </section>

    <!-- 2. MOLECULES -->
    <section id="molecules" class="scroll-mt-20 space-y-4">
      <h2 class="text-lg font-semibold text-gray-800 dark:text-white">2. Molecules (StatCard, Alerts, Select, DatePicker, TimePicker, Modal)</h2>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Components" value="23" change="+100%" trend="up" subtitle="Atoms, Molecules & Organisms">
          <template #icon><Layers class="h-5 w-5" /></template>
        </StatCard>
        <StatCard title="Active Users" value="12,480" change="+9.4%" trend="up" subtitle="Live demo metric" icon-bg="bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400">
          <template #icon><Users class="h-5 w-5" /></template>
        </StatCard>
        <StatCard title="MRR Revenue" value="$84,200" change="+12.8%" trend="up" subtitle="Monthly recurring" icon-bg="bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400">
          <template #icon><DollarSign class="h-5 w-5" /></template>
        </StatCard>
        <StatCard title="Task completion" value="75%" subtitle="Sample project" icon-bg="bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400">
          <template #icon><Sparkles class="h-5 w-5" /></template>
        </StatCard>
      </div>

      <div class="grid gap-4 md:grid-cols-2">
        <BaseAlert variant="info" title="Info Alert" description="Semua komponen molecule mendukung dark mode." dismissible />
        <BaseAlert variant="success" title="Success Alert" description="Barrel exports aktif untuk import yang bersih." dismissible />
        <BaseAlert variant="warning" title="Warning Alert" description="Coba klik tombol dismiss atau ubah tema di header." />
        <BaseAlert variant="danger" title="Danger Alert" description="Contoh alert untuk validasi atau error kritikal." />
      </div>

      <BaseCard title="Interactive Pickers & Select Options" subtitle="Single/Multi Select, Calendar DatePicker, dan TimePicker (24H & 12H)">
        <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <BaseSelect
            v-model="selectedRole"
            label="Single Select (Searchable)"
            :options="[
              { label: 'Frontend Architect', value: 'architect', description: 'Vue 3 & Design Systems' },
              { label: 'Product Designer', value: 'designer', description: 'Figma & Atomic UI' },
              { label: 'Tech Lead', value: 'lead', description: 'Fullstack & DevOps' }
            ]"
          />

          <BaseSelect
            v-model="selectedStack"
            label="Multi Select Option"
            multiple
            :options="[
              { label: 'Vue 3', value: 'vue' },
              { label: 'TypeScript', value: 'ts' },
              { label: 'Tailwind v4', value: 'tailwind' },
              { label: 'Vite', value: 'vite' }
            ]"
          />

          <BaseDatePicker v-model="selectedDate" label="Date Picker" />
          <BaseTimePicker v-model="selectedTime24" label="Time Picker (24H)" :use24h="true" />
          <BaseTimePicker v-model="selectedTime12" label="Time Picker (12H AM/PM)" :use24h="false" />

          <div class="flex flex-col justify-end gap-2">
            <div class="flex items-center gap-2">
              <BaseButton variant="primary" block @click="showModal = true">Open Modal</BaseButton>
              <BaseButton variant="outline" block @click="showDrawer = true">Open Drawer</BaseButton>
            </div>
          </div>
        </div>
      </BaseCard>

      <!-- Tabs, Dropdown, Accordion, FileUpload, EmptyState -->
      <div class="grid gap-6 lg:grid-cols-2">
        <BaseCard title="Tabs & Action Dropdown" subtitle="BaseTabs (pill/underline) dan BaseDropdown">
          <template #actions>
            <BaseDropdown
              :items="[
                { id: 'edit', label: 'Edit Section' },
                { id: 'dup', label: 'Duplicate' },
                { id: 'div', label: '', divider: true },
                { id: 'del', label: 'Delete Item', danger: true }
              ]"
              @select="(id) => addToast('Dropdown Action', `Selected action: ${id}`, 'info')"
            />
          </template>

          <BaseTabs
            v-model="activeTab"
            variant="pill"
            :tabs="[
              { id: 'overview', label: 'Overview', badge: 3 },
              { id: 'files', label: 'File Upload' },
              { id: 'empty', label: 'Empty State' }
            ]"
          >
            <div v-if="activeTab === 'overview'" class="text-theme-sm text-gray-600 dark:text-gray-300">
              Ini adalah konten tab <strong>Overview</strong>. Klik tab lain untuk mencoba <code>BaseFileUpload</code> dan <code>BaseEmptyState</code>.
            </div>
            <BaseFileUpload
              v-else-if="activeTab === 'files'"
              label="Upload Project Assets"
              @change="(f) => addToast('Files Updated', `${f.length} file(s) attached`, 'success')"
            />
            <BaseEmptyState
              v-else
              title="Belum ada item arsip"
              description="Data yang Anda arsipkan akan muncul di sini."
            >
              <template #action>
                <BaseButton variant="primary" size="sm" @click="activeTab = 'overview'">Kembali ke Overview</BaseButton>
              </template>
            </BaseEmptyState>
          </BaseTabs>
        </BaseCard>

        <div class="space-y-4">
          <BaseAccordion :items="accordionItems" :default-open="['acc-1']" />
        </div>
      </div>
    </section>

    <!-- 3. FORM WIZARD -->
    <section id="wizard" class="scroll-mt-20 space-y-4">
      <h2 class="text-lg font-semibold text-gray-800 dark:text-white">3. Organism — Form Wizard</h2>
      <FormWizard
        v-model:current-step="wizardStep"
        :steps="wizardSteps"
        @complete="addToast('Wizard Completed!', `${wizardTitle} by ${wizardOwner}`, 'success')"
      >
        <template #step-0>
          <div class="grid gap-4 sm:grid-cols-2">
            <BaseInput v-model="wizardTitle" label="Sprint Title" />
            <BaseInput v-model="wizardOwner" label="Owner" />
          </div>
        </template>
        <template #step-1>
          <div class="grid gap-4 sm:grid-cols-2">
            <BaseDatePicker v-model="selectedDate" label="Target Date" />
            <BaseTimePicker v-model="selectedTime24" label="Kickoff Time" />
          </div>
        </template>
        <template #step-2>
          <p class="text-theme-sm text-gray-600 dark:text-gray-300">
            Siap menjalankan <strong class="text-gray-900 dark:text-white">{{ wizardTitle }}</strong> bersama
            <strong class="text-gray-900 dark:text-white">{{ wizardOwner }}</strong> pada {{ selectedDate }} pukul {{ selectedTime24 }}.
          </p>
        </template>
      </FormWizard>
    </section>

    <!-- 4. DATA TABLE -->
    <section id="datatable" class="scroll-mt-20 space-y-4">
      <AnalyticsChart />
      <h2 class="text-lg font-semibold text-gray-800 dark:text-white">4. Organism — Data Table</h2>
      <DataTable v-model:selected="selectedRows" :columns="tableColumns" :rows="tableRows" :page-size="4">
        <template #toolbar>
          <BaseButton
            v-if="selectedRows.length > 0"
            variant="primary"
            size="xs"
            @click="addToast('Bulk Action', `Selected IDs: ${selectedRows.join(', ')}`, 'info')"
          >
            Process {{ selectedRows.length }} Selected
          </BaseButton>
        </template>
        <template #cell-status="{ value }">
          <BaseBadge variant="success" dot>{{ value }}</BaseBadge>
        </template>
      </DataTable>
    </section>

    <!-- 5. KANBAN BOARD -->
    <section id="kanban" class="scroll-mt-20 space-y-4">
      <h2 class="text-lg font-semibold text-gray-800 dark:text-white">5. Organism — Kanban Board</h2>
      <KanbanBoard />
    </section>

    <!-- 6. GANTT CHART -->
    <section id="gantt" class="scroll-mt-20 space-y-4">
      <h2 class="text-lg font-semibold text-gray-800 dark:text-white">6. Organism — Gantt Chart Table</h2>
      <GanttChart />
    </section>

    <!-- 7. CALENDAR -->
    <section id="calendar" class="scroll-mt-20 space-y-4">
      <h2 class="text-lg font-semibold text-gray-800 dark:text-white">7. Organism — Calendar</h2>
      <CalendarView />
    </section>

    <!-- 8. SPECIALIZED SUITE -->
    <section id="specialized" class="scroll-mt-20 space-y-6">
      <h2 class="text-lg font-semibold text-gray-800 dark:text-white">
        8. Specialized Suite (OTP, Tags, Slider, DateRange, Confirm, Popover, Timeline, Pagination, AvatarGroup, Lightbox, RichText, TreeView)
      </h2>

      <BaseCard title="Advanced Inputs & Dialog Triggers" subtitle="OTP/PIN, TagInput, RangeSlider, DateRangePicker, Popover & Promise ConfirmDialog">
        <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <BaseOtpInput v-model="otpCode" label="OTP / PIN Verification" @complete="(c) => addToast('OTP Complete', `Code: ${c}`, 'success')" />
          <BaseTagInput v-model="tagList" label="Tag Input (Enter / Comma)" hint="Press Enter or comma to add tags." />
          <BaseRangeSlider v-model="budgetRange" label="Budget Allocation" unit="%" />
          <BaseDateRangePicker v-model="dateRange" label="Date Range Picker" />

          <div class="flex flex-wrap items-end gap-2.5">
            <BaseButton variant="danger" size="sm" @click="triggerConfirm">Test useConfirm()</BaseButton>
            <BasePopover title="Interactive Popover">
              <template #trigger="{ triggerProps }">
                <BaseButton v-bind="triggerProps" variant="outline" size="sm">Open Popover</BaseButton>
              </template>
              Klik di luar atau tekan <code>ESC</code> untuk menutup popover ini. Cocok untuk info detail atau quick menu.
            </BasePopover>
          </div>

          <div class="flex flex-col justify-end gap-2">
            <span class="text-theme-xs font-medium text-gray-500 dark:text-gray-400">Team AvatarGroup &amp; Standalone Pagination</span>
            <div class="flex flex-wrap items-center justify-between gap-3">
              <AvatarGroup :members="teamMembers" :max="4" />
              <BasePagination v-model:page="standalonePage" :total-pages="8" />
            </div>
          </div>
        </div>
      </BaseCard>

      <div class="grid gap-6 lg:grid-cols-2">
        <BaseCard title="Activity Timeline" subtitle="BaseTimeline untuk audit trail & log aktivitas">
          <BaseTimeline :items="timelineItems" />
        </BaseCard>

        <BaseCard title="Folder TreeView" subtitle="Recursive expandable/collapsible hierarchy">
          <TreeView :nodes="treeNodes" :selected-id="selectedTreeId" @select="(n) => (selectedTreeId = n.id)" />
        </BaseCard>
      </div>

      <div class="grid gap-6 lg:grid-cols-2">
        <BaseCard title="Rich Text Editor" subtitle="Zero-dependency WYSIWYG toolbar editor">
          <RichTextEditor v-model="richHtml" />
        </BaseCard>

        <BaseCard title="Image Lightbox Gallery" subtitle="Klik gambar untuk preview fullscreen (← / → / ESC)">
          <ImageLightbox :images="galleryImages" />
        </BaseCard>
      </div>
    </section>

    <!-- Trial Pop-up Modal -->
    <BaseModal v-model="showModal" title="Trial Pop-up Modal" subtitle="Testing BaseModal with body scroll lock & ESC close">
      <div class="space-y-3 text-theme-sm text-gray-600 dark:text-gray-300">
        <p>Modal ini menampilkan live state dari form di halaman Trial:</p>
        <ul class="list-disc pl-5 space-y-1">
          <li>Role: <strong>{{ selectedRole }}</strong></li>
          <li>Stack: <strong>{{ selectedStack.join(', ') }}</strong></li>
          <li>Date & Time: <strong>{{ selectedDate }} ({{ selectedTime24 }})</strong></li>
        </ul>
      </div>
      <template #footer>
        <BaseButton variant="outline" @click="showModal = false">Close</BaseButton>
        <BaseButton
          variant="primary"
          @click="showModal = false; addToast('Modal Confirmed', 'Action completed from modal.', 'success')"
        >
          Confirm
        </BaseButton>
      </template>
    </BaseModal>

    <!-- Slide-over Drawer -->
    <BaseDrawer v-model="showDrawer" title="Slide-Over Drawer" subtitle="Panel samping untuk detail atau filter cepat">
      <div class="space-y-4">
        <BaseAlert variant="info" title="Drawer Ready" description="Mendukung posisi kiri/kanan, backdrop blur, scroll lock, dan ESC close." />
        <BaseInput v-model="sampleText" label="Quick Edit Title" />
        <BaseTextarea v-model="sampleNotes" label="Notes" :rows="3" />
      </div>
      <template #footer>
        <BaseButton variant="outline" @click="showDrawer = false">Cancel</BaseButton>
        <BaseButton variant="primary" @click="showDrawer = false; addToast('Drawer Saved', 'Changes applied.', 'success')">
          Save Changes
        </BaseButton>
      </template>
    </BaseDrawer>
  </div>
</template>
