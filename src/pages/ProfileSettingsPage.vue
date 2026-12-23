<script setup lang="ts">
import { ref } from 'vue'
import { Save } from '@lucide/vue'
import { BaseAvatar, BaseButton, BaseInput, BaseSwitch, BaseTextarea } from '@/components/atoms'
import { BaseCard, BaseFileUpload, BaseTabs } from '@/components/molecules'
import { useAuth, useToast } from '@/composables'

const { user, login } = useAuth()
const { addToast } = useToast()

const activeTab = ref('profile')

const profile = ref({
  name: user.value?.name || 'Gading Pratama',
  email: user.value?.email || 'gading@tailadmin.dev',
  role: user.value?.role || 'Product Lead',
  bio: 'Frontend Architect building modern enterprise admin dashboards with Vue 3 & Tailwind CSS.'
})

const prefs = ref({
  weeklyReport: true,
  securityAlerts: true,
  productUpdates: false
})

const saveProfile = () => {
  login(profile.value.email, profile.value.name)
  addToast('Profile Updated', 'Your account settings have been saved.', 'success')
}
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Profile &amp; Settings</h1>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Manage your personal details, avatar, and workspace notification preferences.
      </p>
    </div>

    <BaseCard>
      <BaseTabs
        v-model="activeTab"
        :tabs="[
          { id: 'profile', label: 'Account Profile' },
          { id: 'notifications', label: 'Notifications' },
          { id: 'avatar', label: 'Avatar & Assets' }
        ]"
      >
        <div v-if="activeTab === 'profile'" class="space-y-5 pt-2">
          <div class="flex flex-wrap items-center gap-4">
            <BaseAvatar :name="profile.name" size="xl" status="online" />
            <div>
              <h3 class="text-base font-semibold text-gray-900 dark:text-white">{{ profile.name }}</h3>
              <p class="text-xs text-gray-500 dark:text-gray-400">{{ profile.role }} · {{ profile.email }}</p>
            </div>
          </div>

          <div class="grid gap-4 md:grid-cols-2">
            <BaseInput v-model="profile.name" label="Full Name" />
            <BaseInput v-model="profile.email" label="Email Address" type="email" />
          </div>

          <BaseTextarea v-model="profile.bio" label="Short Bio" :max-length="200" />

          <div class="flex justify-end">
            <BaseButton variant="primary" @click="saveProfile">
              <template #icon-left><Save class="h-4 w-4" /></template>
              Save Changes
            </BaseButton>
          </div>
        </div>

        <div v-else-if="activeTab === 'notifications'" class="max-w-xl space-y-5 pt-2">
          <BaseSwitch
            v-model="prefs.weeklyReport"
            label="Weekly Analytics Digest"
            description="Receive revenue and workspace summaries every Monday."
          />
          <BaseSwitch
            v-model="prefs.securityAlerts"
            label="Security & Login Alerts"
            description="Notify immediately when a new device signs into your account."
          />
          <BaseSwitch
            v-model="prefs.productUpdates"
            label="Product & Component Updates"
            description="Get notified when new Atomic Design components ship."
          />
        </div>

        <div v-else class="max-w-xl pt-2">
          <BaseFileUpload
            label="Upload Profile Avatar"
            accept="image/*"
            :multiple="false"
            hint="PNG, JPG or SVG (recommended 400x400px)"
            @change="(f) => addToast('File Ready', `${f.length} image selected.`, 'info')"
          />
        </div>
      </BaseTabs>
    </BaseCard>
  </div>
</template>
