/**
 * SectionHeader — Reusable eyebrow + title + optional subtitle block.
 * DRY: all sections use this instead of repeating markup.
 *
 * @prop {string}  eyebrow   - Small uppercase label above title
 * @prop {string}  title     - Main section heading
 * @prop {string}  [subtitle] - Optional paragraph below title
 * @prop {boolean} [light]   - Use light (white) color scheme
 * @prop {boolean} [center]  - Center-align text
 * @prop {string}  [className] - Extra classes
 * @prop {object}  [aosProps]  - AOS animation attributes
 */
function SectionHeader({
  eyebrow,
  title,
  subtitle,
  light = false,
  center = false,
  className = '',
  aosProps = {},
}) {
  return (
    <div
      className={`${center ? 'text-center' : ''} ${className}`}
      {...aosProps}
    >
      {eyebrow && (
        <p className="section-eyebrow">{eyebrow}</p>
      )}

      <h2 className={`section-title ${light ? 'section-title--light' : ''}`}>
        {title}
      </h2>

      <hr className={`divider-accent ${center ? 'divider-accent--center' : ''}`} />

      {subtitle && (
        <p className={`section-subtitle body-lg mt-3 ${light ? 'section-subtitle--light' : ''} ${center ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeader
