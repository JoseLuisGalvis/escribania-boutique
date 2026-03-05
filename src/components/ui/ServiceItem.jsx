/**
 * ServiceItem — Single service row with icon, title, description.
 * Used in the Services section list.
 */
function ServiceItem({ icon: Icon, title, description, index = 0 }) {
  return (
    <li
      className="d-flex align-items-start gap-3 gap-md-4 py-3 py-md-4 service-item"
      style={{ borderBottom: '1px solid var(--color-border)' }}
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
      <div className="icon-wrapper mt-1" style={{ flexShrink: 0 }}>
        <Icon size={20} strokeWidth={1.5} />
      </div>

      <div>
        <h4
          className="display-serif-md mb-2"
          style={{ fontSize: '1.35rem', color: 'var(--color-ink)' }}
        >
          {title}
        </h4>
        <p className="body-md mb-0" style={{ color: 'var(--color-ink-muted)' }}>
          {description}
        </p>
      </div>
    </li>
  )
}

export default ServiceItem
