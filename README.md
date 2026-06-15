# México Evalúa — Prototipo "Editorial Evidence"

Demo navegable, dinámico y accesible del home de **México Evalúa** (centro de
pensamiento que evalúa políticas públicas en México). Adapta el **contenido real**
del sitio al **mockup de rediseño "Editorial Evidence"** (diseñado en Stitch) y lo
convierte en un sitio funcional con Vite + Tailwind + d3.

Construido como propuesta para una postulación de Webmaster / Desarrollador web.

> ⚠️ **No es el sitio oficial.** Es un prototipo. El contenido editorial (títulos,
> fechas, micrositios) se basa en mexicoevalua.org; los **datos del mapa son
> ilustrativos (ficticios)** y están etiquetados como tales en la interfaz.

---

## 🎨 Sistema de diseño "Editorial Evidence"

Portado fielmente del mockup (`DESIGN.md`):

- **Color:** Midnight Navy `#0B2A4A` (autoridad) + Coral `#E84A3F` (acento), sobre un
  blanco azulado `#f8f9ff`. Capas tonales (`surface` → `surface-container`) en vez de
  degradados genéricos.
- **Tipografía:** **Inter** con jerarquía por escala y peso (tokens `display-lg`,
  `headline-md`, `body-lg`, `label-md`…). Sin mezcla de fuentes.
- **Forma:** esquinas de 12–24px, badges tipo pill.
- **Profundidad:** "editorial shadow" (sombra difusa sutil que se intensifica y eleva
  la tarjeta en hover) + glassmorphism en la navegación y el dashboard.
- **Micro-animaciones premium:** reveal al scroll, contador y barras animadas, navbar
  que encoge con blur, subrayado animado en la nav, zoom de imágenes, íconos que rotan,
  botón coral con resorte. Todo respeta `prefers-reduced-motion`.

---

## 🚀 Cómo correr

Requisitos: **Node.js 18+** y npm.

```bash
npm install      # instala dependencias
npm run dev      # desarrollo → http://localhost:5173
npm run build    # build de producción → /dist
npm run preview  # sirve /dist localmente → http://localhost:4173
```

---

## 🧱 Stack

- **Vite** + **JavaScript vanilla** (ES modules, sin frameworks pesados).
- **Tailwind CSS** (v3) con los tokens del mockup en `tailwind.config.js`.
- **d3-geo / d3-scale / d3-selection** para el mapa coroplético.
- Sin backend (el newsletter es una simulación de demo).

---

## 📁 Estructura

```
.
├── index.html              # markup semántico (header/nav/main/sections/footer)
├── tailwind.config.js      # tokens "Editorial Evidence" (color, tipografía, spacing)
├── vercel.json             # deploy en Vercel
├── public/
│   ├── favicon.svg · robots.txt
│   ├── geojson/mexico-estados.json   # 32 entidades
│   └── img/                          # placeholders SVG editoriales (~1 KB)
└── src/
    ├── main.js             # renderiza contenido e inicializa módulos
    ├── style.css           # tokens CSS, editorial-shadow, coral-btn, reveal, a11y
    ├── data/contenido.js   # capa de datos (programas, artículos, micrositios, indicadores)
    └── modules/
        ├── counter.js      # contador animado al entrar en viewport
        ├── carousel.js     # carrusel de micrositios (teclado + swipe)
        ├── choropleth.js   # mapa d3-geo (tooltip, leyenda, 2 indicadores)
        ├── filtros.js      # chips de los 7 programas (resaltado)
        ├── novedades.js    # resaltado de "lo nuevo"
        └── ui.js           # reveal, nav-scroll, barras, menú móvil, newsletter
```

---

## ✨ Elementos dinámicos

| Elemento | Descripción |
|---|---|
| **Contador animado** | El "18" del hero cuenta hacia arriba al entrar en viewport. |
| **Barras del monitor** | Las barras del dashboard del hero se animan al ser visibles. |
| **Carrusel de micrositios** | Responsivo (1/2/4 por vista), **teclado (← →)** y **swipe** (Pointer Events), con dots y controles accesibles. |
| **Mapa coroplético** | `d3-geo` con GeoJSON de 32 estados, escala coral, **tooltip** al hover y al foco por teclado, **leyenda** por tramos, y **2 indicadores conmutables** (Estado de Derecho / Fiscalías). |
| **Filtro de 7 programas** | Los íconos de programa actúan como chips: resaltan su contenido y atenúan el resto; anuncio `aria-live`. |
| **Resaltar lo nuevo** | Badge **"Nuevo"** calculado contra la fecha actual (ventana 21 días); las investigaciones se ordenan de más reciente a más antigua. |
| **Navbar inteligente** | Encoge y aplica glassmorphism al hacer scroll. |

