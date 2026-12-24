# POS Pequeño — "The Renaissance"

Sistema POS web pequeño. Proyecto en etapa inicial: dashboard de métricas y movimientos.

## Stack
- Frontend (actual): HTML5, CSS3, JavaScript (vanilla)
- Bootstrap 5.3 (CDN) + Bootstrap Icons (CDN)
- Sin bundler/build por ahora
- Backend (actual): NestJS (Node.js) como **API JSON**, organizado con **arquitectura hexagonal**. El front consume datos con `fetch()`; el backend no renderiza el HTML.

## Estructura

```text
public/                          # Frontend estático (lo que ve el navegador)
  index.html                     # landing / entrada
  dashboard.html                 # vista de métricas y movimientos
  login.html / register.html     # autenticación (validación local)
  productos.html / productos-nuevo.html
  ventas.html / venta-nueva.html
  compras.html / compra-nueva.html / gasto-nuevo.html
  plan-secciones.md              # plan de secciones, navegación y reglas UX
  footer.html                    # placeholder vacío
  css/
    index.css                    # base: tokens (:root), [data-theme="dark"], reset, botones, header/nav, campos, toggle de tema, foco, reduced-motion
    landing.css                  # hero, secciones, mockup, CTA, footer (index.html)
    auth.css                     # layout de login/register
    app-shell.css                # sidebar, main-content, topbar
    dashboard.css                # métricas, gráficas, tabla de movimientos
    sections.css                 # toolbar, buscador, status badges, acciones, form-card
  js/
    main.js                      # utilidades comunes (formato moneda, fechas, etc.)
    dashboard.js                 # lógica del dashboard
    theme-init.js                # aplica data-theme en <head> antes del primer pintado
    theme.js                     # botón flotante de tema (sol/luna, localStorage)
    auth.js                      # validación login/register + toggle de contraseña
    products.js                  # filtros/badges/validación de productos
    sales.js                     # filtros/KPIs/validación de ventas
    purchases.js                 # filtros/KPIs/validación de compras y gastos

src/                             # Backend NestJS (API)
  domain/                        # núcleo de negocio (NO depende de Nest/HTTP/DB)
    ports/                       # contratos/interfaces (ej. GreetingRepositoryPort)
  application/                   # casos de uso (orquestan el dominio usando puertos)
    use-cases/
  infrastructure/                # detalles técnicos (lo "cambiable")
    adapters/                    # implementaciones de puertos (memoria/DB/etc.)
    http/                        # controllers HTTP (traducen request/response)
    modules/                     # módulos Nest: wiring/composición (inyección de dependencias)
  main.ts                        # arranque: crea la app y sirve `public/`
```

### Por qué va cada cosa donde va (hexagonal)
- **`domain/` (adentro, lo más estable):** reglas y modelos del negocio + **puertos** (interfaces que dicen *qué* se necesita, no *cómo*). No importa Nest, Express ni la DB; por eso es fácil de probar y no se rompe si cambias de tecnología.
- **`application/` (casos de uso):** coordina el dominio para cumplir una acción (ej. "obtener métricas"). Depende de los puertos del dominio, nunca de detalles concretos (ni SQL, ni HTTP).
- **`infrastructure/` (afuera, lo reemplazable):** implementa los puertos y expone la app al mundo. `http/` recibe peticiones y llama casos de uso; `adapters/` habla con DB/memoria/servicios externos; `modules/` es la composición de Nest donde se conecta qué implementación concreta usa cada puerto (ej. `GREETING_REPOSITORY_PORT -> StaticGreetingRepository`).
- **Regla de dependencia:** `infrastructure -> application -> domain`. El dominio no conoce a nadie de afuera.
- **`public/` separado de `src/`:** `src/` compila a `dist/` (backend). El HTML/CSS/JS es estático del front; se sirve tal cual y se mantiene independiente del backend (el front solo consume `/api/...` con `fetch`). Esto respeta la decisión "backend = API JSON, no renderiza la UI".

