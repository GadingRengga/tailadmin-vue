<script setup lang="ts" generic="T extends string | number | (string | number)[] | null">
import { ref, computed, watch, nextTick, useId } from 'vue'
import { useFloatingPanel } from '@/composables/useFloatingPanel'
import { ChevronDown, Check, Search, X } from '@lucide/vue'

export interface SelectOption {
  label: string
  value: string | number
  description?: string
}

interface Props {
  modelValue: T
  options: SelectOption[]
  label?: string
  placeholder?: string
  searchable?: boolean
  multiple?: boolean
  disabled?: boolean
  error?: string
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Select an option...',
  searchable: true,
  multiple: false,
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: T]
}>()

const triggerId = useId()
const listId = useId()
const updateValue = (value: string | number | (string | number)[] | null) => {
  emit('update:modelValue', value as T)
}

const isOpen = ref(false)
const searchQuery = ref('')
const highlightedIdx = ref(0)
const triggerRef = ref<HTMLElement | null>(null)
const fieldRef = ref<HTMLElement | null>(null)
const { panelId, panelRef, panelStyle, teleportTarget, close } = useFloatingPanel(
  isOpen,
  fieldRef,
  { matchWidth: true, focus: false, returnFocus: () => triggerRef.value }
)

const filteredOptions = computed(() => {
  if (!searchQuery.value.trim()) return props.options
  const q = searchQuery.value.toLowerCase()
  return props.options.filter(
    (opt) =>
      opt.label.toLowerCase().includes(q) ||
      (opt.description && opt.description.toLowerCase().includes(q))
  )
})

watch(filteredOptions, () => {
  highlightedIdx.value = 0
})

const isSelected = (val: string | number) => {
  if (props.multiple && Array.isArray(props.modelValue)) {
    return props.modelValue.includes(val)
  }
  return props.modelValue === val
}

const selectedLabels = computed(() => {
  if (props.multiple && Array.isArray(props.modelValue)) {
    return props.options.filter((o) => (props.modelValue as (string | number)[]).includes(o.value))
  }
  const found = props.options.find((o) => o.value === props.modelValue)
  return found ? [found] : []
})

const selectOption = (opt: SelectOption) => {
  if (props.disabled) return
  if (props.multiple) {
    const current = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    const idx = current.indexOf(opt.value)
    if (idx > -1) {
      current.splice(idx, 1)
    } else {
      current.push(opt.value)
    }
    updateValue(current)
  } else {
    updateValue(opt.value)
    close(true)
    searchQuery.value = ''
  }
}

const selectAll = () => {
  if (!props.multiple) return
  updateValue(props.options.map((o) => o.value))
}

const clearAll = () => {
  updateValue(props.multiple ? [] : null)
}

const removeTag = (val: string | number) => {
  if (props.multiple && Array.isArray(props.modelValue)) {
    updateValue(props.modelValue.filter((v) => v !== val))
  }
}

const toggleField = (event: MouseEvent) => {
  if (props.disabled || (event.target as HTMLElement).closest('button')) return
  isOpen.value = !isOpen.value
}

const openSelect = (event: KeyboardEvent) => {
  if (props.disabled || !['ArrowDown', 'ArrowUp'].includes(event.key)) return
  event.preventDefault()
  isOpen.value = true
  highlightedIdx.value = event.key === 'ArrowUp' ? Math.max(0, filteredOptions.value.length - 1) : 0
}

watch(isOpen, async (open) => {
  if (!open) {
    searchQuery.value = ''
    return
  }
  await nextTick()
  await nextTick()
  if (!isOpen.value) return
  const input = panelRef.value?.querySelector<HTMLInputElement>('input')
  const option = panelRef.value?.querySelector<HTMLElement>(`[data-option-index="${highlightedIdx.value}"]`)
  ;(input || option || panelRef.value)?.focus()
})

watch(highlightedIdx, async (index) => {
  await nextTick()
  panelRef.value?.querySelector<HTMLElement>(`[data-option-index="${index}"]`)?.scrollIntoView({ block: 'nearest' })
})

watch(() => props.disabled, (disabled) => {
  if (disabled) close()
})

const handleKeydown = (e: KeyboardEvent) => {
  if (!isOpen.value || (e.target as HTMLElement).closest('[data-select-action]')) return
  if (e.key === 'Escape') {
    isOpen.value = false
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    highlightedIdx.value = (highlightedIdx.value + 1) % Math.max(1, filteredOptions.value.length)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    highlightedIdx.value =
      (highlightedIdx.value - 1 + filteredOptions.value.length) % Math.max(1, filteredOptions.value.length)
  } else if (e.key === 'Enter' && filteredOptions.value[highlightedIdx.value]) {
    e.preventDefault()
    selectOption(filteredOptions.value[highlightedIdx.value])
  }

  if (['ArrowDown', 'ArrowUp'].includes(e.key) && !(e.target instanceof HTMLInputElement)) {
    panelRef.value?.querySelector<HTMLElement>(`[data-option-index="${highlightedIdx.value}"]`)?.focus()
  }
}
</script>

