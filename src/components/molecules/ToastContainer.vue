<script setup lang="ts">
import BaseTooltip from '@/components/atoms/BaseTooltip.vue'
import { useToast, type ToastVariant } from '@/composables/useToast'
import { CheckCircle2, Info, AlertTriangle, AlertCircle, X } from '@lucide/vue'

const { toasts, removeToast } = useToast()

const iconMap: Record<ToastVariant, any> = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
  danger: AlertCircle
}

const colorMap: Record<ToastVariant, string> = {
  success: 'border-success-200 bg-white text-success-700 dark:border-success-500/30 dark:bg-gray-900 dark:text-success-400',
  info: 'border-blue-light-200 bg-white text-blue-light-700 dark:border-blue-light-500/30 dark:bg-gray-900 dark:text-blue-light-400',
  warning: 'border-warning-200 bg-white text-warning-700 dark:border-warning-500/30 dark:bg-gray-900 dark:text-warning-400',
  danger: 'border-error-200 bg-white text-error-700 dark:border-error-500/30 dark:bg-gray-900 dark:text-error-400'
}
</script>

<template>
  <Teleport to="body">
    <div aria-live="polite" aria-relevant="additions text" class="fixed bottom-3 left-3 right-3 z-[60] flex flex-col gap-2.5 pointer-events-none sm:bottom-5 sm:left-auto sm:right-5 sm:w-full sm:max-w-sm print:hidden">
      <TransitionGroup
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-x-6"
        enter-to-class="opacity-100 translate-x-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-x-0"
        leave-to-class="opacity-0 translate-x-6"
      >
        <div
          v-for="toast in toasts"
          :key="toast.id"
          :class="[
            'pointer-events-auto flex items-start gap-3 rounded-2xl border p-4 shadow-theme-xl',
            colorMap[toast.variant]
          ]"
        >
          <component :is="iconMap[toast.variant]" class="mt-0.5 h-5 w-5 shrink-0" />
          <div class="flex-1">
            <p class="text-theme-sm font-semibold text-gray-900 dark:text-white">{{ toast.title }}</p>
            <p v-if="toast.message" class="mt-0.5 text-theme-xs text-gray-600 dark:text-gray-400">
              {{ toast.message }}
            </p>
          </div>
          <BaseTooltip v-slot="{ tooltipId }" text="Dismiss notification" position="left">
            <button
              type="button"
              :aria-describedby="tooltipId"
              @click="removeToast(toast.id)"
              aria-label="Dismiss notification"
              class="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
            >
              <X class="h-4 w-4" />
            </button>
          </BaseTooltip>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>
