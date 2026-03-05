import {
  Building2,
  Users,
  ShieldCheck,
  FileText,
  Landmark,
  Briefcase,
  TrendingUp,
  Scale,
  Lock,
} from "lucide-react";

/**
 * PILLARS — Authority cards section
 */
export const PILLARS = [
  {
    id: "real-estate",
    icon: Building2,
    title: "Inmobiliario",
    description:
      "Gestión integral de propiedades de alto valor. Trazabilidad y blindaje técnico en cada operación de compraventa, hipoteca y fideicomiso.",
  },
  {
    id: "estrategia",
    icon: TrendingUp,
    title: "Estrategia Jurídica",
    description:
      "Planificación legal para decisiones corporativas críticas. Convertimos la normativa en ventaja competitiva para su organización.",
  },
  {
    id: "confidencialidad",
    icon: ShieldCheck,
    title: "Confidencialidad",
    description:
      "Protocolos de máxima reserva para el resguardo de información sensible y actos privados de alta relevancia institucional.",
  },
];

/**
 * SERVICES — Specialized notarial services list
 */
export const SERVICES = [
  {
    id: "escrituras",
    icon: FileText,
    title: "Escrituras Traslativas de Dominio",
    description:
      "Estudio exhaustivo de títulos para garantizar transacciones impecables. Auditoría de antecedentes dominiales y optimización impositiva en operaciones de alta gama.",
  },
  {
    id: "sociedades",
    icon: Briefcase,
    title: "Constitución de Sociedades",
    description:
      "Estructuras corporativas a medida con gobernanza optimizada. Cumplimiento riguroso de normativas locales e internacionales de prevención del lavado de activos.",
  },
  {
    id: "protocolizacion",
    icon: Landmark,
    title: "Protocolización de Actos Jurídicos",
    description:
      "Fe pública sobre contratos complejos, actas de asamblea y acuerdos privados. Validez garantizada ante terceros y en jurisdicciones extranjeras.",
  },
  {
    id: "patrimonial",
    icon: Scale,
    title: "Asesoramiento Patrimonial",
    description:
      "Planificación sucesoria inteligente y protocolos familiares para la preservación de activos. Resguardo del legado mediante instrumentos legales de alta sofisticación.",
  },
];

/**
 * TESTIMONIALS — Corporate client testimonials
 */
export const TESTIMONIALS = [
  {
    id: "santillan",
    quote:
      "La precisión técnica en el estudio de títulos y el blindaje de nuestras operaciones inmobiliarias de gran escala han sido fundamentales para nuestra expansión regional.",
    author: "Dr. Ricardo Santillán",
    role: "Director Legal",
    company: "Grupo Desarrollador Norte",
  },
  {
    id: "pellegrini",
    quote:
      "Encontramos no solo un oficial público, sino un asesor estratégico que comprende la urgencia y la discreción que exigen los pactos de accionistas complejos.",
    author: "Ing. Marina Pellegrini",
    role: "CEO",
    company: "TechVentures Argentina",
  },
  {
    id: "benavidez",
    quote:
      "La planificación sucesoria y el resguardo patrimonial de nuestras familias asociadas se manejan con un rigor institucional y una calidez humana excepcionales.",
    author: "Lic. Eduardo Benavidez",
    role: "Senior Wealth Advisor",
    company: "Private Trust Group",
  },
];

/**
 * CONSULTATION_SERVICES — Fuente única de verdad para tipos de consulta.
 * DRY: usada tanto por la Turnera como por el formulario de Contacto.
 * Para agregar o modificar un servicio, solo editar aquí.
 */
export const CONSULTATION_SERVICES = [
  { id: "inmobiliario", label: "Consultoría Inmobiliaria" },
  { id: "societario", label: "Constitución Societaria" },
  { id: "patrimonial", label: "Planificación Patrimonial" },
  { id: "sucesorio", label: "Trámite Sucesorio" },
  { id: "protocolizacion", label: "Protocolización de Actos" },
  { id: "otro", label: "Otro" },
];

/**
 * Aliases para compatibilidad con cada sección.
 * La Turnera usa { id, label } y el formulario usa { value, label } —
 * se derivan de la misma fuente, nunca se duplican.
 */
export const BOOKING_SERVICES = CONSULTATION_SERVICES;

export const CONTACT_MOTIVES = CONSULTATION_SERVICES.map(({ id, label }) => ({
  value: id,
  label,
}));

/**
 * BOOKING TIME SLOTS — Available hours per day
 */
export const TIME_SLOTS = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
];

/**
 * STATS — Key metrics for trust section
 */
export const STATS = [
  { value: "+25", label: "Años de trayectoria" },
  { value: "+2k", label: "Escrituras anuales" },
  { value: "98%", label: "Satisfacción de clientes" },
  { value: "100%", label: "Reserva profesional" },
];
