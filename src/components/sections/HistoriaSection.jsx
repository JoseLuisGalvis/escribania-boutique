import SectionHeader from '@/components/ui/SectionHeader'
import StatBadge from '@/components/ui/StatBadge'
import { STATS } from '@/constants/content'
import styles from './HistoriaSection.module.css'

/**
 * HistoriaSection — Firm history + photo + key stats.
 */
function HistoriaSection() {
  return (
    <section className="section section--cream" id="historia">
      <div className="container px-4 px-lg-5">
        <div className="row align-items-center g-5">

          {/* Text column */}
          <div className="col-12 col-lg-6 order-2 order-lg-1" data-aos="fade-up">
            <SectionHeader
              eyebrow="Nuestra Historia"
              title="Trayectoria y Legado"
              className="mb-4"
            />

            <div className={styles.bodyText}>
              <p>
                Fundada bajo la premisa de que la seguridad jurídica es el cimiento
                de toda gran visión, nuestra escribanía ha evolucionado para convertirse
                en referente de exclusividad y precisión técnica en el mercado notarial.
              </p>
              <p>
                Con décadas de experiencia bajo la dirección de escribanas matriculadas
                en el Colegio de Escribanos de la Ciudad de Buenos Aires, nos
                especializamos en transformar procesos notariales complejos en
                experiencias fluidas, seguras y confidenciales.
              </p>
              <p>
                Nuestra filosofía combina la tradición solemne del notariado con la
                agilidad de una organización moderna, ofreciendo un enfoque artesanal
                a cada expediente, sin importar su magnitud.
              </p>
            </div>

            {/* Stats row */}
            <div className={styles.statsRow}>
              {STATS.map((stat, i) => (
                <StatBadge key={stat.value} {...stat} index={i} />
              ))}
            </div>
          </div>

          {/* Image column */}
          <div className="col-12 col-lg-6 order-1 order-lg-2" data-aos="fade-left">
            <div className={styles.imageWrapper}>
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=800"
                alt="Escribana principal en consulta"
                className={styles.photo}
              />
              <div className={styles.accentLine} />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default HistoriaSection
