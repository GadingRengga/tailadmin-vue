import {
  computed,
  ref,
  nextTick,
  onMounted,
  onScopeDispose,
  toValue,
  watch,
  type MaybeRefOrGetter,
  type Ref
} from 'vue'

const scrollOwners = new Set<symbol>()
let previousOverflow = ''
const overlays: symbol[] = []
let overlayLayer = 50

export function useBodyScrollLock(open: MaybeRefOrGetter<boolean>) {
  const owner = Symbol('scroll-lock')

  const release = () => {
    if (!scrollOwners.delete(owner)) return
    if (scrollOwners.size === 0) document.body.style.overflow = previousOverflow
  }

  onMounted(() => {
    watch(
      () => toValue(open),
      (locked) => {
        if (!locked) {
          release()
          return
        }
        if (scrollOwners.has(owner)) return
        if (scrollOwners.size === 0) previousOverflow = document.body.style.overflow
        scrollOwners.add(owner)
        document.body.style.overflow = 'hidden'
      },
      { immediate: true, flush: 'sync' }
    )
  })

  onScopeDispose(release)
}

export function useOverlay(
  open: MaybeRefOrGetter<boolean>,
  root: Ref<HTMLElement | null>,
  close: () => void
) {
  const owner = Symbol('overlay')
  let revision = 0
  let previousFocus: HTMLElement | null = null
  const layer = ref(50)
  const isTop = () => overlays[overlays.length - 1] === owner
  const focusable = () =>
    Array.from(
      root.value?.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [contenteditable="true"], [tabindex]:not([tabindex="-1"])'
      ) || []
    ).filter((el) => el.tabIndex >= 0 && el.getClientRects().length > 0 && !el.closest('[inert]'))

  const focusFirst = () => {
    const target = focusable()[0] || root.value?.querySelector<HTMLElement>('[role="dialog"]') || root.value
    target?.focus({ preventScroll: true })
  }

  const handleFocus = (event: FocusEvent) => {
    if (isTop() && root.value && !root.value.contains(event.target as Node)) focusFirst()
  }

  const handleKeydown = (event: KeyboardEvent) => {
    if (!isTop() || event.defaultPrevented) return
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopImmediatePropagation()
      close()
    } else if (event.key === 'Tab') {
      const elements = focusable()
      const first = elements[0]
      const last = elements[elements.length - 1]
      if (!first) {
        event.preventDefault()
        focusFirst()
        return
      }
      if (
        event.shiftKey && (document.activeElement === first || document.activeElement === root.value)
      ) {
        event.preventDefault()
        ;(last || root.value)?.focus()
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || document.activeElement === root.value)
      ) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  const release = () => {
    const index = overlays.indexOf(owner)
    if (index < 0) return
    const restore = isTop()
    overlays.splice(index, 1)
    if (!overlays.length) overlayLayer = 50
    document.removeEventListener('focusin', handleFocus)
    window.removeEventListener('keydown', handleKeydown)
    if (restore && previousFocus?.isConnected) previousFocus.focus({ preventScroll: true })
  }

  useBodyScrollLock(open)

  onMounted(() => {
    watch(
      () => toValue(open),
      async (visible) => {
        const currentRevision = ++revision
        if (!visible) {
          release()
          return
        }
        if (overlays.includes(owner)) return
        previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
        layer.value = ++overlayLayer
        overlays.push(owner)
        await nextTick()
        if (currentRevision !== revision || !toValue(open) || !overlays.includes(owner)) return
        document.addEventListener('focusin', handleFocus)
        window.addEventListener('keydown', handleKeydown)
        if (isTop()) focusFirst()
      },
      { immediate: true, flush: 'post' }
    )
  })

  onScopeDispose(() => {
    revision++
    release()
  })

  return {
    overlayStyle: computed(() => ({ zIndex: toValue(open) ? layer.value : undefined })),
    isTopOverlay: isTop
  }
}
