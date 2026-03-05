import { Quote } from 'lucide-react'
import styles from './LegadoSection.module.css'

/**
 * LegadoSection — Full-width editorial blockquote on dark background.
 * High visual impact between sections.
 */
function LegadoSection() {
  return (
    <section className={styles.legado} id="legado" aria-label="Legado">
      <div className="container px-4 px-lg-5">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8 text-center">

            <Quote
              size={44}
              strokeWidth={1}
              className={styles.quoteIcon}
              data-aos="fade-up"
            />

            <blockquote
              className={styles.quote}
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Lo que está en juego es su{' '}
              <em className={styles.accentWord}>legado</em>. No permitimos
              que los detalles técnicos se conviertan en obstáculos para
              su visión de futuro.
            </blockquote>

            <div
              className={styles.divider}
              data-aos="fade-up"
              data-aos-delay="200"
            />

            <cite
              className={styles.cite}
              data-aos="fade-up"
              data-aos-delay="250"
            >
              Dirección General · Escribanía Boutique
            </cite>

          </div>
        </div>
      </div>
    </section>
  )
}

export default LegadoSection
