import SectionHeader from '@/components/ui/SectionHeader'
import PillarCard from '@/components/ui/PillarCard'
import { PILLARS } from '@/constants/content'

/**
 * PilaresSection — Three authority pillar cards.
 */
function PilaresSection() {
  return (
    <section className="section section--white" id="pilares">
      <div className="container px-4 px-lg-5">

        <div className="row justify-content-center mb-5">
          <div className="col-12 col-lg-7 text-center">
            <SectionHeader
              eyebrow="Excelencia y Autoridad"
              title="Pilares de nuestra gestión"
              subtitle="Tres compromisos que definen cada acto notarial que llevamos adelante."
              center
            />
          </div>
        </div>

        <div className="row g-4">
          {PILLARS.map((pillar, i) => (
            <div key={pillar.id} className="col-12 col-md-4">
              <PillarCard {...pillar} index={i} />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default PilaresSection
