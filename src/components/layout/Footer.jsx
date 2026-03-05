import { Scale, MapPin, Clock, Mail, Phone } from 'lucide-react'
import { BRAND } from '@/constants/brand'
import { NAV_LINKS, FOOTER_LEGAL_LINKS } from '@/constants/navigation'
import styles from './Footer.module.css'

/**
 * Footer — Site footer with brand, navigation, contact info and legal.
 */
function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container px-4 px-lg-5">

        {/* ── Top Row ── */}
        <div className={styles.topRow}>

          {/* Brand column */}
          <div className={styles.brandCol}>
            <div className={styles.brand}>
              <Scale size={22} strokeWidth={1.5} style={{ color: 'var(--color-primary)' }} />
              <span className={styles.brandName}>
                Escribanía <strong>Boutique</strong>
              </span>
            </div>
            <p className={styles.brandDesc}>{BRAND.description}</p>
            <div className={styles.statusBadge}>
              <span className="pulse-dot" />
              <span>Asesoramiento disponible</span>
            </div>
          </div>

          {/* Navigation column */}
          <div>
            <h4 className={styles.colTitle}>Navegación</h4>
            <ul className={styles.linkList}>
              <li><a href="#" className={styles.footerLink}>Inicio</a></li>
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className={styles.footerLink}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className={styles.colTitle}>Contacto</h4>
            <ul className={styles.contactList}>
              <li>
                <MapPin size={14} strokeWidth={1.5} />
                <span>{BRAND.address}</span>
              </li>
              <li>
                <Clock size={14} strokeWidth={1.5} />
                <span>{BRAND.hours}</span>
              </li>
              <li>
                <Mail size={14} strokeWidth={1.5} />
                <a href={`mailto:${BRAND.email}`} className={styles.footerLink}>
                  {BRAND.email}
                </a>
              </li>
              <li>
                <Phone size={14} strokeWidth={1.5} />
                <a href={`tel:${BRAND.phone}`} className={styles.footerLink}>
                  {BRAND.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal column */}
          <div>
            <h4 className={styles.colTitle}>Legal</h4>
            <ul className={styles.linkList}>
              {FOOTER_LEGAL_LINKS.map(({ href, label }) => (
                <li key={label}>
                  <a href={href} className={styles.footerLink}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom Row ── */}
        <div className={styles.bottomRow}>
          <p>© {BRAND.year} {BRAND.name}. Todos los derechos reservados.</p>
          <p>Matrícula N° 0000 · Colegio de Escribanos de la Ciudad de Buenos Aires</p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
