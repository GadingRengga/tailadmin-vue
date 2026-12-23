import { reactive, ref } from 'vue'

export type ValidatorFn<T> = (value: any, values: T) => string | null

export type ValidationSchema<T extends Record<string, any>> = {
  [K in keyof T]?: ValidatorFn<T>[]
}

export const rules = {
  required:
    (message = 'This field is required'): ValidatorFn<any> =>
    (val) => {
      if (val === null || val === undefined || String(val).trim() === '') return message
      return null
    },
  email:
    (message = 'Please enter a valid email address'): ValidatorFn<any> =>
    (val) => {
      if (!val) return null
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val)) ? null : message
    },
  minLength:
    (min: number, message?: string): ValidatorFn<any> =>
    (val) => {
      if (!val) return null
      return String(val).length >= min ? null : message || `Must be at least ${min} characters`
    },
  matchField:
    <T extends Record<string, any>>(field: keyof T, message = 'Fields do not match'): ValidatorFn<T> =>
    (val, values) => {
      return val === values[field] ? null : message
    }
}

export function useForm<T extends Record<string, any>>(initialValues: T, schema: ValidationSchema<T> = {}) {
  const values = reactive({ ...initialValues }) as T
  const errors = reactive({}) as Partial<Record<keyof T, string>>
  const isSubmitting = ref(false)

  const validateField = <K extends keyof T>(field: K): boolean => {
    const fieldRules = schema[field]
    if (!fieldRules) {
      errors[field] = ''
      return true
    }

    for (const rule of fieldRules) {
      const err = rule(values[field], values)
      if (err) {
        errors[field] = err
        return false
      }
    }

    errors[field] = ''
    return true
  }

  const validate = (): boolean => {
    let valid = true
    ;(Object.keys(schema) as (keyof T)[]).forEach((field) => {
      if (!validateField(field)) valid = false
    })
    return valid
  }

  const reset = () => {
    Object.assign(values, initialValues)
    ;(Object.keys(errors) as (keyof T)[]).forEach((k) => {
      errors[k] = ''
    })
  }

  return {
    values,
    errors,
    isSubmitting,
    validateField,
    validate,
    reset
  }
}
