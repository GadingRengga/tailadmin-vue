<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'
  size?: 'sm' | 'md'
  dot?: boolean
  pill?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'neutral',
  size: 'md',
  dot: false,
  pill: false
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-brand-50 text-brand-700 ring-brand-200/60 dark:bg-brand-500/15 dark:text-brand-300 dark:ring-brand-500/30'
    case 'success':
      return 'bg-success-50 text-success-700 ring-success-200/60 dark:bg-success-500/15 dark:text-success-300 dark:ring-success-500/30'
    case 'warning':
      return 'bg-warning-50 text-warning-700 ring-warning-200/60 dark:bg-warning-500/15 dark:text-warning-300 dark:ring-warning-500/30'
    case 'danger':
      return 'bg-error-50 text-error-700 ring-error-200/60 dark:bg-error-500/15 dark:text-error-300 dark:ring-error-500/30'
    case 'info':
      return 'bg-blue-light-50 text-blue-light-700 ring-blue-light-200/60 dark:bg-blue-light-500/15 dark:text-blue-light-300 dark:ring-blue-light-500/30'
    default:
      return 'bg-gray-100 text-gray-700 ring-gray-200/70 dark:bg-gray-800 dark:text-gray-300 dark:ring-gray-700'
  }
})

const dotColor = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-brand-500'
    case 'success':
      return 'bg-success-500'
    case 'warning':
      return 'bg-warning-500'
    case 'danger':
      return 'bg-error-500'
    case 'info':
      return 'bg-blue-light-500'
    default:
      return 'bg-gray-500'
  }
})
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 font-medium',
      pill ? 'rounded-full' : 'rounded-md',
      size === 'sm' ? 'px-2 py-0.5 text-theme-xs' : 'px-2.5 py-1 text-theme-xs',
      variantClasses
    ]"
  >
    <span v-if="dot" class="h-1.5 w-1.5 rounded-full" :class="dotColor" />
    <slot />
  </span>
</template>
