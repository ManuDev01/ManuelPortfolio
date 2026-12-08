import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * ============================================================
 *  02. PROYECTOS — "Featured Work"
 * ============================================================
 *  ANCLA: #projects
 *
 *  CONTENIDO:
 *  - Tus 3 o 4 proyectos MÁS SÓLIDOS (no todos: calidad
 *    por encima de cantidad).
 *  - Cada tarjeta incluye:
 *      · Nombre del proyecto.
 *      · Problema que resuelve (1-2 líneas, no descripción
 *        técnica: el BENEFICIO).
 *      · Stack técnico → usar <app-tag-list> para los chips.
 *      · Enlace al repositorio.
 *      · Demo en vivo (si existe; si no, no se muestra).
 *
 *  NOTAS DE DISEÑO:
 *  - Grid de tarjetas: 1 columna en móvil, 2 en desktop.
 *  - El proyecto más fuerte puede ir primero y ocupar más
 *    ancho (tarjeta destacada).
 *  - Los datos salen de portfolio.data.ts (proyectos[]).
 *
 *  TODO:
 *  [ ] Definir el modelo Project en core/models.
 *  [ ] Mapear proyectos con @for + <app-tag-list>.
 *  [ ] Estados hover de la tarjeta (elevación/sombra).
 */

export interface projectsItem {
  title: string;
  summary: string;
  stack: string[];
  repoUrl: string;
  demoUrl: string;
}

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  projects: projectsItem[] = [
    {
      title: '',
      summary: '',
      stack: ['Java', 'React'],
      repoUrl: '',
      demoUrl: ''
    },
  ];
}
