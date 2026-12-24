// Lógica de las vistas de compras y gastos (diseño inicial, sin API aún).
const purchasesState = {
    purchases: [],
    expenses: []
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

function getPurchaseStatusBadge(status) {
    return status === "Cancelada"
        ? { label: "Cancelada", className: "status-badge--off" }
        : { label: status || "Completada", className: "status-badge--ok" };
}

function renderSummary(items, totalId, countId) {
    const total = items.reduce((sum, item) => sum + (Number(item.total ?? item.amount) || 0), 0);
    const setValue = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    };
    setValue(totalId, formatCurrency(total));
    setValue(countId, String(items.length));
}

function renderPurchasesTable(items) {
    const tbody = document.getElementById("purchasesTableBody");
    const countLabel = document.getElementById("purchasesListCountLabel");
    if (!tbody) return;

    if (countLabel) {
        const label = items.length === 1 ? "compra" : "compras";
        countLabel.textContent = `${items.length} ${label}`;
    }

    if (items.length === 0) {
        tbody.innerHTML = '<tr class="empty-row"><td colspan="6" class="empty-state">No hay compras registradas.</td></tr>';
        return;
    }

    tbody.innerHTML = items.map((purchase) => {
        const badge = getPurchaseStatusBadge(purchase.status);
        return `
            <tr class="movement-row">
                <td>${formatDate(purchase.date)}</td>
                <td>${purchase.folio || "-"}</td>
                <td>${purchase.provider || "-"}</td>
                <td class="text-end">${purchase.items ?? "-"}</td>
                <td class="text-end">${formatCurrency(purchase.total)}</td>
                <td><span class="status-badge ${badge.className}">${badge.label}</span></td>
            </tr>
        `;
    }).join("");
}

function renderExpensesTable(items) {
    const tbody = document.getElementById("expensesTableBody");
    const countLabel = document.getElementById("expensesListCountLabel");
    if (!tbody) return;

    if (countLabel) {
        const label = items.length === 1 ? "gasto" : "gastos";
        countLabel.textContent = `${items.length} ${label}`;
    }

    if (items.length === 0) {
        tbody.innerHTML = '<tr class="empty-row"><td colspan="5" class="empty-state">No hay gastos registrados.</td></tr>';
        return;
    }

    tbody.innerHTML = items.map((expense) => `
        <tr class="movement-row">
            <td>${formatDate(expense.date)}</td>
            <td>${expense.category || "-"}</td>
            <td>${expense.description || "-"}</td>
            <td>${expense.paymentMethod || "-"}</td>
            <td class="text-end">${formatCurrency(expense.amount)}</td>
        </tr>
    `).join("");
}

function initPurchasesPage() {
    if (!document.getElementById("purchasesTableBody")) return;

    renderSummary(purchasesState.purchases, "purchasesTotalValue", "purchasesCountValue");
    renderSummary(purchasesState.expenses, "expensesTotalValue", null);
    renderPurchasesTable(purchasesState.purchases);
    renderExpensesTable(purchasesState.expenses);
}

function initNewPurchaseForm() {
    const form = document.getElementById("newPurchaseForm");
    if (!form) return;

    form.addEventListener("submit", function handleSubmit(event) {
        event.preventDefault();
        const date = document.getElementById("purchaseDate");
        const provider = document.getElementById("purchaseProvider");
        const items = document.getElementById("purchaseItems");
        const total = document.getElementById("purchaseTotal");

        const dateError = date.value ? "" : "Selecciona la fecha de la compra.";
        const providerError = provider.value.trim() ? "" : "Ingresa el proveedor.";
        const itemsError = items.value === "" || !Number.isInteger(Number(items.value)) || Number(items.value) < 1
            ? "Ingresa un número de ítems mayor a 0."
            : "";
        const totalError = total.value === "" || Number(total.value) < 0
            ? "Ingresa un total válido (mayor o igual a 0)."
            : "";

        setFieldError(date, "purchaseDateError", dateError);
        setFieldError(provider, "purchaseProviderError", providerError);
        setFieldError(items, "purchaseItemsError", itemsError);
        setFieldError(total, "purchaseTotalError", totalError);
        setStatus("newPurchaseStatus", "");
        if (dateError || providerError || itemsError || totalError) return;

        setStatus("newPurchaseStatus", "Validación local correcta. Guardado en la API pendiente.");
    });
}

function initNewExpenseForm() {
    const form = document.getElementById("newExpenseForm");
    if (!form) return;

    form.addEventListener("submit", function handleSubmit(event) {
        event.preventDefault();
        const date = document.getElementById("expenseDate");
        const description = document.getElementById("expenseDescription");
        const amount = document.getElementById("expenseAmount");

        const dateError = date.value ? "" : "Selecciona la fecha del gasto.";
        const descriptionError = description.value.trim() ? "" : "Ingresa la descripción del gasto.";
        const amountError = amount.value === "" || Number(amount.value) < 0
            ? "Ingresa un monto válido (mayor o igual a 0)."
            : "";

        setFieldError(date, "expenseDateError", dateError);
        setFieldError(description, "expenseDescriptionError", descriptionError);
        setFieldError(amount, "expenseAmountError", amountError);
        setStatus("newExpenseStatus", "");
        if (dateError || descriptionError || amountError) return;

        setStatus("newExpenseStatus", "Validación local correcta. Guardado en la API pendiente.");
    });
}

document.addEventListener("DOMContentLoaded", function initPurchases() {
    initPurchasesPage();
    initNewPurchaseForm();
    initNewExpenseForm();
});
