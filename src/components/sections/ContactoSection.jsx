import { MapPin, Clock, Mail, Phone, Send, CheckCircle2 } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import Button from '@/components/ui/Button'
import { BRAND } from '@/constants/brand'
import { CONTACT_MOTIVES } from '@/constants/content'
import { useContactForm } from '@/hooks/useContactForm'
import styles from './ContactoSection.module.css'

/**
 * ContactoSection — Contact form + info panel.
 * Form state managed by useContactForm hook.
 */
function ContactoSection() {
  const { fields, errors, submitted, loading, handleChange, handleSubmit, reset } =
    useContactForm()

  return (
    <section className="section section--white" id="contacto">
      <div className="container px-4 px-lg-5">

        <div className="row g-5 align-items-start">

          {/* ── Info column ── */}
          <div className="col-12 col-lg-5" data-aos="fade-right">
            <SectionHeader
              eyebrow="Contacto Directo"
              title="Inicie una conversación confidencial"
              className="mb-4"
            />

            <p className="body-lg mb-4" style={{ color: 'var(--color-ink-muted)' }}>
              Estamos preparados para asesorarle en sus operaciones más
              críticas. Solicite una cita privada en nuestras oficinas.
            </p>

            <ul className={styles.contactList}>
              <li>
                <div className="icon-wrapper">
                  <MapPin size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className={styles.contactItemLabel}>Dirección</p>
                  <p className={styles.contactItemValue}>{BRAND.address}</p>
                </div>
              </li>
              <li>
                <div className="icon-wrapper">
                  <Clock size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className={styles.contactItemLabel}>Horario</p>
                  <p className={styles.contactItemValue}>{BRAND.hours}</p>
                </div>
              </li>
              <li>
                <div className="icon-wrapper">
                  <Mail size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className={styles.contactItemLabel}>Email</p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className={styles.contactItemValue}
                    style={{ color: 'var(--color-ink)', textDecoration: 'none' }}
                  >
                    {BRAND.email}
                  </a>
                </div>
              </li>
              <li>
                <div className="icon-wrapper">
                  <Phone size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className={styles.contactItemLabel}>Teléfono</p>
                  <a
                    href={`tel:${BRAND.phone}`}
                    className={styles.contactItemValue}
                    style={{ color: 'var(--color-ink)', textDecoration: 'none' }}
                  >
                    {BRAND.phone}
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* ── Form column ── */}
          <div className="col-12 col-lg-7" data-aos="fade-up" data-aos-delay="100">
            <div className={styles.formCard}>

              {submitted ? (
                /* Success state */
                <div className={styles.successPanel}>
                  <CheckCircle2
                    size={48}
                    strokeWidth={1.5}
                    style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}
                  />
                  <h3 className="display-serif-md mb-2">¡Solicitud recibida!</h3>
                  <p style={{ color: 'var(--color-ink-muted)' }}>
                    Nos pondremos en contacto dentro de las próximas 24 horas
                    hábiles para confirmar su consulta.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={reset}
                    className="mt-3"
                  >
                    Enviar otra consulta
                  </Button>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit}>
                  <h4 className={styles.formTitle}>Solicitud de Consulta Privada</h4>

                  {/* Full name */}
                  <div className="form-field">
                    <label htmlFor="nombre" className="form-label-float">
                      Nombre Completo
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      className={`form-input-line ${errors.nombre ? 'is-invalid' : ''}`}
                      placeholder="Ej. Juan Pérez"
                      value={fields.nombre}
                      onChange={handleChange}
                      autoComplete="name"
                    />
                    {errors.nombre && (
                      <p className="form-error">{errors.nombre}</p>
                    )}
                  </div>

                  {/* Email + Phone row */}
                  <div className="row g-4">
                    <div className="col-sm-6">
                      <div className="form-field">
                        <label htmlFor="email" className="form-label-float">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          className={`form-input-line ${errors.email ? 'is-invalid' : ''}`}
                          placeholder="email@ejemplo.com"
                          value={fields.email}
                          onChange={handleChange}
                          autoComplete="email"
                        />
                        {errors.email && (
                          <p className="form-error">{errors.email}</p>
                        )}
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="form-field">
                        <label htmlFor="telefono" className="form-label-float">
                          Teléfono
                        </label>
                        <input
                          id="telefono"
                          name="telefono"
                          type="tel"
                          className={`form-input-line ${errors.telefono ? 'is-invalid' : ''}`}
                          placeholder="+54 11 ..."
                          value={fields.telefono}
                          onChange={handleChange}
                          autoComplete="tel"
                        />
                        {errors.telefono && (
                          <p className="form-error">{errors.telefono}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Motivo */}
                  <div className="form-field">
                    <label htmlFor="motivo" className="form-label-float">
                      Motivo de Consulta
                    </label>
                    <select
                      id="motivo"
                      name="motivo"
                      className="form-input-line"
                      value={fields.motivo}
                      onChange={handleChange}
                    >
                      {CONTACT_MOTIVES.map(({ value, label }) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="form-field">
                    <label htmlFor="mensaje" className="form-label-float">
                      Mensaje (opcional)
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      rows={3}
                      className={`form-input-line ${errors.mensaje ? 'is-invalid' : ''}`}
                      placeholder="Describa brevemente su consulta..."
                      value={fields.mensaje}
                      onChange={handleChange}
                      style={{ resize: 'vertical' }}
                    />
                    {errors.mensaje && (
                      <p className="form-error">{errors.mensaje}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    fullWidth
                    size="lg"
                    loading={loading}
                    className="mt-3"
                  >
                    <Send size={14} className="me-2" strokeWidth={2} />
                    Enviar Solicitud Confidencial
                  </Button>

                  <p className={styles.privacyNote}>
                    Su información será tratada con absoluta reserva profesional.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ContactoSection
