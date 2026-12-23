<script setup lang="ts">
import { ref, computed, onMounted, watch, useId } from 'vue'
import { sanitizeHtml } from '@/utils/sanitizeHtml'
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Heading2,
  Quote,
  Code,
  Link as LinkIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  RemoveFormatting
} from '@lucide/vue'

interface Props {
  modelValue?: string
  label?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '<p>Start writing rich formatted content here...</p>'
})

const emit = defineEmits<{
  'update:modelValue': [html: string]
}>()

const editorId = useId()
let lastEmitted = ''

const editorRef = ref<HTMLDivElement | null>(null)
const plainText = ref('')

const syncStats = () => {
  plainText.value = editorRef.value?.innerText?.trim() || ''
}

const wordCount = computed(() => (plainText.value ? plainText.value.split(/\s+/).length : 0))
const charCount = computed(() => plainText.value.length)

const exec = (cmd: string, value?: string) => {
  editorRef.value?.focus()
  document.execCommand(cmd, false, value)
  if (editorRef.value) {
    lastEmitted = sanitizeHtml(editorRef.value.innerHTML)
    emit('update:modelValue', lastEmitted)
    syncStats()
  }
}

const insertLink = () => {
  const url = window.prompt('Enter URL (https://...):', 'https://')
  if (!url?.trim()) return
  try {
    const parsed = new URL(url.trim())
    if (['http:', 'https:', 'mailto:', 'tel:'].includes(parsed.protocol)) {
      exec('createLink', parsed.href)
    }
  } catch {
    // Keep the selection unchanged for an invalid URL.
  }
}

const insertInlineCode = () => {
  const code = document.createElement('code')
  code.textContent = window.getSelection()?.toString() || 'code'
  code.className = 'rounded bg-gray-100 px-1.5 py-0.5 font-mono text-theme-xs dark:bg-gray-800'
  exec('insertHTML', code.outerHTML)
}

const onInput = () => {
  if (editorRef.value) {
    lastEmitted = sanitizeHtml(editorRef.value.innerHTML)
    emit('update:modelValue', lastEmitted)
    syncStats()
  }
}

const syncExternalValue = () => {
  if (!editorRef.value) return
  const html = sanitizeHtml(props.modelValue)
  lastEmitted = html
  if (editorRef.value.innerHTML !== html) editorRef.value.innerHTML = html
  syncStats()
}

watch(() => props.modelValue, (value) => {
  if (value !== lastEmitted) syncExternalValue()
})

const insertTransfer = (transfer: DataTransfer | null) => {
  if (!transfer) return
  const html = transfer.getData('text/html')
  if (html) {
    exec('insertHTML', sanitizeHtml(html))
  } else {
    const text = document.createElement('div')
    text.textContent = transfer.getData('text/plain')
    exec('insertHTML', text.innerHTML.replace(/\n/g, '<br>'))
  }
}

onMounted(syncExternalValue)
</script>

