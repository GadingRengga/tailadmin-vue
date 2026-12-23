import { ref, computed } from 'vue'

export interface AuthUser {
  name: string
  email: string
  role: string
}

const STORAGE_KEY = 'tailadmin-auth-user'

const defaultDemoUser: AuthUser = {
  name: 'Gading Pratama',
  email: 'gading@tailadmin.dev',
  role: 'Product Lead'
}

function loadUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === 'null') return null
    if (raw) {
      const saved: unknown = JSON.parse(raw)
      if (
        saved
        && typeof saved === 'object'
        && 'name' in saved
        && typeof saved.name === 'string'
        && 'email' in saved
        && typeof saved.email === 'string'
        && 'role' in saved
        && typeof saved.role === 'string'
      ) {
        return { name: saved.name, email: saved.email, role: saved.role }
      }
    }
  } catch {
    // ignore storage errors
  }
  return defaultDemoUser
}

const user = ref<AuthUser | null>(loadUser())

export function useAuth() {
  const isAuthenticated = computed(() => user.value !== null)

  const login = (email: string, name?: string) => {
    const nextUser: AuthUser = {
      name: name || email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      role: 'Product Lead'
    }
    user.value = nextUser
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser))
    } catch {
      // Keep the demo session in memory when storage is unavailable.
    }
  }

  const logout = () => {
    user.value = null
    try {
      localStorage.setItem(STORAGE_KEY, 'null')
    } catch {
      // The in-memory session is already cleared.
    }
  }

  return {
    user,
    isAuthenticated,
    login,
    logout
  }
}
