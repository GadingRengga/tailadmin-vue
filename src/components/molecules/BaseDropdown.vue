<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { useFloatingPanel } from '@/composables/useFloatingPanel'
import BaseTooltip from '@/components/atoms/BaseTooltip.vue'
import { MoreVertical } from '@lucide/vue'

export interface DropdownItem {
  id: string
  label: string
  danger?: boolean
  divider?: boolean
}

interface Props {
  items: DropdownItem[]
  align?: 'left' | 'right'
}

const props = withDefaults(defineProps<Props>(), {
  align: 'right'
})

const emit = defineEmits<{
  select: [id: string]
}>()

const isOpen = ref(false)
const containerRef = ref<HTMLElement | null>(null)

const { panelId, panelRef, panelStyle, teleportTarget, close } = useFloatingPanel(
  isOpen,
  containerRef,
  { align: () => props.align, focus: false }
)

const handleSelect = (id: string) => {
  close(true)
  emit('select', id)
}

const toggleMenu = async () => {
  if (isOpen.value) {
    close()
    return
  }
  isOpen.value = true
  await nextTick()
  await nextTick()
  if (isOpen.value) panelRef.value?.querySelector<HTMLButtonElement>('[role="menuitem"]')?.focus()
}

const openMenu = async (event: KeyboardEvent) => {
  if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return
  event.preventDefault()
  isOpen.value = true
  await nextTick()
  await nextTick()
  if (!isOpen.value) return
  const items = panelRef.value?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')
  const index = event.key === 'ArrowUp' ? (items?.length || 1) - 1 : 0
  items?.[index]?.focus()
}

const navigateMenu = (event: KeyboardEvent) => {
  const items = Array.from(panelRef.value?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') || [])
  if (!items.length) return
  const index = items.indexOf(document.activeElement as HTMLButtonElement)
  let next: number
  if (event.key === 'ArrowDown') next = (index + 1) % items.length
  else if (event.key === 'ArrowUp') next = (index - 1 + items.length) % items.length
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = items.length - 1
  else return
  event.preventDefault()
  items[next]?.focus()
}
</script>

<template>
  <div ref="containerRef" class="relative inline-block text-left">
    <div @keydown="openMenu" @click="toggleMenu" class="cursor-pointer">
      <slot name="trigger" :open="isOpen" :close="close" :trigger-props="{ 'aria-haspopup': 'menu', 'aria-expanded': isOpen, 'aria-controls': panelId }">
        <BaseTooltip v-slot="{ tooltipId }" text="More actions">
          <button
            type="button"
            :aria-describedby="tooltipId"
            aria-label="Open actions menu"
            aria-haspopup="menu"
            :aria-expanded="isOpen"
            :aria-controls="panelId"
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-500 shadow-theme-xs transition-colors hover:bg-gray-50 hover:text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800"
          >
            <MoreVertical class="h-4 w-4" />
          </button>
        </BaseTooltip>
      </slot>
    </div>

    <Teleport :to="teleportTarget">
      <Transition
        enter-active-class="transition duration-150 ease-out"
        enter-from-class="opacity-0 scale-95 -translate-y-1"
        enter-to-class="opacity-100 scale-100 translate-y-0"
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isOpen"
          :id="panelId"
          ref="panelRef"
          role="menu"
          aria-label="Actions"
          tabindex="-1"
          :style="panelStyle"
          @keydown="navigateMenu"
          :class="[
            'w-48 rounded-xl border border-gray-200 bg-white p-1.5 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark'
          ]"
        >
          <template v-for="item in items" :key="item.id">
            <div v-if="item.divider" role="separator" class="my-1 border-t border-gray-100 dark:border-gray-800" />
            <button
              v-else
              type="button"
              role="menuitem"
              tabindex="-1"
              @click="handleSelect(item.id)"
              :class="[
                'flex w-full items-center rounded-lg px-3 py-2.5 text-left text-theme-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand-500/12',
                item.danger
                  ? 'text-error-600 hover:bg-error-50 dark:text-error-400 dark:hover:bg-error-500/10'
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5'
              ]"
            >
              {{ item.label }}
            </button>
          </template>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
