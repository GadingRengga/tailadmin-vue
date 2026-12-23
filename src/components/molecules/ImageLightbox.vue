<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useOverlay } from '@/composables/useOverlay'
import { X, ChevronLeft, ChevronRight, ZoomIn } from '@lucide/vue'

export interface LightboxImage {
  src: string
  alt: string
  caption?: string
}

interface Props {
  images: LightboxImage[]
}

const props = defineProps<Props>()

const overlayRef = ref<HTMLElement | null>(null)
const activeIndex = ref<number | null>(null)

const open = (idx: number) => {
  activeIndex.value = idx
}

const close = () => {
  activeIndex.value = null
}

const prev = () => {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value - 1 + props.images.length) % props.images.length
}

const next = () => {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value + 1) % props.images.length
}

const activeImage = computed(() => activeIndex.value === null ? undefined : props.images[activeIndex.value])

watch(() => props.images.length, (length) => {
  if (!length) close()
  else if (activeIndex.value !== null && activeIndex.value >= length) activeIndex.value = length - 1
})

const { overlayStyle } = useOverlay(() => Boolean(activeImage.value), overlayRef, close)
</script>

<template>
  <div>
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <button
        v-for="(img, idx) in images"
        :key="idx"
        type="button"
        @click="open(idx)"
        class="group relative aspect-video overflow-hidden rounded-xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-gray-800"
      >
        <img :src="img.src" :alt="img.alt" class="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
        <div class="absolute inset-0 flex items-center justify-center bg-gray-900/0 transition group-hover:bg-gray-900/40">
          <ZoomIn class="h-6 w-6 text-white opacity-0 transition group-hover:opacity-100" />
        </div>
      </button>
    </div>

    <Teleport to="body">
      <div
        v-if="activeImage"
        ref="overlayRef"
        data-overlay-root
        role="dialog"
        aria-modal="true"
        :aria-label="activeImage.caption || activeImage.alt || 'Image preview'"
        tabindex="-1"
        :style="overlayStyle"
        @keydown.left.prevent="prev"
        @keydown.right.prevent="next"
        class="fixed inset-0 z-[70] flex items-center justify-center bg-gray-950/90 p-4 backdrop-blur-sm"
        @click.self="close"
      >
        <button
          type="button"
          @click="close"
          class="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          aria-label="Close lightbox"
        >
          <X class="h-5 w-5" />
        </button>

        <button
          v-if="images.length > 1"
          type="button"
          @click="prev"
          class="absolute left-3 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 sm:left-6"
          aria-label="Previous image"
        >
          <ChevronLeft class="h-6 w-6" />
        </button>

        <div class="max-w-4xl text-center">
          <img
            :src="activeImage.src"
            :alt="activeImage.alt"
            class="max-h-[78dvh] rounded-2xl object-contain shadow-theme-xl"
          />
          <p v-if="activeImage.caption" class="mt-3 text-theme-sm text-gray-300">
            {{ activeImage.caption }} ({{ (activeIndex ?? 0) + 1 }} / {{ images.length }})
          </p>
        </div>

        <button
          v-if="images.length > 1"
          type="button"
          @click="next"
          class="absolute right-3 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 sm:right-6"
          aria-label="Next image"
        >
          <ChevronRight class="h-6 w-6" />
        </button>
      </div>
    </Teleport>
  </div>
</template>
