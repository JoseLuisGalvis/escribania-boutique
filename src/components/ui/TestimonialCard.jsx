import { Quote } from 'lucide-react'

/**
 * TestimonialCard — Corporate testimonial with quote, author, role.
 */
function TestimonialCard({ quote, author, role, company, index = 0 }) {
  return (
    <div
      className="d-flex flex-column h-100 px-3 px-md-4 py-4"
      style={{ borderLeft: '2px solid rgba(200,136,42,0.35)' }}
      data-aos="fade-up"
      data-aos-delay={index * 130}
    >
      <Quote
        size={28}
        strokeWidth={1}
        style={{ color: 'rgba(200,136,42,0.45)', marginBottom: '1.25rem' }}
      />

      <blockquote
        className="italic-serif body-lg flex-grow-1 mb-4"
        style={{ color: 'rgba(255,255,255,0.80)' }}
      >
        "{quote}"
      </blockquote>

      <div>
        <p
          className="mb-1"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.05rem',
            fontWeight: 600,
            color: 'var(--color-white)',
          }}
        >
          {author}
        </p>
        <p
          style={{
            fontSize: '0.7rem',
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--color-primary)',
          }}
        >
          {role} · {company}
        </p>
      </div>
    </div>
  )
}

export default TestimonialCard
