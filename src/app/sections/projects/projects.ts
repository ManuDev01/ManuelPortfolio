import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { PORTFOLIO } from '../../core/data/portfolio.data';
import { TagList } from '../../shared/tag-list/tag-list';
import type { ProjectCategory } from '../../core/models/portfolio.models';

/**
 * ============================================================
 *  02. PROYECTOS — "Featured Work" con recuadro de pestañas
 * ============================================================
 *  ANCLA: #projects
 *
 *  QUÉ MUESTRA: un recuadro con 3 pestañas que filtran la
 *  lista `PORTFOLIO.projects` según el campo `category`:
 *
 *      ┌──────────┬──────────┬──────────┐
 *      │ Frontend │ FullStack│ Backend  │   ← pestañas
 *      ├──────────┴──────────┴──────────┤
 *      │  tarjetas de la categoría       │
 *      │  elegida (solo las que          │
 *      │  coinciden en category)         │
 *      └─────────────────────────────────┘
 *
 *  DATOS: core/data/portfolio.data.ts → projects[]
 *  Cada proyecto tiene:
 *    - category: 'Frontend' | 'FullStack' | 'Backend'  (el filtro)
 *    - repos: ProjectRepo[] → lista de { title, link }.
 *      Un proyecto FullStack suele tener 2 repos (front + back),
 *      por eso NO es un solo `repoUrl` sino una lista.
 *    - stack → se pinta con <app-tag-list>.
 *
 *  FILTRO:
 *  - `activeTab` (signal) guarda la pestaña elegida.
 *  - `filtered` (computed) recalcula la lista al cambiar la
 *    pestaña → solo se repinta el grid, no toda la página.
 *
 *  TODO:
 *  [ ] Contar proyectos por pestaña y mostrar el número en la
 *      etiqueta (ej: "FullStack (2)").
 *  [ ] Decidir si al cambiar de pestaña se mantiene el scroll
 *      (normalmente sí: no molestar al usuario).
 *  [ ] Estado vacío por si una categoría no tiene proyectos.
 */
@Component({
  selector: 'app-projects',
  imports: [TagList],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  /** Las 3 pestañas del recuadro, en el orden en que se muestran. */
  protected readonly tabs: ProjectCategory[] = ['Frontend', 'FullStack', 'Backend'];

  /** Pestaña seleccionada ahora mismo. */
  protected readonly activeTab = signal<ProjectCategory>('FullStack');

  /** Todos los proyectos (datos de portfolio.data.ts). */
  private readonly all = PORTFOLIO.projects;

  /** Lista filtrada: solo los proyectos de la pestaña activa. */
  protected readonly filtered = computed(() =>
    this.all.filter((project) => project.category === this.activeTab()),
  );

  /** Cambia de pestaña (click en el tab). */
  protected selectTab(tab: ProjectCategory): void {
    this.activeTab.set(tab);
  }
}
