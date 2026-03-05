# Escribanía Boutique — Landing Page

> Landing page profesional para estudio notarial con turnera integrada.  
> **React 18 + Vite 5 + Bootstrap 5 + AOS + Lucide-React**

---

## 🗂 Arquitectura del proyecto

```
src/
├── App.jsx                          # Root: AOS init + scroll spy + layout
├── main.jsx                         # Entry: Bootstrap + AOS + estilos globales
│
├── pages/
│   └── HomePage.jsx                 # Compositor de secciones (orden de la landing)
│
├── components/
│   ├── layout/
│   │   ├── MainLayout.jsx           # Wrapper: Navbar + children + Footer
│   │   ├── Navbar.jsx               # Fixed navbar con scroll spy + mobile drawer
│   │   ├── Navbar.module.css
│   │   ├── Footer.jsx               # Footer con links, contacto y copyright
│   │   └── Footer.module.css
│   │
│   ├── sections/
│   │   ├── HeroSection.jsx          # Hero full-screen con imagen de fondo
│   │   ├── ServicesSection.jsx      # Servicios especializados (lista + imagen)
│   │   ├── HistoriaSection.jsx      # Historia del estudio + estadísticas
│   │   ├── PilaresSection.jsx       # Cards de autoridad (3 pilares)
│   │   ├── LegadoSection.jsx        # Cita editorial full-width
│   │   ├── TestimoniosSection.jsx   # Testimonios corporativos
│   │   ├── TurnosSection.jsx        # Turnera multi-paso (orquesta turnera/)
│   │   └── ContactoSection.jsx      # Formulario de contacto + info
│   │
│   ├── turnera/
│   │   ├── ServiceSelector.jsx      # Paso 1: tipo de servicio
│   │   ├── DatePicker.jsx           # Paso 2: fecha disponible
│   │   ├── TimePicker.jsx           # Paso 3: horario disponible
│   │   ├── BookingConfirmation.jsx  # Estado de confirmación exitosa
│   │   └── Turnera.module.css       # Estilos compartidos de la turnera
│   │
│   └── ui/
│       ├── Button.jsx               # Botón polimórfico (primary/outline/ghost)
│       ├── SectionHeader.jsx        # Eyebrow + título + subtítulo reutilizable
│       ├── PillarCard.jsx           # Card de pilar con ícono
│       ├── ServiceItem.jsx          # Ítem de servicio en lista
│       ├── TestimonialCard.jsx      # Card de testimonio
│       └── StatBadge.jsx            # Badge de métrica numérica
│
├── hooks/
│   ├── useScrollSpy.js              # Detecta sección activa en scroll
│   ├── useScrolled.js               # Detecta si se superó threshold de scroll
│   ├── useBooking.js                # Toda la lógica de estado de la turnera
│   └── useContactForm.js            # Estado, validación y submit del formulario
│
├── constants/
│   ├── brand.js                     # Datos de marca (DRY — fuente única)
│   ├── navigation.js                # Links de nav y footer
│   └── content.js                   # Todos los datos de contenido (servicios, pilares, testimonios...)
│
└── styles/
    ├── variables.css                # Design tokens (colores, tipografía, espaciado)
    ├── global.css                   # Reset + base + overrides de Bootstrap
    ├── typography.css               # Escala tipográfica
    └── animations.css               # Keyframes + utilidades de animación
```

---

## 🚀 Instalación y uso

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar servidor de desarrollo
npm run dev

# 3. Build de producción
npm run build

# 4. Preview del build
npm run preview
```

---

## 🎨 Stack tecnológico

| Tecnología     | Uso                                         |
|----------------|---------------------------------------------|
| React 18       | UI reactiva + hooks de estado               |
| Vite 5         | Bundler/dev server ultrarrápido             |
| Bootstrap 5    | Grid + utilidades de layout responsive      |
| CSS Modules    | Estilos scoped por componente               |
| AOS            | Animaciones en scroll declarativas          |
| Lucide-React   | Iconografía (sin Font Awesome)              |

---

## 🧱 Principios aplicados

| Principio              | Dónde se aplica                                               |
|------------------------|---------------------------------------------------------------|
| **SRP** (SOLID)        | Cada hook/componente tiene una sola responsabilidad          |
| **OCP** (SOLID)        | `HomePage.jsx` abierto a agregar secciones sin modificarlas  |
| **DRY**                | `constants/` como fuente única de verdad de todos los datos  |
| **KISS**               | Componentes pequeños, sin over-engineering                   |
| **YAGNI**              | Solo lo necesario: sin state management externo innecesario  |
| **Ley de Demeter**     | `TurnosSection` solo conoce `useBooking`, no sus internos    |
| **Boy Scout Rule**     | Validaciones limpian errores al tipear, no acumulan estado   |
| **Clean Architecture** | Separación clara: constants → hooks → components → pages     |
| **Design Patterns**    | Custom Hooks (Strategy), módulos CSS (encapsulación)         |

---

## 🎨 Decisiones de diseño

- **Tipografía**: Cormorant Garamond (serif editorial) + DM Sans (body limpio)
- **Paleta**: Navy profundo `#0b1220` + ámbar dorado `#c8882a` (presencia notarial)
- **Sin degradados** — overlay sólido semitransparente en el hero
- **Sin Font Awesome** — iconografía 100% Lucide-React
- **CSS Modules** — estilos completamente scoped, sin conflictos globales
- **Design tokens** en `variables.css` — un solo lugar para cambiar toda la paleta

---

## ✏️ Personalización rápida

**Cambiar datos del estudio**: editar `src/constants/brand.js`  
**Cambiar menú**: editar `src/constants/navigation.js`  
**Cambiar servicios/testimonios**: editar `src/constants/content.js`  
**Cambiar colores**: editar `src/styles/variables.css` (`--color-primary`, `--color-navy`, etc.)  
**Agregar sección nueva**: crear componente en `sections/` e importar en `pages/HomePage.jsx`
