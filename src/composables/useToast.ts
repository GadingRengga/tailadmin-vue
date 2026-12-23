import { ref } from 'vue'

export type ToastVariant = 'success' | 'info' | 'warning' | 'danger'

export interface ToastItem {
  id: string
  title: string
  message?: string
  variant: ToastVariant
}

const toasts = ref<ToastItem[]>([])

export function useToast() {
  const addToast = (title: string, message?: string, variant: ToastVariant = 'info', duration = 4000) => {
    const id = Math.random().toString(36).slice(2, 9)
    toasts.value.push({ id, title, message, variant })
    if (duration > 0) {
      setTimeout(() => removeToast(id), duration)
    }
  }

  const removeToast = (id: string) => {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return {
    toasts,
    addToast,
    removeToast
  }
}
