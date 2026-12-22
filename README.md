<div align="center">

# 🧪 Dorks Lab

**OSINT y Google Hacking con cabeza: construye, aprende y audita búsquedas avanzadas desde el navegador.**

![React](https://img.shields.io/badge/React-18-00ff41?style=flat-square&labelColor=161b22)
![Vite](https://img.shields.io/badge/Vite-6-00d9ff?style=flat-square&labelColor=161b22)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3-00d9ff?style=flat-square&labelColor=161b22)
![Router](https://img.shields.io/badge/React_Router-7-00ff41?style=flat-square&labelColor=161b22)
![Backend](https://img.shields.io/badge/backend-ninguno-ffb340?style=flat-square&labelColor=161b22)
![Idioma](https://img.shields.io/badge/idioma-Español-e6edf3?style=flat-square&labelColor=161b22)

[Inicio rápido](#-inicio-rápido) · [Páginas](#-las-8-páginas) · [Funcionalidades](#-funcionalidades-a-fondo) · [Despliegue](#-despliegue) · [Uso responsable](#-uso-responsable)

</div>

---

## 📡 ¿Qué es Dorks Lab?

Una **consola OSINT educativa** para dominar el *Google Hacking*: 16 operadores documentados con su estado real de soporte, un constructor de queries con validación en tiempo real, 6 casos prácticos con nivel de riesgo, 20 buscadores de pentesting y un modo defensivo para auditar tu propia exposición pública.

Todo ocurre **en tu navegador**: sin backend, sin cuentas, sin envío de datos. El build estático pesa ~122 kB gzip (JS) + ~5,5 kB (CSS).

| | |
|---|---|
| 🎯 **Enfoque** | Aprender la técnica *y* sus límites: cada operador indica si Google lo soporta hoy |
| 🛡️ **Defensivo primero** | Checklist de auditoría, self-OSINT y guía legal integrados |
| 🔒 **Privado por diseño** | Historial y progreso viven solo en tu `localStorage` |
| 📱 **Responsive y accesible** | Mobile-first, foco visible, `aria` en filtros y `prefers-reduced-motion` |

---

## 🚀 Inicio rápido

Requisitos: **Node.js 18+** (lo recomienda Vite 6) y un gestor de paquetes.

```bash
sh start.sh
```

El launcher lo hace todo por ti: comprueba Node, detecta el gestor por el lockfile, **instala dependencias si faltan** y abre el menú:

```text
Dorks Lab — acción:
  1) dev       servidor de desarrollo (default)
  2) build     build de producción
  3) preview   servir dist/
  4) install   (re)instalar dependencias
```

### Atajos del launcher

| Comando | Efecto |
| --- | --- |
| `sh start.sh --dev` | Servidor de desarrollo en `http://localhost:5173` |
| `sh start.sh --build` | Build de producción en `dist/` |
| `sh start.sh --preview` | Sirve el build (lo construye si `dist/` falta) |
| `sh start.sh --install` | Reinstala dependencias |
| `sh start.sh --pm pnpm --dev` | Fuerza el gestor de paquetes |
| `sh start.sh --dry-run --dev` | Muestra los comandos sin ejecutarlos |

Códigos de salida: `0` ok · `1` uso · `2` dependencias/entorno.

<details>
<summary>🔧 Arranque manual (sin launcher)</summary>

```bash
npm install
npm run dev        # desarrollo con recarga en caliente
npm run build      # build de producción en dist/
npm run preview    # sirve dist/ localmente
```

</details>

---

## 🗺️ Las 8 páginas

| Ruta | Página | Qué haces ahí |
| --- | --- | --- |
| `/` | **Inicio** | Hero, mapa de herramientas y aviso de uso ético |
| `/operators` | **Operadores** | Catálogo de 16 operadores con filtros y estado de soporte |
| `/builder` | **Constructor** | Queries compuestas con preview y validación en vivo |
| `/examples` | **Ejemplos** | 6 casos reales con queries explicadas y nivel de riesgo |
| `/engines` | **Buscadores** | 20 motores OSINT/threat intel con enlace directo |
| `/defensive` | **Defensivo** | Checklist de auditoría + tutorial con cuestionario |
| `/history` | **Historial** | Tus últimas 100 queries, exportables/importables |
| `/about` | **Legal** | Límites, buenas prácticas y recursos oficiales |

---

## 🧩 Funcionalidades a fondo

### 🔎 Catálogo de operadores

16 operadores (`""`, `site:`, `filetype:`, `ext:`, `intitle:`, `inurl:`, `intext:`, `allintitle:`, `before:`, `after:`, `-`, `OR`, `*`, `AROUND(n)`…) con **sintaxis, ejemplo, caso de uso y consejo** por tarjeta. Filtros por categoría (Básicos / Avanzados / Obsoletos) y **estado honesto**: *Soportado*, *Parcial* u *Obsoleto* — Google cambia el soporte y la app lo refleja.

### 🛠️ Constructor de queries

Formulario dinámico (frase exacta, dominio, tipos de archivo, título, URL, fechas, exclusiones en tags, alternativas `OR`) con:

- **Preview en tiempo real** con resaltado de sintaxis (operadores, strings, booleanos, negaciones).
- **Validación**: comillas balanceadas, operadores mal escritos, avisos de sintaxis.
- Copia al portapapeles y apertura directa en Google (con fallback `execCommand` si la API no está disponible).

### 📚 Galería de ejemplos

6 casos con queries listas para adaptar: documentos expuestos, paneles de login indexados, subdominios olvidados, fugas en terceros (GitHub/Trello/Google Docs), self-OSINT y huellas tecnológicas. Cada consulta lleva **explicación y nivel de riesgo** (2 críticos, 2 altos, 1 medio, 1 bajo).

### 🌐 Buscadores para pentesters

20 motores categorizados en 13 familias — servidores (Shodan, Censys, ZoomEye, FOFA), código (grep.app, SearchCode, PublicWWW), certificados (crt.sh), fugas (LeakIX, Intelligence X), threat intel (GreyNoise, PulseDive), vulns (Vulners)… — cada uno con **enlace directo** y copia de URL. *Contenido: Hacker IA · @hacker.ia2026.*

### 🕓 Historial local

Hasta **100 queries** (deduplicadas), re-edición en el constructor, borrado individual o total e **importación/exportación JSON**. Nada sale de tu equipo.

### 🛡️ Modo defensivo

- **Checklist persistente** de revisión (documentos, subdominios, paneles, terceros, self-OSINT).
- **Queries de auditoría** preconfiguradas para tu propio dominio.
- **Tutorial «De la pregunta al hallazgo»** con pasos y **cuestionario** cuyo progreso se guarda.
- Guía de protección frente a dorks.

---

## 🎨 Diseño

Estética *cybersecurity* con tema oscuro, glassmorphism y acentos verde/cyan:

| Token | Color | Uso |
| --- | --- | --- |
| `--primary` | `#00ff41` | Verde Matrix: acentos, estados ok |
| `--accent` | `#00d9ff` | Cyan: enlaces y etiquetas |
| `--background` | `#0d1117` | Fondo con rejilla y degradados radiales |
| `--surface` / `--surface-raised` | `#161b22` / `#1b232d` | Paneles y controles |
| `--warning` / `--danger` | `#ffb340` / `#ff5c5c` | Avisos y riesgos |

- **Tipografía**: Space Grotesk (UI) + IBM Plex Mono (queries y datos).
- **Movimiento**: transiciones y *stagger* con Framer Motion, desactivados con `prefers-reduced-motion`.
- **Detalles**: borde de foco visible, *skip-link*, objetivos táctiles ≥ 44 px en punteros gruesos.

---

## 🗂️ Estructura del proyecto

```text
google-dorks-app/
├── start.sh                  # launcher de inicio (menú + detección)
├── index.html                # meta, fuentes y punto de entrada
├── src/
│   ├── components/           # Header, Footer, OperatorCard, EngineCard,
│   │                         # QueryBuilder, QueryDisplay, ExampleGallery,
│   │                         # SearchHistory, Tutorial, CopyButton
│   ├── pages/                # Home, Operators, Builder, Examples, Engines,
│   │                         # Defensive, History, About, NotFound
│   ├── data/                 # operatorsData, examplesData, enginesData
│   ├── hooks/                # useLocalStorage, useSearchHistory
│   ├── utils/                # queryGenerator, clipboard (con fallback)
│   └── styles/               # variables.css (tokens), global.css (componentes)
├── DEPLOYMENT.md             # Vercel, Netlify y GitHub Pages
└── dist/                     # build de producción
```

---

## ⚙️ Stack y scripts

React 18 · Vite 6 · React Router 7 · Tailwind CSS 3 · Framer Motion · Lucide React · react-hot-toast · copy-to-clipboard.

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve la build localmente |

---

## 💾 Datos locales

| Clave de `localStorage` | Contenido |
| --- | --- |
| `google-dorks-history` | Historial de queries |
| `dorks-lab-checklist` | Progreso del checklist defensivo |
| `dorks-lab-quiz` | Respuestas del cuestionario del tutorial |

Para reiniciar el estado: borra esas claves desde las herramientas de desarrollo del navegador (o usa el botón «Limpiar» de la página Historial, con confirmación).

---

## 🚢 Despliegue

La app es **100 % estática**: genera `dist/` y súbelo a cualquier hosting. La guía completa está en [DEPLOYMENT.md](DEPLOYMENT.md):

- **Vercel** — importa el repo, framework Vite, output `dist/`.
- **Netlify** — build `npm run build`, publish `dist/` + `_redirects` para SPA.
- **GitHub Pages** — workflow con `upload-pages-artifact` y copia `index.html` → `404.html`.

---

## ⚖️ Uso responsable

> **Solo información ya indexada, solo con autorización.**

Las técnicas de esta app buscan datos públicos, pero rastrear o acceder a sistemas ajenos sin permiso puede constituir un delito: en España el Código Penal tipifica el acceso no autorizado y la intromisión en la intimidad, y el RGPD añade obligaciones sobre los datos personales. Úsalo sobre **dominios propios o con autorización por escrito**, no difundas datos personales encontrados y reporta los hallazgos por canales oficiales. La app incluye la guía legal completa en `/about` y recursos oficiales (INCIBE, AEPD) en el pie.

---

## ❓ Solución de problemas

<details>
<summary><b>Puerto 5173 ocupado</b></summary>

Usa otro puerto: `npm run dev -- --port 5180`.
</details>

<details>
<summary><b>«Node.js no está instalado» o versión antigua</b></summary>

El launcher exige Node 18+ (Vite 6). En Ubuntu/Debian: `sudo apt install nodejs npm` o instala desde [nodejs.org](https://nodejs.org).
</details>

<details>
<summary><b>El botón «Copiar» no funciona</b></summary>

La API `navigator.clipboard` requiere contexto seguro (HTTPS o `localhost`). La app intenta el fallback `execCommand` automáticamente; si tu navegador lo bloquea, selecciona el texto manualmente.
</details>

<details>
<summary><b>Las rutas directas fallan al desplegar</b></summary>

Es una SPA: el hosting debe reescribir todo a `index.html`. En GitHub Pages copia `dist/index.html` a `dist/404.html` tras el build (ver [DEPLOYMENT.md](DEPLOYMENT.md)).
</details>

---

<div align="center">

**Dorks Lab** — hecho para aprender OSINT con criterio.  
*Los buscadores listados en `/engines` pertenecen a sus autores; el contenido de esa sección es de Hacker IA (@hacker.ia2026).*

</div>