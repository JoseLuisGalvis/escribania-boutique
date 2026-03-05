import { useState, useEffect } from "react";
import { Scale, Menu, X } from "lucide-react";
import { useScrolled } from "@/hooks/useScrolled";
import { NAV_LINKS } from "@/constants/navigation";
import Button from "@/components/ui/Button";
import styles from "./Navbar.module.css";

/**
 * Navbar — Fixed top navigation.
 * - Transparent on hero, opaque after scrolling (useScrolled)
 * - Highlights active section link (activeSection prop)
 * - Toggleable mobile drawer
 * - CTA "Solicitar Turno" visible solo en desktop ≥992px
 * - En mobile: solo en el drawer, nunca en la barra superior
 *
 * @prop {string} activeSection - Current section id from useScrollSpy
 */
function Navbar({ activeSection }) {
  const scrolled = useScrolled(60);
  const [open, setOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Detecta breakpoint en tiempo real — evita conflicto de especificidad CSS vs Bootstrap
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 992px)");
    setIsDesktop(mq.matches);
    const handler = (e) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const toggleMenu = () => setOpen((prev) => !prev);
  const closeMenu = () => setOpen(false);
  const isActive = (href) => href === `#${activeSection}`;

  return (
    <>
      <nav
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}
        role="navigation"
        aria-label="Navegación principal"
      >
        <div className="container px-3 px-lg-5">
          <div className={styles.inner}>
            {/* ── Brand ── */}
            <a href="#" className={styles.brand} onClick={closeMenu}>
              <Scale size={26} strokeWidth={1.5} className={styles.brandIcon} />
              <span className={styles.brandName}>
                Escribanía <strong>Boutique</strong>
              </span>
            </a>

            {/* ── Desktop Links ── */}
            <ul className={styles.desktopLinks} role="list">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className={`${styles.navLink} ${isActive(href) ? styles.active : ""}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            {/* ── CTA + Hamburger ── */}
            <div className={styles.ctaWrapper}>
              {/* Desktop ≥992px: botón CTA — el nodo NO existe en mobile */}
              {isDesktop && (
                <Button href="#turnos" size="sm" variant="primary">
                  Solicitar Turno
                </Button>
              )}

              {/* Mobile/tablet <992px: solo hamburger */}
              {!isDesktop && (
                <button
                  className={styles.hamburger}
                  onClick={toggleMenu}
                  aria-label={open ? "Cerrar menú" : "Abrir menú"}
                  aria-expanded={open}
                >
                  {open ? <X size={22} /> : <Menu size={22} />}
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* ── Mobile Drawer — solo existe en mobile/tablet ── */}
      {!isDesktop && (
        <div
          className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}
          aria-hidden={!open}
        >
          <ul role="list" className={styles.drawerLinks}>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`${styles.drawerLink} ${isActive(href) ? styles.drawerLinkActive : ""}`}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="mt-3">
              <Button href="#turnos" fullWidth onClick={closeMenu}>
                Solicitar Turno
              </Button>
            </li>
          </ul>
        </div>
      )}

      {/* Backdrop */}
      {open && !isDesktop && (
        <div className={styles.backdrop} onClick={closeMenu} />
      )}
    </>
  );
}

export default Navbar;
