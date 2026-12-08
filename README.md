# ManuelPortfolio

Portafolio tipo *landing page* de una sola página (Angular 22) con navegación
lateral punteada (*dot navigation* / scroll-spy) y 6 secciones.

---

## 🎨 Paleta de colores — "Hufflepuff + tonos tierra"

Estética: negros cálidos y amarillos/dorados, suavizados con tonos tierra
(ocre, ámbar quemado, crema) para evitar un contraste agresivo o neón.

### Variables CSS (definidas en `src/styles.css`)

```css
:root {
  /* Fondos */
  --bgPrimary: #110F0C;      /* Obsidian Warm   */
  --bgSurface: #1C1712;      /* Espresso Bark   */
  --borderSubtle: #3A2C1E;   /* Umber Soil      */

  /* Acentos */
  --accentGold: #F5B700;     /* Hufflepuff Gold */
  --accentAmber: #C97A16;    /* Burnished Amber */
  --accentEarth: #6E4F32;    /* Earth           */

  /* Texto */
  --textPrimary: #F5EFE0;    /* base            */
  --textSecondary: #A89B84;  /* Sandstone Muted */
  --textCream: #F6ECC8;      /* Parchment Cream */
}
```

### Roles en la UI

| Rol en UI | Nombre | Hex | Uso recomendado |
| --- | --- | --- | --- |
| **Fondo Principal** | *Obsidian Warm* | `#110F0C` | Fondo base del *body* y el *Hero*; evita el `#000000` puro para mantener calidez. |
| **Superficie / Tarjetas** | *Espresso Bark* | `#1C1712` | Tarjetas de proyectos, bloques de código y paneles secundarios. |
| **Bordes / Líneas** | *Umber Soil* | `#3A2C1E` | Divisores sutiles, bordes de tarjetas y puntos inactivos de la *sidebar*. |
| **Acento Principal** | *Hufflepuff Gold* | `#F5B700` | Punto activo de la *sidebar*, botón principal (*CTA*), enlaces activos y detalles clave. |
| **Acento Secundario** | *Burnished Amber* | `#C97A16` | *Hover* en botones, etiquetas de *stack* y acentos cálidos intermedios. |
| **Acento Tierra** | *Earth* | `#6E4F32` | Elementos de apoyo (badges secundarios, separadores marrones), *scrollbar*. |
| **Texto Principal** | *Parchment Cream* | `#F6ECC8` | Títulos destacados o texto de alta legibilidad con matiz cálido. |
| **Texto Base** | — | `#F5EFE0` | Texto normal sobre fondos oscuros. |
| **Texto Secundario** | *Sandstone Muted* | `#A89B84` | Párrafos descriptivos, fechas y metadatos. |

### Cómo aplicar estos tonos en el diseño

- **Barra lateral punteada (*Scroll-Spy*):** usar `--borderSubtle` (`#3A2C1E`) para los
  puntos inactivos, `--accentAmber` (`#C97A16`) al pasar el cursor (*hover*) y
  `--accentGold` (`#F5B700`) con un leve resplandor
  (`box-shadow: 0 0 10px rgba(245, 183, 0, 0.45)`) para la sección activa.
- **Tarjetas y bloques:** combinar `--bgSurface` (`#1C1712`) con bordes
  `--borderSubtle` (`#3A2C1E`). Los tonos marrones/ocre funcionan muy bien para
  *badges* de tecnologías secundarias o separadores sin competir con el amarillo
  principal.
- **Contraste y lectura:** mantener los párrafos largos en `--textSecondary`
  (`#A89B84`) o `--textPrimary` (`#F5EFE0`), reservando `#F5B700` para focos
  visuales puntuales y así evitar fatiga visual.

> **Regla:** usar siempre las variables, nunca colores sueltos. Si necesitás un
> tono nuevo, agregarlo a `:root` en `src/styles.css` con su comentario de rol.

---

## 📁 Estructura del proyecto

```
src/app/
├── app.ts / app.html / app.css     ← raíz: layout (sidebar + 6 secciones con sus #id)
├── app.routes.ts                   ← vacío a propósito (anclas, no rutas)
├── layout/
│   ├── dot-navigation/             ← 01. barra lateral punteada (scroll-spy)
│   └── mobile-menu/                ← <768px: botón flotante / menú superior
├── sections/
│   ├── hero/         (01. Inicio)          nombre, rol, value prop, GitHub/LinkedIn/CV
│   ├── projects/     (02. Proyectos)       recuadro con 3 pestañas (Frontend / FullStack / Backend) que filtra `category`; tarjetas con problema, tags, demo y lista de repos `[{title, link}]`
│   ├── stack/        (03. Stack & Setup)   columnas + sub-tarjeta "Mi entorno de trabajo"
│   ├── trajectory/   (04. Trayectoria)     timeline: exp + formación + cursos filtrados
│   ├── about/        (05. Más allá...)      bio + estantería de libros
│   └── contact/      (06. Contacto)         formulario, copia de email, disponibilidad
├── shared/
│   ├── section-title/               ← encabezado numerado reutilizable
│   └── tag-list/                    ← chips de stack
└── core/
    ├── models/portfolio.models.ts   ← interfaces de TODO
    ├── data/portfolio.data.ts       ← ✏️ todo el contenido editable (ejemplos con ⚠️)
    ├── data/sections.ts             ← fuente única de las 6 secciones (dots)
    └── services/
        ├── scroll-spy.service.ts    ← IntersectionObserver + rootMargin '-40% 0px -40% 0px'
        └── clipboard.service.ts     ← copiar correo rápido
```

## 🧭 Navegación (dot navigation)

- Puntos de 8px en reposo (`--borderSubtle`); en hover/activa se iluminan, se
  expanden y despliegan el nombre de la sección al lado.
- **Scroll-Spy** implementado con `IntersectionObserver` (no listener de `scroll`)
  y `rootMargin: '-40% 0px -40% 0px'` → el punto se enciende cuando la sección
  cruza el centro de la pantalla.
- **Responsive:** por debajo de 768px la barra se oculta y navega
  `<app-mobile-menu>` (botón flotante / menú superior minimalista).

## Development server

```bash
ng serve
```

Abre `http://localhost:4200/`. Se recarga solo al modificar archivos fuente.

## Building

```bash
ng build
```

Los artefactos quedan en `dist/`.

## Running unit tests

```bash
ng test
```

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.1.3.