### Dónde cambiar el "Hello World" y la ruta de ejemplo
- El texto "Hello World" de prueba vive en `src/infrastructure/adapters/static-greeting.repository.ts` (método `getGreeting()`).
- La ruta HTTP que lo expone está en `src/infrastructure/http/app.controller.ts` como `GET /api/health` (bajo el prefijo `api`).
- La página principal es `public/index.html` y se sirve en `GET /` porque `src/main.ts` monta `public/` como archivos estáticos (`useStaticAssets`). Por eso el "Hello World" se movió de `/` a `/api/health`: así `/` queda libre para el `index.html`.

## Convenciones
- Clases CSS: `kebab-case` con estilo BEM ligero (`bloque__elemento--modificador`).
- IDs: solo para ganchos JS/elementos únicos (ej. `#totalSalesValue`, `#salesChart`).
- JS: funciones pequeñas (`renderMetrics`, `renderSalesChart`, `formatCurrency`); sin lógica inline en HTML.
- No agregar librerías sin confirmar; mantener stack simple.
- CSS separado por sección/conjunto de secciones: cada HTML carga `css/index.css` (base) + los módulos que usa; `:root` y `[data-theme="dark"]` siguen centralizados en `css/index.css`.
- Rutas relativas (`css/...`, `js/...`) para que funcione tanto por Nest (`GET /`) como abriendo el HTML estático.
- Accesibilidad: labels + `:focus-visible` visible + `aria-invalid`/`role="alert"`/`role="status"` en formularios; respetar `prefers-reduced-motion` (incluye `position: static` en header sticky).

## Módulo Dashboard
- Métricas: ventas totales, gastos totales, efectivo en caja, compras (`#totalSalesValue`, `#totalExpensesValue`, `#cashOnHandValue`, `#totalPurchasesValue`).
- Gráficas (canvas): `#salesChart`, `#expensesChart` (Chart.js por CDN cuando se implemente).
- Movimientos recientes: tabla `#movementsTable` / `#movementsTableBody`.

## UI / Accesibilidad (fotosensibilidad)
- Paleta suave (off-white + acentos desaturados). Evitar rojo/negro saturado, blanco/negro puros y animaciones/parpadeos.
- Variables de color centralizadas en `public/css/index.css` (`:root`).
- Contraste legible sin brillo extremo.
- **Modo oscuro opt-in (no predeterminado):** activado por el usuario con el botón flotante `#themeToggle` (ícono sol en estándar, luna en oscuro). Persiste en `localStorage` (`"theme"` = `"standard"` / `"dark"`) y se aplica con `data-theme="dark"` en `<html>` desde `js/theme-init.js` (cargado en `<head>` de las 11 páginas) para evitar parpadeo claro→oscuro. `js/theme.js` solo gestiona el click, `aria-pressed` y el ícono.
- Nav landing fija/sticky con links centrados al mismo nivel del logo; en `login.html`/`register.html` la marca va a la izquierda y los botones a la derecha (`.landing-nav--auth`). En las páginas de la app el logo del sidebar enlaza a `index.html`.

## Cómo ejecutar
- **Front + API (recomendado):** `npm run start:dev` y abrir `http://localhost:3000/` (sirve `public/index.html`; la API queda bajo `/api/...`).
- **Solo front (estático):** abrir `public/index.html` con Live Server / navegador. No requiere instalación.

