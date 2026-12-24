// Lógica de las vistas de productos (diseño inicial, sin API aún).
// Estado separado de la UI: después se reemplaza por datos de /api/products.
const productsState = {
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

function getStockStatus(stock) {
    if (stock <= 0) return { label: "Agotado", className: "status-badge--off" };
    if (stock <= 5) return { label: "Stock bajo", className: "status-badge--warn" };
    return { label: "Disponible", className: "status-badge--ok" };
}

function renderProducts(items) {
    const tbody = document.getElementById("productsTableBody");
    const countLabel = document.getElementById("productsCountLabel");
    if (!tbody) return;

    if (countLabel) {
        const label = items.length === 1 ? "producto" : "productos";
        countLabel.textContent = `${items.length} ${label}`;
    }

    if (items.length === 0) {
        tbody.innerHTML = '<tr class="empty-row"><td colspan="7" class="empty-state">No hay productos registrados.</td></tr>';
        return;
    }

    tbody.innerHTML = items.map((product) => {
        const status = getStockStatus(Number(product.stock) || 0);
        return `
            <tr class="movement-row">
                <td>${product.code || "-"}</td>
                <td>${product.name || "-"}</td>
                <td>${product.category || "-"}</td>
                <td class="text-end">${formatCurrency(product.price)}</td>
                <td class="text-end">${product.stock}</td>
                <td><span class="status-badge ${status.className}">${status.label}</span></td>
                <td class="text-end">
                    <div class="table-actions">
                        <button class="table-action" type="button" data-action="edit">Editar</button>
                        <button class="table-action" type="button" data-action="delete">Eliminar</button>
                    </div>
                </td>
            </tr>
        `;
    }).join("");
}

function initProductsPage() {
    const tbody = document.getElementById("productsTableBody");
    if (!tbody) return;

    renderProducts(productsState.items);

    const search = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("productCategoryFilter");

    function applyFilters() {
        const query = (search ? search.value : "").trim().toLowerCase();
        const category = categoryFilter ? categoryFilter.value : "all";
        const filtered = productsState.items.filter((product) => {
            const matchesQuery = !query ||
                (product.name || "").toLowerCase().includes(query) ||
                (product.code || "").toLowerCase().includes(query);
            const matchesCategory = category === "all" || product.category === category;
            return matchesQuery && matchesCategory;
        });
        renderProducts(filtered);
    }

    if (search) search.addEventListener("input", applyFilters);
    if (categoryFilter) categoryFilter.addEventListener("change", applyFilters);
}

function initNewProductForm() {
    const form = document.getElementById("newProductForm");
    if (!form) return;

    const qrButton = document.getElementById("scanQrButton");
    if (qrButton) {
        qrButton.addEventListener("click", function notifyQrPending() {
            setStatus("newProductStatus", "Escaneo QR con cámara: pendiente de implementación.");
        });
    }

    form.addEventListener("submit", function handleSubmit(event) {
        event.preventDefault();
        const code = document.getElementById("productCode");
        const name = document.getElementById("productName");
        const price = document.getElementById("productPrice");
        const stock = document.getElementById("productStock");

        const codeError = code.value.trim() ? "" : "Ingresa el código o SKU.";
        const nameError = name.value.trim() ? "" : "Ingresa el nombre del producto.";
        const priceError = price.value === "" || Number(price.value) < 0
            ? "Ingresa un precio válido (mayor o igual a 0)."
            : "";
        const stockError = stock.value === "" || Number(stock.value) < 0 || !Number.isInteger(Number(stock.value))
            ? "Ingresa un stock entero (mayor o igual a 0)."
            : "";

        setFieldError(code, "productCodeError", codeError);
        setFieldError(name, "productNameError", nameError);
        setFieldError(price, "productPriceError", priceError);
        setFieldError(stock, "productStockError", stockError);
        setStatus("newProductStatus", "");
        if (codeError || nameError || priceError || stockError) return;

        setStatus("newProductStatus", "Validación local correcta. Guardado en la API pendiente.");
    });
}

document.addEventListener("DOMContentLoaded", function initProducts() {
    initProductsPage();
    initNewProductForm();
});
