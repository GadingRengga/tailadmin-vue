<script setup lang="ts">
import { ref, useId } from 'vue'
import { ChevronDown } from '@lucide/vue'

export interface AccordionItem {
  id: string
  title: string
  content: string
}

interface Props {
  items: AccordionItem[]
  multiple?: boolean
  defaultOpen?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  multiple: false,
  defaultOpen: () => []
})

const accordionId = useId()
const openIds = ref<string[]>([...props.defaultOpen])

const isOpen = (id: string) => openIds.value.includes(id)

const toggle = (id: string) => {
  if (isOpen(id)) {
    openIds.value = openIds.value.filter((x) => x !== id)
  } else if (props.multiple) {
    openIds.value.push(id)
  } else {
    openIds.value = [id]
  }
}
</script>

<template>
  <div class="divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white dark:divide-gray-800 dark:border-gray-800 dark:bg-gray-900">
    <div v-for="item in items" :key="item.id">
      <button
        type="button"
        @click="toggle(item.id)"
        :id="`${accordionId}-${item.id}-trigger`"
        :aria-controls="`${accordionId}-${item.id}-panel`"
        :aria-expanded="isOpen(item.id)"
        class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-theme-sm font-semibold text-gray-900 transition hover:bg-gray-50 dark:text-white dark:hover:bg-white/[0.03]"
      >
        <span>{{ item.title }}</span>
        <ChevronDown
          class="h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200"
          :class="{ 'rotate-180 text-brand-500': isOpen(item.id) }"
        />
      </button>

      <div
        v-if="isOpen(item.id)"
        :id="`${accordionId}-${item.id}-panel`"
        role="region"
        :aria-labelledby="`${accordionId}-${item.id}-trigger`"
        class="border-t border-gray-100 bg-gray-50/50 px-5 py-4 text-theme-sm leading-relaxed text-gray-600 dark:border-gray-800 dark:bg-white/[0.02] dark:text-gray-300"
      >
        {{ item.content }}
      </div>
    </div>
  </div>
</template>