## Decisiones (2026-04-06)
- **Frontend:** mantener HTML/CSS/JS + Bootstrap (sin framework/bundler por ahora).
- **Nombres:** clases `kebab-case` con BEM ligero (`bloque__elemento--modificador`); IDs solo como ganchos JS.
- **Paleta fotosensible:** off-white + acentos desaturados; evitar negro/blanco puros, rojo/negro saturados y animaciones/parpadeos. Contraste legible sin brillo extremo.
- **Estructura de vistas:** archivos separados por sección (no un dashboard gigante). Navegación entre páginas con links; animación suave de entrada solo con CSS y respetando `prefers-reduced-motion`.
- **Estructura frontend (UI):** orientar a Atomic Design (átomos → moléculas → organismos → plantillas → páginas) como convención de nombres/carpetas; con HTML/CSS/JS vanilla se aplica de forma manual (sin componentes reales).
- **Backend:** NestJS como **API JSON** (no renderiza la UI).
  - Flujo: el front hace `fetch('/api/...')` -> backend (caso de uso) -> responde JSON -> JS renderiza.
  - Endpoints previstos: `/api/metrics/`, `/api/movements/`, `/api/auth/login/` (contrato a definir).
- **Arquitectura backend:** hexagonal (dominio / puertos / adaptadores). Misma idea que clean architecture (dependencias hacia el dominio), pero con menos ceremonia para el tamaño actual; se puede evolucionar a clean architecture si el dominio crece.
- **Código:** comentado de forma didáctica para aprender (no vibe coding).

## Cambios realizados (12/22/26) — reorganización a hexagonal
- **Se movió el front a `public/`** (`*.html`, `css/`, `js/`): separa lo estático (front) de `src/` (backend). Así `src/` solo compila a API (`dist/`) y el front queda independiente, consumiendo la API por `fetch()`.
- **`src/main.ts`:** se tipó la app como `NestExpressApplication` y se agregó `app.useStaticAssets(join(process.cwd(), 'public'))` para servir `public/` (y que `GET /` entregue `index.html`). Se usa `process.cwd()` para resolver la carpeta desde la raíz del proyecto al ejecutar.
- **Se reestructuró `src/` a hexagonal:** se eliminaron `app.controller.ts/service/module.ts` del root y se crearon `domain/ports`, `application/use-cases`, `infrastructure/{http,adapters,modules}`. Motivo: separar negocio (dominio) de casos de uso y de detalles técnicos (HTTP/DB), con dependencias hacia adentro.
- **Puerto + adaptador de ejemplo:** `GreetingRepositoryPort` (dominio) define el contrato; `StaticGreetingRepository` (infra) lo implementa; `GetGreetingUseCase` (application) lo usa; `AppModule` (infra/modules) los conecta por inyección de dependencias.
- **Ruta de prueba movida:** el "Hello World" pasó de `GET /` a `GET /api/health` (`src/infrastructure/http/app.controller.ts`) para liberar `/` al `index.html`. El texto está en `src/infrastructure/adapters/static-greeting.repository.ts`.
- **`tsconfig.json`:** se agregaron `paths` (`@domain/*`, `@application/*`, `@infrastructure/*`) para imports por capa (alias). No se usó `baseUrl` por estar deprecado en TS6.
- **Test e2e actualizado:** apunta a `/api/health` y al nuevo `AppModule`.

## Cambios realizados (12/23/26) — secciones pendientes, tema oscuro y CSS modular

Continuar otro día desde aquí. Fecha de la sesión: 23/12/26.

### Proceso / mentoría (workflow-kata)
- Se cargó la skill `workflow-kata` y se creó la sesión `the-renaissance-secciones-20261223` (nivel `medium`, modo `challenge`) para aprender lógica UX/IX + backend con checkpoints.
  - State: `C:\Users\avacc\.config\opencode\skills\workflow-kata\states\the-renaissance-secciones_20261223.yaml`
  - Exercise doc: `C:\Users\avacc\.config\opencode\skills\workflow-kata\storage\FullStack\the-renaissance-secciones_20261223\exercise.md`
  - **Pendiente:** ambos archivos quedaron desactualizados (ejercicios siguen en `pending`; no se guardaron las revisiones ni los scores Ej.1 `82/100`, Ej.2+Ej.3 estimado `85/100`). Si se retoma el flujo kata, actualizarlos antes de avanzar.
