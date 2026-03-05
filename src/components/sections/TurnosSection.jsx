import { Lock } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import Button from '@/components/ui/Button'
import ServiceSelector from '@/components/turnera/ServiceSelector'
import DatePicker from '@/components/turnera/DatePicker'
import TimePicker from '@/components/turnera/TimePicker'
import BookingConfirmation from '@/components/turnera/BookingConfirmation'
import { useBooking } from '@/hooks/useBooking'
import styles from './TurnosSection.module.css'

/**
 * TurnosSection — Appointment booking section.
 * Orchestrates the multi-step booking flow via useBooking hook.
 * Follows Demeter's Law: this section only knows about useBooking, not the internals.
 */
function TurnosSection() {
  const booking = useBooking()

  return (
    <section className="section section--cream" id="turnos">
      <div className="container px-4 px-lg-5">

        <div className="row justify-content-center mb-5">
          <div className="col-12 col-lg-7 text-center">
            <SectionHeader
              eyebrow="Agenda Exclusiva"
              title="Reserva de consulta privada"
              subtitle="Asegure su espacio para un asesoramiento sin interrupciones."
              center
            />
          </div>
        </div>

        {/* Booking panel */}
        <div className="row justify-content-center">
          <div className="col-12 col-xl-9">
            <div className={styles.panel}>

              {/* ── Left panel: dark, service + calendar ── */}
              <div className={styles.panelLeft}>
                <ServiceSelector
                  selected={booking.selectedService}
                  onSelect={booking.selectService}
                />

                <hr className={styles.panelDivider} />

                <DatePicker
                  days={booking.availableDays}
                  selected={booking.selectedDate}
                  onSelect={booking.selectDate}
                />
              </div>

              {/* ── Right panel: light, time + confirm ── */}
              <div className={styles.panelRight}>
                {booking.confirmed ? (
                  <BookingConfirmation
                    service={booking.selectedService}
                    date={booking.selectedDate}
                    time={booking.selectedTime}
                    onReset={booking.reset}
                  />
                ) : (
                  <>
                    <TimePicker
                      slots={booking.timeSlots}
                      selected={booking.selectedTime}
                      onSelect={booking.selectTime}
                    />

                    <div className={styles.confirmArea}>
                      <Button
                        fullWidth
                        size="lg"
                        variant="primary"
                        disabled={!booking.isReadyToConfirm}
                        loading={booking.loading}
                        onClick={booking.confirm}
                        className={styles.confirmBtn}
                      >
                        Confirmar Turno
                      </Button>

                      <p className={styles.privacyNote}>
                        <Lock size={11} strokeWidth={2} className="me-1" />
                        Su información se trata con absoluta reserva profesional.
                      </p>
                    </div>
                  </>
                )}
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default TurnosSection
