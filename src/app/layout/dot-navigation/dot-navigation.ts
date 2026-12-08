import { ChangeDetectionStrategy, Component, OnDestroy, afterNextRender, inject } from '@angular/core';
import { SECTIONS } from '../../core/data/sections';
import { ScrollSpy } from '../../core/services/scroll-spy.service';
import type { SectionId } from '../../core/models/portfolio.models';

/**
 * ============================================================
 *  DOT NAVIGATION — barra lateral punteada (scroll-spy)
 * ============================================================
 *  Pinta un punto por cada sección de SECTIONS y enciende el
 *  de la sección visible, usando ScrollSpy (IntersectionObserver).
 *
 *  COMPORTAMIENTO:
 *  - Reposo:   punto de 8px con opacidad baja.
 *  - Hover o sección activa:
 *      · el punto se ilumina (color de acento),
 *      · se expande ligeramente (escala 1.5),
 *      · despliega su etiqueta al lado ("02. Proyectos")
 *        → evita la "navegación misteriosa".
 *  - Clic → scroll suave a la sección (scrollIntoView).
 *  - <768px → oculto por completo (lo navega <app-mobile-menu>).
 *
 *  CICLO:
 *  afterNextRender (primer render) → ScrollSpy.observe(ids)
 *  OnDestroy                       → ScrollSpy.stop()
 */

@Component({
  selector: 'app-dot-navigation',
  imports: [],
  templateUrl: './dot-navigation.html',
  styleUrl: './dot-navigation.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DotNavigation implements OnDestroy {
  protected readonly sections = SECTIONS;

  /** Misma signal que usa el servicio: cambia → se repinta el punto activo. */
  protected readonly active = inject(ScrollSpy).active;

  private readonly spy = inject(ScrollSpy);

  constructor() {
    // Después del primer render ya existen los <section id="...">
    // en el DOM: ahí el observer puede empezar a mirarlos.
    afterNextRender(() => this.spy.observe(SECTIONS.map((s) => s.id)));
  }

  ngOnDestroy(): void {
    this.spy.stop();
  }

  /** Lleva el scroll a la sección elegida (de forma suave). */
  protected goTo(id: SectionId): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
