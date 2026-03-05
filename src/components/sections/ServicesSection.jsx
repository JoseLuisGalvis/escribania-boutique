import SectionHeader from '@/components/ui/SectionHeader'
import ServiceItem from '@/components/ui/ServiceItem'
import { SERVICES } from '@/constants/content'

/**
 * ServicesSection — Specialized notarial services with image + list layout.
 */
function ServicesSection() {
  return (
    <section className="section section--white" id="servicios">
      <div className="container px-4 px-lg-5">
        <div className="row align-items-center g-5">

          {/* Image column */}
          <div className="col-12 col-lg-5" data-aos="fade-right">
            <div style={{ position: 'relative' }}>
              <img
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800"
                alt="Pluma estilográfica sobre documentos notariales"
                style={{
                  width: '100%',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-lg)',
                  borderBottom: '4px solid var(--color-primary)',
                  aspectRatio: '4/5',
                  objectFit: 'cover',
                }}
              />
              {/* Floating quote badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '-1.5rem',
                  right: '-1rem',
                  background: 'var(--color-navy)',
                  color: 'var(--color-white)',
                  padding: '1.25rem 1.5rem',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-lg)',
                  maxWidth: '240px',
                  display: 'none',
                }}
                className="d-md-block"
              >
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontSize: '0.95rem',
                    color: 'var(--color-primary)',
                    margin: 0,
                  }}
                >
                  "La excelencia no es un acto, es un hábito."
                </p>
              </div>
            </div>
          </div>

          {/* Services list column */}
          <div className="col-12 col-lg-7" data-aos="fade-up">
            <SectionHeader
              eyebrow="Servicios Especializados"
              title="Soluciones notariales de alta complejidad"
              className="mb-4"
            />

            <ul className="list-unstyled mt-4">
              {SERVICES.map((service, i) => (
                <ServiceItem key={service.id} {...service} index={i} />
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ServicesSection
