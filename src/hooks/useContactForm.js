import { useState, useCallback } from 'react'

const INITIAL_STATE = {
  nombre:  '',
  email:   '',
  telefono: '',
  motivo:  'inmobiliario',
  mensaje: '',
}

const VALIDATORS = {
  nombre:   (v) => v.trim().length >= 2 ? null : 'Ingrese su nombre completo.',
  email:    (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : 'Ingrese un email válido.',
  telefono: (v) => v.trim().length >= 8 ? null : 'Ingrese un teléfono válido.',
  motivo:   ()  => null,
  mensaje:  (v) => v.trim().length >= 10 ? null : 'Ingrese un mensaje de al menos 10 caracteres.',
}

/**
 * useContactForm — Manages contact form state, validation, and submission.
 */
export function useContactForm() {
  const [fields,    setFields]    = useState(INITIAL_STATE)
  const [errors,    setErrors]    = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading,   setLoading]   = useState(false)

  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setFields((prev) => ({ ...prev, [name]: value }))
    // Clear error on change — Scout Rule: leave state cleaner than you found it
    setErrors((prev) => ({ ...prev, [name]: null }))
  }, [])

  const validate = useCallback(() => {
    const newErrors = {}
    Object.keys(VALIDATORS).forEach((key) => {
      const err = VALIDATORS[key](fields[key])
      if (err) newErrors[key] = err
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [fields])

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    // Simulate API — replace with real endpoint
    await new Promise((res) => setTimeout(res, 1400))
    setLoading(false)
    setSubmitted(true)
  }, [validate])

  const reset = useCallback(() => {
    setFields(INITIAL_STATE)
    setErrors({})
    setSubmitted(false)
  }, [])

  return { fields, errors, submitted, loading, handleChange, handleSubmit, reset }
}
