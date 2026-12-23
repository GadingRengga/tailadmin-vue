<script setup lang="ts">
import { ref, useId } from 'vue'
import { X } from '@lucide/vue'

const inputId = useId()

interface Props {
  modelValue: string[]
  label?: string
  placeholder?: string
  hint?: string
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Type and press Enter...'
})

const emit = defineEmits<{
  'update:modelValue': [tags: string[]]
}>()

const draft = ref('')

const addTag = () => {
  const val = draft.value.trim().replace(/,$/, '')
  if (val && !props.modelValue.includes(val)) {
    emit('update:modelValue', [...props.modelValue, val])
  }
  draft.value = ''
}

const removeTag = (tag: string) => {
  emit(
    'update:modelValue',
    props.modelValue.filter((t) => t !== tag)
  )
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault()
    addTag()
  } else if (e.key === 'Backspace' && !draft.value && props.modelValue.length > 0) {
    emit('update:modelValue', props.modelValue.slice(0, -1))
  }
}
</script>

<template>
  <div class="w-full space-y-1.5">
    <label v-if="label" :for="inputId" class="block text-theme-sm font-medium text-gray-700 dark:text-gray-300">
      {{ label }}
    </label>

    <div
      class="flex min-h-[44px] flex-wrap items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 shadow-theme-xs transition-colors duration-150 hover:not-focus-within:border-gray-400 focus-within:border-brand-300 focus-within:ring-4 focus-within:ring-brand-500/12 dark:border-gray-700 dark:bg-gray-900 dark:hover:not-focus-within:border-gray-600 dark:focus-within:border-brand-800"
    >
      <span
        v-for="tag in modelValue"
        :key="tag"
        class="inline-flex items-center gap-1 rounded-lg bg-brand-50 px-2.5 py-1 text-theme-xs font-medium text-brand-700 dark:bg-brand-500/15 dark:text-brand-300"
      >
        {{ tag }}
        <button type="button" @click="removeTag(tag)" :aria-label="`Remove ${tag}`" class="hover:text-brand-900 dark:hover:text-white">
          <X class="h-3 w-3" />
        </button>
      </span>

      <input
        :id="inputId"
        :aria-label="label || 'Tags'"
        v-model="draft"
        type="text"
        :placeholder="modelValue.length === 0 ? placeholder : ''"
        @keydown="onKeydown"
        @blur="addTag"
        class="min-w-[120px] flex-1 bg-transparent text-theme-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:shadow-none dark:text-white"
      />
    </div>

    <p v-if="hint" class="text-theme-xs text-gray-500 dark:text-gray-400">{{ hint }}</p>
  </div>
</template>
