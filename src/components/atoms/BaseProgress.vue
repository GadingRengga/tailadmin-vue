<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  value: number
  label?: string
  showValue?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info'
}

const props = withDefaults(defineProps<Props>(), {
  showValue: true,
  size: 'md',
  variant: 'primary'
})

const clamped = computed(() => Math.min(100, Math.max(0, props.value)))

const barColor = computed(() => {
  switch (props.variant) {
    case 'success':
      return 'bg-success-500'
    case 'warning':
      return 'bg-warning-500'
    case 'danger':
      return 'bg-error-500'
    case 'info':
      return 'bg-blue-light-500'
    default:
      return 'bg-brand-500'
  }
})

const heightClass = computed(() => {
  if (props.size === 'sm') return 'h-1.5'
  if (props.size === 'lg') return 'h-3.5'
  return 'h-2.5'
})
</script>

<template>
  <div class="w-full space-y-1.5">
    <div v-if="label || showValue" class="flex items-center justify-between text-theme-xs font-medium">
      <span class="text-gray-700 dark:text-gray-300">{{ label }}</span>
      <span v-if="showValue" class="text-gray-500 dark:text-gray-400">{{ clamped }}%</span>
    </div>
    <div :class="['w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800', heightClass]">
      <div
        :class="['h-full rounded-full transition-all duration-500 ease-out', barColor]"
        :style="{ width: `${clamped}%` }"
      />
    </div>
  </div>
</template>
