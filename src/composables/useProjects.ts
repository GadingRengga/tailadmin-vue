import { ref } from 'vue'
import type { AvatarMember, TimelineItem } from '@/components/molecules'

export type ProjectStatus = 'Active' | 'In Review' | 'Completed' | 'On Hold'
export type ProjectPriority = 'High' | 'Medium' | 'Low'

export interface ProjectItem {
  id: string
  code: string
  name: string
  client: string
  category: string
  status: ProjectStatus
  priority: ProjectPriority
  visibility: 'public' | 'internal' | 'private'
  budget: number
  progress: number
  startDate: string
  dueDate: string
  kickoffTime: string
  tags: string[]
  descriptionHtml: string
  slackAlerts: boolean
  team: AvatarMember[]
  timeline: TimelineItem[]
}

const initialProjects: ProjectItem[] = [
  {
    id: 'prj-101',
    code: 'PRJ-2026-01',
    name: 'Enterprise ERP Modernization',
    client: 'PT Nusantara Logistik',
    category: 'Web Platform',
    status: 'Active',
    priority: 'High',
    visibility: 'internal',
    budget: 48500,
    progress: 72,
    startDate: '2026-10-05',
    dueDate: '2026-12-20',
    kickoffTime: '09:30',
    tags: ['Vue 3', 'TailAdmin', 'ERP'],
    descriptionHtml:
      '<p>Full frontend modernization of the legacy logistics ERP using <strong>Atomic Design</strong> and Vue 3.</p><ul><li>Real-time shipment dashboard</li><li>Multi-warehouse inventory tables</li><li>Automated invoice generation</li></ul>',
    slackAlerts: true,
    team: [
      { name: 'Gading Pratama' },
      { name: 'Alya Putri', color: 'bg-emerald-500 text-white' },
      { name: 'Rizky Akbar', color: 'bg-violet-500 text-white' },
      { name: 'Nadia Kusuma', color: 'bg-amber-500 text-white' }
    ],
    timeline: [
      { id: 1, title: 'Sprint 4 UI Review Approved', description: 'Client signed off on inventory DataTable & filters.', time: '2 hours ago', badge: 'Milestone', variant: 'success' },
      { id: 2, title: 'Design Tokens Synced', description: 'Migrated all components to TailAdmin v2 gray palette.', time: '2 days ago', badge: 'Design', variant: 'primary' },
      { id: 3, title: 'Project Kickoff', description: 'Initial scope & timeline finalized with stakeholders.', time: 'Oct 05, 2026', badge: 'Start', variant: 'neutral' }
    ]
  },
  {
    id: 'prj-102',
    code: 'PRJ-2026-02',
    name: 'Omnichannel Retail Portal',
    client: 'Saka Jiwa Retail',
    category: 'E-Commerce',
    status: 'In Review',
    priority: 'High',
    visibility: 'public',
    budget: 32000,
    progress: 90,
    startDate: '2026-09-12',
    dueDate: '2026-11-30',
    kickoffTime: '10:00',
    tags: ['POS', 'Checkout', 'Analytics'],
    descriptionHtml: '<p>Unified merchant dashboard for online orders, store pickup, and loyalty analytics.</p>',
    slackAlerts: true,
    team: [
      { name: 'Alya Putri', color: 'bg-emerald-500 text-white' },
      { name: 'Budi Santoso', color: 'bg-rose-500 text-white' }
    ],
    timeline: [
      { id: 1, title: 'UAT Staging Deployed', description: 'Ready for final QA verification.', time: 'Yesterday', badge: 'Review', variant: 'warning' }
    ]
  },
  {
    id: 'prj-103',
    code: 'PRJ-2026-03',
    name: 'HRIS & Payroll Self-Service',
    client: 'FinTech Mandiri Group',
    category: 'SaaS Product',
    status: 'Active',
    priority: 'Medium',
    visibility: 'private',
    budget: 27400,
    progress: 48,
    startDate: '2026-11-01',
    dueDate: '2027-01-15',
    kickoffTime: '14:00',
    tags: ['HRIS', 'Payroll', 'Security'],
    descriptionHtml: '<p>Employee onboarding wizard, leave calendar, and automated payslip portal.</p>',
    slackAlerts: false,
    team: [
      { name: 'Gading Pratama' },
      { name: 'Nadia Kusuma', color: 'bg-amber-500 text-white' },
      { name: 'Citra Dewi', color: 'bg-sky-500 text-white' }
    ],
    timeline: [
      { id: 1, title: 'Onboarding Form Wizard Built', description: '4-step employee registration flow complete.', time: '3 days ago', badge: 'Dev', variant: 'primary' }
    ]
  },
  {
    id: 'prj-104',
    code: 'PRJ-2026-04',
    name: 'Digital Wedding SaaS v3',
    client: 'Weeding Invit Studio',
    category: 'SaaS Product',
    status: 'Completed',
    priority: 'Low',
    visibility: 'public',
    budget: 18900,
    progress: 100,
    startDate: '2026-08-01',
    dueDate: '2026-10-28',
    kickoffTime: '11:00',
    tags: ['Templates', 'Media', 'RSVP'],
    descriptionHtml: '<p>Template builder, guest RSVP management, and digital gift tracking.</p>',
    slackAlerts: true,
    team: [
      { name: 'Rizky Akbar', color: 'bg-violet-500 text-white' },
      { name: 'Sari Wulandari', color: 'bg-indigo-500 text-white' }
    ],
    timeline: [
      { id: 1, title: 'Production Launch', description: 'Successfully deployed to 100% of users.', time: 'Oct 28, 2026', badge: 'Done', variant: 'success' }
    ]
  },
  {
    id: 'prj-105',
    code: 'PRJ-2026-05',
    name: 'Healthcare Appointment Hub',
    client: 'Klinik Sehat Prima',
    category: 'Web Platform',
    status: 'On Hold',
    priority: 'Medium',
    visibility: 'private',
    budget: 22000,
    progress: 25,
    startDate: '2026-11-10',
    dueDate: '2027-02-01',
    kickoffTime: '09:00',
    tags: ['Calendar', 'Clinic', 'Booking'],
    descriptionHtml: '<p>Doctor schedule calendar, patient intake forms, and billing invoice module.</p>',
    slackAlerts: false,
    team: [{ name: 'Gading Pratama' }, { name: 'Dimas Pratama', color: 'bg-teal-500 text-white' }],
    timeline: [
      { id: 1, title: 'Paused Pending Compliance Review', description: 'Waiting on clinic data retention sign-off.', time: '5 days ago', badge: 'Hold', variant: 'warning' }
    ]
  }
]

