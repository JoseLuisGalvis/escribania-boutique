/**
 * StatBadge — Displays a key metric value + label.
 */
function StatBadge({ value, label, light = false, index = 0 }) {
  return (
    <div
      className="text-center"
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
      <p
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 600,
          color: 'var(--color-primary)',
          lineHeight: 1,
          marginBottom: '0.4rem',
        }}
      >
        {value}
      </p>
      <p
        style={{
          fontSize: '0.72rem',
          fontWeight: 700,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: light ? 'rgba(255,255,255,0.55)' : 'var(--color-ink-muted)',
        }}
      >
        {label}
      </p>
    </div>
  )
}

export default StatBadge
