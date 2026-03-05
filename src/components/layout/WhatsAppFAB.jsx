import { MessageCircle } from 'lucide-react'
import { BRAND } from '@/constants/brand'

/**
 * WhatsAppFAB — Fixed WhatsApp floating action button.
 * Positioned bottom-right, always visible, z-index above all content.
 * Uses env(safe-area-inset-bottom) for iOS notch/home bar compatibility.
 * Size uses clamp() to scale between mobile and desktop without overflow.
 */
function WhatsAppFAB() {
  const message = 'Hola, quisiera consultar sobre sus servicios notariales.'
  const url = `${BRAND.whatsapp}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      style={{
        position: 'fixed',
        right: '1rem',
        bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))',
        width:  '48px',
        height: '48px',
        borderRadius: '50%',
        backgroundColor: '#25D366',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 16px rgba(37,211,102,0.40)',
        zIndex: 1050,
        transition: 'transform 250ms ease, box-shadow 250ms ease',
        textDecoration: 'none',
        flexShrink: 0,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.08)'
        e.currentTarget.style.boxShadow = '0 6px 24px rgba(37,211,102,0.55)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)'
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(37,211,102,0.40)'
      }}
    >
      <MessageCircle size={22} strokeWidth={2} />
    </a>
  )
}

export default WhatsAppFAB
