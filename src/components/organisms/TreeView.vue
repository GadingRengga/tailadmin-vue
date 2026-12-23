<script setup lang="ts">
import { ref } from 'vue'
import { ChevronRight, Folder, FolderOpen, FileText } from '@lucide/vue'

defineOptions({ name: 'TreeView' })

export interface TreeNode {
  id: string
  label: string
  badge?: string
  children?: TreeNode[]
}

interface Props {
  nodes: TreeNode[]
  selectedId?: string
  depth?: number
}

withDefaults(defineProps<Props>(), {
  depth: 0
})

const emit = defineEmits<{
  select: [node: TreeNode]
}>()

const expanded = ref<Record<string, boolean>>({
  root: true,
  atoms: true
})

const toggle = (node: TreeNode) => {
  if (node.children?.length) {
    expanded.value[node.id] = !expanded.value[node.id]
  }
  emit('select', node)
}
</script>

<template>
  <ul :class="depth > 0 ? 'ml-4 border-l border-gray-200 pl-2.5 dark:border-gray-800' : 'space-y-1'">
    <li v-for="node in nodes" :key="node.id" class="my-0.5">
      <button
        type="button"
        @click="toggle(node)"
        :class="[
          'flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-theme-sm transition',
          selectedId === node.id
            ? 'bg-brand-50 font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5'
        ]"
      >
        <span class="flex items-center gap-2 min-w-0">
          <ChevronRight
            v-if="node.children?.length"
            class="h-3.5 w-3.5 shrink-0 text-gray-400 transition-transform"
            :class="{ 'rotate-90': expanded[node.id] }"
          />
          <span v-else class="w-3.5 shrink-0" />

          <FolderOpen v-if="node.children?.length && expanded[node.id]" class="h-4 w-4 shrink-0 text-brand-500" />
          <Folder v-else-if="node.children?.length" class="h-4 w-4 shrink-0 text-amber-500" />
          <FileText v-else class="h-4 w-4 shrink-0 text-gray-400" />

          <span class="truncate">{{ node.label }}</span>
        </span>

        <span
          v-if="node.badge"
          class="rounded-md bg-gray-100 px-1.5 py-0.5 text-[10px] font-semibold text-gray-500 dark:bg-gray-800 dark:text-gray-400"
        >
          {{ node.badge }}
        </span>
      </button>

      <TreeView
        v-if="node.children?.length && expanded[node.id]"
        :nodes="node.children"
        :selected-id="selectedId"
        :depth="depth + 1"
        @select="emit('select', $event)"
      />
    </li>
  </ul>
</template>
