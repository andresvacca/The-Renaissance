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
  login.html / register.html     # pendientes
  css/index.css                  # estilos globales y variables (:root)
  js/main.js                     # utilidades comunes (formato moneda, fechas, etc.)
  js/dashboard.js                # lógica del dashboard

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

## Módulo Dashboard
- Métricas: ventas totales, gastos totales, efectivo en caja, compras (`#totalSalesValue`, `#totalExpensesValue`, `#cashOnHandValue`, `#totalPurchasesValue`).
- Gráficas (canvas): `#salesChart`, `#expensesChart` (Chart.js por CDN cuando se implemente).
- Movimientos recientes: tabla `#movementsTable` / `#movementsTableBody`.

## UI / Accesibilidad (fotosensibilidad)
- Paleta suave (off-white + acentos desaturados). Evitar rojo/negro saturado, blanco/negro puros y animaciones/parpadeos.
- Variables de color centralizadas en `public/css/index.css` (`:root`).
- Contraste legible sin brillo extremo.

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

## Estado actual / próximos pasos
- [x] Migrar markup de `index.html` -> `dashboard.html`
- [x] Corregir ruta de scripts (`js/...`)
- [x] Definir paleta fotosensible en `:root`
- [x] Agregar comentarios explicativos en HTML/CSS/JS
- [x] Organizar backend NestJS con arquitectura hexagonal (base)
- [x] Separar front en `public/` y servirlo desde Nest
- [ ] Implementar datos reales/mock para métricas
- [ ] Implementar gráficas (Chart.js)
- [ ] Implementar tabla de movimientos
- [ ] Definir contrato API (JSON) y crear endpoints reales
- [ ] Login/registro
