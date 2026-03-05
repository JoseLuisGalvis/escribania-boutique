import SectionHeader from '@/components/ui/SectionHeader'
import TestimonialCard from '@/components/ui/TestimonialCard'
import { TESTIMONIALS } from '@/constants/content'

/**
 * TestimoniosSection — Corporate testimonial grid on dark background.
 */
function TestimoniosSection() {
  return (
    <section className="section section--dark" id="testimonios">
      <div className="container px-4 px-lg-5">

        <div className="row justify-content-center mb-5">
          <div className="col-12 col-lg-7 text-center">
            <SectionHeader
              eyebrow="Confianza Institucional"
              title="Testimonios de clientes corporativos"
              center
              light
            />
          </div>
        </div>

        <div className="row g-4 g-lg-5">
          {TESTIMONIALS.map((t, i) => (
            <div key={t.id} className="col-12 col-md-4">
              <TestimonialCard {...t} index={i} />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default TestimoniosSection
