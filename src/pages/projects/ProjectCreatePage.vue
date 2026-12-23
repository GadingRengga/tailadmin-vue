<script setup lang="ts">
import { useRouter, RouterLink } from 'vue-router'
import { ArrowLeft, Save, Sparkles } from '@lucide/vue'
import {
  BaseBadge,
  BaseButton,
  BaseInput,
  BaseRadioGroup,
  BaseRangeSlider,
  BaseSwitch,
  BaseTagInput
} from '@/components/atoms'
import {
  BaseCard,
  BaseDatePicker,
  BaseFileUpload,
  BaseSelect,
  BaseTimePicker
} from '@/components/molecules'
import { RichTextEditor } from '@/components/organisms'
import {
  useForm,
  rules,
  useProjects,
  useToast,
  type ProjectPriority,
  type ProjectStatus
} from '@/composables'

const router = useRouter()
const { createProject } = useProjects()
const { addToast } = useToast()

const { values, errors, isSubmitting, validate } = useForm(
  {
    name: '',
    client: '',
    category: 'Web Platform',
    status: 'Active' as ProjectStatus,
    priority: 'High' as ProjectPriority,
    visibility: 'internal' as 'public' | 'internal' | 'private',
    budget: '25000',
    progress: 10,
    startDate: '2026-11-24',
    dueDate: '2026-12-30',
    kickoffTime: '09:30',
    tags: ['Vue 3', 'Atomic'],
    descriptionHtml: '<p>Outline the project goals, milestones, and deliverables here...</p>',
    slackAlerts: true
  },
  {
    name: [rules.required('Project name is required'), rules.minLength(3)],
    client: [rules.required('Client name is required')],
    budget: [
      rules.required('Budget is required'),
      (value) => {
        return Number.isFinite(Number(value)) && Number(value) >= 0
          ? null
          : 'Enter a valid non-negative budget'
      }
    ],
    startDate: [rules.required('Start date is required')],
    dueDate: [
      rules.required('Due date is required'),
      (value, values) => {
        return value >= values.startDate
          ? null
          : 'Due date must be on or after the start date'
      }
    ]
  }
)