---

## 🔵 Qué es real vs. ilustrativo

**Real (extraído de mexicoevalua.org):**
- **Investigaciones:** las 5 más recientes con su título, fecha, **miniatura** y
  **enlace** reales (abren el artículo en el sitio oficial).
- **Micrositios:** los 6 reales (Data Justicia, Números de Erario, Red Justicia,
  Policía Desprotegida, Aprender Parejo, Justicia Digital) con su **banner** y enlace.
- **Proyectos destacados:** ¡A romper barreras!, De la Violencia a la Pacificación y
  El Sextante, con banner y enlace reales.
- **Programas:** los 7 ejes con sus URLs reales (nav, footer y chips).
- Las miniaturas se **descargaron y optimizaron a WebP** (~32 KB c/u, 452 KB en total)
  y se sirven localmente desde `/public/img` (el demo es autocontenido).

**Ilustrativo (ficticio, solo demo):** los valores de los **indicadores del mapa**
(Índice de Estado de Derecho / Eficiencia de Fiscalías), el monitor de gasto del hero
y la cifra del contador. Etiquetados como ilustrativos en la interfaz.

---

## ♿ Accesibilidad y rendimiento (Lighthouse, build de producción)

| Categoría | Score |
|---|---|
| **Accesibilidad** | **100** |
| Best Practices | 100 |
| SEO | 100 |
| Performance | 96–99 |

(LCP ≈ 1.6 s · TBT 0 ms · **CLS 0.007**)

Optimizaciones aplicadas (auditoría con agentes especializados de rendimiento, UX/UI y SEO):
- **LCP**: el primer slide del hero se renderiza como **HTML estático** + `preload` de su imagen, para que el LCP no dependa de la ejecución de JS.
- **CLS 0.007**: dimensiones explícitas en imágenes y caja fija de 1em para los íconos (evita el reflujo de la fuente Material Symbols).
- **Bundle**: `d3` va en un **chunk aparte** que se carga de forma diferida cuando el mapa entra en viewport (bundle crítico 27 KB vs 61 KB).
- **SEO**: Open Graph + Twitter Card, imagen social 1200×630, **JSON-LD** (Organization + WebSite), canonical, theme-color, `sitemap.xml` y enlaces reales (sin `href="#"`).

Medidas: HTML semántico, skip-link, foco visible, navegación completa por teclado
(menú, carrusel, chips, estados del mapa, radios de indicador), contraste AA (paleta
ajustada donde el mockup no cumplía), `alt`/`aria-label`, `aria-live`, áreas táctiles
≥ 24px, `prefers-reduced-motion`, idioma `es` y todo el texto en español.

> Reproducir: `npm run build && npm run preview`, luego Chrome DevTools → Lighthouse.

---

## ▲ Deploy en Vercel

Incluye `vercel.json` (framework `vite`, salida `dist`).

```bash
npm i -g vercel
vercel          # preview
vercel --prod   # producción
```

Vercel también detecta Vite automáticamente al importar el repo.
**Build:** `npm run build` · **Output:** `dist`.

> **Tras el primer deploy**, reemplaza el placeholder `https://mexico-evalua-prototipo.vercel.app/`
> por tu dominio real en: `index.html` (canonical, `og:url`, `og:image`, JSON-LD),
> `public/sitemap.xml` y `public/robots.txt`. (Búscalo con `grep -rn "mexico-evalua-prototipo.vercel.app"`.)

---

## 📝 Notas

- El **mockup original** de Stitch está en `stitch_m_xico_eval_a_information_hub/`
  (pantallas móvil + animado y `DESIGN.md`). Este proyecto lo reimplementa como sitio
  funcional, accesible y data-driven.
- Las imágenes son las **miniaturas reales del sitio**, descargadas y optimizadas a WebP
  y servidas localmente; no se hace hotlink a terceros.
- La capa de datos (`src/data/contenido.js`) está separada del render: conectar un CMS o
  API real solo implica reemplazar esa fuente.
