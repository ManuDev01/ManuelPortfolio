import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * ============================================================
 *  05. MÁS ALLÁ DEL CÓDIGO — "About & Shelf"
 * ============================================================
 *  ANCLA: #about
 *
 *  CONTENIDO:
 *
 *  A) Bio personal (breve)
 *     - 2-4 frases: quién sos fuera del código, cómo
 *       trabajás, qué te interesa. Tono humano, no CV.
 *
 *  B) Estantería de libros leídos ("shelf")
 *     - Lista minimalista o cuadrícula compacta con:
 *         · Título
 *         · Autor
 *         · UNA línea de qué aprendiste (aplicada a
 *           desarrollo, arquitectura o producto)
 *     - NO crear una sección gigante solo para libros:
 *      aquí viven integrados, dan personalidad y
 *       demuestran aprendizaje continuo sin quitarle
 *       protagonismo a los proyectos.
 *
 *  NOTAS DE DISEÑO:
 *  - Opción visual: miniaturas de portadas si tienes los
 *    assets (public/books/), si no, lista tipográfica.
 *  - No exagerar: 4-8 libros alcanzan.
 *
 *  TODO:
 *  [ ] Modelo Book { title, author, takeaway, cover? }.
 *  [ ] Bio y libros en portfolio.data.ts.
 *  [ ] Estilos: bio a ancho de lectura cómodo (~60ch).
 */
@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {}
