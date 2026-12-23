// Estado central del dashboard.
// Mantener los datos separados de la UI facilita cambiar la fuente (mock/API) después.
const dashboardState = {
    metrics: {
        totalSales: 0,
        totalExpenses: 0,
        cashOnHand: 0,
        totalPurchases: 0,
        purchasesCount: 0
    },
    movements: []
};

// Helper pequeño para escribir texto en un elemento por su ID.
// Verifica que exista el elemento para evitar errores si el HTML cambia.
function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

// "Renderiza" (pinta) las tarjetas de métricas usando los datos del estado.
function renderMetrics(state) {
    const { metrics } = state;
    // formatCurrency viene de js/main.js (se carga antes en el HTML).
    setText("totalSalesValue", formatCurrency(metrics.totalSales));
    setText("totalExpensesValue", formatCurrency(metrics.totalExpenses));
    setText("cashOnHandValue", formatCurrency(metrics.cashOnHand));
    setText("totalPurchasesValue", formatCurrency(metrics.totalPurchases));
    setText("totalPurchasesMeta", `${metrics.purchasesCount} compras registradas`);
}

// Devuelve la clase CSS del badge según el tipo de movimiento.
// Así la lógica de "tipo -> color" queda en un solo lugar.
function getMovementBadgeClass(type) {
    const map = {
        venta: "badge-movement--sale",
        compra: "badge-movement--purchase",
        gasto: "badge-movement--out",
        ingreso: "badge-movement--in"
    };
    // Si llega un tipo desconocido, usamos un estilo por defecto.
    return map[type] || "badge-movement--in";
}

// Renderiza la tabla de movimientos recientes.
// Si no hay datos muestra un estado vacío; si hay, genera filas HTML.
function renderMovements(movements) {
    const tbody = document.getElementById("movementsTableBody");
    const countLabel = document.getElementById("movementsCountLabel");
    if (!tbody) return;

    // Actualiza el contador visible (ej: "3 movimientos").
    if (countLabel) {
        const label = movements.length === 1 ? "movimiento" : "movimientos";
        countLabel.textContent = `${movements.length} ${label}`;
    }

    // Estado vacío: una sola fila que ocupa las 4 columnas.
    if (movements.length === 0) {
        tbody.innerHTML = '<tr class="empty-row"><td colspan="4" class="empty-state">No hay movimientos registrados.</td></tr>';
        return;
    }

    // Construimos las filas a partir del arreglo de movimientos.
    tbody.innerHTML = movements.map((movement) => {
        const badgeClass = getMovementBadgeClass(movement.type);
        const typeLabel = movement.typeLabel || movement.type || "-";
        return `
            <tr class="movement-row">
                <td>${formatDate(movement.date)}</td>
                <td><span class="badge-movement ${badgeClass}">${typeLabel}</span></td>
                <td>${movement.description || "-"}</td>
                <td class="text-end">${formatCurrency(movement.amount)}</td>
            </tr>
        `;
    }).join("");
}

// Punto de entrada del dashboard: render inicial y registro de eventos.
function initDashboard() {
    // Si esta página no tiene el contenedor del dashboard, no hacemos nada.
    const page = document.getElementById("dashboardPage");
    if (!page) return;

    // Primer pintado con el estado actual (hoy son ceros / vacío).
    renderMetrics(dashboardState);
    renderMovements(dashboardState.movements);

    // Escucha cambios del filtro de periodo (hoy/semana/mes).
    // Aquí después conectarás el filtrado real de datos.
    const filter = document.getElementById("dashboardDateFilter");
    if (filter) {
        filter.addEventListener("change", () => {
            renderMetrics(dashboardState);
            renderMovements(dashboardState.movements);
        });
    }
}

// Espera a que el HTML esté cargado antes de buscar elementos del DOM.
document.addEventListener("DOMContentLoaded", initDashboard);
