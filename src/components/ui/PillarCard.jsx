/**
 * PillarCard — Authority / feature card with icon, title, description.
 * Reusable for Pillars section and any future feature grid.
 *
 * @prop {React.ElementType} icon
 * @prop {string} title
 * @prop {string} description
 * @prop {number} [index] - For AOS stagger
 */
function PillarCard({ icon: Icon, title, description, index = 0 }) {
  return (
    <div
      className="card-elevated group p-4 h-100"
      data-aos="fade-up"
      data-aos-delay={index * 120}
    >
      <div className="icon-wrapper mb-4">
        <Icon size={24} strokeWidth={1.5} />
      </div>

      <h3 className="display-serif-md mb-3" style={{ fontSize: '1.5rem' }}>
        {title}
      </h3>

      <p className="body-md" style={{ color: 'var(--color-ink-muted)' }}>
        {description}
      </p>
    </div>
  )
}

export default PillarCard
