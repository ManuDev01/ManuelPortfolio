import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * ============================================================
 *  TAG LIST — chips/tags de stack (reutilizable)
 * ============================================================
 *  Muestra una fila de etiquetas tecnológicas:
 *
 *      [ Angular ] [ TypeScript ] [ Node.js ]
 *
 *  Lo usan:
 *  - sections/projects → stack de cada tarjeta.
 *  - sections/stack    → los grupos de tecnologías.
 *
 *  API propuesta (inputs):
 *    - tags: string[]            (ej: ['Angular', 'RxJS'])
 *    - variant?: 'default' | 'muted'  (para diferenciar
 *      "tecnología principal" de "herramienta secundaria")
 *
 *  TODO:
 *  [ ] Declarar inputs con input.required / input().
 *  [ ] Estilos de chip en tag-list.css (bordes, tamaños).
 */
@Component({
  selector: 'app-tag-list',
  imports: [],
  templateUrl: './tag-list.html',
  styleUrl: './tag-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TagList {
  // TODO: inputs tags y variant (señales input)
}
