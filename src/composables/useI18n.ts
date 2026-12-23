import { ref, computed } from 'vue'

export type Locale = 'en' | 'id'

const STORAGE_KEY = 'tailadmin-locale'

const messages: Record<Locale, Record<string, string>> = {
  en: {
    'nav.menu': 'Menu',
    'nav.workspace': 'Workspace',
    'nav.formsUi': 'Forms & UI Kit',
    'nav.others': 'Others',
    'nav.dashboard': 'Dashboard',
    'nav.projects': 'Projects',
    'nav.tables': 'Data Tables',
    'nav.kanban': 'Kanban Board',
    'nav.gantt': 'Gantt Chart',
    'nav.calendar': 'Calendar',
    'nav.forms': 'Form Elements',
    'nav.wizard': 'Form Wizard',
    'nav.components': 'UI Components',
    'nav.trial': 'Component gallery',
    'nav.settings': 'Profile & Settings',
    'nav.invoice': 'Invoice Preview',
    'nav.login': 'Sign In',
    'nav.register': 'Sign Up',
    'header.search': 'Search workspace…',
    'header.notifications': 'Notifications',
    'header.markAllRead': 'Mark all read',
    'header.signOut': 'Sign Out',
    'header.customizer': 'Theme Customizer',
    'dashboard.title': 'Workspace overview',
    'dashboard.subtitle': 'Track project delivery, upcoming deadlines, and your team’s progress.'
  },
  id: {
    'nav.menu': 'Menu Utama',
    'nav.workspace': 'Ruang Kerja',
    'nav.formsUi': 'Form & UI Kit',
    'nav.others': 'Lainnya',
    'nav.dashboard': 'Dasbor',
    'nav.projects': 'Modul Proyek',
    'nav.tables': 'Tabel Data',
    'nav.kanban': 'Papan Kanban',
    'nav.gantt': 'Gantt Chart',
    'nav.calendar': 'Kalender',
    'nav.forms': 'Elemen Form',
    'nav.wizard': 'Form Wizard',
    'nav.components': 'Komponen UI',
    'nav.trial': 'Galeri komponen',
    'nav.settings': 'Profil & Pengaturan',
    'nav.invoice': 'Pratinjau Invoice',
    'nav.login': 'Masuk',
    'nav.register': 'Daftar',
    'header.search': 'Cari halaman atau perintah...',
    'header.notifications': 'Notifikasi',
    'header.markAllRead': 'Tandai dibaca',
    'header.signOut': 'Keluar',
    'header.customizer': 'Kustomisasi Tema',
    'dashboard.title': 'Ringkasan workspace',
    'dashboard.subtitle': 'Pantau penyelesaian proyek, tenggat terdekat, dan progres tim.'
  }
}

function loadLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'id' || saved === 'en') return saved
  } catch {
    // ignore
  }
  return 'en'
}

const locale = ref<Locale>(loadLocale())

export function useI18n() {
  const setLocale = (next: Locale) => {
    locale.value = next
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore
    }
  }

  const toggleLocale = () => {
    setLocale(locale.value === 'en' ? 'id' : 'en')
  }

  const t = (key: string, fallback?: string): string => {
    return messages[locale.value][key] ?? fallback ?? key
  }

  return {
    locale: computed(() => locale.value),
    setLocale,
    toggleLocale,
    t
  }
}
