import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { BaseButton, BaseInput, BaseOtpInput, BaseTagInput } from '@/components/atoms'
import { BaseSelect, BaseTabs } from '@/components/molecules'
import { DataTable } from '@/components/organisms'
import { useForm, rules } from '@/composables/useForm'
import { useI18n } from '@/composables/useI18n'
import { useConfirm } from '@/composables/useConfirm'
import { toCsvString } from '@/utils/exportCsv'

describe('Atomic Components', () => {
  it('renders BaseButton label and disables when loading', () => {
    const wrapper = mount(BaseButton, {
      props: { loading: true },
      slots: { default: 'Save' }
    })
    expect(wrapper.text()).toContain('Save')
    expect((wrapper.find('button').element as HTMLButtonElement).disabled).toBe(true)
  })

  it('emits update:modelValue and displays error in BaseInput', async () => {
    const wrapper = mount(BaseInput, {
      props: { modelValue: '', label: 'Email', error: 'Invalid email' }
    })
    expect(wrapper.text()).toContain('Invalid email')
    await wrapper.find('input').setValue('test@example.com')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['test@example.com'])
  })

  it('adds and removes tags in BaseTagInput', async () => {
    const wrapper = mount(BaseTagInput, {
      props: { modelValue: ['Vue'] }
    })
    const input = wrapper.find('input')
    await input.setValue('TailAdmin')
    await input.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['Vue', 'TailAdmin']])
  })

  it('handles digit entry and complete event in BaseOtpInput', async () => {
    const wrapper = mount(BaseOtpInput, {
      props: { modelValue: '', length: 4 }
    })
    const inputs = wrapper.findAll('input')
    expect(inputs).toHaveLength(4)
    await inputs[0].setValue('1')
    await inputs[1].setValue('2')
    await inputs[2].setValue('3')
    await inputs[3].setValue('4')
    expect(wrapper.emitted('complete')?.[0]).toEqual(['1234'])
  })
})

describe('Molecules & Organisms', () => {
  it('switches tabs in BaseTabs via click and keyboard while skipping disabled tabs', async () => {
    const wrapper = mount(BaseTabs, {
      props: {
        modelValue: 'a',
        tabs: [
          { id: 'a', label: 'Tab A' },
          { id: 'disabled', label: 'Disabled', disabled: true },
          { id: 'b', label: 'Tab B', badge: 2 }
        ]
      }
    })
    const buttons = wrapper.findAll('button[role="tab"]')
    await buttons[0].trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b'])
    await buttons[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
  })

  it('opens dropdown and selects option in BaseSelect', async () => {
    const wrapper = mount(BaseSelect, {
      global: {
        stubs: {
          Teleport: true
        }
      },
      props: {
        modelValue: null,
        options: [
          { label: 'Admin', value: 'admin' },
          { label: 'Editor', value: 'editor' }
        ]
      }
    })
    await wrapper.find('button').trigger('click')
    const optionButtons = wrapper.findAll('button').filter((b) => b.text().includes('Editor'))
    await optionButtons[0].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['editor'])
  })

  it('filters rows in DataTable via search input', async () => {
    const wrapper = mount(DataTable, {
      props: {
        columns: [
          { key: 'name', label: 'Name', sortable: true },
          { key: 'role', label: 'Role' }
        ],
        rows: [
          { id: 1, name: 'Gading Pratama', role: 'Lead' },
          { id: 2, name: 'Alya Putri', role: 'Design' }
        ]
      }
    })
    await wrapper.find('input[placeholder="Filter records..."]').setValue('Alya')
    expect(wrapper.text()).toContain('Alya Putri')
    expect(wrapper.text()).not.toContain('Gading Pratama')
  })
})

describe('Composables & Utilities', () => {
  it('validates form schema with useForm', () => {
    const { values, errors, validate } = useForm(
      { email: 'bad', password: '123', confirm: '456' },
      {
        email: [rules.required(), rules.email()],
        password: [rules.minLength(6)],
        confirm: [rules.matchField('password', 'Mismatch')]
      }
    )

    expect(validate()).toBe(false)
    expect(errors.email).toBeTruthy()
    expect(errors.password).toBeTruthy()
    expect(errors.confirm).toBe('Mismatch')

    values.email = 'gading@tailadmin.dev'
    values.password = 'secret123'
    values.confirm = 'secret123'
    expect(validate()).toBe(true)
  })

  it('resolves Promise in useConfirm when responded', async () => {
    const { confirm, respond } = useConfirm()
    const promise = confirm({ title: 'Delete?', message: 'Are you sure?' })
    respond(true)
    await expect(promise).resolves.toBe(true)
  })

  it('switches locale between EN and ID in useI18n', () => {
    const { setLocale, t } = useI18n()
    setLocale('en')
    expect(t('nav.dashboard')).toBe('Dashboard')
    setLocale('id')
    expect(t('nav.dashboard')).toBe('Dasbor')
    setLocale('en')
  })

  it('generates properly escaped CSV strings', () => {
    const csv = toCsvString(
      [
        { key: 'name', label: 'Name' },
        { key: 'note', label: 'Note' }
      ],
      [{ name: 'Gading', note: 'Hello, "World"' }]
    )
    expect(csv).toBe('Name,Note\nGading,"Hello, ""World"""')
  })
})
