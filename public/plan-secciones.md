# Plan de secciones — The Renaissance (POS)

## 1. Mapa de páginas

| Página | Archivo | Propósito | Estado |
|---|---|---|---|
| Inicio | `index.html` | Landing: explica el POS y dirige a login/registro. | Existe |
| Dashboard | `dashboard.html` | Resumen del negocio: métricas y movimientos recientes. | Existe (base) |
| Iniciar sesión | `login.html` | Acceso de usuario (dueño/cajero) al sistema. | Diseño/impl. inicial (validación local; API pendiente) |
| Registro | `register.html` | Crear cuenta para usar el POS. | Diseño/impl. inicial (validación local; API pendiente) |
| Productos | `productos.html` | Catálogo e inventario: buscador, filtro por categoría, tabla con estado de stock. | Diseño/impl. inicial (sin datos/API) |
| Nuevo producto | `productos-nuevo.html` | Alta de producto (código/SKU, nombre, categoría, precio, stock). Escaneo QR con celular: placeholder. | Diseño/impl. inicial (validación local; API pendiente) |
| Ventas | `ventas.html` / `venta-nueva.html` | KPIs (total, nº ventas, ticket promedio), filtros e historial + alta de venta. | Diseño/impl. inicial (sin datos/API) |
| Compras y gastos | `compras.html` / `compra-nueva.html` / `gasto-nuevo.html` | KPIs (total compras, nº compras, total gastos), tabla de compras + apartado de gastos y altas. | Diseño/impl. inicial (sin datos/API) |

## 2. Navegación (coherencia)

- `index.html` → “Iniciar sesión” lleva a `login.html`; “Crear cuenta/Comenzar” lleva a `register.html`; anclas internas `#beneficios/#vista-previa/#como-funciona`.
- `dashboard.html` → marca/logo “The Renaissance” enlaza a `index.html`; menú lateral marca la sección activa (`sidebar__link--active`); enlaces futuros quedan como placeholder hasta existir.
- `login.html` ↔ `register.html` deben enlazarse entre sí y ofrecer regreso a `index.html`.
- Rutas relativas entre archivos en `public/` (sin `/` absoluto).

## 3. Componentes (Atomic Design, manual)

- **Átomos:** botón (`btn-brand`, `btn-outline-soft`), input/label, badge (`badge-movement`), ícono, texto de ayuda/error.
- **Moléculas:** campo de formulario (label + input + mensaje), tarjeta métrica (`metric-card`), item de navegación (`landing-nav__link`, `sidebar__link`), fila de paso (`step-card`).
- **Organismos:** header/nav landing (`landing-header`/`landing-nav`), sidebar + topbar dashboard, tabla de movimientos, formulario de login/registro.
- **Plantillas/Páginas:** layout landing (header + secciones + footer) y layout app (sidebar + main).

Convención: BEM ligero `bloque__elemento--modificador`; IDs solo como ganchos JS (ej. `#totalSalesValue`).

## 4. Reglas UX / UI / Accesibilidad

- **Paleta (default):** usar tokens de `:root` en `public/css/index.css` (off-white + acentos desaturados). Evitar negro/blanco puros y rojo/negro saturados.
- **Modo oscuro (opt-in):** implementado con botón flotante `#themeToggle` (sol en estándar / luna en oscuro) y `data-theme="dark"` en `<html>`, persistido en `localStorage`. Apagado por defecto. Mantener tonos suaves (sin negro/blanco puros ni saturados).
- **Movimiento:** respetar `prefers-reduced-motion` (desactivar/reducir animaciones y comportamientos no esenciales).
- **Foco visible:** mantener `:focus-visible` perceptible en links, botones e inputs.
- **Formularios:** cada input con `<label>` asociado; errores claros en texto (no solo color); estados hover/focus suaves.
- **Jerarquía:** un `h1` por página, headings en orden.
- **Sin librerías nuevas** y sin lógica inline en HTML.

## 5. Notas de implementación (Ej. 1)

- Nav landing fija (`landing-header--sticky`, `position: sticky`) para permanecer visible al bajar; se neutraliza en `prefers-reduced-motion`.
- Logo en dashboard enlazado a `index.html` para salida coherente.
- Nav landing centrada; nav de login/register con botones a la derecha (`.landing-nav--auth`).
- Implementado: `login.html`, `register.html`, `productos.html`, `productos-nuevo.html`, toggle de tema, tabla de movimientos acoplada al tema.
- Implementado: `ventas.html`, `venta-nueva.html`, `compras.html` (con apartado de **Gastos**), `compra-nueva.html`, `gasto-nuevo.html` (páginas separadas, recomendación aprobada).
- Próximo: conectar datos reales/mock y endpoints de la API (`/api/metrics`, `/api/movements`, `/api/auth/*`).
