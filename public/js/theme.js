// Modo oscuro opt-in: por defecto se mantiene la paleta fotosensible.
// Guarda la preferencia del usuario para que persista al navegar entre páginas.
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

    let saved = "standard";
    try {
        const value = localStorage.getItem(STORAGE_KEY);
        if (value === "dark" || value === "standard") saved = value;
    } catch (error) {
        saved = "standard";
    }
    applyTheme(saved);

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
