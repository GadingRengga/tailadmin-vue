<script setup lang="ts">
import BaseTooltip from '@/components/atoms/BaseTooltip.vue'
import { ref } from 'vue'
import { X } from '@lucide/vue'
import { useOverlay } from '@/composables/useOverlay'

interface Props {
  modelValue: boolean
  title?: string
  subtitle?: string
  position?: 'right' | 'left'
  width?: string
}

const props = withDefaults(defineProps<Props>(), {
  position: 'right',
  width: 'max-w-md'
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const close = () => emit('update:modelValue', false)

const overlayRef = ref<HTMLElement | null>(null)
const { overlayStyle } = useOverlay(() => props.modelValue, overlayRef, close)
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modelValue"
        ref="overlayRef"
        data-overlay-root
        role="dialog"
        aria-modal="true"
        :aria-label="title || 'Slide-over Drawer'"
        tabindex="-1"
        :style="overlayStyle"
        class="fixed inset-0 z-50 flex bg-gray-900/50 backdrop-blur-xs"
        :class="position === 'right' ? 'justify-end' : 'justify-start'"
        @click.self="close"
      >
        <div
          :class="[
            'flex h-dvh w-full flex-col bg-white shadow-theme-lg dark:bg-gray-900',
            position === 'right' ? 'border-l border-gray-200 dark:border-gray-800' : 'border-r border-gray-200 dark:border-gray-800',
            width
          ]"
        >
          <div class="flex items-start justify-between gap-4 border-b border-gray-200 px-4 py-4 sm:px-6 dark:border-gray-800">
            <div class="min-w-0">
              <h3 v-if="title" class="text-base font-semibold text-gray-900 dark:text-white">{{ title }}</h3>
              <p v-if="subtitle" class="mt-0.5 text-theme-xs text-gray-500 dark:text-gray-400">{{ subtitle }}</p>
            </div>
            <BaseTooltip v-slot="{ tooltipId }" text="Close drawer" position="left">
              <button
                type="button"
                :aria-describedby="tooltipId"
                @click="close"
                aria-label="Close dialog"
                class="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-200"
              >
                <X class="h-5 w-5" />
              </button>
            </BaseTooltip>
          </div>

          <div class="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
            <slot />
          </div>

          <div
            v-if="$slots.footer"
            class="flex flex-wrap items-center justify-end gap-2.5 border-t border-gray-200 bg-gray-50/70 px-4 py-3.5 sm:px-6 sm:py-4 dark:border-gray-800 dark:bg-gray-900/70"
          >
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
