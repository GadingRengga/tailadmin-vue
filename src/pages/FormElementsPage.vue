<script setup lang="ts">
import { ref } from 'vue'
import { User, Mail } from '@lucide/vue'
import BaseCard from '@/components/molecules/BaseCard.vue'
import BaseInput from '@/components/atoms/BaseInput.vue'
import BaseSelect from '@/components/molecules/BaseSelect.vue'
import BaseDatePicker from '@/components/molecules/BaseDatePicker.vue'
import BaseTimePicker from '@/components/molecules/BaseTimePicker.vue'
import BaseSwitch from '@/components/atoms/BaseSwitch.vue'
import BaseCheckbox from '@/components/atoms/BaseCheckbox.vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import { useToast } from '@/composables/useToast'

const { addToast } = useToast()

const fullName = ref('Gading Pratama')
const email = ref('gading@example.com')
const password = ref('Secret123!')
const role = ref<string | null>('lead')
const skills = ref<string[]>(['vue', 'tailwind'])
const startDate = ref('2026-11-24')
const meetingTime = ref('10:30')
const emailNotif = ref(true)
const twoFactor = ref(false)
const agreeTerms = ref(true)

const roleOptions = [
  { label: 'Product Lead', value: 'lead', description: 'Full workspace & billing access' },
  { label: 'Frontend Architect', value: 'fe', description: 'UI kit & component library' },
  { label: 'Backend Engineer', value: 'be', description: 'API & database access' },
  { label: 'UI/UX Designer', value: 'design', description: 'Design tokens & prototypes' }
]

const skillOptions = [
  { label: 'Vue 3', value: 'vue' },
  { label: 'TypeScript', value: 'ts' },
  { label: 'Tailwind CSS', value: 'tailwind' },
  { label: 'Atomic Design', value: 'atomic' },
  { label: 'Node.js', value: 'node' }
]

const saveForm = () => {
  addToast('Form Saved!', `Scheduled for ${startDate.value} at ${meetingTime.value}`, 'success')
}
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Form Elements</h1>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Atomic inputs, searchable select options, interactive datepicker, time picker, switches & checkboxes.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <BaseCard title="Text Inputs & Validation" subtitle="Clearable inputs, prefix icons, and password visibility toggle">
        <div class="space-y-4">
          <BaseInput v-model="fullName" label="Full Name" clearable required>
            <template #icon-left><User class="h-4 w-4" /></template>
          </BaseInput>
          <BaseInput v-model="email" label="Email Address" type="email" hint="We will never share your email.">
            <template #icon-left><Mail class="h-4 w-4" /></template>
          </BaseInput>
          <BaseInput v-model="password" label="Password" type="password" />
        </div>
      </BaseCard>

      <BaseCard title="Select Option, Date & Time Pickers" subtitle="Custom searchable dropdowns, calendar datepicker, and 24h time picker">
        <div class="space-y-4">
          <BaseSelect
            v-model="role"
            label="Primary Role (Single Select)"
            :options="roleOptions"
            placeholder="Choose a role..."
          />

          <BaseSelect
            v-model="skills"
            label="Tech Stack (Multi Select)"
            :options="skillOptions"
            multiple
            placeholder="Select technologies..."
          />

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <BaseDatePicker v-model="startDate" label="Launch Date" />
            <BaseTimePicker v-model="meetingTime" label="Kickoff Time" />
          </div>
        </div>
      </BaseCard>

      <BaseCard title="Toggles & Checkboxes" subtitle="Accessible switches and custom styled checkboxes" class="lg:col-span-2">
        <div class="grid gap-6 md:grid-cols-2">
          <div class="space-y-4">
            <BaseSwitch
              v-model="emailNotif"
              label="Email Notifications"
              description="Receive daily digest of Kanban and Gantt updates."
            />
            <BaseSwitch
              v-model="twoFactor"
              label="Two-Factor Authentication"
              description="Require OTP verification on every new login."
            />
          </div>

          <div class="flex flex-col justify-between space-y-4">
            <BaseCheckbox v-model="agreeTerms" label="I agree to the Atomic Design System usage guidelines" />
            <div class="flex justify-end">
              <BaseButton variant="primary" @click="saveForm">Save Configuration</BaseButton>
            </div>
          </div>
        </div>
      </BaseCard>
    </div>
  </div>
</template>
