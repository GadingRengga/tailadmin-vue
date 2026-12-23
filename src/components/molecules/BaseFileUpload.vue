<script setup lang="ts">
import { ref, onUnmounted, useId } from 'vue'
import { useOverlay } from '@/composables/useOverlay'
import { UploadCloud, FileText, X, CheckCircle2, AlertCircle, Eye, Trash2 } from '@lucide/vue'

interface UploadedItem {
  id: string
  file: File
  previewUrl?: string
  isImage: boolean
  progress: number
}

interface Props {
  label?: string
  accept?: string
  multiple?: boolean
  maxSizeMB?: number
  maxFiles?: number
  hint?: string
  simulateProgress?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  multiple: true,
  maxSizeMB: 10,
  maxFiles: 5,
  hint: 'PNG, JPG, WebP, or PDF',
  simulateProgress: true
})

const emit = defineEmits<{
  change: [files: File[]]
}>()

const inputId = useId()
const previewRef = ref<HTMLElement | null>(null)
const timers = new Map<string, ReturnType<typeof setInterval>>()

const isDragging = ref(false)
const items = ref<UploadedItem[]>([])
const errorMessage = ref('')
const previewImage = ref<{ url: string; name: string } | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)

const formatSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

const emitFiles = () => {
  emit(
    'change',
    items.value.map((i) => i.file)
  )
}

const startProgress = (id: string) => {
  if (!props.simulateProgress) {
    const target = items.value.find((i) => i.id === id)
    if (target) target.progress = 100
    return
  }
  const timer = setInterval(() => {
    const target = items.value.find((i) => i.id === id)
    if (!target) {
      clearInterval(timer)
      timers.delete(id)
      return
    }
    target.progress = Math.min(100, target.progress + 25)
    if (target.progress >= 100) {
      clearInterval(timer)
      timers.delete(id)
    }
  }, 120)
  timers.set(id, timer)
}

