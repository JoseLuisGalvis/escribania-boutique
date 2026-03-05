import { CheckCircle2, CalendarDays, Clock, RefreshCw } from 'lucide-react'
import { BOOKING_SERVICES } from '@/constants/content'
import Button from '@/components/ui/Button'
import styles from './Turnera.module.css'

/**
 * BookingConfirmation — Success screen shown after confirming a turn.
 *
 * @prop {string}   service  - Service id
 * @prop {string}   date     - Date id (ISO string)
 * @prop {string}   time     - Time string
 * @prop {Function} onReset  - Resets the booking flow
 */
function BookingConfirmation({ service, date, time, onReset }) {
  const serviceLabel = BOOKING_SERVICES.find((s) => s.id === service)?.label ?? service
  const formattedDate = date
    ? new Date(date + 'T12:00:00').toLocaleDateString('es-AR', {
        weekday: 'long',
        day:     'numeric',
        month:   'long',
      })
    : ''

  return (
    <div className={styles.confirmationPanel} data-aos="scale-in">
      <CheckCircle2
        size={52}
        strokeWidth={1.5}
        style={{ color: 'var(--color-primary)', marginBottom: '1.25rem' }}
      />

      <h3 className={styles.confirmationTitle}>
        ¡Turno confirmado!
      </h3>

      <p className={styles.confirmationSubtitle}>
        Le enviaremos un recordatorio por email 24 horas antes de su cita.
      </p>

      <dl className={styles.confirmationDetails} style={{ width: '100%', maxWidth: '100%' }}>
        <div className={styles.confirmationRow}>
          <dt>Servicio</dt>
          <dd>{serviceLabel}</dd>
        </div>
        <div className={styles.confirmationRow}>
          <dt>
            <CalendarDays size={14} strokeWidth={1.5} />
            Fecha
          </dt>
          <dd style={{ textTransform: 'capitalize' }}>{formattedDate}</dd>
        </div>
        <div className={styles.confirmationRow}>
          <dt>
            <Clock size={14} strokeWidth={1.5} />
            Hora
          </dt>
          <dd>{time} hs.</dd>
        </div>
      </dl>

      <Button
        variant="outline"
        size="sm"
        onClick={onReset}
        className="mt-3"
      >
        <RefreshCw size={14} className="me-2" strokeWidth={2} />
        Reservar otro turno
      </Button>
    </div>
  )
}

export default BookingConfirmation