- Se escribió `public/plan-secciones.md`: mapa de páginas, navegación, Atomic/BEM ligero y reglas UX (paleta fotosensible, `prefers-reduced-motion`, una página por sección, alta en vista separada).

### Navegación y landing
- `public/index.html:29`: header sticky (`landing-header--sticky`); links de ancla centrados respecto al logo con grilla `1fr auto 1fr` (en móvil `≤768px` vuelve a flex y los links bajan a una fila).
- `public/login.html`, `public/register.html`: `.landing-nav--auth` (`1fr auto`) para marca a la izquierda / botones a la derecha.
- `public/dashboard.html:22`: logo del sidebar convertido en `<a class="sidebar__brand-link" href="index.html">`; se quitó `aria-disabled="true"` de los links a `ventas.html` y `compras.html` (las páginas ya existen).
- `public/css/landing.css`: `.preview-mockup__metrics` con `repeat(4, 1fr)` para alinear las 4 mini-métricas en una fila (apiladas en móvil).

### Modo oscuro opt-in (fotosensible)
- `public/css/index.css`: `[data-theme="dark"]` con tonos suaves (`--surface-alt: #627275;` en el estado actual), `.theme-toggle` flotante, sol/luna por tema y overrides de `[data-theme="dark"] .btn-brand:hover`, `.form-select-soft` (flecha SVG propia), `.badge-movement--*`, `.status-badge--*`.
- `public/js/theme-init.js` (nuevo): se carga en `<head>` de las **11 páginas** antes de CSS/body para aplicar `data-theme` desde `localStorage` sin parpadeo.
- `public/js/theme.js`: simplificado; solo el listener del botón `#themeToggle`, `aria-pressed`, swap de íconos y `localStorage` (`"theme"`).

### Autenticación (validación local, sin API)
- `public/login.html`, `public/register.html` (nuevos): tarjeta centrada `.auth-page` / `.auth-card`, campos con label, hint, `aria-invalid`, `role="alert"` por campo, `role="status"` / `aria-live="polite"`, botón de mostrar contraseña.
- `public/js/auth.js` (nuevo): validación local (email, contraseña, confirmación); lógica clave `confirm.value !== password.value`. No hay persistencia ni `/api/auth/login/`.

### Ajustes del dashboard y tabla
- `public/dashboard.html:162`: se eliminó un backtick sobrante tras `</tr>`.
- `public/css/dashboard.css`: `.movements-table` con filas tipo tarjeta (`border-collapse: separate`, `border-spacing: 0 0.5rem`, `td` con bordes y `border-radius`, hover `var(--primary-soft)`), `.badge-movement--*` con tokens + override dark, `.empty-state` con `background-color: var(--surface-alt)` y `color: var(--muted-color)` (no blanco puro).
- `.form-select-soft` en `public/css/index.css`: flecha SVG propia en lugar del `data:image/svg+xml,%23212529` de Bootstrap (invisible en oscuro); versión clara/oscura con `--primary`.

### Secciones completadas (diseño + JS local, tablas vacías)
- **Productos:** `public/productos.html`, `public/productos-nuevo.html`, `public/js/products.js`. Buscador `#productSearch`, filtro `#productCategoryFilter`, badge de stock `Disponible` / `Stock bajo` / `Agotado`, botones Editar/Eliminar placeholders y placeholder de QR móvil (sin cámara ni librería).
- **Ventas:** `public/ventas.html`, `public/venta-nueva.html`, `public/js/sales.js`. KPIs `#salesTotalValue`, `#salesCountValue`, `#salesAverageValue`; filtros `#salesDateFilter`, `#salesStatusFilter`, `#salesSearch`; `salePaymentMethod` es `<select>` (`Efectivo`, `Tarjeta`, `Transferencia`) y el historial muestra `paymentMethod`.
- **Compras y Gastos:** `public/compras.html`, `public/compra-nueva.html`, `public/gasto-nuevo.html`, `public/js/purchases.js`. KPIs `#purchasesTotalValue`, `#purchasesCountValue`, `#expensesTotalValue`; tablas `#purchasesTableBody` y `#expensesTableBody`; gasto con categoría, descripción, método de pago y monto. Corrección aplicada: `renderSummary(purchasesState.expenses, "expensesTotalValue", null)` para no sobrescribir “Egresos operativos” con el meta de compras.
- Todas las páginas nuevas tienen sidebar con links reales a `dashboard.html`, `ventas.html`, `compras.html`, `productos.html`, `productos-nuevo.html` y `aria-current="page"` en la sección activa.

