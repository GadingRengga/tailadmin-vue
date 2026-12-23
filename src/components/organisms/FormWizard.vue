<script setup lang="ts">
import { ref, computed, type Component } from 'vue'
import { Check, ChevronLeft, ChevronRight } from '@lucide/vue'
import BaseButton from '@/components/atoms/BaseButton.vue'

export interface WizardStep {
  id: string
  title: string
  description?: string
  icon?: Component
}

interface Props {
  steps: WizardStep[]
  currentStep: number
  orientation?: 'horizontal' | 'vertical'
  loading?: boolean
  canProceed?: boolean
  allowStepJump?: boolean
  nextLabel?: string
  prevLabel?: string
  completeLabel?: string
  beforeNext?: (stepIndex: number) => boolean | Promise<boolean>
}

const props = withDefaults(defineProps<Props>(), {
  orientation: 'horizontal',
  loading: false,
  canProceed: true,
  allowStepJump: false,
  nextLabel: 'Continue',
  prevLabel: 'Previous',
  completeLabel: 'Complete & Submit'
})

const emit = defineEmits<{
  'update:currentStep': [step: number]
  complete: []
}>()

const validating = ref(false)
const direction = ref<'forward' | 'backward'>('forward')

const isFirst = computed(() => props.currentStep === 0)
const isLast = computed(() => props.currentStep === props.steps.length - 1)
const progressPercent = computed(() => {
  if (props.steps.length <= 1) return 100
  return Math.round(((props.currentStep + 1) / props.steps.length) * 100)
})
const connectorPercent = computed(() => {
  if (props.steps.length <= 1) return 100
  return Math.round((props.currentStep / (props.steps.length - 1)) * 100)
})

const isBusy = computed(() => props.loading || validating.value)

const goToStep = (idx: number) => {
  if (idx === props.currentStep) return
  if (idx < props.currentStep || props.allowStepJump) {
    direction.value = idx > props.currentStep ? 'forward' : 'backward'
    emit('update:currentStep', idx)
  }
}

const next = async () => {
  if (!props.canProceed || isBusy.value) return

  if (props.beforeNext) {
    validating.value = true
    try {
      const ok = await props.beforeNext(props.currentStep)
      if (!ok) return
    } finally {
      validating.value = false
    }
  }

  if (isLast.value) {
    emit('complete')
  } else {
    direction.value = 'forward'
    emit('update:currentStep', props.currentStep + 1)
  }
}

const prev = () => {
  if (!isFirst.value && !isBusy.value) {
    direction.value = 'backward'
    emit('update:currentStep', props.currentStep - 1)
  }
}
</script>

