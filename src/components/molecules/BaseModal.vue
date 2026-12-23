<script setup lang="ts">
import BaseTooltip from '@/components/atoms/BaseTooltip.vue'
import { computed, ref } from 'vue'
import { X } from '@lucide/vue'
import { useOverlay } from '@/composables/useOverlay'

interface Props {
  modelValue: boolean
  title?: string
  subtitle?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  closeOnBackdrop?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  closeOnBackdrop: true
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const close = () => emit('update:modelValue', false)

const sizeClass = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'max-w-md'
    case 'md':
      return 'max-w-lg'
    case 'lg':
      return 'max-w-2xl'
    case 'xl':
      return 'max-w-4xl'
    default:
      return 'max-w-lg'
  }
})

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
        :aria-label="title || 'Modal Dialog'"
        tabindex="-1"
        :style="overlayStyle"
        class="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/60 p-3 sm:p-4 backdrop-blur-xs print:hidden"
        @click.self="closeOnBackdrop && close()"
      >
        <Transition
          appear
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 scale-95 translate-y-2"
          enter-to-class="opacity-100 scale-100 translate-y-0"
        >
          <div
            :class="[
              'flex max-h-[calc(100dvh-1.5rem)] w-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-theme-xl dark:border-gray-800 dark:bg-gray-900',
              sizeClass
            ]"
          >
            <div
              v-if="title || $slots.header"
              class="flex shrink-0 items-start justify-between gap-3 border-b border-gray-100 px-4 py-3.5 sm:px-6 sm:py-4 dark:border-gray-800"
            >
              <slot name="header">
                <div class="min-w-0">
                  <h3 class="text-base font-semibold text-gray-900 sm:text-lg dark:text-white">{{ title }}</h3>
                  <p v-if="subtitle" class="mt-0.5 text-theme-xs text-gray-500 dark:text-gray-400">
                    {{ subtitle }}
                  </p>
                </div>
              </slot>
              <BaseTooltip v-slot="{ tooltipId }" text="Close dialog" position="left">
                <button
                  type="button"
                  :aria-describedby="tooltipId"
                  @click="close"
                  aria-label="Close dialog"
                  class="rounded-xl p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-200"
                >
                  <X class="h-5 w-5" />
                </button>
              </BaseTooltip>
            </div>

            <div class="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
              <slot />
            </div>

            <div
              v-if="$slots.footer"
              class="flex shrink-0 flex-wrap items-center justify-end gap-2.5 border-t border-gray-100 bg-gray-50/70 px-4 py-3.5 sm:px-6 sm:py-4 dark:border-gray-800 dark:bg-gray-900/60"
            >
              <slot name="footer" />
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
