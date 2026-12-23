<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import {
  Search,
  LayoutDashboard,
  Kanban,
  GanttChartSquare,
  Calendar,
  Table2,
  Wand2,
  SlidersHorizontal,
  Layers,
  FlaskConical,
  Sun,
  Moon,
  LogOut,
  CornerDownLeft
} from '@lucide/vue'
import { useOverlay } from '@/composables/useOverlay'
import { useTheme } from '@/composables/useTheme'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'

interface Props {
  modelValue: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const router = useRouter()
const { isDark, toggleTheme } = useTheme()
const { logout } = useAuth()
const { addToast } = useToast()

const query = ref('')
const activeIndex = ref(0)
const inputRef = ref<HTMLInputElement | null>(null)

interface CommandItem {
  id: string
  label: string
  group: 'Navigation' | 'Actions'
  icon: any
  run: () => void
}

const items = computed<CommandItem[]>(() => [
  { id: 'dash', label: 'Go to Dashboard', group: 'Navigation', icon: LayoutDashboard, run: () => router.push('/') },
  { id: 'projects', label: 'Open Projects Module (CRUD)', group: 'Navigation', icon: Kanban, run: () => router.push('/projects') },
  { id: 'projects-new', label: 'Create New Project', group: 'Actions', icon: Wand2, run: () => router.push('/projects/create') },
  { id: 'kanban', label: 'Open Kanban Board', group: 'Navigation', icon: Kanban, run: () => router.push('/kanban') },
  { id: 'gantt', label: 'Open Gantt Chart Table', group: 'Navigation', icon: GanttChartSquare, run: () => router.push('/gantt') },
  { id: 'calendar', label: 'Open Team Calendar', group: 'Navigation', icon: Calendar, run: () => router.push('/calendar') },
  { id: 'tables', label: 'Open Data Tables', group: 'Navigation', icon: Table2, run: () => router.push('/tables') },
  { id: 'forms', label: 'Open Form Elements', group: 'Navigation', icon: SlidersHorizontal, run: () => router.push('/forms') },
  { id: 'wizard', label: 'Launch Form Wizard', group: 'Navigation', icon: Wand2, run: () => router.push('/wizard') },
  { id: 'ui', label: 'Browse UI Components', group: 'Navigation', icon: Layers, run: () => router.push('/components') },
  { id: 'trial', label: 'Open All-in-One Component Trial', group: 'Navigation', icon: FlaskConical, run: () => router.push('/trial') },
  { id: 'settings', label: 'Open Profile & Settings', group: 'Navigation', icon: SlidersHorizontal, run: () => router.push('/settings') },
  { id: 'invoice', label: 'Open Invoice Preview', group: 'Navigation', icon: Table2, run: () => router.push('/invoice') },
  {
    id: 'theme',
    label: isDark.value ? 'Switch to Light Mode' : 'Switch to Dark Mode',
    group: 'Actions',
    icon: isDark.value ? Sun : Moon,
    run: () => toggleTheme()
  },
  {
    id: 'logout',
    label: 'Sign Out',
    group: 'Actions',
    icon: LogOut,
    run: () => {
      logout()
      addToast('Signed out', 'You have been logged out.', 'info')
      router.push('/login')
    }
  }
])

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return items.value
  return items.value.filter((item) => item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q))
})

watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      query.value = ''
      activeIndex.value = 0
      await nextTick()
      inputRef.value?.focus()
    }
  }
)

watch(filtered, () => {
  activeIndex.value = 0
})

const close = () => emit('update:modelValue', false)
const overlayRef = ref<HTMLElement | null>(null)
const { overlayStyle, isTopOverlay } = useOverlay(() => props.modelValue, overlayRef, close)

const execute = (item: CommandItem) => {
  close()
  item.run()
}

const handleGlobalKeydown = (e: KeyboardEvent) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    emit('update:modelValue', !props.modelValue)
    return
  }

  if (!props.modelValue || !isTopOverlay()) return

  if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % Math.max(1, filtered.value.length)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + filtered.value.length) % Math.max(1, filtered.value.length)
  } else if (e.key === 'Enter' && filtered.value[activeIndex.value]) {
    e.preventDefault()
    execute(filtered.value[activeIndex.value])
  }
}

onMounted(() => window.addEventListener('keydown', handleGlobalKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleGlobalKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modelValue"
        ref="overlayRef"
        data-overlay-root
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        tabindex="-1"
        :style="overlayStyle"
        class="fixed inset-0 z-50 flex items-start justify-center bg-gray-950/60 px-4 pt-[14vh] backdrop-blur-xs"
        @click.self="close"
      >
        <div
          class="w-full max-w-lg overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-theme-xl dark:border-gray-800 dark:bg-gray-900"
        >
          <div class="flex items-center gap-3 border-b border-gray-100 px-4 py-3.5 dark:border-gray-800">
            <Search class="h-4 w-4 shrink-0 text-gray-400" />
            <input
              ref="inputRef"
              v-model="query"
              type="text"
              placeholder="Type a command or search pages..."
              class="w-full bg-transparent text-theme-sm text-gray-900 placeholder:text-gray-400 focus:outline-none dark:text-gray-100"
            />
            <kbd class="rounded-md border border-gray-200 px-1.5 py-0.5 text-[10px] font-medium text-gray-400 dark:border-gray-700">
              ESC
            </kbd>
          </div>

          <div class="max-h-80 overflow-y-auto p-2">
            <button
              v-for="(item, idx) in filtered"
              :key="item.id"
              type="button"
              @mouseenter="activeIndex = idx"
              @click="execute(item)"
              :class="[
                'flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-theme-sm transition',
                idx === activeIndex
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300'
                  : 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800'
              ]"
            >
              <div class="flex items-center gap-3">
                <component :is="item.icon" class="h-4 w-4 opacity-75" />
                <span class="font-medium">{{ item.label }}</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-theme-xs opacity-60">{{ item.group }}</span>
                <CornerDownLeft v-if="idx === activeIndex" class="h-3.5 w-3.5 opacity-75" />
              </div>
            </button>

            <p v-if="filtered.length === 0" class="py-8 text-center text-theme-xs text-gray-400">
              No matching commands found.
            </p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