const projects = ref<ProjectItem[]>(initialProjects)
let projectSequence = initialProjects.length

export function useProjects() {
  const getById = (id: string) => projects.value.find((p) => p.id === id)

  const createProject = (payload: Omit<ProjectItem, 'id' | 'code' | 'timeline' | 'team'>) => {
    const nextNum = ++projectSequence
    const created: ProjectItem = {
      ...payload,
      id: `prj-created-${nextNum}`,
      code: `PRJ-${new Date().getFullYear()}-${String(nextNum).padStart(2, '0')}`,
      team: [
        { name: 'Gading Pratama' },
        { name: 'Alya Putri', color: 'bg-emerald-500 text-white' }
      ],
      timeline: [
        {
          id: Date.now(),
          title: 'Project Created',
          description: `Initialized ${payload.name} for ${payload.client}.`,
          time: 'Just now',
          badge: 'Created',
          variant: 'success'
        }
      ]
    }
    projects.value = [created, ...projects.value]
    return created
  }

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    projects.value = projects.value.map((p) => (p.id === id ? { ...p, ...patch } : p))
  }

  const addTimelineNote = (id: string, title: string, description: string) => {
    const target = getById(id)
    if (!target) return
    target.timeline = [
      {
        id: Date.now(),
        title,
        description,
        time: 'Just now',
        badge: 'Note',
        variant: 'primary'
      },
      ...target.timeline
    ]
  }

  const deleteProject = (id: string) => {
    projects.value = projects.value.filter((p) => p.id !== id)
  }

  const deleteMany = (ids: (string | number)[]) => {
    const set = new Set(ids.map(String))
    projects.value = projects.value.filter((p) => !set.has(p.id))
  }

  return {
    projects,
    getById,
    createProject,
    updateProject,
    addTimelineNote,
    deleteProject,
    deleteMany
  }
}
