import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DotNavigation } from './layout/dot-navigation/dot-navigation';
import { MobileMenu } from './layout/mobile-menu/mobile-menu';
import { Hero } from './sections/hero/hero';
import { Projects } from './sections/projects/projects';
import { Stack } from './sections/stack/stack';
import { Trajectory } from './sections/trajectory/trajectory';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';

/**
 * ============================================================
 *  APP — raíz del portafolio (landing page de una sola página)
 * ============================================================
 *
 *  LAYOUT GENERAL:
 *
 *  ┌────────┬──────────────────────────────────────┐
 *  │ dots   │  01. hero                            │
 *  │  •     │  02. projects                        │
 *  │  •     │  03. stack                           │
 *  │  •     │  04. trajectory                      │
 *  │ (fija) │  05. about                           │
 *  │        │  06. contact                         │
 *  └────────┴──────────────────────────────────────┘
 *   sidebar      <main> con las 6 secciones
 *   punteada     (cada una con su id para el scroll-spy)
 *
 *  RESPONSIVE:
 *  - ≥768px: se ve <app-dot-navigation /> (barra lateral punteada).
 *  - <768px: la barra se oculta y entra <app-mobile-menu />
 *            (botón flotante / menú superior minimalista).
 *
 *  TODO (cuando se implemente):
 *  [x] Conectar el scroll-spy → hecho: <app-dot-navigation>
 *      usa ScrollSpy (IntersectionObserver) + SECTIONS.
 *  [x] Padding de .content en desktop (los puntos no tapan
 *      el texto); falta darle estilo general al layout.
 */
@Component({
  selector: 'app-root',
  imports: [DotNavigation, MobileMenu, Hero, Projects, Stack, Trajectory, About, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
