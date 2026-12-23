<script setup lang="ts">
import { computed } from 'vue'
import BaseAvatar from '@/components/atoms/BaseAvatar.vue'

export interface AvatarMember {
  name: string
  src?: string
  color?: string
}

interface Props {
  members: AvatarMember[]
  max?: number
  size?: 'xs' | 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  max: 4,
  size: 'sm'
})

const visible = computed(() => props.members.slice(0, props.max))
const overflow = computed(() => Math.max(0, props.members.length - props.max))

const badgeSize = computed(() => {
  if (props.size === 'xs') return 'h-6 w-6 text-[10px]'
  if (props.size === 'lg') return 'h-12 w-12 text-theme-xs'
  if (props.size === 'md') return 'h-10 w-10 text-theme-xs'
  return 'h-8 w-8 text-theme-xs'
})
</script>

<template>
  <div class="flex items-center -space-x-2">
    <BaseAvatar
      v-for="(m, idx) in visible"
      :key="`${m.name}-${idx}`"
      :name="m.name"
      :src="m.src"
      :color="m.color"
      :size="size"
      class="transition-transform hover:z-10 hover:scale-105"
    />
    <span
      v-if="overflow > 0"
      :class="[
        'inline-flex items-center justify-center rounded-full bg-gray-100 font-semibold text-gray-700 ring-2 ring-white dark:bg-gray-800 dark:text-gray-200 dark:ring-gray-900',
        badgeSize
      ]"
    >
      +{{ overflow }}
    </span>
  </div>
</template>
