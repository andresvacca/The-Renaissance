// Lógica compartida de login y registro (sin backend aún).
// Funciones pequeñas y explícitas: mostrar error, mostrar/ocultar contraseña, validar.
(function initAuthForms() {
    const MIN_PASSWORD_LENGTH = 8;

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

    function initPasswordToggle(buttonId, inputId) {
        const button = document.getElementById(buttonId);
        const input = document.getElementById(inputId);
        if (!button || !input) return;

        button.addEventListener("click", function togglePassword() {
            const isHidden = input.type === "password";
            input.type = isHidden ? "text" : "password";
            button.setAttribute("aria-pressed", String(isHidden));
            button.setAttribute("aria-label", isHidden ? "Ocultar contraseña" : "Mostrar contraseña");
            button.querySelector("i").className = isHidden ? "bi bi-eye-slash" : "bi bi-eye";
        });
    }

    function getEmailError(value) {
        const trimmed = value.trim();
        if (!trimmed) return "Ingresa tu correo electrónico.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return "Ingresa un correo válido.";
        return "";
    }

    initPasswordToggle("toggleLoginPassword", "loginPassword");
    initPasswordToggle("toggleRegisterPassword", "registerPassword");

    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function handleLogin(event) {
            event.preventDefault();
            const email = document.getElementById("loginEmail");
            const password = document.getElementById("loginPassword");

            const emailError = getEmailError(email.value);
            const passwordError = password.value ? "" : "Ingresa tu contraseña.";

            setFieldError(email, "loginEmailError", emailError);
            setFieldError(password, "loginPasswordError", passwordError);
            setStatus("loginStatus", "");
            if (emailError || passwordError) return;

            const submit = document.getElementById("loginSubmit");
            submit.disabled = true;
            submit.textContent = "Ingresando...";
            setStatus("loginStatus", "Validación local correcta. Conexión a la API pendiente.");
            submit.disabled = false;
            submit.textContent = "Ingresar";
        });
    }

    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", function handleRegister(event) {
            event.preventDefault();
            const name = document.getElementById("registerName");
            const email = document.getElementById("registerEmail");
            const password = document.getElementById("registerPassword");
            const confirm = document.getElementById("registerConfirm");

            const nameError = name.value.trim() ? "" : "Ingresa tu nombre.";
            const emailError = getEmailError(email.value);
            const passwordError = password.value.length >= MIN_PASSWORD_LENGTH
                ? ""
                : "La contraseña debe tener al menos 8 caracteres.";
            // Trampa de lógica: comparar con el valor real y no con el atributo .value vacío o con ==.
            const confirmError = !confirm.value
                ? "Confirma tu contraseña."
                : confirm.value !== password.value
                    ? "Las contraseñas no coinciden."
                    : "";

            setFieldError(name, "registerNameError", nameError);
            setFieldError(email, "registerEmailError", emailError);
            setFieldError(password, "registerPasswordError", passwordError);
            setFieldError(confirm, "registerConfirmError", confirmError);
            setStatus("registerStatus", "");
            if (nameError || emailError || passwordError || confirmError) return;

            const submit = document.getElementById("registerSubmit");
            submit.disabled = true;
            submit.textContent = "Creando cuenta...";
            setStatus("registerStatus", "Validación local correcta. Conexión a la API pendiente.");
            submit.disabled = false;
            submit.textContent = "Crear cuenta";
        });
    }
})();
