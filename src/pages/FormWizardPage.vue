<script setup lang="ts">
import { ref } from 'vue'
import {
  CheckCircle2,
  FolderKanban,
  CalendarClock,
  SlidersHorizontal,
  Rocket,
  RotateCcw
} from '@lucide/vue'
import FormWizard, { type WizardStep } from '@/components/organisms/FormWizard.vue'
import { BaseBadge, BaseButton, BaseInput, BaseSwitch } from '@/components/atoms'
import { BaseCard, BaseDatePicker, BaseSelect, BaseTimePicker } from '@/components/molecules'
import { useToast } from '@/composables/useToast'

const { addToast } = useToast()

const currentStep = ref(0)
const submitted = ref(false)
const orientation = ref<'horizontal' | 'vertical'>('horizontal')
const stepErrors = ref<{ projectName?: string; leadEmail?: string }>({})

const steps: WizardStep[] = [
  { id: 'info', title: 'Project Info', description: 'Name, category & lead', icon: FolderKanban },
  { id: 'schedule', title: 'Schedule', description: 'Launch date & standup', icon: CalendarClock },
  { id: 'settings', title: 'Modules', description: 'Workspace capabilities', icon: SlidersHorizontal },
  { id: 'review', title: 'Review & Launch', description: 'Verify before provisioning', icon: Rocket }
]

const form = ref({
  projectName: 'TailAdmin Enterprise Portal',
  category: 'saas',
  leadEmail: 'gading@tailadmin.dev',
  launchDate: '2026-12-01',
  kickoffTime: '09:30',
  enableKanban: true,
  enableGantt: true,
  enableDarkMode: true
})

const validateStep = (stepIndex: number): boolean => {
  stepErrors.value = {}
  if (stepIndex === 0) {
    if (!form.value.projectName.trim() || form.value.projectName.trim().length < 3) {
      stepErrors.value.projectName = 'Project name must be at least 3 characters.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.leadEmail)) {
      stepErrors.value.leadEmail = 'Please enter a valid lead email address.'
    }
    if (Object.keys(stepErrors.value).length > 0) {
      addToast('Check Step 1', 'Please fix the highlighted fields to continue.', 'warning')
      return false
    }
  }
  return true
}

const handleComplete = () => {
  submitted.value = true
  addToast('Workspace Provisioned!', `${form.value.projectName} is ready to go.`, 'success')
}

const resetWizard = () => {
  submitted.value = false
  currentStep.value = 0
  stepErrors.value = {}
}
</script>

