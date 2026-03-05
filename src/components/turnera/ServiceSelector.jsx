import { ArrowRight } from 'lucide-react'
import { BOOKING_SERVICES } from '@/constants/content'
import styles from './Turnera.module.css'

/**
 * ServiceSelector — Step 1 of booking: select consultation type.
 *
 * @prop {string|null} selected     - Currently selected service id
 * @prop {Function}    onSelect     - Called with service id
 */
function ServiceSelector({ selected, onSelect }) {
  return (
    <div>
      <p className={styles.stepLabel}>
        <span className={styles.stepNumber}>01</span>
        Seleccione el servicio
      </p>

      <ul className="list-unstyled d-flex flex-column gap-2 mt-3">
        {BOOKING_SERVICES.map(({ id, label }) => {
          const isActive = selected === id
          return (
            <li key={id}>
              <button
                type="button"
                className={`${styles.serviceBtn} ${isActive ? styles.serviceBtnActive : ''}`}
                onClick={() => onSelect(id)}
                aria-pressed={isActive}
              >
                <span>{label}</span>
                <ArrowRight
                  size={16}
                  strokeWidth={2}
                  className={styles.serviceBtnArrow}
                />
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default ServiceSelector
