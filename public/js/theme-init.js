// Se carga en <head> antes de pintar el body para evitar el parpadeo
// de modo claro -> oscuro al navegar entre páginas.
(function initThemeBeforePaint() {
    try {
        const saved = localStorage.getItem("theme");
        if (saved === "dark") {
            document.documentElement.setAttribute("data-theme", "dark");
        }
    } catch (error) {
        // Sin almacenamiento disponible: se mantiene la paleta fotosensible por defecto.
    }
})();
