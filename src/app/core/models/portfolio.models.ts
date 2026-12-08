/**
 * ============================================================
 *  MODELOS — la "forma" de tus datos (interfaces y tipos)
 * ============================================================
 *  Este archivo NO tiene lógica: solo define tipos. Si algo
 *  cambia en tu contenido (ej: un proyecto gana un campo
 *  "image"), primero se define aquí y TypeScript te avisa
 *  en TODO el proyecto si te equivocas.
 *
 *  Relación con las secciones:
 *    Section        → ids de las 6 secciones (scroll-spy)
 *    HeroContent    → 01 Inicio
 *    Project        → 02 Proyectos
 *    StackGroup /
 *    SetupItem      → 03 Stack & Setup
 *    TimelineItem   → 04 Trayectoria
 *    Book / About   → 05 Más allá del código
 *    ContactInfo    → 06 Contacto
 * ============================================================
 */

/** Ids de ancla de las 6 secciones (deben coincidir con los `id` de app.html). */
export type SectionId = 'hero' | 'projects' | 'stack' | 'trajectory' | 'about' | 'contact';

/** Enlace social (GitHub, LinkedIn, portfolio...). */
export interface SocialLink {
  label: string;
  url: string;
}

/* ---------- 01. Hero ---------- */

export interface HeroContent {
  name: string;
  role: string;
  tagline: string; // frase corta de propuesta de valor
  githubUrl: string;
  linkedinUrl: string;
  cvUrl: string; // ej: 'cv/manuel-cv.pdf' (va en public/)
}

/* ---------- 02. Proyectos ---------- */

/**
 * Categoría de un proyecto = una de las 3 pestañas del recuadro
 * (Frontend / FullStack / Backend). El recuadro filtra la lista
 * de proyectos por este campo.
 */
export type ProjectCategory = 'Frontend' | 'FullStack' | 'Backend';

/**
 * Un repositorio del proyecto. Un proyecto puede tener VARIOS
 * (típico en FullStack: uno de frontend y otro de backend),
 * por eso `repos` es una lista y no un solo enlace.
 */
export interface ProjectRepo {
  /** Nombre visible del repo: 'frontend', 'backend', 'api', 'docs'... */
  title: string;
  /** Enlace al repositorio. */
  link: string;
}

export interface Project {
  name: string;
  /** Problema que resuelve (beneficio, no descripción técnica). */
  problem: string;
  /** En qué pestaña del recuadro aparece. */
  category: ProjectCategory;
  stack: string[];
  /** 1..n repositorios (FullStack suele tener 2). */
  repos: ProjectRepo[];
  demoUrl?: string; // opcional: si no hay demo, se omite
  featured?: boolean; // tarjeta destacada (mayor ancho)
}

/* ---------- 03. Stack & Setup ---------- */

export interface StackGroup {
  title: string; // "Lenguajes & Frameworks" / "Bases de Datos & DevOps"
  items: string[];
}

/** Sub-tarjeta "Mi entorno de trabajo" (Uses). */
export interface SetupItem {
  label: string; // "Editor", "SO", "Terminal"...
  value: string; // "VS Code", "Windows", "WezTerm"...
}

/* ---------- 04. Trayectoria ---------- */

export interface TimelineItem {
  kind: 'work' | 'education' | 'course';
  title: string;
  place: string;
  period: string;
  summary?: string;
  credentialUrl?: string; // enlace a credencial (cursos)
}

/* ---------- 05. About & Shelf ---------- */

export interface Book {
  title: string;
  author: string;
  /** Una línea de qué aprendiste (aplicado a dev/arquitectura). */
  takeaway: string;
  cover?: string; // ruta opcional de la portada (public/books/)
}

export interface AboutContent {
  bio: string[]; // párrafos cortos
  books: Book[];
}

/* ---------- 06. Contacto ---------- */

export interface ContactInfo {
  email: string;
  availability: string; // ej: "Disponible para pasantías"
  socials: SocialLink[];
  formEndpoint?: string; // opcional: Formspree / Netlify Forms
}

/* ---------- Raíz ---------- */

export interface PortfolioData {
  hero: HeroContent;
  projects: Project[];
  stack: StackGroup[];
  setup: SetupItem[];
  timeline: TimelineItem[];
  about: AboutContent;
  contact: ContactInfo;
}
