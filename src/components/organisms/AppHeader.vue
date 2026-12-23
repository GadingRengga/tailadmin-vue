<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import {
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
  Moon,
  Bell,
  LogOut,
  User,
  Settings,
  CheckCheck,
  ChevronDown,
  Palette,
  Languages
} from '@lucide/vue'
import { useTheme } from '@/composables/useTheme'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'
import { useI18n } from '@/composables/useI18n'
import BaseAvatar from '@/components/atoms/BaseAvatar.vue'
import BaseTooltip from '@/components/atoms/BaseTooltip.vue'
import CommandPalette from '@/components/organisms/CommandPalette.vue'
import ThemeCustomizer from '@/components/organisms/ThemeCustomizer.vue'

interface Props {
  sidebarCollapsed: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  toggleMobile: []
  toggleCollapse: []
}>()

const router = useRouter()
const { isDark, toggleTheme } = useTheme()
const { user, logout } = useAuth()
const { addToast } = useToast()
const { locale, toggleLocale, t } = useI18n()

const showNotifs = ref(false)
const showProfile = ref(false)
const showCommandPalette = ref(false)
const showCustomizer = ref(false)
const headerRightRef = ref<HTMLElement | null>(null)

const notifications = ref([
  { id: 1, title: 'New sprint task assigned to you', time: '2 min ago', unread: true },
  { id: 2, title: 'Gantt milestone Q4 updated', time: '1 hour ago', unread: true },
  { id: 3, title: 'Production build succeeded', time: '3 hours ago', unread: false }
])

const unreadCount = computed(() => notifications.value.filter((n) => n.unread).length)

const markAllRead = () => {
  notifications.value.forEach((n) => (n.unread = false))
}

const handleLogout = () => {
  showProfile.value = false
  logout()
  addToast('Signed out', 'You have been logged out safely.', 'info')
  router.push('/login')
}

