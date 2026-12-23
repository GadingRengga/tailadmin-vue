<script setup lang="ts">
import { ref } from 'vue'
import { useFloatingPanel } from '@/composables/useFloatingPanel'

interface Props {
  title?: string
  position?: 'top' | 'bottom'
}

const props = withDefaults(defineProps<Props>(), {
  position: 'bottom'
})

const isOpen = ref(false)
const containerRef = ref<HTMLElement | null>(null)
const { panelId, setPanelRef, panelStyle, teleportTarget, close } = useFloatingPanel(
  isOpen,
  containerRef,
  { position: () => props.position }
)
</script>

<template>
  <div ref="containerRef" class="relative inline-block">
    <div @click="isOpen = !isOpen" class="cursor-pointer">
      <slot name="trigger" :open="isOpen" :close="close" :trigger-props="{ 'aria-expanded': isOpen, 'aria-controls': panelId, 'aria-haspopup': 'dialog' }" />
    </div>

    <Teleport :to="teleportTarget">
      <Transition
        enter-active-class="transition duration-150 ease-out"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isOpen"
          :id="panelId"
          :ref="setPanelRef"
          tabindex="-1"
          :style="panelStyle"
          role="dialog"
          :aria-label="title || 'Popover'"
          :class="[
            'w-[min(18rem,calc(100vw-2rem))] rounded-2xl border border-gray-200 bg-white p-4 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark'
          ]"
        >
          <p v-if="title" class="mb-1.5 text-theme-sm font-semibold text-gray-900 dark:text-white">{{ title }}</p>
          <div class="text-theme-xs leading-relaxed text-gray-600 dark:text-gray-300">
            <slot />
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
