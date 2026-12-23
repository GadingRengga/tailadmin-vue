<script setup lang="ts">
import { computed } from 'vue'
import BaseSpinner from './BaseSpinner.vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  loading?: boolean
  disabled?: boolean
  block?: boolean
  rounded?: 'lg' | 'full'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  loading: false,
  disabled: false,
  block: false,
  rounded: 'lg'
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-brand-500 text-white shadow-theme-xs enabled:hover:bg-brand-600'
    case 'secondary':
      return 'bg-gray-100 text-gray-700 enabled:hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:enabled:hover:bg-gray-700'
    case 'outline':
      return 'border border-gray-300 bg-white text-gray-700 shadow-theme-xs enabled:hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:enabled:hover:bg-gray-800'
    case 'ghost':
      return 'bg-transparent text-gray-600 enabled:hover:bg-gray-100 enabled:hover:text-gray-800 dark:text-gray-300 dark:enabled:hover:bg-gray-800 dark:enabled:hover:text-white'
    case 'danger':
      return 'bg-error-600 text-white shadow-theme-xs enabled:hover:bg-error-700'
    case 'success':
      return 'bg-success-600 text-white shadow-theme-xs enabled:hover:bg-success-700'
    default:
      return 'bg-brand-500 text-white shadow-theme-xs enabled:hover:bg-brand-600'
  }
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'xs':
      return 'px-2.5 py-1.5 text-theme-xs gap-1.5'
    case 'sm':
      return 'px-3.5 py-2 text-theme-sm gap-1.5'
    case 'md':
      return 'px-4 py-2.5 text-theme-sm gap-2'
    case 'lg':
      return 'px-5 py-3 text-theme-sm gap-2.5'
    default:
      return 'px-4 py-2.5 text-theme-sm gap-2'
  }
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    :class="[
      'inline-flex items-center justify-center font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/12 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
      rounded === 'full' ? 'rounded-full' : 'rounded-lg',
      block ? 'w-full' : '',
      variantClasses,
      sizeClasses
    ]"
  >
    <BaseSpinner v-if="loading" class="h-4 w-4" />
    <slot v-else name="icon-left" />
    <slot />
    <slot name="icon-right" />
  </button>
</template>
