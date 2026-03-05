import { ArrowRight, ChevronDown } from 'lucide-react'
import Button from '@/components/ui/Button'
import styles from './HeroSection.module.css'

/**
 * HeroSection — Full-screen hero with editorial typographic layout.
 * No gradient per requirement — uses a dark overlay on the bg image.
 */
function HeroSection() {
  return (
    <section className={styles.hero} id="inicio" aria-label="Inicio">

      {/* Background image overlay via CSS — no gradient class */}
      <div className={styles.bgOverlay} aria-hidden="true" />

      {/* Decorative vertical text */}
      <div className={styles.verticalText} aria-hidden="true">
        SEGURIDAD JURÍDICA
      </div>

      <div className="container px-4 px-lg-5 position-relative">
        <div className={styles.content}>

          <p className={styles.eyebrow} data-aos="fade-up">
            <span className="pulse-dot me-2" />
            Escribanía Boutique · Buenos Aires
          </p>

          <h1 className={styles.headline} data-aos="fade-up" data-aos-delay="100">
            La seguridad jurídica
            <br />
            <em>no es un trámite.</em>
            <br />
            <span className={styles.accentWord}>Es estrategia.</span>
          </h1>

          <p
            className={styles.subtext}
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Actos notariales ejecutados con rigor técnico y responsabilidad
            institucional. Protegemos lo más valioso: su tranquilidad
            y su patrimonio.
          </p>

          <div
            className={styles.actions}
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <Button href="#turnos" size="lg" variant="primary">
              Solicitar Turno
              <ArrowRight size={16} className="ms-2" strokeWidth={2} />
            </Button>
            <Button href="#servicios" size="lg" variant="ghost">
              Nuestros Servicios
            </Button>
          </div>

        </div>
      </div>

      {/* Scroll cue */}
      <a href="#servicios" className={styles.scrollCue} aria-label="Ver servicios">
        <ChevronDown size={20} strokeWidth={1.5} />
      </a>

    </section>
  )
}

export default HeroSection
