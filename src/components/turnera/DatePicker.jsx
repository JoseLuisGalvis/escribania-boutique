import styles from './Turnera.module.css'

/**
 * DatePicker — Step 2 of booking: pick from next available weekdays.
 *
 * @prop {Array}       days       - Array of { id, label, num } objects
 * @prop {string|null} selected   - Currently selected date id
 * @prop {Function}    onSelect   - Called with date id
 */
function DatePicker({ days, selected, onSelect }) {
  return (
    <div>
      <p className={styles.stepLabel}>
        <span className={styles.stepNumber}>02</span>
        Fecha disponible
      </p>

      <div className={styles.dayGrid}>
        {days.map(({ id, label, num }) => {
          const isActive = selected === id
          return (
            <button
              key={id}
              type="button"
              className={`${styles.dayBtn} ${isActive ? styles.dayBtnActive : ''}`}
              onClick={() => onSelect(id)}
              aria-pressed={isActive}
              aria-label={`${label} ${num}`}
            >
              <span className={styles.dayLabel}>{label}</span>
              <span className={styles.dayNum}>{num}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default DatePicker