const handleClickOutside = (e: MouseEvent) => {
  if (headerRightRef.value && !headerRightRef.value.contains(e.target as Node)) {
    showNotifs.value = false
    showProfile.value = false
  }
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    showNotifs.value = false
    showProfile.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header
    class="sticky top-0 z-30 flex h-16 w-full shrink-0 items-center justify-between gap-2 border-b border-gray-200 bg-white px-4 sm:h-16 sm:gap-3 sm:px-6 dark:border-gray-800 dark:bg-gray-900 lg:px-8"
  >
    <!-- Left Controls: Sidebar Toggle + Search -->
    <div class="flex items-center gap-3">
      <!-- Desktop Collapse Toggle -->
      <BaseTooltip
        v-slot="{ tooltipId }"
        :text="sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'"
        position="bottom"
        class="max-lg:hidden"
      >
        <button
          type="button"
          :aria-describedby="tooltipId"
          @click="emit('toggleCollapse')"
          class="hidden h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700 lg:inline-flex dark:border-gray-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
          aria-label="Toggle sidebar width"
        >
          <PanelLeftOpen v-if="sidebarCollapsed" class="h-5 w-5" />
          <PanelLeftClose v-else class="h-5 w-5" />
        </button>
      </BaseTooltip>

      <!-- Mobile Hamburger Toggle -->
      <button
        type="button"
        @click="emit('toggleMobile')"
        class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:bg-gray-100 lg:hidden dark:border-gray-800 dark:text-gray-400 dark:hover:bg-gray-800"
        aria-label="Open navigation menu"
      >
        <Menu class="h-5 w-5" />
      </button>

      <!-- Mobile Brand Mark -->
      <RouterLink to="/" class="flex items-center gap-2 lg:hidden">
        <img src="/images/logo/logo.svg" width="150" height="40" alt="TailAdmin" class="h-8 w-auto dark:hidden" />
        <img src="/images/logo/logo-dark.svg" width="150" height="40" alt="TailAdmin" class="hidden h-8 w-auto dark:block" />
      </RouterLink>

      <!-- Desktop Command Search Bar -->
      <button
        type="button"
        @click="showCommandPalette = true"
        class="hidden h-11 w-[280px] items-center justify-between rounded-lg border border-gray-200 bg-transparent px-3.5 text-left text-theme-sm text-gray-500 transition hover:border-gray-300 focus-visible:border-brand-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/12 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400 dark:hover:border-gray-700 md:flex xl:w-80"
      >
        <span class="flex items-center gap-2.5 truncate">
          <Search class="h-4 w-4 shrink-0 text-gray-400" />
          <span class="truncate">{{ t('header.search') }}</span>
        </span>
        <kbd
          class="inline-flex shrink-0 items-center gap-0.5 rounded-md border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-theme-xs font-medium text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400"
        >
          ⌘K
        </kbd>
      </button>
    </div>

    <!-- Right Controls -->
    <div ref="headerRightRef" class="flex items-center gap-2 sm:gap-3">
      <!-- Mobile Search Trigger -->
      <BaseTooltip v-slot="{ tooltipId }" text="Search workspace" position="bottom" class="md:hidden">
        <button
          type="button"
          :aria-describedby="tooltipId"
          @click="showCommandPalette = true"
          class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-gray-500 transition hover:bg-gray-100 md:hidden dark:border-gray-800 dark:text-gray-400 dark:hover:bg-gray-800"
          aria-label="Open command search"
        >
          <Search class="h-4 w-4" />
        </button>
      </BaseTooltip>

      <!-- Language Switcher (EN / ID) — shown sm+, also in Theme Customizer on mobile -->
      <BaseTooltip
        v-slot="{ tooltipId }"
        :text="`Switch language (${locale.toUpperCase()} → ${locale === 'en' ? 'ID' : 'EN'})`"
        position="bottom"
        class="max-sm:hidden"
      >
        <button
          type="button"
          :aria-describedby="tooltipId"
          :aria-label="`Switch language. Current language: ${locale.toUpperCase()}`"
          @click="toggleLocale"
          class="hidden h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition hover:bg-gray-100 hover:text-gray-700 sm:inline-flex sm:h-10 sm:w-10 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
        >
          <Languages class="h-5 w-5" aria-hidden="true" />
        </button>
      </BaseTooltip>

      <!-- Live Theme Customizer Trigger — shown md+, also in Profile menu on mobile -->
      <BaseTooltip
        v-slot="{ tooltipId }"
        :text="t('header.customizer')"
        position="bottom"
        class="max-md:hidden"
      >
        <button
          type="button"
          :aria-describedby="tooltipId"
          @click="showCustomizer = true"
          class="hidden h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition hover:bg-gray-100 hover:text-brand-500 md:inline-flex sm:h-10 sm:w-10 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-brand-400"
          aria-label="Open Theme Customizer"
        >
          <Palette class="h-5 w-5" />
        </button>
      </BaseTooltip>

      <!-- Theme Toggle (TailAdmin Circular Style) -->
      <BaseTooltip
        v-slot="{ tooltipId }"
        :text="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        position="bottom"
      >
        <button
          type="button"
          :aria-describedby="tooltipId"
          @click="toggleTheme"
          class="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition hover:bg-gray-100 hover:text-gray-700 sm:h-10 sm:w-10 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
          aria-label="Toggle Dark Mode"
        >
          <Sun v-if="isDark" class="h-5 w-5 text-gray-400" />
          <Moon v-else class="h-5 w-5" />
        </button>
      </BaseTooltip>

      <!-- Notifications -->
      <div class="relative">
        <BaseTooltip v-slot="{ tooltipId }" text="Notifications" position="bottom">
          <button
            type="button"
            :aria-describedby="tooltipId"
            @click="
              showNotifs = !showNotifs;
              showProfile = false;
            "
            class="relative flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition hover:bg-gray-100 hover:text-gray-700 sm:h-10 sm:w-10 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
            aria-label="Notifications"
          >
            <Bell class="h-5 w-5" />
            <span v-if="unreadCount > 0" class="absolute right-2.5 top-2 flex h-2 w-2">
              <span class="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
          </button>
        </BaseTooltip>

        <div
          v-if="showNotifs"
          class="fixed left-3 right-3 top-[68px] z-40 rounded-xl border border-gray-200 bg-white p-3 shadow-theme-lg sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-3 sm:w-80 dark:border-gray-800 dark:bg-gray-dark"
        >
          <div class="mb-2 flex items-center justify-between border-b border-gray-100 px-2 pb-2.5 dark:border-gray-800">
            <span class="text-theme-sm font-semibold text-gray-900 dark:text-white">
              Notifications
              <span v-if="unreadCount > 0" class="ml-1 text-theme-xs font-medium text-brand-500">({{ unreadCount }})</span>
            </span>
            <button
              v-if="unreadCount > 0"
              type="button"
              @click="markAllRead"
              class="inline-flex items-center gap-1 text-theme-xs font-medium text-brand-500 hover:text-brand-600"
            >
              <CheckCheck class="h-3.5 w-3.5" /> Mark all read
            </button>
          </div>
          <div class="space-y-1">
            <div
              v-for="n in notifications"
              :key="n.id"
              @click="n.unread = false"
              class="flex cursor-pointer items-start gap-2.5 rounded-xl p-2.5 transition hover:bg-gray-50 dark:hover:bg-white/5"
            >
              <span
                class="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                :class="n.unread ? 'bg-brand-500' : 'bg-gray-300 dark:bg-gray-600'"
              />
              <div>
                <p class="text-theme-xs font-medium text-gray-800 dark:text-gray-200">{{ n.title }}</p>
                <p class="mt-0.5 text-theme-xs text-gray-400">{{ n.time }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- User Profile Dropdown -->
      <div class="relative">
        <button
          type="button"
          @click="showProfile = !showProfile; showNotifs = false"
          class="flex items-center gap-2.5 rounded-lg py-1 pl-1 pr-2 transition hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <BaseAvatar :name="user?.name || 'Guest User'" size="sm" status="online" />
          <span class="hidden text-theme-sm font-medium text-gray-700 sm:inline-block dark:text-gray-200">
            {{ user?.name?.split(' ')[0] || 'Guest' }}
          </span>
          <ChevronDown
            class="hidden h-4 w-4 text-gray-500 transition-transform duration-200 sm:block"
            :class="{ 'rotate-180': showProfile }"
          />
        </button>

        <div
          v-if="showProfile"
          class="fixed left-3 right-3 top-[68px] z-40 rounded-xl border border-gray-200 bg-white p-2 shadow-theme-lg sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-3 sm:w-60 dark:border-gray-800 dark:bg-gray-dark"
        >
          <div class="mb-1 border-b border-gray-100 px-3 py-2.5 dark:border-gray-800">
            <p class="truncate text-theme-sm font-semibold text-gray-900 dark:text-white">{{ user?.name }}</p>
            <p class="truncate text-theme-xs text-gray-500 dark:text-gray-400">{{ user?.email }}</p>
          </div>
          <button
            type="button"
            @click="showProfile = false; showCustomizer = true"
            class="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-theme-sm font-medium text-gray-700 hover:bg-gray-100 md:hidden dark:text-gray-300 dark:hover:bg-white/5"
          >
            <Palette class="h-4 w-4 text-gray-400" /> {{ t('header.customizer') }}
          </button>
          <RouterLink
            to="/settings"
            @click="showProfile = false"
            class="flex items-center gap-2.5 rounded-lg px-3 py-2 text-theme-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
          >
            <User class="h-4 w-4 text-gray-400" /> {{ t('nav.settings') }}
          </RouterLink>
          <RouterLink
            to="/invoice"
            @click="showProfile = false"
            class="flex items-center gap-2.5 rounded-lg px-3 py-2 text-theme-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
          >
            <Settings class="h-4 w-4 text-gray-400" /> {{ t('nav.invoice') }}
          </RouterLink>
          <div class="my-1.5 border-t border-gray-100 dark:border-gray-800" />
          <button
            type="button"
            @click="handleLogout"
            class="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-theme-sm font-medium text-error-600 hover:bg-error-50 dark:text-error-400 dark:hover:bg-error-500/10"
          >
            <LogOut class="h-4 w-4" /> Sign Out
          </button>
        </div>
      </div>
    </div>

    <CommandPalette v-model="showCommandPalette" />
    <ThemeCustomizer v-model="showCustomizer" />
  </header>
</template>