<template>
  <div class="space-y-6">
    <!-- Page Header + Orientation Switcher -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Form Wizard</h1>
        <p class="mt-1 text-theme-sm text-gray-500 dark:text-gray-400">
          Connected multi-step wizard with per-step validation, directional slide transitions, and horizontal/vertical modes.
        </p>
      </div>

      <div class="inline-flex w-fit rounded-xl border border-gray-200 bg-gray-100 p-1 dark:border-gray-800 dark:bg-gray-800">
        <button
          v-for="mode in (['horizontal', 'vertical'] as const)"
          :key="mode"
          type="button"
          @click="orientation = mode"
          :class="[
            'cursor-pointer rounded-lg px-3 py-1.5 text-theme-xs font-semibold capitalize transition',
            orientation === mode
              ? 'bg-white text-gray-900 shadow-theme-xs dark:bg-gray-900 dark:text-white'
              : 'text-gray-500 hover:text-gray-800 dark:text-gray-400'
          ]"
        >
          {{ mode }}
        </button>
      </div>
    </div>

    <!-- Completed Success Card -->
    <BaseCard v-if="submitted">
      <div class="flex flex-col items-center py-8 text-center">
        <div class="flex h-16 w-16 items-center justify-center rounded-2xl bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400">
          <CheckCircle2 class="h-9 w-9" />
        </div>
        <h2 class="mt-4 text-xl font-bold text-gray-900 dark:text-white">Workspace Provisioned!</h2>
        <p class="mt-1 max-w-md text-theme-sm text-gray-500 dark:text-gray-400">
          <strong class="text-gray-800 dark:text-gray-200">{{ form.projectName }}</strong> has been scheduled for
          {{ form.launchDate }} at {{ form.kickoffTime }}.
        </p>
        <div class="mt-6 flex flex-wrap justify-center gap-2.5">
          <BaseButton variant="outline" size="sm" @click="resetWizard">
            <template #icon-left><RotateCcw class="h-4 w-4" /></template>
            Run Wizard Again
          </BaseButton>
        </div>
      </div>
    </BaseCard>

    <!-- Interactive Wizard -->
    <FormWizard
      v-else
      v-model:current-step="currentStep"
      :steps="steps"
      :orientation="orientation"
      :before-next="validateStep"
      complete-label="Launch Workspace"
      @complete="handleComplete"
    >
      <template #step-0>
        <div class="grid gap-5 sm:grid-cols-2">
          <BaseInput
            v-model="form.projectName"
            label="Project Name"
            placeholder="e.g. TailAdmin Portal"
            :error="stepErrors.projectName"
            required
          />
          <BaseSelect
            v-model="form.category"
            label="Project Type"
            :options="[
              { label: 'SaaS Dashboard', value: 'saas' },
              { label: 'E-Commerce Admin', value: 'ecommerce' },
              { label: 'CRM & ERP System', value: 'erp' }
            ]"
          />
          <BaseInput
            v-model="form.leadEmail"
            label="Project Lead Email"
            type="email"
            :error="stepErrors.leadEmail"
            class="sm:col-span-2"
            required
          />
        </div>
      </template>

      <template #step-1>
        <div class="grid gap-5 sm:grid-cols-2">
          <BaseDatePicker v-model="form.launchDate" label="Target Launch Date" />
          <BaseTimePicker v-model="form.kickoffTime" label="Daily Standup Time" />
        </div>
      </template>

      <template #step-2>
        <div class="space-y-4">
          <BaseSwitch
            v-model="form.enableKanban"
            label="Enable Kanban Board"
            description="Include drag-and-drop sprint columns in workspace."
          />
          <BaseSwitch
            v-model="form.enableGantt"
            label="Enable Gantt Chart Table"
            description="Include timeline roadmap view for project milestones."
          />
          <BaseSwitch
            v-model="form.enableDarkMode"
            label="Default Dark Mode Support"
            description="Allow team members to toggle light/dark theme."
          />
        </div>
      </template>

      <template #step-3>
        <div class="rounded-2xl border border-gray-200 bg-gray-50/70 p-5 dark:border-gray-800 dark:bg-white/[0.02]">
          <div class="mb-4 flex items-center gap-2 text-success-600 dark:text-success-400">
            <CheckCircle2 class="h-5 w-5" />
            <h4 class="text-theme-sm font-semibold">Ready to Launch — Configuration Summary</h4>
          </div>
          <dl class="grid gap-4 text-theme-sm sm:grid-cols-2">
            <div>
              <dt class="text-theme-xs text-gray-500">Project Name</dt>
              <dd class="mt-0.5 font-semibold text-gray-900 dark:text-white">{{ form.projectName }}</dd>
            </div>
            <div>
              <dt class="text-theme-xs text-gray-500">Lead Email</dt>
              <dd class="mt-0.5 font-semibold text-gray-900 dark:text-white">{{ form.leadEmail }}</dd>
            </div>
            <div>
              <dt class="text-theme-xs text-gray-500">Launch Schedule</dt>
              <dd class="mt-0.5 font-semibold text-gray-900 dark:text-white">{{ form.launchDate }} · {{ form.kickoffTime }}</dd>
            </div>
            <div>
              <dt class="text-theme-xs text-gray-500">Enabled Modules</dt>
              <dd class="mt-1 flex flex-wrap gap-1.5">
                <BaseBadge v-if="form.enableKanban" variant="primary" size="sm">Kanban</BaseBadge>
                <BaseBadge v-if="form.enableGantt" variant="info" size="sm">Gantt</BaseBadge>
                <BaseBadge v-if="form.enableDarkMode" variant="neutral" size="sm">Dark Mode</BaseBadge>
              </dd>
            </div>
          </dl>
        </div>
      </template>
    </FormWizard>
  </div>
</template>
