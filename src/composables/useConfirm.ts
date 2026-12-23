import { ref } from 'vue'

export interface ConfirmOptions {
  title?: string
  message: string
  confirmText?: string
  cancelText?: string
  variant?: 'primary' | 'danger'
}

const isOpen = ref(false)
const options = ref<ConfirmOptions>({
  title: 'Confirm Action',
  message: '',
  confirmText: 'Confirm',
  cancelText: 'Cancel',
  variant: 'primary'
})

let resolver: ((value: boolean) => void) | null = null

export function useConfirm() {
  const confirm = (opts: ConfirmOptions | string): Promise<boolean> => {
    resolver?.(false)
    resolver = null

    const normalized: ConfirmOptions = typeof opts === 'string' ? { message: opts } : opts
    options.value = {
      title: normalized.title || 'Confirm Action',
      message: normalized.message,
      confirmText: normalized.confirmText || 'Confirm',
      cancelText: normalized.cancelText || 'Cancel',
      variant: normalized.variant || 'primary'
    }
    isOpen.value = true

    return new Promise<boolean>((resolve) => {
      resolver = resolve
    })
  }

  const respond = (accepted: boolean) => {
    isOpen.value = false
    if (resolver) {
      resolver(accepted)
      resolver = null
    }
  }

  return {
    isOpen,
    options,
    confirm,
    respond
  }
}
