import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * ============================================================
 *  SECTION TITLE — encabezado numerado reutilizable
 * ============================================================
 *  Lo usan las 6 secciones para que todas tengan el mismo
 *  encabezado visual:
 *
 *      02. Proyectos
 *      ─────────────
 *
 *  API propuesta (inputs):
 *    - number: '01' | '02' | ... | '06'
 *    - title : string  (nombre visible de la sección)
 *
 *  TODO:
 *  [ ] Declarar los inputs con input.required<string>().
 *  [ ] Markup en section-title.html + estilos.
 */
@Component({
  selector: 'app-section-title',
  imports: [],
  templateUrl: './section-title.html',
  styleUrl: './section-title.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionTitle {
  // TODO: inputs number y title (señales input.required)
}
