// Botón flotante de modo oscuro (opt-in). El tema inicial ya fue aplicado
// por theme-init.js en <head>, así que aquí solo sincronizamos el botón y el clic.
(function initThemeToggle() {
    const STORAGE_KEY = "theme";
    const button = document.getElementById("themeToggle");
    if (!button) return;

    const sunIcon = button.querySelector(".theme-toggle__icon--sun");
    const moonIcon = button.querySelector(".theme-toggle__icon--moon");

    function applyTheme(theme) {
        const isDark = theme === "dark";
        document.documentElement.setAttribute("data-theme", theme);
        button.setAttribute("aria-pressed", String(isDark));
        button.setAttribute(
            "aria-label",
            isDark ? "Activar modo claro" : "Activar modo oscuro"
        );
        if (sunIcon) sunIcon.setAttribute("aria-hidden", "true");
        if (moonIcon) moonIcon.setAttribute("aria-hidden", "true");
    }

    applyTheme(document.documentElement.getAttribute("data-theme") || "standard");

    button.addEventListener("click", function toggleTheme() {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "standard" : "dark";
        applyTheme(next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch (error) {
            // Sin almacenamiento disponible: el cambio aplica solo en esta carga.
        }
    });
})();
