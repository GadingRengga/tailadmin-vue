<script setup lang="ts">
import { ref } from 'vue'
import { LayoutGrid, Bell, Shield, Sparkles } from '@lucide/vue'
import BaseCard from '@/components/molecules/BaseCard.vue'
import BaseAlert from '@/components/molecules/BaseAlert.vue'
import BaseModal from '@/components/molecules/BaseModal.vue'
import BaseTabs from '@/components/molecules/BaseTabs.vue'
import BaseButton from '@/components/atoms/BaseButton.vue'
import BaseBadge from '@/components/atoms/BaseBadge.vue'
import BaseAvatar from '@/components/atoms/BaseAvatar.vue'
import { useToast } from '@/composables/useToast'

const { addToast } = useToast()

const showBasicModal = ref(false)
const showLargeModal = ref(false)
const tabUnderline = ref('overview')
const tabPill = ref('overview')
const tabBordered = ref('overview')
const tabVertical = ref('overview')

const demoTabs = [
  { id: 'overview', label: 'Overview', description: 'Summary & metrics', icon: LayoutGrid },
  { id: 'notifs', label: 'Notifications', description: 'Alerts & triggers', icon: Bell, badge: 4 },
  { id: 'security', label: 'Security', description: '2FA & sessions', icon: Shield },
  { id: 'beta', label: 'AI Beta', description: 'Coming soon', icon: Sparkles, disabled: true }
]
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">UI Components</h1>
      <p class="mt-1 text-theme-sm text-gray-500 dark:text-gray-400">
        Cards, Pop-up Modals, Alerts, Toast Notifications, Buttons, Badges, and Avatars.
      </p>
    </div>

    <!-- Alerts -->
    <BaseCard title="Alerts" subtitle="Contextual feedback banners with optional dismiss action">
      <div class="grid gap-3 md:grid-cols-2">
        <BaseAlert variant="info" title="System Update" description="A new version of TailAdmin Vue is available." dismissible />
        <BaseAlert variant="success" title="Payment Verified" description="Your subscription has been renewed." dismissible />
        <BaseAlert variant="warning" title="Storage Almost Full" description="You have used 88% of your workspace quota." />
        <BaseAlert variant="danger" title="Action Required" description="Please verify your billing method to avoid interruption." />
      </div>
    </BaseCard>

    <!-- Modern Tabs Showcase -->
    <BaseCard
      title="Modern Tabs (4 Variants + Sliding Indicator + Keyboard UX)"
      subtitle="Try clicking tabs or navigating with ← / → / Home / End keys. Disabled tabs are automatically skipped."
    >
      <div class="space-y-8">
        <div>
          <p class="mb-2 text-theme-xs font-semibold uppercase tracking-wider text-gray-400">Underline (Sliding Bar)</p>
          <BaseTabs v-model="tabUnderline" variant="underline" :tabs="demoTabs">
            <p class="text-theme-sm text-gray-600 dark:text-gray-300">
              Active Underline Tab: <strong class="text-gray-900 dark:text-white">{{ tabUnderline }}</strong>
            </p>
          </BaseTabs>
        </div>

        <div>
          <p class="mb-2 text-theme-xs font-semibold uppercase tracking-wider text-gray-400">Segmented Pill (Gliding Surface)</p>
          <BaseTabs v-model="tabPill" variant="pill" :tabs="demoTabs">
            <p class="text-theme-sm text-gray-600 dark:text-gray-300">
              Active Pill Tab: <strong class="text-gray-900 dark:text-white">{{ tabPill }}</strong>
            </p>
          </BaseTabs>
        </div>

        <div>
          <p class="mb-2 text-theme-xs font-semibold uppercase tracking-wider text-gray-400">Bordered Cards</p>
          <BaseTabs v-model="tabBordered" variant="bordered" :tabs="demoTabs">
            <p class="text-theme-sm text-gray-600 dark:text-gray-300">
              Active Bordered Tab: <strong class="text-gray-900 dark:text-white">{{ tabBordered }}</strong>
            </p>
          </BaseTabs>
        </div>

        <div>
          <p class="mb-2 text-theme-xs font-semibold uppercase tracking-wider text-gray-400">Vertical Sidebar Tabs</p>
          <BaseTabs v-model="tabVertical" variant="vertical" :tabs="demoTabs">
            <div class="rounded-xl border border-gray-200 bg-gray-50/70 p-4 text-theme-sm text-gray-600 dark:border-gray-800 dark:bg-white/[0.02] dark:text-gray-300">
              Active Vertical Panel: <strong class="text-gray-900 dark:text-white">{{ tabVertical }}</strong> — ideal for Settings &amp; Account sections.
            </div>
          </BaseTabs>
        </div>
      </div>
    </BaseCard>

    <!-- Modals & Toasts -->
    <div class="grid gap-6 md:grid-cols-2">
      <BaseCard title="Pop-up Modals" subtitle="Accessible Teleport modals with backdrop blur & ESC close">
        <div class="flex flex-wrap gap-3">
          <BaseButton variant="primary" @click="showBasicModal = true">Open Standard Modal</BaseButton>
          <BaseButton variant="outline" @click="showLargeModal = true">Open Large Modal</BaseButton>
        </div>
      </BaseCard>

      <BaseCard title="Toast Notifications" subtitle="Floating live notifications triggered via useToast()">
        <div class="flex flex-wrap gap-2.5">
          <BaseButton variant="success" size="sm" @click="addToast('Saved!', 'Your changes are live.', 'success')">Success Toast</BaseButton>
          <BaseButton variant="primary" size="sm" @click="addToast('Heads up', 'New deployment started.', 'info')">Info Toast</BaseButton>
          <BaseButton variant="secondary" size="sm" @click="addToast('Warning', 'API rate limit at 80%.', 'warning')">Warning Toast</BaseButton>
          <BaseButton variant="danger" size="sm" @click="addToast('Error', 'Failed to sync remote.', 'danger')">Danger Toast</BaseButton>
        </div>
      </BaseCard>
    </div>

    <!-- Buttons, Badges, Avatars -->
    <BaseCard title="Atoms: Buttons, Badges & Avatars" subtitle="Core building blocks of the Atomic Design system">
      <div class="space-y-6">
        <div class="flex flex-wrap items-center gap-3">
          <BaseButton variant="primary">Primary</BaseButton>
          <BaseButton variant="secondary">Secondary</BaseButton>
          <BaseButton variant="outline">Outline</BaseButton>
          <BaseButton variant="ghost">Ghost</BaseButton>
          <BaseButton variant="success">Success</BaseButton>
          <BaseButton variant="danger">Danger</BaseButton>
          <BaseButton variant="primary" loading>Loading</BaseButton>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <BaseBadge variant="primary" dot>Primary</BaseBadge>
          <BaseBadge variant="success" dot>Completed</BaseBadge>
          <BaseBadge variant="warning" dot>Pending</BaseBadge>
          <BaseBadge variant="danger" dot>Critical</BaseBadge>
          <BaseBadge variant="info">Information</BaseBadge>
          <BaseBadge variant="neutral">Neutral</BaseBadge>
        </div>

        <div class="flex flex-wrap items-center gap-4">
          <BaseAvatar name="Gading Pratama" size="xs" status="online" />
          <BaseAvatar name="Alya Putri" size="sm" status="busy" color="bg-success-500 text-white" />
          <BaseAvatar name="Rizky Akbar" size="md" status="away" color="bg-violet-500 text-white" />
          <BaseAvatar name="Nadia Kusuma" size="lg" status="online" color="bg-warning-500 text-white" />
        </div>
      </div>
    </BaseCard>

    <!-- Modals -->
    <BaseModal v-model="showBasicModal" title="Confirm Action" subtitle="This is a standard medium-sized pop-up modal">
      <p class="text-theme-sm text-gray-600 dark:text-gray-300">
        Are you sure you want to publish these Atomic Design tokens to production? All connected workspaces will receive the update immediately.
      </p>
      <template #footer>
        <BaseButton variant="outline" @click="showBasicModal = false">Cancel</BaseButton>
        <BaseButton
          variant="primary"
          @click="showBasicModal = false; addToast('Published!', 'Design tokens updated.', 'success')"
        >
          Confirm Publish
        </BaseButton>
      </template>
    </BaseModal>

    <BaseModal v-model="showLargeModal" size="lg" title="Detailed Preview Modal" subtitle="Large modal variant with rich content">
      <div class="space-y-4 text-theme-sm text-gray-600 dark:text-gray-300">
        <BaseAlert variant="info" title="Modal Architecture" description="Built with Vue Teleport, keyboard ESC handling, and smooth CSS transitions." />
        <p>You can embed forms, tables, or wizard steps directly inside any BaseModal size (`sm`, `md`, `lg`, `xl`).</p>
      </div>
      <template #footer>
        <BaseButton variant="primary" @click="showLargeModal = false">Got it</BaseButton>
      </template>
    </BaseModal>
  </div>
</template>
