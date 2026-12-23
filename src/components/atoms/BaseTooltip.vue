<script setup lang="ts">
import { nextTick, onScopeDispose, ref, useId, watch, type CSSProperties } from 'vue'

interface Props {
  text: string
  position?: 'top' | 'bottom' | 'left' | 'right'
}

const props = withDefaults(defineProps<Props>(), {
  position: 'top'
})

const tooltipId = useId()
const anchorRef = ref<HTMLElement | null>(null)
const tooltipRef = ref<HTMLElement | null>(null)
const teleportTarget = ref<HTMLElement | string>('body')
const open = ref(false)
const style = ref<CSSProperties>({ visibility: 'hidden' })
let timer: ReturnType<typeof setTimeout> | undefined
let observer: ResizeObserver | undefined
let focused = false
let frame = 0

const updatePosition = () => {
  if (!anchorRef.value || !tooltipRef.value) return
  const anchor = anchorRef.value.getBoundingClientRect()
  const tooltip = tooltipRef.value.getBoundingClientRect()
  const viewport = window.visualViewport
  const edgeX = (viewport?.offsetLeft || 0) + 8
  const edgeY = (viewport?.offsetTop || 0) + 8
  const right = edgeX + (viewport?.width || innerWidth) - 16
  const bottom = edgeY + (viewport?.height || innerHeight) - 16
  let left = anchor.left + (anchor.width - tooltip.width) / 2
  let top = anchor.top - tooltip.height - 8

  if (props.position === 'bottom' || (props.position === 'top' && top < edgeY)) {
    top = anchor.bottom + 8
  }
  if (props.position === 'bottom' && top + tooltip.height > bottom) {
    top = anchor.top - tooltip.height - 8
  }
  if (props.position === 'left' || props.position === 'right') {
    top = anchor.top + (anchor.height - tooltip.height) / 2
    left = props.position === 'left' ? anchor.left - tooltip.width - 8 : anchor.right + 8
    if (left < edgeX) left = anchor.right + 8
    if (left + tooltip.width > right) left = anchor.left - tooltip.width - 8
  }

  style.value = {
    position: 'fixed',
    visibility: 'visible',
    left: `${Math.max(edgeX, Math.min(left, right - tooltip.width))}px`,
    top: `${Math.max(edgeY, Math.min(top, bottom - tooltip.height))}px`
  }
}

const schedulePosition = () => {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(updatePosition)
}

const show = (immediate = false) => {
  clearTimeout(timer)
  if (open.value) return
  timer = setTimeout(
    () => {
      teleportTarget.value = anchorRef.value?.closest<HTMLElement>('[data-overlay-root]') || 'body'
      style.value = { visibility: 'hidden' }
      open.value = true
    },
    immediate ? 0 : 200
  )
}

const hide = (force = false) => {
  clearTimeout(timer)
  if (force) open.value = false
  else if (!focused)
    timer = setTimeout(() => {
      open.value = false
    }, 100)
}

const keepOpen = () => clearTimeout(timer)

const handleFocusIn = (event: FocusEvent) => {
  focused = event.target instanceof HTMLElement && event.target.matches(':focus-visible')
  if (focused) show(true)
}

const handleFocusOut = (event: FocusEvent) => {
  if (event.relatedTarget instanceof Node && anchorRef.value?.contains(event.relatedTarget)) return
  focused = false
  hide()
}

const handleEscape = (event: KeyboardEvent) => {
  if (event.key === 'Escape') hide(true)
}

const cleanup = () => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', schedulePosition, true)
  window.removeEventListener('resize', schedulePosition)
  window.removeEventListener('transitionend', schedulePosition, true)
  window.visualViewport?.removeEventListener('resize', schedulePosition)
  window.visualViewport?.removeEventListener('scroll', schedulePosition)
  document.removeEventListener('keydown', handleEscape)
}

watch(open, async (visible) => {
  cleanup()
  if (!visible) return
  await nextTick()
  if (!open.value) return
  updatePosition()
  observer = new ResizeObserver(schedulePosition)
  if (anchorRef.value) observer.observe(anchorRef.value)
  if (tooltipRef.value) observer.observe(tooltipRef.value)
  window.addEventListener('scroll', schedulePosition, true)
  window.addEventListener('resize', schedulePosition)
  window.addEventListener('transitionend', schedulePosition, true)
  window.visualViewport?.addEventListener('resize', schedulePosition)
  window.visualViewport?.addEventListener('scroll', schedulePosition)
  document.addEventListener('keydown', handleEscape)
})

watch(() => [props.text, props.position], schedulePosition)
onScopeDispose(() => {
  clearTimeout(timer)
  cleanup()
})
</script>

<template>
  <span
    ref="anchorRef"
    class="inline-flex min-w-0"
    @pointerenter="show()"
    @pointerleave="hide()"
    @pointerdown="hide(true)"
    @focusin="handleFocusIn"
    @focusout="handleFocusOut"
  >
    <slot :tooltip-id="tooltipId" />
    <Teleport :to="teleportTarget">
      <Transition
        enter-active-class="transition-opacity duration-150"
        enter-from-class="opacity-0"
        leave-active-class="transition-opacity duration-100"
        leave-to-class="opacity-0"
      >
        <span
          v-if="open && text"
          :id="tooltipId"
          ref="tooltipRef"
          role="tooltip"
          :style="style"
          class="z-[80] w-max max-w-[min(16rem,calc(100vw-1rem))] rounded-lg bg-gray-900 px-3 py-2 text-center text-theme-xs font-medium leading-5 text-white shadow-tooltip dark:bg-gray-700 print:hidden"
          @pointerenter="keepOpen"
          @pointerleave="hide()"
        >
          {{ text }}
        </span>
      </Transition>
    </Teleport>
  </span>
</template>
