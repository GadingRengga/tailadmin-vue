<script setup lang="ts">
import BaseTooltip from '@/components/atoms/BaseTooltip.vue'
import { computed, ref } from 'vue'
import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from '@lucide/vue'

interface Props {
  variant?: 'info' | 'success' | 'warning' | 'danger'
  title?: string
  description?: string
  dismissible?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'info',
  dismissible: false
})

const emit = defineEmits<{
  dismiss: []
}>()

const visible = ref(true)

const dismiss = () => {
  visible.value = false
  emit('dismiss')
}

const styles = computed(() => {
  switch (props.variant) {
    case 'success':
      return {
        wrapper: 'border-success-200 bg-success-50/80 text-success-900 dark:border-success-500/30 dark:bg-success-500/10 dark:text-success-200',
        icon: 'text-success-600 dark:text-success-400',
        IconComponent: CheckCircle2
      }
    case 'warning':
      return {
        wrapper: 'border-warning-200 bg-warning-50/80 text-warning-900 dark:border-warning-500/30 dark:bg-warning-500/10 dark:text-warning-200',
        icon: 'text-warning-600 dark:text-warning-400',
        IconComponent: AlertTriangle
      }
    case 'danger':
      return {
        wrapper: 'border-error-200 bg-error-50/80 text-error-900 dark:border-error-500/30 dark:bg-error-500/10 dark:text-error-200',
        icon: 'text-error-600 dark:text-error-400',
        IconComponent: AlertCircle
      }
    default:
      return {
        wrapper: 'border-blue-light-200 bg-blue-light-50/80 text-blue-light-900 dark:border-blue-light-500/30 dark:bg-blue-light-500/10 dark:text-blue-light-200',
        icon: 'text-blue-light-600 dark:text-blue-light-400',
        IconComponent: Info
      }
  }
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0 -translate-y-1"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0 scale-95"
  >
    <div
      v-if="visible"
      role="alert"
      :class="['flex items-start gap-3.5 rounded-2xl border p-4', styles.wrapper]"
    >
      <component :is="styles.IconComponent" :class="['mt-0.5 h-5 w-5 shrink-0', styles.icon]" />
      <div class="flex-1 text-theme-sm">
        <h4 v-if="title" class="font-semibold">{{ title }}</h4>
        <p v-if="description" :class="title ? 'mt-1 opacity-90' : ''">{{ description }}</p>
        <div v-if="$slots.default" class="mt-1">
          <slot />
        </div>
        <div v-if="$slots.actions" class="mt-3 flex items-center gap-2">
          <slot name="actions" />
        </div>
      </div>
      <BaseTooltip v-if="dismissible" v-slot="{ tooltipId }" text="Dismiss alert" position="left">
        <button
          type="button"
          aria-label="Dismiss alert"
          :aria-describedby="tooltipId"
          @click="dismiss"
          class="rounded-lg p-1 opacity-60 transition hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10"
        >
          <X class="h-4 w-4" />
        </button>
      </BaseTooltip>
    </div>
  </Transition>
</template>
