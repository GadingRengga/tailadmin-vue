<script setup lang="ts">
import { ref, watch, useId } from 'vue'

interface Props {
  modelValue?: string
  length?: number
  label?: string
  error?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  length: 6
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  complete: [value: string]
}>()

const groupId = useId()
let lastEmitted: string | null = null

const digits = ref<string[]>(Array.from({ length: props.length }, (_, i) => props.modelValue.replace(/\D/g, '')[i] || ''))
const inputRefs = ref<(HTMLInputElement | null)[]>([])

watch(
  () => [props.modelValue, props.length] as const,
  ([val, length], previous) => {
    const isLocalUpdate = val === lastEmitted && length === previous[1]
    lastEmitted = null
    if (isLocalUpdate) return
    digits.value = Array.from({ length }, (_, i) => val.replace(/\D/g, '')[i] || '')
  }
)

const syncAndEmit = () => {
  const code = digits.value.join('')
  lastEmitted = code
  emit('update:modelValue', code)
  if (code.length === props.length && !digits.value.includes('')) {
    emit('complete', code)
  }
}

const onInput = (idx: number, e: Event) => {
  const target = e.target as HTMLInputElement
  const cleaned = target.value.replace(/\D/g, '').slice(-1)
  digits.value[idx] = cleaned
  target.value = cleaned
  syncAndEmit()
  if (cleaned && idx < props.length - 1) {
    inputRefs.value[idx + 1]?.focus()
  }
}

const onKeydown = (idx: number, e: KeyboardEvent) => {
  if (e.key === 'Backspace' && !digits.value[idx] && idx > 0) {
    inputRefs.value[idx - 1]?.focus()
  }
}

const onPaste = (e: ClipboardEvent) => {
  e.preventDefault()
  const pasted = (e.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, props.length)
  if (!pasted) return
  for (let i = 0; i < props.length; i++) {
    digits.value[i] = pasted[i] || ''
  }
  syncAndEmit()
  const focusIdx = Math.min(pasted.length, props.length - 1)
  inputRefs.value[focusIdx]?.focus()
}
</script>

<template>
  <div class="space-y-2">
    <label v-if="label" :id="`${groupId}-label`" :for="`${groupId}-0`" class="block text-theme-sm font-medium text-gray-700 dark:text-gray-300">
      {{ label }}
    </label>

    <div
      role="group"
      :aria-labelledby="label ? `${groupId}-label` : undefined"
      :aria-label="label ? undefined : 'Verification code'"
      class="flex flex-wrap items-center gap-2 sm:gap-2.5"
      @paste="onPaste"
    >
      <input
        v-for="(_, idx) in length"
        :key="idx"
        :ref="(el) => (inputRefs[idx] = el as HTMLInputElement | null)"
        :id="`${groupId}-${idx}`"
        :aria-label="`Digit ${idx + 1} of ${length}`"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="error ? `${groupId}-error` : undefined"
        :autocomplete="idx === 0 ? 'one-time-code' : 'off'"
        type="text"
        inputmode="numeric"
        maxlength="1"
        :value="digits[idx]"
        @input="onInput(idx, $event)"
        @keydown="onKeydown(idx, $event)"
        :class="[
          'h-11 w-10 rounded-lg border bg-white shadow-theme-xs text-center text-base font-bold text-gray-900 transition focus:outline-none focus:ring-4 sm:h-12 sm:w-12 dark:bg-gray-900 dark:text-white',
          error
            ? 'border-error-500 focus:ring-error-500/15'
            : 'border-gray-300 enabled:hover:not-focus:border-gray-400 focus:border-brand-300 focus:ring-brand-500/12 dark:border-gray-700 dark:focus:border-brand-800'
        ]"
      />
    </div>

    <p v-if="error" :id="`${groupId}-error`" class="text-theme-xs font-medium text-error-500">{{ error }}</p>
  </div>
</template>