const addFiles = (incoming: FileList | File[] | null) => {
  errorMessage.value = ''
  if (!incoming) return

  const list = Array.from(incoming)
  const maxBytes = props.maxSizeMB * 1024 * 1024
  const accepted = (props.accept || '').split(',').map((type) => type.trim().toLowerCase()).filter(Boolean)
  const validFiles: File[] = []
  const limit = props.multiple ? Math.max(0, props.maxFiles - items.value.length) : Math.min(1, props.maxFiles)

  for (const file of list) {
    const mime = file.type.toLowerCase()
    const matches = !accepted.length || accepted.some((type) => {
      if (type.startsWith('.')) return file.name.toLowerCase().endsWith(type)
      if (type.endsWith('/*')) return mime.startsWith(type.slice(0, -1))
      return mime === type
    })
    if (!matches) {
      errorMessage.value = `"${file.name}" has an unsupported file type.`
      continue
    }
    if (file.size > maxBytes) {
      errorMessage.value = `"${file.name}" exceeds the ${props.maxSizeMB}MB size limit.`
      continue
    }
    if (validFiles.length >= limit) {
      errorMessage.value = `Maximum ${props.multiple ? props.maxFiles : 1} file(s) allowed.`
      break
    }
    validFiles.push(file)
  }

  if (!validFiles.length) return
  if (!props.multiple) {
    const validationMessage = errorMessage.value
    clearAll(false)
    errorMessage.value = validationMessage
  }

  for (const file of validFiles) {
    const isImage = file.type.startsWith('image/')
    const previewUrl = isImage && typeof URL.createObjectURL === 'function' ? URL.createObjectURL(file) : undefined
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`

    items.value.push({
      id,
      file,
      previewUrl,
      isImage,
      progress: props.simulateProgress ? 20 : 100
    })
    startProgress(id)
  }

  emitFiles()
}

const onInputChange = (e: Event) => {
  const input = e.target as HTMLInputElement
  addFiles(input.files)
  input.value = ''
}

const onDrop = (e: DragEvent) => {
  isDragging.value = false
  addFiles(e.dataTransfer?.files || null)
}

const removeItem = (idx: number) => {
  const [removed] = items.value.splice(idx, 1)
  if (removed) {
    clearInterval(timers.get(removed.id))
    timers.delete(removed.id)
    if (previewImage.value?.url === removed.previewUrl) previewImage.value = null
  }
  if (removed?.previewUrl && typeof URL.revokeObjectURL === 'function') {
    URL.revokeObjectURL(removed.previewUrl)
  }
  errorMessage.value = ''
  emitFiles()
}

const clearAll = (shouldEmit = true) => {
  items.value.forEach((item) => {
    if (item.previewUrl && typeof URL.revokeObjectURL === 'function') {
      URL.revokeObjectURL(item.previewUrl)
    }
  })
  timers.forEach(clearInterval)
  timers.clear()
  previewImage.value = null
  items.value = []
  errorMessage.value = ''
  if (shouldEmit) emitFiles()
}

const { overlayStyle } = useOverlay(
  () => previewImage.value !== null,
  previewRef,
  () => {
    previewImage.value = null
  }
)

onUnmounted(() => {
  timers.forEach(clearInterval)
  timers.clear()
  items.value.forEach((item) => {
    if (item.previewUrl && typeof URL.revokeObjectURL === 'function') {
      URL.revokeObjectURL(item.previewUrl)
    }
  })
})
</script>

<template>
  <div class="w-full space-y-2.5">
    <div v-if="label || items.length > 0" class="flex items-center justify-between gap-2">
      <label v-if="label" :for="inputId" class="block text-theme-sm font-medium text-gray-700 dark:text-gray-300">
        {{ label }}
      </label>
      <button
        v-if="items.length > 1"
        type="button"
        @click="clearAll(true)"
        class="inline-flex items-center gap-1 text-theme-xs font-medium text-error-500 hover:text-error-600"
      >
        <Trash2 class="h-3.5 w-3.5" /> Clear all ({{ items.length }})
      </button>
    </div>

    <!-- Dropzone -->
    <div
      @dragover.prevent="isDragging = true"
      @dragleave="isDragging = false"
      @drop.prevent="onDrop"
      role="button"
      tabindex="0"
      :aria-label="label || 'Choose files or drop them here'"
      :aria-describedby="errorMessage ? `${inputId}-error` : undefined"
      @keydown.enter.prevent="inputRef?.click()"
      @keydown.space.prevent="inputRef?.click()"
      @click="inputRef?.click()"
      :class="[
        'flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 text-center transition-all sm:p-6',
        isDragging
          ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-500/10'
          : 'border-gray-300 bg-gray-50/50 hover:border-brand-400 hover:bg-gray-50 dark:border-gray-700 dark:bg-white/[0.02] dark:hover:border-brand-500/60'
      ]"
    >
      <div class="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400">
        <UploadCloud class="h-6 w-6" />
      </div>
      <p class="text-theme-sm font-semibold text-gray-900 dark:text-white">
        Drop files or images here, or <span class="text-brand-500 underline">browse</span>
      </p>
      <p class="mt-1 text-theme-xs text-gray-500 dark:text-gray-400">
        {{ hint }} · Max {{ maxSizeMB }}MB{{ multiple ? ` · Up to ${maxFiles} files` : '' }}
      </p>

      <input
        ref="inputRef"
        :id="inputId"
        type="file"
        class="hidden"
        :accept="accept"
        :multiple="multiple"
        @change="onInputChange"
      />
    </div>

    <!-- Validation Error -->
    <div
      v-if="errorMessage"
      :id="`${inputId}-error`"
      role="alert"
      class="flex items-center gap-2 rounded-xl border border-error-200 bg-error-50 px-3 py-2 text-theme-xs font-medium text-error-600 dark:border-error-500/30 dark:bg-error-500/10 dark:text-error-400"
    >
      <AlertCircle class="h-4 w-4 shrink-0" />
      <span>{{ errorMessage }}</span>
    </div>

    <!-- Uploaded Items List with Live Thumbnails & Progress -->
    <div v-if="items.length > 0" class="space-y-2 pt-0.5">
      <div
        v-for="(item, idx) in items"
        :key="item.id"
        class="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 transition dark:border-gray-800 dark:bg-gray-900"
      >
        <!-- Thumbnail or File Icon -->
        <button
          v-if="item.isImage && item.previewUrl"
          type="button"
          @click="previewImage = { url: item.previewUrl, name: item.file.name }"
          class="group relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-100 dark:border-gray-700"
          title="Preview image"
        >
          <img :src="item.previewUrl" :alt="item.file.name" class="h-full w-full object-cover" />
          <span class="absolute inset-0 flex items-center justify-center bg-gray-900/40 opacity-0 transition group-hover:opacity-100">
            <Eye class="h-4 w-4 text-white" />
          </span>
        </button>
        <div
          v-else
          class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400"
        >
          <FileText class="h-5 w-5" />
        </div>

        <!-- Info & Progress -->
        <div class="min-w-0 flex-1 space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <p class="truncate text-theme-xs font-semibold text-gray-900 dark:text-white">{{ item.file.name }}</p>
            <span class="shrink-0 text-theme-xs text-gray-400">{{ formatSize(item.file.size) }}</span>
          </div>

          <div class="flex items-center gap-2">
            <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                class="h-full rounded-full transition-all duration-200"
                :class="item.progress >= 100 ? 'bg-success-500' : 'bg-brand-500'"
                :style="{ width: `${item.progress}%` }"
              />
            </div>
            <CheckCircle2 v-if="item.progress >= 100" class="h-3.5 w-3.5 shrink-0 text-success-500" />
            <span v-else class="text-[10px] font-medium text-gray-500">{{ item.progress }}%</span>
          </div>
        </div>

        <button
          type="button"
          @click="removeItem(idx)"
          class="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-error-500 dark:hover:bg-gray-800"
          aria-label="Remove file"
        >
          <X class="h-4 w-4" />
        </button>
      </div>
    </div>

    <!-- Quick Image Lightbox Modal -->
    <Teleport to="body">
      <div
        v-if="previewImage"
        ref="previewRef"
        data-overlay-root
        role="dialog"
        aria-modal="true"
        :aria-label="previewImage.name"
        tabindex="-1"
        :style="overlayStyle"
        class="fixed inset-0 z-[70] flex items-center justify-center bg-gray-950/90 p-4 backdrop-blur-sm"
        @click.self="previewImage = null"
      >
        <button
          type="button"
          @click="previewImage = null"
          aria-label="Close image preview"
          class="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
        >
          <X class="h-5 w-5" />
        </button>
        <div class="max-w-3xl text-center">
          <img :src="previewImage.url" :alt="previewImage.name" class="max-h-[80dvh] rounded-2xl object-contain shadow-theme-xl" />
          <p class="mt-3 text-theme-xs text-gray-300">{{ previewImage.name }}</p>
        </div>
      </div>
    </Teleport>
  </div>
</template>
