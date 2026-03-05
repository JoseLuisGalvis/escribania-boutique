import { useState, useCallback, useMemo } from 'react'
import { TIME_SLOTS } from '@/constants/content'

/**
 * useBooking — Encapsulates all booking/turnera state logic.
 * Follows Single Responsibility: UI components stay dumb, logic lives here.
 *
 * @returns booking state and handlers
 */
export function useBooking() {
  const [selectedService, setSelectedService]   = useState(null)
  const [selectedDate,    setSelectedDate]       = useState(null)
  const [selectedTime,    setSelectedTime]       = useState(null)
  const [confirmed,       setConfirmed]          = useState(false)
  const [loading,         setLoading]            = useState(false)

  // Generate the next 7 calendar days dynamically
  const availableDays = useMemo(() => {
    const days = []
    const today = new Date()
    const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
    let count = 0
    let offset = 1
    while (count < 5) {
      const d = new Date(today)
      d.setDate(today.getDate() + offset)
      if (d.getDay() !== 0 && d.getDay() !== 6) {
        days.push({
          id:    d.toISOString().split('T')[0],
          label: dayNames[d.getDay()],
          num:   d.getDate(),
        })
        count++
      }
      offset++
    }
    return days
  }, [])

  const selectService = useCallback((id)   => { setSelectedService(id); setSelectedTime(null) }, [])
  const selectDate    = useCallback((id)   => { setSelectedDate(id);    setSelectedTime(null) }, [])
  const selectTime    = useCallback((time) => setSelectedTime(time), [])

  const isReadyToConfirm = selectedService && selectedDate && selectedTime

  const confirm = useCallback(async () => {
    if (!isReadyToConfirm) return
    setLoading(true)
    // Simulate async API call — replace with real endpoint
    await new Promise((res) => setTimeout(res, 1200))
    setLoading(false)
    setConfirmed(true)
  }, [isReadyToConfirm])

  const reset = useCallback(() => {
    setSelectedService(null)
    setSelectedDate(null)
    setSelectedTime(null)
    setConfirmed(false)
  }, [])

  return {
    availableDays,
    timeSlots: TIME_SLOTS,
    selectedService,
    selectedDate,
    selectedTime,
    confirmed,
    loading,
    isReadyToConfirm,
    selectService,
    selectDate,
    selectTime,
    confirm,
    reset,
  }
}
