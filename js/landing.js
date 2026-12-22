/**
 * landing.js (básico)
 * - Esta página es mayormente estática (landing).
 * - Aquí solo dejamos "puntos de integración" claros para el futuro.
 *
 * IMPORTANTE (para cuando conectes Django API):
 * - No mezcles lógica de dashboard aquí.
 * - Si el backend expone datos para la landing, haz fetch() desde funciones pequeñas.
 * - Mantén el HTML como "vista" y este JS como "controlador" ligero.
 */

document.addEventListener("DOMContentLoaded", function () {
    // --- ELEMENTOS (ganchos) ---
    // Estos IDs existen en index.html para que puedas modificarlos desde JS.
    const ctaHero = document.getElementById("ctaHero");         // <a> CTA principal (hero)
    const ctaFinal = document.getElementById("ctaFinal");       // <a> CTA final
    const linkLogin = document.getElementById("linkLogin");     // <a> botón header "Iniciar sesión"
    const linkRegister = document.getElementById("linkRegister"); // <a> botón header "Crear cuenta"
    const benefitsGrid = document.getElementById("benefitsGrid"); // contenedor de tarjetas de beneficios

    // --- ESTÁTICO vs DINÁMICO (guía) ---
    // ESTÁTICO (hoy): textos del hero, beneficios, pasos, footer.
    // DINÁMICO (futuro, opcional):
    //   - Texto del hero/beneficios desde configuración (CMS/config).
    //   - Estado de sesión: si el usuario ya inició sesión, cambiar CTA a "Ir al dashboard".
    //
    // Ejemplo de dato esperado (futuro) desde API:
    // GET /api/landing/
    // {
    //   "hero": { "title": "...", "subtitle": "...", "ctaText": "Iniciar sesión", "ctaUrl": "/login/" },
    //   "benefits": [
    //     { "icon": "bi-cash-stack", "title": "Control de caja", "text": "..." },
    //     ...
    //   ],
    //   "session": { "isAuthenticated": true, "dashboardUrl": "/dashboard/" }
    // }

    // --- INTEGRACIÓN FUTURA (ejemplo, comentado) ---
    // Descomenta y adapta cuando exista el endpoint.
    // fetch("/api/landing/")
    //     .then(function (res) { return res.json(); })
    //     .then(function (data) {
    //         // Ejemplo: cambiar CTA si ya hay sesión
    //         if (data.session && data.session.isAuthenticated) {
    //             ctaHero.textContent = "Ir al dashboard";
    //             ctaHero.href = data.session.dashboardUrl;
    //             linkLogin.textContent = "Ir al dashboard";
    //             linkLogin.href = data.session.dashboardUrl;
    //         }
    //         // Ejemplo: renderizar beneficios dinámicos (si decides moverlos al backend)
    //         // renderBenefits(data.benefits);
    //     })
    //     .catch(function (err) {
    //         // En landing, si falla la API, lo mejor es dejar el contenido estático.
    //         console.warn("No se pudo cargar contenido dinámico:", err);
    //     });

    // Función de ejemplo para renderizar beneficios desde un array (API -> UI).
    // Espera: [{ icon: "bi-cash-stack", title: "...", text: "..." }, ...]
    function renderBenefits(benefits) {
        if (!benefitsGrid || !Array.isArray(benefits)) return;
        benefitsGrid.innerHTML = ""; // limpia lo estático antes de pintar lo dinámico
        benefits.forEach(function (item) {
            const col = document.createElement("div");
            col.className = "col-12 col-md-4";
            col.innerHTML =
                '<article class="feature-card">' +
                    '<div class="feature-card__icon" aria-hidden="true"><i class="bi ' + (item.icon || "bi-star") + '"></i></div>' +
                    '<h3 class="feature-card__title"></h3>' +
                    '<p class="feature-card__text"></p>' +
                '</article>';
            col.querySelector(".feature-card__title").textContent = item.title || "";
            col.querySelector(".feature-card__text").textContent = item.text || "";
            benefitsGrid.appendChild(col);
        });
    }

    // Nota: no se ejecuta nada dinámico por ahora. El archivo queda listo como punto de extensión.
    // Para activarlo, agrega en index.html: <script src="js/landing.js"></script> (después de main.js)
    void ctaHero; void ctaFinal; void linkLogin; void linkRegister; void renderBenefits;
});
