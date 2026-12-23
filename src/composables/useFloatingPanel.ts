import {
  nextTick,
  onMounted,
  onScopeDispose,
  ref,
  toValue,
  useId,
  watch,
  type ComponentPublicInstance,
  type CSSProperties,
  type MaybeRefOrGetter,
  type Ref
} from 'vue'

const panels: symbol[] = []

export function useFloatingPanel(
  open: Ref<boolean>,
  anchor: Ref<HTMLElement | null>,
  options: {
    align?: MaybeRefOrGetter<'left' | 'right'>
    position?: MaybeRefOrGetter<'top' | 'bottom'>
    matchWidth?: boolean
    focus?: boolean
    returnFocus?: () => HTMLElement | null
  } = {}
) {
  const owner = Symbol('floating-panel')
  const panelId = useId()
  const panelRef = ref<HTMLElement | null>(null)
  const setPanelRef = (el: Element | ComponentPublicInstance | null) => {
    panelRef.value = el instanceof HTMLElement ? el : null
  }
  const teleportTarget = ref<HTMLElement | string>('body')
  const panelStyle = ref<CSSProperties>({ position: 'fixed', visibility: 'hidden' })
  let observer: ResizeObserver | null = null
  let frame = 0
  let revision = 0

  const trigger = () =>
    anchor.value?.matches('button, [tabindex]')
      ? anchor.value
      : anchor.value?.querySelector<HTMLElement>('button, [tabindex]')

  const close = (restoreFocus = false) => {
    open.value = false
    if (restoreFocus) (options.returnFocus?.() || trigger())?.focus({ preventScroll: true })
  }

  const updatePosition = () => {
    const reference = anchor.value
    const panel = panelRef.value
    if (!reference || !panel || !open.value) return
    const rect = reference.getBoundingClientRect()
    const viewport = window.visualViewport
    const leftEdge = (viewport?.offsetLeft || 0) + 8
    const topEdge = (viewport?.offsetTop || 0) + 8
    const rightEdge = leftEdge + (viewport?.width || window.innerWidth) - 16
    const bottomEdge = topEdge + (viewport?.height || window.innerHeight) - 16
    const below = Math.max(0, bottomEdge - rect.bottom - 6)
    const above = Math.max(0, rect.top - topEdge - 6)
    const height = panel.scrollHeight
    const preferTop = toValue(options.position) === 'top'
    const placeTop = preferTop ? above >= height || above > below : below < height && above > below
    const maxHeight = placeTop ? above : below
    const width = Math.min(options.matchWidth ? rect.width : panel.offsetWidth, rightEdge - leftEdge)
    const desiredLeft = toValue(options.align) === 'right' ? rect.right - width : rect.left
    const desiredTop = placeTop ? rect.top - Math.min(height, maxHeight) - 6 : rect.bottom + 6

    panelStyle.value = {
      position: 'fixed',
      visibility: 'visible',
      left: `${Math.max(leftEdge, Math.min(desiredLeft, rightEdge - width))}px`,
      top: `${Math.max(topEdge, Math.min(bottomEdge, desiredTop))}px`,
      width: options.matchWidth ? `${width}px` : undefined,
      maxWidth: `${Math.max(0, rightEdge - leftEdge)}px`,
      maxHeight: `${maxHeight}px`,
      overflowY: 'auto',
      zIndex: 60
    }
  }

  const schedulePosition = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(updatePosition)
  }

  const contains = (target: EventTarget | null) =>
    target instanceof Node && (anchor.value?.contains(target) || panelRef.value?.contains(target))

  const onPointerdown = (event: PointerEvent) => {
    if (panels[panels.length - 1] === owner && !contains(event.target)) close()
  }

  const onFocus = (event: FocusEvent) => {
    if (panels[panels.length - 1] === owner && !contains(event.target)) close()
  }

  const onKeydown = (event: KeyboardEvent) => {
    if (panels[panels.length - 1] !== owner) return
    if (event.key === 'Tab') {
      const elements = Array.from(
        panelRef.value?.querySelectorAll<HTMLElement>(
          'a[href], input:not(:disabled), button:not(:disabled), [tabindex="0"]'
        ) || []
      ).filter((element) => element.tabIndex >= 0 && element.getClientRects().length > 0)
      const edge = event.shiftKey ? elements[0] : elements[elements.length - 1]
      if (!elements.length || document.activeElement === edge) close(true)
      return
    }
    if (event.key !== 'Escape') return
    event.preventDefault()
    event.stopImmediatePropagation()
    close(true)
  }

  const cleanup = () => {
    const index = panels.indexOf(owner)
    if (index >= 0) panels.splice(index, 1)
    observer?.disconnect()
    observer = null
    cancelAnimationFrame(frame)
    document.removeEventListener('pointerdown', onPointerdown)
    document.removeEventListener('focusin', onFocus)
    document.removeEventListener('keydown', onKeydown)
    window.removeEventListener('scroll', schedulePosition, true)
    window.removeEventListener('resize', schedulePosition)
    window.visualViewport?.removeEventListener('resize', schedulePosition)
    window.visualViewport?.removeEventListener('scroll', schedulePosition)
  }

  onMounted(() => {
    watch(
      open,
      async (visible) => {
        const currentRevision = ++revision
        cleanup()
        if (!visible) return
        panelStyle.value = { position: 'fixed', visibility: 'hidden' }
        teleportTarget.value = anchor.value?.closest<HTMLElement>('[data-overlay-root]') || 'body'
        panels.push(owner)
        await nextTick()
        if (!open.value || currentRevision !== revision) return
        updatePosition()
        if (typeof ResizeObserver !== 'undefined') {
          observer = new ResizeObserver(schedulePosition)
          if (anchor.value) observer.observe(anchor.value)
          if (panelRef.value) observer.observe(panelRef.value)
        }
        document.addEventListener('pointerdown', onPointerdown)
        document.addEventListener('focusin', onFocus)
        document.addEventListener('keydown', onKeydown)
        window.addEventListener('scroll', schedulePosition, true)
        window.addEventListener('resize', schedulePosition)
        window.visualViewport?.addEventListener('resize', schedulePosition)
        window.visualViewport?.addEventListener('scroll', schedulePosition)
        if (options.focus !== false) {
          await nextTick()
          if (open.value && currentRevision === revision) {
            const focusTarget = panelRef.value?.querySelector<HTMLElement>(
              '[autofocus], input:not(:disabled), button:not(:disabled), [tabindex="0"]'
            ) || panelRef.value
            focusTarget?.focus({ preventScroll: true })
          }
        }
      },
      { immediate: true, flush: 'post' }
    )
  })

  onScopeDispose(() => {
    revision++
    cleanup()
  })

  return { panelId, panelRef, setPanelRef, panelStyle, teleportTarget, close }
}
