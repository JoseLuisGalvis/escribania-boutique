import styles from './Turnera.module.css'

/**
 * TimePicker — Step 3 of booking: select available time slot.
 *
 * @prop {string[]}    slots     - Array of time strings ('09:00', etc.)
 * @prop {string|null} selected  - Currently selected time
 * @prop {Function}    onSelect  - Called with time string
 */
function TimePicker({ slots, selected, onSelect }) {
  return (
    <div>
      <p className={styles.stepLabel}>
        <span className={styles.stepNumber}>03</span>
        Horario disponible
      </p>

      <div className={styles.timeGrid}>
        {slots.map((time) => {
          const isActive = selected === time
          return (
            <button
              key={time}
              type="button"
              className={`${styles.timeBtn} ${isActive ? styles.timeBtnActive : ''}`}
              onClick={() => onSelect(time)}
              aria-pressed={isActive}
            >
              {time}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default TimePicker
