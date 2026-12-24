// Lógica de las vistas de ventas (diseño inicial, sin API aún).
const salesState = {
    items: []
};

function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.hidden = !message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
}

function setStatus(statusId, message) {
    const statusEl = document.getElementById(statusId);
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.hidden = !message;
}

function getSaleStatusBadge(status) {
    return status === "Cancelada"
        ? { label: "Cancelada", className: "status-badge--off" }
        : { label: status || "Completada", className: "status-badge--ok" };
}

function renderSalesSummary(items) {
    const total = items.reduce((sum, sale) => sum + (Number(sale.total) || 0), 0);
    const count = items.length;
    const average = count ? total / count : 0;
    const setValue = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    };
    setValue("salesTotalValue", formatCurrency(total));
    setValue("salesCountValue", String(count));
    setValue("salesAverageValue", formatCurrency(average));
}

function renderSalesTable(items) {
    const tbody = document.getElementById("salesTableBody");
    const countLabel = document.getElementById("salesListCountLabel");
    if (!tbody) return;

    if (countLabel) {
        const label = items.length === 1 ? "venta" : "ventas";
        countLabel.textContent = `${items.length} ${label}`;
    }

    if (items.length === 0) {
        tbody.innerHTML = '<tr class="empty-row"><td colspan="6" class="empty-state">No hay ventas registradas.</td></tr>';
        return;
    }

    tbody.innerHTML = items.map((sale) => {
        const badge = getSaleStatusBadge(sale.status);
        return `
            <tr class="movement-row">
                <td>${formatDate(sale.date)}</td>
                <td>${sale.folio || "-"}</td>
                <td>${sale.client || "Mostrador"}</td>
                <td>${sale.paymentMethod || "-"}</td>
                <td class="text-end">${formatCurrency(sale.total)}</td>
                <td><span class="status-badge ${badge.className}">${badge.label}</span></td>
            </tr>
        `;
    }).join("");
}

function initSalesPage() {
    if (!document.getElementById("salesTableBody")) return;

    renderSalesSummary(salesState.items);
    renderSalesTable(salesState.items);

    const search = document.getElementById("salesSearch");
    const statusFilter = document.getElementById("salesStatusFilter");

    function applyFilters() {
        const query = (search ? search.value : "").trim().toLowerCase();
        const status = statusFilter ? statusFilter.value : "all";
        const filtered = salesState.items.filter((sale) => {
            const matchesQuery = !query ||
                (sale.folio || "").toLowerCase().includes(query) ||
                (sale.client || "").toLowerCase().includes(query);
            const matchesStatus = status === "all" || sale.status === status;
            return matchesQuery && matchesStatus;
        });
        renderSalesTable(filtered);
    }

    if (search) search.addEventListener("input", applyFilters);
    if (statusFilter) statusFilter.addEventListener("change", applyFilters);
}

function initNewSaleForm() {
    const form = document.getElementById("newSaleForm");
    if (!form) return;

    form.addEventListener("submit", function handleSubmit(event) {
        event.preventDefault();
        const date = document.getElementById("saleDate");
        const total = document.getElementById("saleTotal");

        const dateError = date.value ? "" : "Selecciona la fecha de la venta.";
        const totalError = total.value === "" || Number(total.value) < 0
            ? "Ingresa un total válido (mayor o igual a 0)."
            : "";

        setFieldError(date, "saleDateError", dateError);
        setFieldError(total, "saleTotalError", totalError);
        setStatus("newSaleStatus", "");
        if (dateError || totalError) return;

        setStatus("newSaleStatus", "Validación local correcta. Guardado en la API pendiente.");
    });
}

document.addEventListener("DOMContentLoaded", function initSales() {
    initSalesPage();
    initNewSaleForm();
});
