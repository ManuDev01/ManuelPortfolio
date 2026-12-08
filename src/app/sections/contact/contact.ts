import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * ============================================================
 *  06. CONTACTO — "Contact / Footer"
 * ============================================================
 *  ANCLA: #contact
 *
 *  CONTENIDO:
 *  - Formulario directo: nombre, email, mensaje + botón
 *    enviar. (Opción sin backend: mailto: o servicio como
 *    Formspree/Netlify Forms — decidir al implementar.)
 *  - Botón de copia rápida del correo: un clic copia
 *    tu email al portapapeles (feedback "¡copiado!").
 *    → usar core/services/clipboard.service.ts
 *  - Disponibilidad actual (ej: "Disponible para
 *    pasantías / proyectos freelance").
 *  - Redes sociales (GitHub, LinkedIn...).
 *  - Pie de página: crédito/año de cierre.
 *
 *  NOTAS DE DISEÑO:
 *  - Esta es la última sección: debe funcionar también
 *    como footer.
 *  - El botón de copia es más confiable que un mailto
 *    en móvil: priorízalo si solo puedes elegir uno.
 *
 *  TODO:
 *  [ ] Decidir: formulario real vs. solo botones.
 *  [ ] ClipboardService.copy() + estado temporal "copiado".
 *  [ ] Datos de contacto en portfolio.data.ts.
 */
@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {}