const handleSubmit = () => {
  if (!validate()) {
    addToast('Validation Error', 'Please complete the required fields.', 'danger')
    return
  }

  isSubmitting.value = true
  setTimeout(() => {
    const created = createProject({
      name: values.name,
      client: values.client,
      category: values.category,
      status: values.status,
      priority: values.priority,
      visibility: values.visibility,
      budget: Number(values.budget),
      progress: values.progress,
      startDate: values.startDate,
      dueDate: values.dueDate,
      kickoffTime: values.kickoffTime,
      tags: [...values.tags],
      descriptionHtml: values.descriptionHtml,
      slackAlerts: values.slackAlerts
    })
    isSubmitting.value = false
    addToast('Project Created!', `${created.code} — ${created.name} is now live.`, 'success')
    router.push(`/projects/${created.id}`)
  }, 400)
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <!-- Top Bar -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Create New Project
        </h1>
        <p class="mt-1 text-theme-sm text-gray-500 dark:text-gray-400">
          Configure scope, schedule, budget, and deliverables.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <RouterLink to="/projects">
          <BaseButton variant="outline" size="sm" type="button">Cancel</BaseButton>
        </RouterLink>
        <BaseButton type="submit" variant="primary" size="sm" :loading="isSubmitting">
          <template #icon-left><Save class="h-4 w-4" /></template>
          Publish Project
        </BaseButton>
      </div>
    </div>

    <!-- 2-Column Enterprise Form Layout -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <!-- Main Left Column -->
      <div class="space-y-6 lg:col-span-2">
        <BaseCard title="Project Details" subtitle="Core identification and client information">
          <div class="space-y-4">
            <div class="grid gap-4 sm:grid-cols-2">
              <BaseInput
                v-model="values.name"
                label="Project Name"
                placeholder="e.g. Next-Gen Customer Portal"
                :error="errors.name"
                required
              />
              <BaseInput
                v-model="values.client"
                label="Client / Organization"
                placeholder="e.g. PT Global Digital"
                :error="errors.client"
                required
              />
            </div>

            <div class="grid gap-4 sm:grid-cols-3">
              <BaseSelect
                v-model="values.category"
                label="Category"
                :options="[
                  { label: 'Web Platform', value: 'Web Platform' },
                  { label: 'E-Commerce', value: 'E-Commerce' },
                  { label: 'SaaS Product', value: 'SaaS Product' }
                ]"
              />
              <BaseSelect
                v-model="values.status"
                label="Initial Status"
                :searchable="false"
                :options="[
                  { label: 'Active', value: 'Active' },
                  { label: 'In Review', value: 'In Review' },
                  { label: 'On Hold', value: 'On Hold' }
                ]"
              />
              <BaseSelect
                v-model="values.priority"
                label="Priority"
                :searchable="false"
                :options="[
                  { label: 'High', value: 'High' },
                  { label: 'Medium', value: 'Medium' },
                  { label: 'Low', value: 'Low' }
                ]"
              />
            </div>

            <BaseTagInput
              v-model="values.tags"
              label="Project Tags"
              hint="Press Enter or comma to add keywords."
            />
          </div>
        </BaseCard>

        <BaseCard title="Scope & Brief" subtitle="Formatted specification and reference files">
          <div class="space-y-5">
            <RichTextEditor v-model="values.descriptionHtml" label="Project Specification" />
            <BaseFileUpload
              label="Attach Brief or Design Assets"
              accept="image/png,image/jpeg,image/webp,application/pdf"
              hint="PNG, JPG, WebP, or PDF"
              :max-size-m-b="10"
            />
          </div>
        </BaseCard>
      </div>

      <!-- Sticky Right Sidebar -->
      <div class="space-y-6 lg:sticky lg:top-[92px] lg:self-start">
        <BaseCard title="Schedule & Budget" subtitle="Timeline dates, kickoff, and allocation">
          <div class="space-y-4">
            <BaseInput
              v-model="values.budget"
              label="Estimated Budget (USD)"
              type="number"
              min="0"
              step="0.01"
              placeholder="25000"
              :error="errors.budget"
              required
            />
            <div>
              <BaseDatePicker v-model="values.startDate" label="Start Date" />
              <p v-if="errors.startDate" class="mt-1 text-theme-xs text-error-500" role="alert">{{ errors.startDate }}</p>
            </div>
            <div>
              <BaseDatePicker v-model="values.dueDate" label="Target Due Date" />
              <p v-if="errors.dueDate" class="mt-1 text-theme-xs text-error-500" role="alert">{{ errors.dueDate }}</p>
            </div>
            <BaseTimePicker v-model="values.kickoffTime" label="Kickoff Meeting Time" />
            <BaseRangeSlider v-model="values.progress" label="Initial Progress" unit="%" />
          </div>
        </BaseCard>

        <BaseCard title="Access & Visibility" subtitle="Who can view this project workspace">
          <div class="space-y-5">
            <BaseRadioGroup
              v-model="values.visibility"
              variant="card"
              :options="[
                { label: 'Internal Team', value: 'internal', description: 'All workspace members' },
                { label: 'Public Portal', value: 'public', description: 'Client & stakeholders' },
                { label: 'Private', value: 'private', description: 'Invited owners only' }
              ]"
            />

            <BaseSwitch
              v-model="values.slackAlerts"
              label="Automated Alerts"
              description="Notify team on milestone updates."
            />
          </div>
        </BaseCard>

        <!-- Live Preview Card -->
        <div class="rounded-2xl border border-brand-200/80 bg-brand-50/50 p-4 dark:border-brand-500/20 dark:bg-brand-500/10">
          <div class="flex items-center gap-2 text-theme-xs font-semibold text-brand-600 dark:text-brand-400">
            <Sparkles class="h-4 w-4" /> Live Summary
          </div>
          <p class="mt-2 text-theme-sm font-bold text-gray-900 dark:text-white">
            {{ values.name || 'Untitled Project' }}
          </p>
          <p class="text-theme-xs text-gray-500 dark:text-gray-400">
            {{ values.client || 'No client selected' }} · ${{ Number(values.budget || 0).toLocaleString() }}
          </p>
          <div class="mt-3 flex flex-wrap gap-1.5">
            <BaseBadge variant="primary" size="sm">{{ values.status }}</BaseBadge>
            <BaseBadge variant="neutral" size="sm">{{ values.priority }}</BaseBadge>
            <BaseBadge v-for="tag in values.tags.slice(0, 3)" :key="tag" variant="info" size="sm">{{ tag }}</BaseBadge>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Action Bar -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-5 dark:border-gray-800">
      <RouterLink to="/projects">
        <BaseButton variant="outline" size="sm" type="button">
          <template #icon-left><ArrowLeft class="h-4 w-4" /></template>
          Back to Projects
        </BaseButton>
      </RouterLink>

      <BaseButton type="submit" variant="primary" size="sm" :loading="isSubmitting">
        <template #icon-left><Save class="h-4 w-4" /></template>
        Publish Project
      </BaseButton>
    </div>
  </form>
</template>