<template>
  <div class="relative w-full space-y-1.5">
    <label v-if="label" :for="triggerId" class="block text-theme-sm font-medium text-gray-700 dark:text-gray-300">
      {{ label }}
    </label>

    <div
      ref="fieldRef"
      class="relative flex min-h-[42px] items-center rounded-lg border bg-white shadow-theme-xs transition-colors duration-150 dark:bg-gray-900"
      :class="[
        disabled ? 'cursor-not-allowed bg-gray-50 opacity-60 dark:bg-gray-800' : 'cursor-pointer',
        error
          ? 'border-error-500 focus-within:ring-4 focus-within:ring-error-500/15'
          : disabled
            ? 'border-gray-300 dark:border-gray-700'
            : isOpen
              ? 'border-brand-300 ring-4 ring-brand-500/12 dark:border-brand-800'
              : 'border-gray-300 hover:not-focus-within:border-gray-400 focus-within:border-brand-300 focus-within:ring-4 focus-within:ring-brand-500/12 dark:border-gray-700 dark:hover:not-focus-within:border-gray-600 dark:focus-within:border-brand-800'
      ]"
      @click="toggleField"
    >
      <div v-if="multiple && selectedLabels.length" class="flex min-w-0 flex-1 flex-wrap gap-1.5 py-2 pl-3 pr-10">
        <span
          v-for="item in selectedLabels"
          :key="item.value"
          class="inline-flex max-w-full items-center gap-1 rounded-md bg-gray-100 py-0.5 pl-2 pr-1 text-theme-xs font-medium text-gray-800 dark:bg-gray-800 dark:text-gray-200"
        >
          <span class="truncate">{{ item.label }}</span>
          <button
            type="button"
            :disabled="disabled"
            :aria-label="`Remove ${item.label}`"
            class="shrink-0 rounded p-0.5 text-gray-500 hover:text-gray-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/12 dark:hover:text-white"
            @click="removeTag(item.value)"
          >
            <X class="h-3 w-3" aria-hidden="true" />
          </button>
        </span>
      </div>
      <button
        ref="triggerRef"
        :id="triggerId"
        type="button"
        :disabled="disabled"
        :aria-label="label || placeholder"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="error ? `${triggerId}-error` : undefined"
        :aria-expanded="isOpen"
        :aria-controls="panelId"
        aria-haspopup="dialog"
        class="flex min-h-[42px] items-center justify-between gap-2 rounded-lg text-left text-theme-sm text-gray-800 focus-visible:outline-none disabled:cursor-not-allowed dark:text-gray-100"
        :class="multiple && selectedLabels.length ? 'absolute inset-y-0 right-0 w-9 justify-center' : 'w-full px-3 py-2'"
        @click="isOpen = !isOpen"
        @keydown="openSelect"
      >
        <span v-if="!multiple && selectedLabels.length" class="truncate">{{ selectedLabels[0].label }}</span>
        <span v-else-if="!selectedLabels.length" class="text-gray-500 dark:text-gray-400">{{ placeholder }}</span>
        <ChevronDown class="h-4 w-4 shrink-0 text-gray-400" :class="{ 'rotate-180': isOpen }" />
      </button>
    </div>

    <Teleport :to="teleportTarget">
      <Transition
        enter-active-class="transition duration-150 ease-out"
        enter-from-class="opacity-0 -translate-y-1 scale-95"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isOpen"
          :id="panelId"
          ref="panelRef"
          tabindex="-1"
          :style="panelStyle"
          role="dialog"
          :aria-label="label || placeholder"
          @keydown="handleKeydown"
          class="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-theme-xl dark:border-gray-700 dark:bg-gray-900"
        >
          <div v-if="searchable || multiple" class="border-b border-gray-100 p-2 space-y-2 dark:border-gray-800">
            <div v-if="searchable" class="relative">
              <Search class="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                v-model="searchQuery"
                role="combobox"
                :aria-label="`Search ${label || 'options'}`"
                aria-expanded="true"
                :aria-controls="listId"
                :aria-activedescendant="filteredOptions.length ? `${listId}-${highlightedIdx}` : undefined"
                aria-autocomplete="list"
                type="text"
                placeholder="Search..."
                class="w-full rounded-md bg-gray-50 py-2 pl-9 pr-3 text-theme-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-brand-500/12 dark:bg-gray-800 dark:text-gray-100"
              />
            </div>

            <div v-if="multiple" class="flex items-center justify-between px-1 text-theme-xs font-semibold">
              <button type="button" data-select-action @click="selectAll" class="text-brand-500 hover:text-brand-600">Select all</button>
              <button type="button" data-select-action @click="clearAll" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">Clear</button>
            </div>
          </div>

          <div :id="listId" role="listbox" :aria-label="label || placeholder" :aria-multiselectable="multiple || undefined" class="max-h-60 overflow-y-auto p-1.5">
            <button
              v-for="(opt, idx) in filteredOptions"
              :key="opt.value"
              :id="`${listId}-${idx}`"
              :data-option-index="idx"
              role="option"
              :aria-selected="isSelected(opt.value)"
              :tabindex="idx === highlightedIdx ? 0 : -1"
              type="button"
              @mouseenter="highlightedIdx = idx"
              @click="selectOption(opt)"
              :class="[
                'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-theme-sm transition',
                isSelected(opt.value)
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300'
                  : idx === highlightedIdx
                    ? 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5'
              ]"
            >
              <div>
                <p class="font-medium">{{ opt.label }}</p>
                <p v-if="opt.description" class="text-theme-xs opacity-70">{{ opt.description }}</p>
              </div>
              <Check v-if="isSelected(opt.value)" class="h-4 w-4 text-brand-500" />
            </button>

            <p v-if="filteredOptions.length === 0" class="py-6 text-center text-theme-xs text-gray-400">
              No matching options
            </p>
          </div>
        </div>
      </Transition>
    </Teleport>

    <p v-if="error" :id="`${triggerId}-error`" class="text-theme-xs font-medium text-error-500">{{ error }}</p>
  </div>
</template>
