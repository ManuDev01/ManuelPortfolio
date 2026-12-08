import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * ============================================================
 *  03. STACK & SETUP — "Tech & Tools"
 * ============================================================
 *  ANCLA: #stack
 *
 *  CONTENIDO (3 columnas o pestañas limpias):
 *
 *  1) Lenguajes & Frameworks
 *     - Lo que usas para programar a diario.
 *     - Ordenar por nivel de dominio, no alfabético.
 *
 *  2) Bases de Datos & DevOps
 *     - Bases de datos, Docker, CI/CD, cloud, etc.
 *
 *  3) Entorno / Setup → sub-tarjeta "Mi entorno de trabajo"
 *     - Editores/IDEs, SO, terminal, hardware.
 *     - IMPORTANTE: NO mezclarlo con el stack técnico.
 *       Los reclutadores miran primero tus tecnologías;
 *       el setup va en una sub-tarjeta aparte (un estándar
 *       muy popular en portafolios: "Uses").
 *
 *  NOTAS DE DISEÑO:
 *  - Cada grupo usa <app-tag-list> para sus chips.
 *  - Si la sección crece demasiado, usar pestañas
 *    (tabs) en vez de apilar todo.
 *
 *  TODO:
 *  [ ] Decidir: 3 columnas (grid) o pestañas (tabs).
 *  [ ] Modelos: StackGroup[] y SetupItem[] en core/models.
 *  [ ] Estilos: agrupación visual clara entre las 3 zonas.
 */
@Component({
  selector: 'app-stack',
  imports: [],
  templateUrl: './stack.html',
  styleUrl: './stack.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Stack {}
