import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppFAB from './WhatsAppFAB'

/**
 * MainLayout — Root layout wrapper.
 * Provides Navbar + Footer + WhatsAppFAB around page content.
 */
function MainLayout({ children, activeSection }) {
  return (
    <>
      <Navbar activeSection={activeSection} />
      <main id="main-content" role="main">
        {children}
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}

export default MainLayout
