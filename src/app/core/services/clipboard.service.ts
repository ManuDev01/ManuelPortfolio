import { Injectable } from '@angular/core';

/**
 * ============================================================
 *  CLIPBOARD SERVICE — copiar texto al portapapeles
 * ============================================================
 *  Lo usa la sección 06 (Contacto) para el botón de copia
 *  rápida del correo:
 *
 *      [ tu-correo@ejemplo.com ]  [Copiar] → "¡copiado!"
 *
 *  IMPLEMENTACIÓN:
 *  - Usar la API moderna `navigator.clipboard.writeText(text)`.
 *  - Envolver en try/catch: en http:// (sin HTTPS) o en
 *    navegadores viejos puede fallar → ofrecer un fallback
 *    con document.execCommand('copy') o simplemente mostrar
 *    el correo seleccionable.
 *  - Devolver una promesa para que el componente muestre el
 *    estado "copiado" (idealmente con una signal local).
 *
 *  TODO:
 *  [ ] Método copy(text: string): Promise<boolean>.
 *  [ ] Manejar el caso de error (devolver false).
 */
@Injectable({ providedIn: 'root' })
export class Clipboard {
  // TODO: async copy(text: string): Promise<boolean> { ... }
}
