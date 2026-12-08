import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * ============================================================
 *  04. TRAYECTORIA — "Experience & Education" (timeline)
 * ============================================================
 *  ANCLA: #trajectory
 *
 *  CONTENIDO: un timeline vertical minimalista que MEZCLA,
 *  en orden cronológico inverso (lo más reciente arriba):
 *
 *  - Experiencia laboral / freelance
 *      · rol, empresa/proyecto, periodo, 1-2 logros.
 *  - Formación académica
 *      · carrera, universidad, periodo.
 *  - Cursos y certificaciones más relevantes
 *      · SOLO los que respalden tu stack principal o
 *        especializaciones complejas. FILTRA los cursos
 *        introductorios (no aportan señal).
 *      · Con enlace a la credencial (badge "Ver credencial").
 *
 *  NOTAS DE DISEÑO:
 *  - Línea vertical con puntos/marcadores; cada ítem a un
 *    lado (o alternando lados en desktop si se quiere).
 *  - Distinguir tipo de ítem (trabajo / estudio / curso)
 *    con un ícono o color sutil, no con tarjetas enormes.
 *
 *  TODO:
 *  [ ] Modelo TimelineItem { kind: 'work' | 'education' | 'course' }.
 *  [ ] Datos en portfolio.data.ts (mezclados y ordenados).
 *  [ ] Filtro de cursos: solo los que estén marcados como
 *      "relevante: true" o con credencial.
 */
@Component({
  selector: 'app-trajectory',
  imports: [],
  templateUrl: './trajectory.html',
  styleUrl: './trajectory.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Trajectory {}
