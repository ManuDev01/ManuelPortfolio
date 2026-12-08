import type { SectionId } from '../models/portfolio.models';

/**
 * ============================================================
 *  SECCIONES de la landing (fuente única de verdad)
 * ============================================================
 *  La usan:
 *  - <app-dot-navigation> → para pintar los 6 puntos.
 *  - <app-mobile-menu>    → cuando se implemente.
 *  - ScrollSpy            → los ids que debe observar.
 *
 *  IMPORTANTE: los `id` deben coincidir con los atributos id
 *  de app.html (#hero, #projects...) si no, el observer no
 *  encontrará las secciones.
 *
 *  Máximo recomendado: 7 secciones. Si agregas una, revisa
 *  que la barra lateral siga siendo minimalista.
 * ============================================================
 */

export interface SectionMeta {
  id: SectionId;
  /** Número mostrado en el punto y en el encabezado. */
  num: string;
  /** Nombre visible (aparece al hacer hover / sección activa). */
  label: string;
}

export const SECTIONS: SectionMeta[] = [
  { id: 'hero', num: '01', label: 'Inicio' },
  { id: 'projects', num: '02', label: 'Proyectos' },
  { id: 'stack', num: '03', label: 'Stack & Setup' },
  { id: 'trajectory', num: '04', label: 'Trayectoria' },
  { id: 'about', num: '05', label: 'Más allá del código' },
  { id: 'contact', num: '06', label: 'Contacto' },
];
