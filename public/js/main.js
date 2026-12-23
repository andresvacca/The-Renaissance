// Formatea un número como moneda MXN (ej: 1200 -> "$1,200.00").
// Se deja en main.js porque es una utilidad reutilizable en varias pantallas.
function formatCurrency(amount) {
    // Number(amount) convierte el valor a número; si falla (NaN/null/undefined), usamos 0.
    const value = Number(amount) || 0;
    // Intl.NumberFormat usa el formato regional de México para moneda.
    return new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN",
        minimumFractionDigits: 2
    }).format(value);
}

// Formatea una fecha al formato dd/mm/aaaa usado en México.
function formatDate(dateValue) {
    // Acepta un Date o un string/valor convertible a fecha.
    const date = dateValue instanceof Date ? dateValue : new Date(dateValue);
    // Si la fecha no es válida, devolvemos un guion para no romper la UI.
    if (Number.isNaN(date.getTime())) return "-";
    return new Intl.DateTimeFormat("es-MX", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(date);
}
