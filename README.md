# POS Pequeño — "The Renaissance"

Sistema POS web pequeño (front-end). Proyecto en etapa inicial: dashboard de métricas y movimientos.

## Stack
- Frontend (actual): HTML5, CSS3, JavaScript (vanilla)
- Bootstrap 5.3 (CDN) + Bootstrap Icons (CDN)
- Sin bundler/build por ahora
- Backend (decidido): NestJS y/o Go como API (JSON), con arquitectura hexagonal. El front consume datos con `fetch()`; el backend no renderiza el HTML.

## Estructura
- `dashboard.html` — vista principal: métricas, gráficas y movimientos
- `index.html` — redirige a `dashboard.html`
- `login.html` / `register.html` / `footer.html` — pendientes
- `css/index.css` — estilos globales y variables (`:root`)
- `js/dashboard.js` — lógica del dashboard
- `js/main.js` — utilidades comunes (formato moneda, fechas, etc.)
- `js/repaso.js` — archivo de pruebas (no usado en producción)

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
- Variables de color centralizadas en `css/index.css` (`:root`).
- Contraste legible sin brillo extremo.

## Cómo ejecutar
Abrir `dashboard.html` (o `index.html`) con Live Server / navegador. No requiere instalación.

## Decisiones (2026-04-06)
- **Frontend:** mantener HTML/CSS/JS + Bootstrap (sin framework/bundler por ahora).
- **Nombres:** clases `kebab-case` con BEM ligero (`bloque__elemento--modificador`); IDs solo como ganchos JS.
- **Paleta fotosensible:** off-white + acentos desaturados; evitar negro/blanco puros, rojo/negro saturados y animaciones/parpadeos. Contraste legible sin brillo extremo.
- **Estructura de vistas:** archivos separados por sección (no un dashboard gigante). Navegación entre páginas con links; animación suave de entrada solo con CSS y respetando `prefers-reduced-motion`.
- **Estructura frontend (UI):** orientar a Atomic Design (átomos → moléculas → organismos → plantillas → páginas) como convención de nombres/carpetas; con HTML/CSS/JS vanilla se aplica de forma manual (sin componentes reales).
- **Backend:** NestJS y/o Go como **API JSON** (no renderiza la UI).
  - Flujo: el front hace `fetch('/api/...')` -> backend (caso de uso) -> responde JSON -> JS renderiza.
  - Endpoints previstos: `/api/metrics/`, `/api/movements/`, `/api/auth/login/` (contrato a definir).
- **Arquitectura backend:** hexagonal (dominio / puertos / adaptadores). Misma idea que clean architecture (dependencias hacia el dominio), pero con menos ceremonia para el tamaño actual; se puede evolucionar a clean architecture si el dominio crece.
- **Código:** comentado de forma didáctica para aprender (no vibe coding).

## Estado actual / próximos pasos
- [x] Migrar markup de `index.html` -> `dashboard.html`
- [x] Corregir ruta de scripts (`js/...`)
- [x] Definir paleta fotosensible en `:root`
- [x] Agregar comentarios explicativos en HTML/CSS/JS
- [ ] Implementar datos reales/mock para métricas
- [ ] Implementar gráficas (Chart.js)
- [ ] Implementar tabla de movimientos
- [ ] Definir contrato API (JSON) y crear backend (NestJS/Go, hexagonal)
- [ ] Login/registro
