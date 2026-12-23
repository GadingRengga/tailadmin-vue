<script setup lang="ts">
import { ref, computed, useId } from 'vue'
import { useFloatingPanel } from '@/composables/useFloatingPanel'
import { Clock } from '@lucide/vue'

interface Props {
  modelValue?: string
  label?: string
  placeholder?: string
  use24h?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '09:00',
  placeholder: 'Select time...',
  use24h: true
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const triggerId = useId()
const isOpen = ref(false)
const triggerRef = ref<HTMLElement | null>(null)
const { panelId, setPanelRef, panelStyle, teleportTarget, close } = useFloatingPanel(
  isOpen,
  triggerRef
)

const hours = computed(() =>
  Array.from({ length: props.use24h ? 24 : 12 }, (_, i) => String(props.use24h ? i : i + 1).padStart(2, '0'))
)
const minutes = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55']
const presets = ['09:00', '10:30', '13:00', '15:30', '17:00']

const rawHour = computed(() => Number((props.modelValue || '09:00').split(':')[0] || 9))
const selectedMinute = computed(() => (props.modelValue || '09:00').split(':')[1] || '00')
const period = computed<'AM' | 'PM'>(() => (rawHour.value >= 12 ? 'PM' : 'AM'))

const displayHour = computed(() => {
  if (props.use24h) return String(rawHour.value).padStart(2, '0')
  const h12 = rawHour.value % 12 === 0 ? 12 : rawHour.value % 12
  return String(h12).padStart(2, '0')
})

const formattedLabel = computed(() => {
  if (!props.modelValue) return ''
  return props.use24h ? props.modelValue : `${displayHour.value}:${selectedMinute.value} ${period.value}`
})

const setHour = (h: string) => {
  if (props.use24h) {
    emit('update:modelValue', `${h}:${selectedMinute.value}`)
    return
  }
  const num = Number(h)
  let h24 = num % 12
  if (period.value === 'PM') h24 += 12
  emit('update:modelValue', `${String(h24).padStart(2, '0')}:${selectedMinute.value}`)
}

const setMinute = (m: string) => {
  emit('update:modelValue', `${String(rawHour.value).padStart(2, '0')}:${m}`)
}

const setPeriod = (p: 'AM' | 'PM') => {
  if (p === period.value) return
  const nextHour = p === 'PM' ? (rawHour.value + 12) % 24 : (rawHour.value - 12 + 24) % 24
  emit('update:modelValue', `${String(nextHour).padStart(2, '0')}:${selectedMinute.value}`)
}
</script>

<template>
  <div class="relative w-full space-y-1.5">
    <label v-if="label" :for="triggerId" class="block text-theme-sm font-medium text-gray-700 dark:text-gray-300">
      {{ label }}
    </label>

    <button
      ref="triggerRef"
      :id="triggerId"
      :aria-label="label || placeholder"
      @keydown.down.prevent="isOpen = true"
      type="button"
      :aria-expanded="isOpen"
      :aria-controls="panelId"
      aria-haspopup="dialog"
      @click="isOpen = !isOpen"
      :class="[
        'flex w-full items-center justify-between rounded-lg border bg-white shadow-theme-xs px-3.5 py-2.5 text-left text-theme-sm transition-colors duration-150 focus:outline-none focus:ring-4 focus:ring-brand-500/12 dark:bg-gray-900',
        isOpen
          ? 'border-brand-300 ring-4 ring-brand-500/12 dark:border-brand-800'
          : 'border-gray-300 enabled:hover:not-focus:border-gray-400 focus:border-brand-300 dark:border-gray-700 dark:enabled:hover:not-focus:border-gray-600 dark:focus:border-brand-800'
      ]"
    >
      <div class="flex items-center gap-2.5">
        <Clock class="h-4 w-4 text-gray-400" />
        <span :class="formattedLabel ? 'font-medium text-gray-900 dark:text-gray-100' : 'text-gray-400'">
          {{ formattedLabel || placeholder }}
        </span>
      </div>
      <span class="rounded-md bg-gray-100 px-1.5 py-0.5 text-theme-xs font-medium text-gray-500 dark:bg-gray-800 dark:text-gray-400">
        {{ use24h ? '24H' : '12H' }}
      </span>
    </button>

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
          :ref="setPanelRef"
          tabindex="-1"
          :style="panelStyle"
          role="dialog"
          :aria-label="label || 'Select time'"
          class="w-[min(16rem,calc(100vw-2rem))] rounded-xl border border-gray-200 bg-white p-3 shadow-theme-lg dark:border-gray-700 dark:bg-gray-900"
        >
          <div class="mb-2.5 flex flex-wrap gap-1.5 border-b border-gray-100 pb-2.5 dark:border-gray-800">
            <button
              v-for="p in presets"
              :key="p"
              type="button"
              @click="emit('update:modelValue', p)"
              :class="[
                'rounded-lg px-2 py-1 text-theme-xs font-medium transition',
                modelValue === p
                  ? 'bg-brand-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'
              ]"
            >
              {{ p }}
            </button>
          </div>

          <div v-if="!use24h" class="mb-2.5 grid grid-cols-2 gap-1.5">
            <button
              v-for="meridiem in (['AM', 'PM'] as const)"
              :key="meridiem"
              type="button"
              @click="setPeriod(meridiem)"
              :class="[
                'rounded-lg py-1.5 text-theme-xs font-semibold transition',
                period === meridiem
                  ? 'bg-brand-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300'
              ]"
            >
              {{ meridiem }}
            </button>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <div>
              <p class="mb-1 text-center text-theme-xs font-semibold uppercase text-gray-400">Hour</p>
              <div class="h-44 overflow-y-auto space-y-1 pr-1">
                <button
                  v-for="h in hours"
                  :key="h"
                  type="button"
                  @click="setHour(h)"
                  :class="[
                    'w-full rounded-lg py-1.5 text-center text-theme-xs font-medium transition',
                    displayHour === h
                      ? 'bg-brand-500 text-white'
                      : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                  ]"
                >
                  {{ h }}
                </button>
              </div>
            </div>

            <div>
              <p class="mb-1 text-center text-theme-xs font-semibold uppercase text-gray-400">Minute</p>
              <div class="h-44 overflow-y-auto space-y-1 pr-1">
                <button
                  v-for="m in minutes"
                  :key="m"
                  type="button"
                  @click="setMinute(m)"
                  :class="[
                    'w-full rounded-lg py-1.5 text-center text-theme-xs font-medium transition',
                    selectedMinute === m
                      ? 'bg-brand-500 text-white'
                      : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                  ]"
                >
                  {{ m }}
                </button>
              </div>
            </div>
          </div>
          <div class="mt-3 border-t border-gray-100 pt-2 text-right dark:border-gray-800">
            <button
              type="button"
              class="text-theme-xs font-medium text-brand-600 dark:text-brand-400"
              @click="close(true)"
            >
              Done
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
