import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * ============================================================
 *  MOBILE MENU — navegación para pantallas pequeñas
 * ============================================================
 *  Por debajo de 768px la barra lateral punteada se oculta
 *  (taparía el contenido en un celular) y este componente
 *  toma su lugar.
 *
 *  OPCIONES DE DISEÑO (elegir una al implementar):
 *  A) Botón flotante (FAB) en una esquina que al tocarlo
 *     despliega una lista vertical con las 6 secciones.
 *  B) Menú superior minimalista fijo: 6 nombres o íconos
 *     en una barra delgada con scroll horizontal.
 *
 *  COMPORTAMIENTO:
 *  - Solo se renderiza/muestra en <768px (media query o
 *    BreakpointObserver de Angular CDK).
 *  - Al tocar una opción: scroll suave a la sección y
 *    cierra el menú si está abierto.
 *  - Debe reutilizar la MISMA lógica de sección activa que
 *    <app-dot-navigation> (ambos leen de ScrollSpy).
 *
 *  TODO:
 *  [ ] Definir si es FAB o barra superior (decisión de diseño).
 *  [ ] Estados: cerrado / abierto (signal local).
 *  [ ] Estilos en mobile-menu.css + breakpoint 768px.
 */
@Component({
  selector: 'app-mobile-menu',
  imports: [],
  templateUrl: './mobile-menu.html',
  styleUrl: './mobile-menu.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileMenu {}
