import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * ============================================================
 *  DOT NAVIGATION — barra lateral punteada (scroll-spy)
 * ============================================================
 *  La "columna vertebral" de la navegación de esta landing.
 *
 *  QUÉ HACE:
 *  Muestra un punto por cada sección (6 en total). El punto
 *  de la sección visible se "enciende" según haces scroll.
 *
 *  DISEÑO (especificación):
 *  - Puntos pequeños y discretos en reposo: 8px, opacidad baja.
 *  - Hover o sección activa:
 *      · el punto se ilumina (color de acento),
 *      · se expande ligeramente (ej: 8px → 12px),
 *      · despliega el nombre de la sección a su lado
 *        ("02. Proyectos") para evitar navegación misteriosa.
 *  - Numeración 01..06 igual que en el contenido.
 *  - <768px: la barra se OCULTA por completo (no tapa el
 *    contenido); el encargado de navegar ahí es
 *    <app-mobile-menu>.
 *
 *  IMPLEMENTACIÓN TÉCNICA (por hacer):
 *  1. No escuchar el evento `scroll` (constante y costoso).
 *     Usar la API nativa IntersectionObserver vía
 *     core/services/scroll-spy.service.ts.
 *  2. Margen recomendado: rootMargin: '-40% 0px -40% 0px'
 *     → el punto se enciende cuando la sección cruza el
 *     CENTRO de la pantalla (mitad superior e inferior).
 *  3. Cada punto es un <a href="#id"> o un <button> que
 *     dispara scrollIntoView({ behavior: 'smooth' }).
 *
 *  TODO:
 *  [ ] Pintar los 6 dots desde una lista de secciones
 *      (ideal: venir de core/data/portfolio.data.ts).
 *  [ ] Suscribirse a ScrollSpy.active y marcar el activo.
 *  [ ] Estilos en dot-navigation.css (reposo/activo/hover).
 */
@Component({
  selector: 'app-dot-navigation',
  imports: [],
  templateUrl: './dot-navigation.html',
  styleUrl: './dot-navigation.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DotNavigation {}
