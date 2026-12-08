import { Injectable, OnDestroy, signal } from '@angular/core';
import type { SectionId } from '../models/portfolio.models';

/**
 * ============================================================
 *  SCROLL-SPY SERVICE — detecta la sección visible
 * ============================================================
 *  Alimenta a <app-dot-navigation> (y luego a <app-mobile-menu>)
 *  con la sección que está en pantalla, para encender su punto.
 *
 *  POR QUÉ IntersectionObserver Y NO EVENTO scroll:
 *  - Escuchar `scroll` dispara callbacks en cada frame y
 *    obliga a medir layout (costoso, puede causar jank).
 *  - IntersectionObserver lo hace el navegador de forma
 *    eficiente y solo notifica cuando algo entra/sale.
 *
 *  CONFIGURACIÓN CLAVE:
 *
 *      rootMargin: '-40% 0px -40% 0px'
 *
 *  La "raíz" de observación deja de ser toda la ventana y
 *  pasa a ser una franja central del 20% de la pantalla
 *  (margen superior -40%, inferior -40%). Así el punto se
 *  enciende justo cuando la sección cruza el CENTRO de la
 *  vista — ni antes ni después.
 *
 *  DESempate: si dos secciones tocan la franja a la vez
 *  (el límite entre una y otra), gana la que cubre más
 *  proporción de su propio tamaño (intersectionRatio), y a
 *  partes iguales, la que venga antes en el orden.
 *
 *  CICLO DE VIDA:
 *  - observe(ids) → crea el observer y mira los elementos.
 *  - stop()       → desconecta (lo llama DotNavigation al
 *                   destruirse, y ngOnDestroy de seguridad).
 */

@Injectable({ providedIn: 'root' })
export class ScrollSpy implements OnDestroy {
  /** Sección activa actual: la leen los menús en su template. */
  readonly active = signal<SectionId>('hero');

  private observer: IntersectionObserver | null = null;

  /** Cuánto cubre cada sección la franja central (0 a 1). */
  private readonly ratios = new Map<string, number>();

  /** Orden de aparición en la página (para desempates). */
  private order: SectionId[] = [];

  /** Empieza a observar las secciones dadas (por sus ids). */
  observe(ids: SectionId[]): void {
    this.stop();
    this.order = [...ids];
    this.ratios.clear();
    for (const id of ids) this.ratios.set(id, 0);

    this.observer = new IntersectionObserver(
      (entries) => this.onIntersect(entries),
      {
        rootMargin: '-40% 0px -40% 0px',
        // Umbrales: queremos que notifique cuando la proporción
        // visible cambie, no solo al entrar/salir.
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) this.observer.observe(el);
    }
  }

  /** Deja de observar (libera el observer). */
  stop(): void {
    this.observer?.disconnect();
    this.observer = null;
  }

  ngOnDestroy(): void {
    this.stop();
  }

  private onIntersect(entries: IntersectionObserverEntry[]): void {
    for (const entry of entries) {
      // Si no intersecta, intersectionRatio es 0.
      this.ratios.set(entry.target.id, entry.intersectionRatio);
    }

    let bestId: SectionId | null = null;
    let bestRatio = 0;

    for (const id of this.order) {
      const ratio = this.ratios.get(id) ?? 0;
      if (ratio > bestRatio) {
        bestRatio = ratio;
        bestId = id;
      }
    }

    // Si ninguna intersecta (huecos entre secciones), mantenemos
    // la última conocida en vez de apagar los puntos.
    if (bestId !== null) this.active.set(bestId);
  }
}
