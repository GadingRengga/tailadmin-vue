<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useOverlay } from '@/composables/useOverlay'
import { useRoute, RouterLink } from 'vue-router'
import {
  LayoutDashboard,
  FolderKanban,
  Kanban,
  GanttChartSquare,
  Calendar,
  Table2,
  Wand2,
  SlidersHorizontal,
  Layers,
  FlaskConical,
  LogIn,
  UserPlus,
  Settings,
  Receipt,
  MoreHorizontal,
  X
} from '@lucide/vue'
import BaseTooltip from '@/components/atoms/BaseTooltip.vue'
import { useI18n } from '@/composables/useI18n'

interface Props {
  collapsed: boolean
  mobileOpen: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:collapsed': [value: boolean]
  'update:mobileOpen': [value: boolean]
}>()

const sidebarRef = ref<HTMLElement | null>(null)
const isMobile = ref(false)
const updateViewport = () => {
  isMobile.value = window.innerWidth < 1024
  if (!isMobile.value && props.mobileOpen) emit('update:mobileOpen', false)
}

onMounted(() => {
  updateViewport()
  window.addEventListener('resize', updateViewport)
})
onUnmounted(() => window.removeEventListener('resize', updateViewport))

const { overlayStyle } = useOverlay(
  () => props.mobileOpen && isMobile.value,
  sidebarRef,
  () => emit('update:mobileOpen', false)
)

const route = useRoute()
const { t } = useI18n()

interface NavItem {
  label: string
  to: string
  icon: any
}

interface NavGroup {
  title: string
  items: NavItem[]
}

const navGroups = computed<NavGroup[]>(() => [
  {
    title: t('nav.menu'),
    items: [
      { label: t('nav.dashboard'), to: '/', icon: LayoutDashboard },
      { label: t('nav.projects'), to: '/projects', icon: FolderKanban },
      { label: t('nav.tables'), to: '/tables', icon: Table2 }
    ]
  },
  {
    title: t('nav.workspace'),
    items: [
      { label: t('nav.kanban'), to: '/kanban', icon: Kanban },
      { label: t('nav.gantt'), to: '/gantt', icon: GanttChartSquare },
      { label: t('nav.calendar'), to: '/calendar', icon: Calendar }
    ]
  },
  {
    title: t('nav.formsUi'),
    items: [
      { label: t('nav.forms'), to: '/forms', icon: SlidersHorizontal },
      { label: t('nav.wizard'), to: '/wizard', icon: Wand2 },
      { label: t('nav.components'), to: '/components', icon: Layers },
      { label: t('nav.trial'), to: '/trial', icon: FlaskConical }
    ]
  },
  {
    title: t('nav.others'),
    items: [
      { label: t('nav.settings'), to: '/settings', icon: Settings },
      { label: t('nav.invoice'), to: '/invoice', icon: Receipt },
      { label: t('nav.login'), to: '/login', icon: LogIn },
      { label: t('nav.register'), to: '/register', icon: UserPlus }
    ]
  }
])

const isActive = computed(() => (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(`${path}/`)
})
</script>

