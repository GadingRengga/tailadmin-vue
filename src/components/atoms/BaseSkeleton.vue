<script setup lang="ts">
interface Props {
  variant?: 'text' | 'circle' | 'rect'
  width?: string
  height?: string
}

withDefaults(defineProps<Props>(), {
  variant: 'text'
})
</script>

<template>
  <div
    :class="[
      'animate-pulse bg-gray-200 dark:bg-gray-800',
      variant === 'circle' ? 'rounded-full' : variant === 'rect' ? 'rounded-xl' : 'rounded-md'
    ]"
    :style="{
      width: width || (variant === 'circle' ? '40px' : '100%'),
      height: height || (variant === 'circle' ? '40px' : variant === 'rect' ? '96px' : '14px')
    }"
  />
</template>
