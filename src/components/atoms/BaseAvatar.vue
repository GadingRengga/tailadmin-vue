<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  src?: string
  name?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  status?: 'online' | 'offline' | 'busy' | 'away'
  color?: string
}

const props = withDefaults(defineProps<Props>(), {
  name: 'User',
  size: 'md',
  color: 'bg-brand-500 text-white'
})

const initials = computed(() => {
  return props.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'xs':
      return 'h-6 w-6 text-[10px]'
    case 'sm':
      return 'h-8 w-8 text-theme-xs'
    case 'md':
      return 'h-10 w-10 text-theme-sm'
    case 'lg':
      return 'h-12 w-12 text-base'
    case 'xl':
      return 'h-16 w-16 text-lg'
    default:
      return 'h-10 w-10 text-theme-sm'
  }
})

const statusColor = computed(() => {
  switch (props.status) {
    case 'online':
      return 'bg-success-500'
    case 'busy':
      return 'bg-error-500'
    case 'away':
      return 'bg-warning-500'
    default:
      return 'bg-gray-400'
  }
})
</script>

<template>
  <div class="relative inline-flex shrink-0">
    <img
      v-if="src"
      :src="src"
      :alt="name"
      :class="['rounded-full object-cover ring-2 ring-white dark:ring-gray-900', sizeClasses]"
    />
    <div
      v-else
      :class="[
        'flex items-center justify-center rounded-full font-semibold ring-2 ring-white dark:ring-gray-900',
        sizeClasses,
        color
      ]"
    >
      {{ initials }}
    </div>
    <span
      v-if="status"
      :class="[
        'absolute bottom-0 right-0 block rounded-full ring-2 ring-white dark:ring-gray-900',
        size === 'xs' || size === 'sm' ? 'h-2 w-2' : 'h-2.5 w-2.5',
        statusColor
      ]"
    />
  </div>
</template>
