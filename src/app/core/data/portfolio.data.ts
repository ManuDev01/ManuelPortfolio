import type { PortfolioData } from '../models/portfolio.models';

/**
 * ============================================================
 *  ✏️  DATOS DEL PORTAFOLIO — EDITA SOLO ESTE ARCHIVO
 * ============================================================
 *  Todo el contenido de las 6 secciones vive aquí. Los
 *  componentes solo lo pintan; cuando cambies algo (nuevo
 *  proyecto, libro, curso...), cambialo acá.
 *
 *  Los tipos están en core/models/portfolio.models.ts — si
 *  te equivocas en un campo, TypeScript te avisa al compilar.
 *
 *  ESTRUCTURA:
 *    hero      → 01 Inicio
 *    projects  → 02 Proyectos (3 o 4 como máximo)
 *    stack     → 03 Lenguajes & Frameworks + Bases de datos & DevOps
 *    setup     → 03 "Mi entorno de trabajo" (editores, SO, terminal)
 *    timeline  → 04 Experiencia + formación + cursos (mezclados)
 *    about     → 05 Bio personal + estantería de libros
 *    contact   → 06 Email, disponibilidad y redes
 *
 *  ⚠️ LOS VALORES DE ABAJO SON EJEMPLOS. Reemplázalos por los
 *     tuyos antes de publicar.
 * ============================================================
 */

export const PORTFOLIO: PortfolioData = {
  /* ---------- 01. Hero ---------- */
  hero: {
    name: 'Tu Nombre',
    role: 'Full-Stack Developer',
    tagline: 'Construyo productos web de punta a punta con foco en código limpio y buenas experiencias.',
    githubUrl: 'https://github.com/tu-usuario',
    linkedinUrl: 'https://linkedin.com/in/tu-usuario',
    cvUrl: 'cv/tu-cv.pdf', // coloca el PDF en public/cv/
  },

  /* ---------- 02. Proyectos ----------
     Recuadro con 3 pestañas (Frontend / FullStack / Backend):
     el componente filtra esta lista por el campo `category`.
     `repos` es una lista: un proyecto FullStack puede tener
     2 repos (uno de frontend y otro de backend).            */
  projects: [
    // ⚠️ EJEMPLO — reemplaza por tus proyectos reales
    {
      name: 'proyecto-1',
      problem: 'Resuelve [problema concreto] para [a quién le sirve].',
      category: 'FullStack',
      stack: ['Angular', 'TypeScript', 'Node.js'],
      repos: [
        { title: 'frontend', link: 'https://github.com/tu-usuario/proyecto-1' },
        { title: 'backend', link: 'https://github.com/tu-usuario/proyecto-1-api' },
      ],
      demoUrl: 'https://proyecto-1.vercel.app',
      featured: true,
    },
    {
      name: 'proyecto-2',
      problem: 'Resuelve [problema concreto] para [a quién le sirve].',
      category: 'Frontend',
      stack: ['React', 'TypeScript', 'CSS3'],
      repos: [{ title: 'repo', link: 'https://github.com/tu-usuario/proyecto-2' }],
      demoUrl: 'https://proyecto-2.vercel.app',
    },
    {
      name: 'proyecto-3',
      problem: 'Resuelve [problema concreto] para [a quién le sirve].',
      category: 'Backend',
      stack: ['Express', 'MongoDB', 'Docker'],
      repos: [{ title: 'repo', link: 'https://github.com/tu-usuario/proyecto-3' }],
      demoUrl: 'https://proyecto-3.onrender.com',
    },
    {
      name: 'proyecto-4',
      problem: 'Resuelve [problema concreto] para [a quién le sirve].',
      category: 'FullStack',
      stack: ['Python', 'FastAPI', 'PostgreSQL', 'React'],
      repos: [
        { title: 'app', link: 'https://github.com/tu-usuario/proyecto-4' },
        { title: 'api', link: 'https://github.com/tu-usuario/proyecto-4-api' },
      ],
    },
  ],

  /* ---------- 03. Stack & Setup ---------- */
  stack: [
    {
      title: 'Lenguajes & Frameworks',
      items: ['TypeScript', 'JavaScript', 'Angular', 'React', 'Node.js', 'HTML5', 'CSS3'],
    },
    {
      title: 'Bases de Datos & DevOps',
      items: ['PostgreSQL', 'MongoDB', 'Git', 'Docker', 'CI/CD'],
    },
  ],

  /** "Mi entorno de trabajo" (sub-tarjeta Uses — NO es stack técnico). */
  setup: [
    { label: 'Editor', value: 'VS Code' },
    { label: 'IDE', value: 'WebStorm' },
    { label: 'SO', value: 'Windows / Linux' },
    { label: 'Terminal', value: 'WezTerm' },
    { label: 'Diseño', value: 'Figma' },
  ],

  /* ---------- 04. Trayectoria (orden inverso: lo más nuevo arriba) ---------- */
  timeline: [
    {
      kind: 'work',
      title: 'Desarrollador Freelance',
      place: 'Independiente',
      period: '2025 — Actualidad',
      summary: 'Sitios y aplicaciones a medida para clientes pequeños.',
    },
    {
      kind: 'education',
      title: 'Ingeniería de Software',
      place: 'Universidad Ejemplo',
      period: '2022 — 2026',
    },
    {
      kind: 'course',
      title: 'Curso avanzado de Angular',
      place: 'Platzi',
      period: '2025',
      credentialUrl: 'https://platzi.com/cursos/angular/validacion',
    },
    // Tip: filtra cursos introductorios; solo deja los que
    // respalden tu stack o especializaciones complejas.
  ],

  /* ---------- 05. About & Shelf ---------- */
  about: {
    bio: [
      'Escribo 2-4 frases personales: cómo trabajo, qué me interesa fuera del código y qué estoy buscando.',
    ],
    books: [
      // ⚠️ EJEMPLO — tus libros reales
      {
        title: 'Clean Code',
        author: 'Robert C. Martin',
        takeaway: 'El código se lee mucho más de lo que se escribe: nombres claros y funciones pequeñas.',
      },
      {
        title: 'The Pragmatic Programmer',
        author: 'Andrew Hunt & David Thomas',
        takeaway: 'Aprendí a tratar cada proyecto como si fuera el último: automatizar y cuidar los bordes.',
      },
    ],
  },

  /* ---------- 06. Contacto ---------- */
  contact: {
    email: 'tu-correo@ejemplo.com',
    availability: 'Disponible para pasantías y proyectos freelance',
    socials: [
      { label: 'GitHub', url: 'https://github.com/tu-usuario' },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/tu-usuario' },
    ],
    // formEndpoint: 'https://formspree.io/f/tu-id'  // opcional
  },
};
