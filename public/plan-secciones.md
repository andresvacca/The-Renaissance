# Plan de secciones — The Renaissance (POS)

## 1. Mapa de páginas

| Página | Archivo | Propósito | Estado |
|---|---|---|---|
| Inicio | `index.html` | Landing: explica el POS y dirige a login/registro. | Existe |
| Dashboard | `dashboard.html` | Resumen del negocio: métricas y movimientos recientes. | Existe (base) |
| Iniciar sesión | `login.html` | Acceso de usuario (dueño/cajero) al sistema. | Pendiente (diseño/impl.) |
| Registro | `register.html` | Crear cuenta para usar el POS. | Pendiente (diseño/impl.) |
| Nuevo producto | `productos-nuevo.html` (futuro) | Alta de producto (nombre, precio, stock); diseño base. Escaneo QR con celular: idea futura. | Futuro (solo diseño) |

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
- **Modo oscuro (opt-in, futuro):** solo si el usuario lo activa (ej. `data-theme="dark"` en `<html>` + toggle). Apagado por defecto. Mantener tonos suaves (sin negro/blanco puros ni saturados). No implementado en esta iteración.
- **Movimiento:** respetar `prefers-reduced-motion` (desactivar/reducir animaciones y comportamientos no esenciales).
- **Foco visible:** mantener `:focus-visible` perceptible en links, botones e inputs.
- **Formularios:** cada input con `<label>` asociado; errores claros en texto (no solo color); estados hover/focus suaves.
- **Jerarquía:** un `h1` por página, headings en orden.
- **Sin librerías nuevas** y sin lógica inline en HTML.

## 5. Notas de implementación (Ej. 1)

- Nav landing fija (`landing-header--sticky`, `position: sticky`) para permanecer visible al bajar; se neutraliza en `prefers-reduced-motion`.
- Logo en dashboard enlazado a `index.html` para salida coherente.
- Próximo: diseñar/maquetar `login.html` y `register.html` siguiendo este plan.
