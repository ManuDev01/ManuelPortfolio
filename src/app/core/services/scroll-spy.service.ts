import { Injectable, signal } from '@angular/core';
import type { SectionId } from '../models/portfolio.models';

/**
 * ============================================================
 *  SCROLL-SPY SERVICE — detecta la sección visible
 * ============================================================
 *  Alimenta a <app-dot-navigation> y <app-mobile-menu> con la
 *  sección que está en pantalla, para encender su punto.
 *
 *  POR QUÉ IntersectionObserver Y NO EVENTO scroll:
 *  - Escuchar `scroll` dispara callbacks en cada frame y
 *    obliga a leer layout (costoso, puede causar jank).
 *  - IntersectionObserver lo hace el navegador de forma
 *    eficiente y solo notifica cuando algo entra/sale.
 *
 *  CONFIGURACIÓN CLAVE (la que pediste):
 *
 *      rootMargin: '-40% 0px -40% 0px'
 *
 *  Significa: "considera visible lo que esté dentro de una
 *  franja central del 20% de la pantalla" (margen superior
 *  -40% y inferior -40%). Así el punto se enciende justo
 *  cuando la sección cruza el CENTRO de la vista — ni
 *  antes ni después.
 *
 *  USO:
 *  1. En el constructor (o ngAfterViewInit del componente que
 *     tenga los <section id="...">), crear un
 *     IntersectionObserver con ese rootMargin.
 *  2. Observar los 6 elementos por su id (hero, projects,
 *     stack, trajectory, about, contact).
 *  3. Al intersectar, escribir en la signal `active`.
 *  4. Los componentes de navegación leen `active()` en su
 *     template → Angular repinta solo el punto correcto.
 *
 *  TODO:
 *  [ ] Implementar observe(elements) con el observer.
 *  [ ] Desconectar el observer en ngOnDestroy (limpieza).
 *  [ ] Ordenar por qué sección ocupa más pantalla si dos
 *      intersectan a la vez (desempate).
 */
@Injectable({ providedIn: 'root' })
export class ScrollSpy {
  /** Sección activa actualmente (la leen los menús). */
  readonly active = signal<SectionId>('hero');

  // TODO: método observe(targets: HTMLElement[]): void
  //       con IntersectionObserver({ rootMargin: '-40% 0px -40% 0px' })

  // TODO: ngOnDestroy → this.observer?.disconnect()
}