<template>
  <div class="w-full space-y-1.5">
    <label v-if="label" :id="`${editorId}-label`" :for="editorId" class="block text-theme-sm font-medium text-gray-700 dark:text-gray-300">
      {{ label }}
    </label>

    <div class="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <!-- Modern Toolbar -->
      <div @mousedown.prevent class="flex flex-wrap items-center gap-1 border-b border-gray-200 bg-gray-50/80 px-3 py-2 dark:border-gray-800 dark:bg-white/[0.02]">
        <button type="button" @click="exec('bold')" class="rounded-lg p-1.5 text-gray-600 hover:bg-gray-200/70 dark:text-gray-300 dark:hover:bg-gray-800" title="Bold">
          <Bold class="h-4 w-4" />
        </button>
        <button type="button" @click="exec('italic')" class="rounded-lg p-1.5 text-gray-600 hover:bg-gray-200/70 dark:text-gray-300 dark:hover:bg-gray-800" title="Italic">
          <Italic class="h-4 w-4" />
        </button>
        <button type="button" @click="exec('underline')" class="rounded-lg p-1.5 text-gray-600 hover:bg-gray-200/70 dark:text-gray-300 dark:hover:bg-gray-800" title="Underline">
          <Underline class="h-4 w-4" />
        </button>
        <div class="mx-1 h-4 w-px bg-gray-300 dark:bg-gray-700" />
        <button type="button" @click="exec('formatBlock', 'H3')" class="rounded-lg p-1.5 text-gray-600 hover:bg-gray-200/70 dark:text-gray-300 dark:hover:bg-gray-800" title="Heading">
          <Heading2 class="h-4 w-4" />
        </button>
        <button type="button" @click="exec('formatBlock', 'BLOCKQUOTE')" class="rounded-lg p-1.5 text-gray-600 hover:bg-gray-200/70 dark:text-gray-300 dark:hover:bg-gray-800" title="Blockquote">
          <Quote class="h-4 w-4" />
        </button>
        <button type="button" @click="insertInlineCode" class="rounded-lg p-1.5 text-gray-600 hover:bg-gray-200/70 dark:text-gray-300 dark:hover:bg-gray-800" title="Inline Code">
          <Code class="h-4 w-4" />
        </button>
        <button type="button" @click="insertLink" class="rounded-lg p-1.5 text-gray-600 hover:bg-gray-200/70 dark:text-gray-300 dark:hover:bg-gray-800" title="Insert Link">
          <LinkIcon class="h-4 w-4" />
        </button>
        <div class="mx-1 h-4 w-px bg-gray-300 dark:bg-gray-700" />
        <button type="button" @click="exec('insertUnorderedList')" class="rounded-lg p-1.5 text-gray-600 hover:bg-gray-200/70 dark:text-gray-300 dark:hover:bg-gray-800" title="Bullet List">
          <List class="h-4 w-4" />
        </button>
        <button type="button" @click="exec('insertOrderedList')" class="rounded-lg p-1.5 text-gray-600 hover:bg-gray-200/70 dark:text-gray-300 dark:hover:bg-gray-800" title="Numbered List">
          <ListOrdered class="h-4 w-4" />
        </button>
        <div class="mx-1 h-4 w-px bg-gray-300 dark:bg-gray-700" />
        <button type="button" @click="exec('justifyLeft')" class="rounded-lg p-1.5 text-gray-600 hover:bg-gray-200/70 dark:text-gray-300 dark:hover:bg-gray-800" title="Align Left">
          <AlignLeft class="h-4 w-4" />
        </button>
        <button type="button" @click="exec('justifyCenter')" class="rounded-lg p-1.5 text-gray-600 hover:bg-gray-200/70 dark:text-gray-300 dark:hover:bg-gray-800" title="Align Center">
          <AlignCenter class="h-4 w-4" />
        </button>
        <button type="button" @click="exec('justifyRight')" class="rounded-lg p-1.5 text-gray-600 hover:bg-gray-200/70 dark:text-gray-300 dark:hover:bg-gray-800" title="Align Right">
          <AlignRight class="h-4 w-4" />
        </button>
        <button type="button" @click="exec('removeFormat')" class="ml-auto rounded-lg p-1.5 text-gray-600 hover:bg-gray-200/70 dark:text-gray-300 dark:hover:bg-gray-800" title="Clear Formatting">
          <RemoveFormatting class="h-4 w-4" />
        </button>
      </div>

      <!-- Editable Canvas -->
      <div
        ref="editorRef"
        :id="editorId"
        role="textbox"
        aria-multiline="true"
        :aria-labelledby="label ? `${editorId}-label` : undefined"
        :aria-label="label ? undefined : 'Rich text editor'"
        tabindex="0"
        @paste.prevent="insertTransfer($event.clipboardData)"
        @drop.prevent="insertTransfer($event.dataTransfer)"
        contenteditable="true"
        @input="onInput"
        class="min-h-[150px] p-4 text-theme-sm leading-relaxed text-gray-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand-500/12 dark:text-gray-200 [&_a]:text-brand-500 [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-brand-500 [&_blockquote]:pl-3 [&_blockquote]:italic [&_blockquote]:text-gray-500 [&_h3]:text-base [&_h3]:font-bold [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5"
      />

      <!-- Live Word / Character Footer -->
      <div class="flex items-center justify-between border-t border-gray-100 bg-gray-50/50 px-4 py-2 text-theme-xs text-gray-400 dark:border-gray-800 dark:bg-white/[0.01]">
        <span>WYSIWYG Rich Text</span>
        <span>{{ wordCount }} words · {{ charCount }} chars</span>
      </div>
    </div>
  </div>
</template>
