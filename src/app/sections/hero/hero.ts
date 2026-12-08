import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * ============================================================
 *  01. HERO — sección "Inicio" (primera pantalla)
 * ============================================================
 *  ANCLA: #hero
 *
 *  CONTENIDO:
 *  - Tu nombre (tipografía grande, protagonista).
 *  - Rol principal: "Full-Stack / Backend Developer".
 *  - Una frase corta de propuesta de valor (value
 *    proposition): qué resolvés y para quién.
 *  - Enlaces directos:
 *      · GitHub
 *      · LinkedIn
 *      · CV en PDF  (colocarlo en public/cv/)
 *  - (Opcional) CTA secundario: "Ver proyectos" con scroll
 *    a #projects.
 *
 *  NOTAS DE DISEÑO:
 *  - Es lo primero que se ve: sin párrafos largos, máximo
 *    una frase de valor + 3 enlaces.
 *  - Debe ocupar ~100dvh para que el scroll-spy arranque
 *    con la sección 01 activa.
 *
 *  TODO:
 *  [ ] Traer nombre/rol/frase/enlaces de core/data/portfolio.data.ts
 *  [ ] Estilos en hero.css (título, CTA, animación de entrada).
 */
@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {}
