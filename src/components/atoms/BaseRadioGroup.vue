<script lang="ts">
export interface RadioOption {
  label: string
  value: string | number
  description?: string
}
</script>

<script setup lang="ts" generic="T extends string | number">
import { ref, useId } from 'vue'

const groupId = useId()
const groupRef = ref<HTMLElement | null>(null)

interface Props {
  modelValue: T
  options: RadioOption[]
  label?: string
  variant?: 'default' | 'card'
  direction?: 'row' | 'col'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  direction: 'col'
})

const emit = defineEmits<{
  'update:modelValue': [value: T]
}>()

const navigate = (event: KeyboardEvent, index: number) => {
  if (!props.options.length) return
  let next: number
  if (['ArrowRight', 'ArrowDown'].includes(event.key)) next = (index + 1) % props.options.length
  else if (['ArrowLeft', 'ArrowUp'].includes(event.key)) next = (index - 1 + props.options.length) % props.options.length
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = props.options.length - 1
  else return
  event.preventDefault()
  emit('update:modelValue', props.options[next].value as T)
  groupRef.value?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus()
}
</script>

<template>
  <div class="space-y-2">
    <p v-if="label" :id="groupId" class="text-theme-sm font-medium text-gray-700 dark:text-gray-300">{{ label }}</p>

    <div
      ref="groupRef"
      role="radiogroup"
      :aria-labelledby="label ? groupId : undefined"
      :aria-label="label ? undefined : 'Choose an option'"
      :class="[
        'flex gap-3',
        direction === 'row' ? 'flex-wrap' : 'flex-col'
      ]"
    >
      <button
        v-for="(opt, index) in options"
        :key="opt.value"
        type="button"
        role="radio"
        :tabindex="modelValue === opt.value || (!options.some((option) => option.value === modelValue) && index === 0) ? 0 : -1"
        :aria-checked="modelValue === opt.value"
        @keydown="navigate($event, index)"
        @click="emit('update:modelValue', opt.value as T)"
        :class="[
          'flex items-start gap-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/12',
          variant === 'card'
            ? [
                'flex-1 min-w-[160px] rounded-xl border p-3.5',
                modelValue === opt.value
                  ? 'border-brand-500 bg-brand-50/50 ring-2 ring-brand-500/15 dark:border-brand-400 dark:bg-brand-500/10'
                  : 'border-gray-200 bg-white hover:border-gray-300 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700'
              ]
            : 'items-center'
        ]"
      >
        <span
          :class="[
            'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition',
            modelValue === opt.value
              ? 'border-brand-500 bg-brand-500'
              : 'border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-900'
          ]"
        >
          <span v-if="modelValue === opt.value" class="h-1.5 w-1.5 rounded-full bg-white" />
        </span>

        <span>
          <span class="block text-theme-sm font-medium text-gray-900 dark:text-white">{{ opt.label }}</span>
          <span v-if="opt.description" class="mt-0.5 block text-theme-xs text-gray-500 dark:text-gray-400">
            {{ opt.description }}
          </span>
        </span>
      </button>
    </div>
  </div>
</template>
