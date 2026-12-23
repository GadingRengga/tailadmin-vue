import { ref, onMounted } from 'vue'

export type AccentPreset = 'brand' | 'emerald' | 'violet' | 'rose' | 'amber'

type AccentTokens = Record<25 | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950, string>

export const ACCENT_PRESETS: Record<AccentPreset, { label: string; swatch: string; tokens: AccentTokens }> = {
  brand: {
    label: 'TailAdmin Blue',
    swatch: '#465fff',
    tokens: {
      25: '#f2f7ff',
      50: '#ecf3ff',
      100: '#dde9ff',
      200: '#c2d6ff',
      300: '#9cb9ff',
      400: '#7592ff',
      500: '#465fff',
      600: '#3641f5',
      700: '#2a31d8',
      800: '#252dae',
      900: '#262e89',
      950: '#161950'
    }
  },
  emerald: {
    label: 'Emerald',
    swatch: '#10b981',
    tokens: {
      25: '#f2fdf7',
      50: '#ecfdf5',
      100: '#d1fae5',
      200: '#a7f3d0',
      300: '#6ee7b7',
      400: '#34d399',
      500: '#10b981',
      600: '#047857',
      700: '#065f46',
      800: '#064e3b',
      900: '#033c2c',
      950: '#022c22'
    }
  },
  violet: {
    label: 'Violet',
    swatch: '#7c3aed',
    tokens: {
      25: '#faf7ff',
      50: '#f5f3ff',
      100: '#ede9fe',
      200: '#ddd6fe',
      300: '#c4b5fd',
      400: '#a78bfa',
      500: '#7c3aed',
      600: '#6d28d9',
      700: '#5b21b6',
      800: '#4c1d95',
      900: '#3b1677',
      950: '#2e1065'
    }
  },
  rose: {
    label: 'Rose',
    swatch: '#e11d48',
    tokens: {
      25: '#fff7f8',
      50: '#fff1f2',
      100: '#ffe4e6',
      200: '#fecdd3',
      300: '#fda4af',
      400: '#fb7185',
      500: '#e11d48',
      600: '#be123c',
      700: '#9f1239',
      800: '#881337',
      900: '#70112e',
      950: '#4c0519'
    }
  },
  amber: {
    label: 'Amber',
    swatch: '#d97706',
    tokens: {
      25: '#fffdf5',
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#d97706',
      600: '#b45309',
      700: '#92400e',
      800: '#78350f',
      900: '#652e0c',
      950: '#451a03'
    }
  }
}

const ACCENT_STORAGE_KEY = 'tailadmin-accent'

const isDark = ref(false)
const accent = ref<AccentPreset>('brand')

function applyAccentToDom(preset: AccentPreset) {
  const { tokens } = ACCENT_PRESETS[preset]
  const root = document.documentElement
  Object.entries(tokens).forEach(([level, color]) => {
    root.style.setProperty(`--color-brand-${level}`, color)
  })
}

export function useTheme() {
  const applyTheme = (dark: boolean) => {
    isDark.value = dark
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('tailadmin-theme', dark ? 'dark' : 'light')
    } catch {
      // The selected theme remains active for this session.
    }
  }

  const toggleTheme = () => {
    applyTheme(!isDark.value)
  }

  const setAccent = (next: AccentPreset) => {
    accent.value = next
    applyAccentToDom(next)
    try {
      localStorage.setItem(ACCENT_STORAGE_KEY, next)
    } catch {
      // ignore
    }
  }

  onMounted(() => {
    isDark.value = document.documentElement.classList.contains('dark')
    try {
      const saved = localStorage.getItem(ACCENT_STORAGE_KEY) as AccentPreset | null
      if (saved && Object.prototype.hasOwnProperty.call(ACCENT_PRESETS, saved)) {
        accent.value = saved
        applyAccentToDom(saved)
      }
    } catch {
      // ignore
    }
  })

  return {
    isDark,
    accent,
    toggleTheme,
    applyTheme,
    setAccent
  }
}