### CSS modular (12/23/26)
- Se separó el único `public/css/index.css` (>1170 líneas) en 6 archivos por responsabilidad. `index.css` conserva `:root`, `[data-theme="dark"]`, reset, `body`, `.app-shell`, botones compartidos (`.btn-brand`, `.btn-outline-soft`), header/nav compartido (`.landing-header*`, `.landing-nav*`, `.landing-brand`), campos de formulario compartidos (`.auth-field*`, `.auth-form__status`, `.auth-form__submit`, `.form-select-soft`), `.theme-toggle*`, `:focus-visible` y `@media (prefers-reduced-motion: reduce)`.
- Módulos nuevos: `landing.css`, `auth.css`, `app-shell.css`, `dashboard.css`, `sections.css`.
- Carga por página (siempre `css/index.css` primero, después Bootstrap):
  - `index.html` → `index.css`, `landing.css`
  - `login.html`, `register.html` → `index.css`, `auth.css`
  - `dashboard.html` → `index.css`, `app-shell.css`, `dashboard.css`
  - `productos.html`, `ventas.html`, `compras.html` → `index.css`, `app-shell.css`, `dashboard.css`, `sections.css`
  - `productos-nuevo.html`, `venta-nueva.html`, `compra-nueva.html`, `gasto-nuevo.html` → `index.css`, `app-shell.css`, `sections.css`
- Verificación: llaves balanceadas en los 6 CSS y enlaces `css/*.css` existentes en las 11 páginas.

### Verificaciones y estado de datos
- `node --check` OK para `public/js/theme-init.js`, `theme.js`, `auth.js`, `products.js`, `sales.js`, `purchases.js`.
- **Sin API ni persistencia:** tablas vacías, formularios solo validan localmente; el contrato `/api/...` y los endpoints siguen pendientes.
- `public/footer.html` existe pero está vacío (placeholder sin usar).

## Estado actual / próximos pasos
- [x] Migrar markup de `index.html` -> `dashboard.html`
- [x] Corregir ruta de scripts (`js/...`)
- [x] Definir paleta fotosensible en `:root`
- [x] Agregar comentarios explicativos en HTML/CSS/JS
- [x] Organizar backend NestJS con arquitectura hexagonal (base)
- [x] Separar front en `public/` y servirlo desde Nest
- [x] Navegación landing/dashboard centrada y sticky
- [x] Modo oscuro opt-in con `theme-init.js` (sin parpadeo)
- [x] Login/registro (diseño + validación local)
- [x] Páginas de productos, ventas, compras y gastos (alta y listado)
- [x] Separar CSS en módulos por sección
- [ ] Revisar visualmente claro/oscuro y móvil en las 11 páginas (requiere servidor/navegador)
- [ ] Implementar datos reales/mock para métricas
- [ ] Implementar gráficas (Chart.js)
- [ ] Implementar tabla de movimientos con datos
- [ ] Definir contrato API (JSON) y crear endpoints reales
- [ ] Conectar formularios y listados a la API (reemplazar validación local/persistencia)
- [ ] Acciones Editar/Eliminar y QR de producto (cámara)
- [ ] Actualizar `the-renaissance-secciones_20261223.yaml` y `exercise.md` si se retoma workflow-kata