<template>
  <!-- Mobile Backdrop -->
  <Transition
    enter-active-class="transition-opacity duration-200"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-150"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="mobileOpen"
      class="fixed inset-0 z-40 bg-gray-900/50 backdrop-blur-xs lg:hidden print:hidden"
      @click="emit('update:mobileOpen', false)"
    />
  </Transition>

  <aside
    ref="sidebarRef"
    class="print:hidden"
    :data-overlay-root="mobileOpen && isMobile ? '' : undefined"
    :role="mobileOpen && isMobile ? 'dialog' : undefined"
    :aria-modal="mobileOpen && isMobile ? true : undefined"
    aria-label="Main navigation"
    tabindex="-1"
    :style="overlayStyle"
    :class="[
      'fixed inset-y-0 left-0 z-50 flex flex-col border-r border-gray-200 bg-white transition-all duration-300 ease-in-out dark:border-gray-800 dark:bg-gray-900 lg:sticky lg:top-0 lg:h-screen',
      collapsed ? 'lg:w-[90px]' : 'lg:w-[290px]',
      mobileOpen ? 'translate-x-0 w-[290px]' : '-translate-x-full lg:translate-x-0'
    ]"
  >
    <!-- Brand header -->
    <div
      :class="[
        'flex h-16 shrink-0 items-center border-b border-gray-200 px-5 dark:border-gray-800',
        collapsed ? 'lg:justify-center lg:px-0' : 'justify-between'
      ]"
    >
      <RouterLink to="/" class="flex items-center gap-3 overflow-hidden" @click="emit('update:mobileOpen', false)">
        <img
          v-if="collapsed && !mobileOpen"
          src="/favicon.svg"
          width="32"
          height="32"
          alt="TailAdmin"
          class="shrink-0"
        />
        <template v-else>
          <img src="/images/logo/logo.svg" width="150" height="40" alt="TailAdmin" class="dark:hidden" />
          <img src="/images/logo/logo-dark.svg" width="150" height="40" alt="TailAdmin" class="hidden dark:block" />
        </template>
      </RouterLink>

      <button
        type="button"
        @click="emit('update:mobileOpen', false)"
        class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-100 lg:hidden dark:border-gray-800 dark:text-gray-400 dark:hover:bg-gray-800"
        aria-label="Close sidebar"
      >
        <X class="h-5 w-5" />
      </button>
    </div>

    <!-- Navigation Groups -->
    <nav class="flex-1 overflow-y-auto px-4 py-6 space-y-6">
      <div v-for="group in navGroups" :key="group.title">
        <div
          :class="[
            'mb-3 flex items-center text-theme-xs font-medium text-gray-500 dark:text-gray-400',
            collapsed ? 'lg:justify-center' : 'px-3'
          ]"
        >
          <MoreHorizontal v-if="collapsed" class="hidden h-4 w-4 lg:block" />
          <span :class="collapsed ? 'lg:hidden' : ''">{{ group.title }}</span>
        </div>

        <div class="space-y-1">
          <BaseTooltip
            v-for="item in group.items"
            :key="item.to"
            v-slot="{ tooltipId }"
            :text="collapsed ? item.label : ''"
            position="right"
            class="w-full"
          >
            <RouterLink
              :to="item.to"
              @click="emit('update:mobileOpen', false)"
              :aria-label="item.label"
              :aria-describedby="collapsed ? tooltipId : undefined"
              :aria-current="isActive(item.to) ? 'page' : undefined"
              :class="[
                'group flex w-full items-center rounded-lg px-3 py-2.5 text-theme-sm font-medium transition-colors duration-150',
                collapsed ? 'lg:justify-center lg:px-0' : 'justify-between',
                isActive(item.to)
                  ? 'bg-brand-50 text-brand-500 dark:bg-brand-500/12 dark:text-brand-400'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-white'
              ]"
            >
              <div class="flex items-center gap-3 min-w-0">
                <component
                  :is="item.icon"
                  :class="[
                    'h-5 w-5 shrink-0 transition-colors',
                    isActive(item.to)
                      ? 'text-brand-500 dark:text-brand-400'
                      : 'text-gray-500 group-hover:text-gray-700 dark:text-gray-400 dark:group-hover:text-gray-200'
                  ]"
                />
                <span :class="['truncate', collapsed ? 'lg:hidden' : '']">{{ item.label }}</span>
              </div>
            </RouterLink>
          </BaseTooltip>
        </div>
      </div>
    </nav>

    <div v-if="!collapsed" class="border-t border-gray-100 px-6 py-4 dark:border-gray-800">
      <p class="text-theme-xs text-gray-500 dark:text-gray-400">TailAdmin Vue · Theme preview</p>
    </div>
  </aside>
</template>