<template>
  <div
    class="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-theme-xs dark:border-gray-800 dark:bg-gray-900"
  >
    <div :class="orientation === 'vertical' ? 'flex flex-col lg:flex-row' : 'flex flex-col'">
      <!-- Stepper Header / Rail -->
      <div
        :class="[
          'bg-gray-50/50 dark:bg-white/[0.01]',
          orientation === 'vertical'
            ? 'border-b border-gray-100 p-5 lg:w-72 lg:shrink-0 lg:border-b-0 lg:border-r lg:p-6 dark:border-gray-800'
            : 'border-b border-gray-100 p-4 sm:p-6 dark:border-gray-800'
        ]"
      >
        <!-- Progress Meta -->
        <div class="mb-3 flex items-center justify-between text-theme-xs font-medium text-gray-500 dark:text-gray-400">
          <span>Step {{ currentStep + 1 }} of {{ steps.length }}</span>
          <span class="font-semibold text-brand-600 dark:text-brand-400">{{ progressPercent }}%</span>
        </div>

        <div class="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-gray-200/80 dark:bg-gray-800">
          <div
            class="h-full rounded-full bg-brand-500 transition-all duration-300 ease-out"
            :style="{ width: `${progressPercent}%` }"
          />
        </div>

        <!-- Mobile Compact Active Step (< sm, horizontal only) -->
        <div
          v-if="orientation === 'horizontal'"
          class="flex items-center gap-3 rounded-xl border border-brand-200 bg-brand-50/60 p-3 sm:hidden dark:border-brand-500/30 dark:bg-brand-500/10"
        >
          <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-theme-xs font-bold text-white shadow-xs">
            <component :is="steps[currentStep]?.icon" v-if="steps[currentStep]?.icon" class="h-4 w-4" />
            <span v-else>{{ currentStep + 1 }}</span>
          </div>
          <div class="min-w-0">
            <p class="truncate text-theme-sm font-semibold text-gray-900 dark:text-white">{{ steps[currentStep]?.title }}</p>
            <p v-if="steps[currentStep]?.description" class="truncate text-theme-xs text-gray-500 dark:text-gray-400">
              {{ steps[currentStep]?.description }}
            </p>
          </div>
        </div>

        <!-- Horizontal Connected Stepper (sm+) -->
        <div v-if="orientation === 'horizontal'" class="relative hidden sm:block">
          <!-- Connector Track -->
          <div class="pointer-events-none absolute left-6 right-6 top-5 h-0.5 bg-gray-200 dark:bg-gray-800">
            <div
              class="h-full bg-brand-500 transition-all duration-300 ease-out"
              :style="{ width: `${connectorPercent}%` }"
            />
          </div>

          <div
            class="relative grid gap-2"
            :style="{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }"
          >
            <button
              v-for="(step, idx) in steps"
              :key="step.id"
              type="button"
              @click="goToStep(idx)"
              :class="[
                'group flex flex-col items-center text-center focus:outline-none',
                idx < currentStep || allowStepJump ? 'cursor-pointer' : 'cursor-default'
              ]"
            >
              <div
                :class="[
                  'relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 text-theme-xs font-bold transition-all duration-200',
                  idx < currentStep
                    ? 'border-success-500 bg-success-500 text-white'
                    : idx === currentStep
                      ? 'border-brand-500 bg-brand-500 text-white ring-4 ring-brand-500/20'
                      : 'border-gray-200 bg-white text-gray-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400'
                ]"
              >
                <Check v-if="idx < currentStep" class="h-4 w-4 stroke-[2.5]" />
                <component :is="step.icon" v-else-if="step.icon" class="h-4 w-4" />
                <span v-else>{{ idx + 1 }}</span>
              </div>

              <p
                :class="[
                  'mt-2.5 text-theme-xs font-semibold transition-colors',
                  idx === currentStep
                    ? 'text-brand-600 dark:text-brand-400'
                    : idx < currentStep
                      ? 'text-gray-900 dark:text-white'
                      : 'text-gray-400 dark:text-gray-500'
                ]"
              >
                {{ step.title }}
              </p>
              <p v-if="step.description" class="mt-0.5 hidden text-theme-xs text-gray-400 md:block">
                {{ step.description }}
              </p>
            </button>
          </div>
        </div>

        <!-- Vertical Stepper Rail -->
        <div v-else class="space-y-2">
          <button
            v-for="(step, idx) in steps"
            :key="step.id"
            type="button"
            @click="goToStep(idx)"
            :class="[
              'flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all',
              idx === currentStep
                ? 'border-brand-500 bg-white shadow-theme-xs dark:border-brand-400 dark:bg-gray-900'
                : idx < currentStep
                  ? 'cursor-pointer border-transparent bg-success-50/50 hover:bg-success-50 dark:bg-success-500/10'
                  : allowStepJump
                    ? 'cursor-pointer border-transparent hover:bg-gray-100/80 dark:hover:bg-white/5'
                    : 'cursor-default border-transparent opacity-60'
            ]"
          >
            <div
              :class="[
                'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-theme-xs font-bold transition',
                idx < currentStep
                  ? 'bg-success-500 text-white'
                  : idx === currentStep
                    ? 'bg-brand-500 text-white ring-4 ring-brand-500/15'
                    : 'bg-gray-200 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
              ]"
            >
              <Check v-if="idx < currentStep" class="h-4 w-4 stroke-[2.5]" />
              <component :is="step.icon" v-else-if="step.icon" class="h-4 w-4" />
              <span v-else>{{ idx + 1 }}</span>
            </div>
            <div class="min-w-0">
              <p class="truncate text-theme-xs font-semibold text-gray-900 dark:text-white">{{ step.title }}</p>
              <p v-if="step.description" class="truncate text-theme-xs text-gray-500 dark:text-gray-400">
                {{ step.description }}
              </p>
            </div>
          </button>
        </div>
      </div>

      <!-- Content + Footer Column -->
      <div class="flex min-w-0 flex-1 flex-col justify-between">
        <!-- Animated Step Body -->
        <div class="p-5 sm:p-6">
          <div class="mb-5 border-b border-gray-100 pb-4 dark:border-gray-800">
            <h3 class="text-base font-semibold text-gray-900 dark:text-white">
              {{ steps[currentStep]?.title }}
            </h3>
            <p v-if="steps[currentStep]?.description" class="mt-0.5 text-theme-xs text-gray-500 dark:text-gray-400">
              {{ steps[currentStep]?.description }}
            </p>
          </div>

          <Transition
            mode="out-in"
            enter-active-class="transition duration-200 ease-out"
            :enter-from-class="direction === 'forward' ? 'opacity-0 translate-x-3' : 'opacity-0 -translate-x-3'"
            enter-to-class="opacity-100 translate-x-0"
            leave-active-class="transition duration-120 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <div :key="currentStep">
              <slot :name="`step-${currentStep}`" />
            </div>
          </Transition>
        </div>

        <!-- Footer Controls -->
        <div class="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 bg-gray-50/60 px-5 py-4 sm:px-6 dark:border-gray-800 dark:bg-gray-900/60">
          <BaseButton variant="outline" size="sm" :disabled="isFirst || isBusy" @click="prev">
            <template #icon-left><ChevronLeft class="h-4 w-4" /></template>
            {{ prevLabel }}
          </BaseButton>

          <div class="flex items-center gap-2">
            <slot name="footer-extra" />
            <BaseButton variant="primary" size="sm" :loading="isBusy" :disabled="!canProceed" @click="next">
              {{ isLast ? completeLabel : nextLabel }}
              <template v-if="!isLast" #icon-right><ChevronRight class="h-4 w-4" /></template>
            </BaseButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
