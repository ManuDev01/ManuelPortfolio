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
 *  - sections/projects → stack de cada tarjeta (ya conectado).
 *  - sections/stack    → los grupos de tecnologías (pendiente).
 *
 *  API (inputs con señales):
 *    - tags    : string[]            (obligatorio)
 *                ej: ['Angular', 'RxJS']
 *    - variant?: 'default' | 'muted' (opcional)
 *                'default' → tecnología principal (ámbar)
 *                'muted'   → herramienta secundaria (tierra)
 *
 *  TODO:
 *  [ ] Conectarlo en sections/stack cuando se implemente.
 *  [ ] (Opcional) iconos por tecnología.
 */
@Component({
  selector: 'app-tag-list',
  imports: [],
  templateUrl: './tag-list.html',
  styleUrl: './tag-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TagList {
  /** Etiquetas a mostrar. (Público: se enlaza desde el componente padre.) */
  readonly tags = input.required<readonly string[]>();

  /** Variante visual (principal vs. secundaria). */
  readonly variant = input<'default' | 'muted'>('default');
}
