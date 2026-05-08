/* Interações principais: menu mobile, tema, voltar ao topo e validação do formulário. */
(function () {
    var root = document.documentElement;
    var themeToggle = document.querySelector(".theme-toggle");
    var menuToggle = document.querySelector(".menu-toggle");
    var nav = document.querySelector(".site-nav");
    var backToTop = document.querySelector(".back-to-top");
    var form = document.querySelector("#contact-form");

    function applyTheme(theme) {
        if (!themeToggle) {
            return;
        }

        var isLight = theme === "light";
        var icon = themeToggle.querySelector(".theme-toggle-icon");
        var text = themeToggle.querySelector(".theme-toggle-text");

        root.setAttribute("data-theme", theme);
        themeToggle.setAttribute("aria-pressed", String(isLight));
        icon.textContent = isLight ? "\u263E" : "\u2600";
        text.textContent = isLight ? "Modo escuro" : "Modo claro";
    }

    function closeMobileMenu() {
        if (!menuToggle || !nav) {
            return;
        }

        nav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    applyTheme(root.getAttribute("data-theme") || "dark");

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            var currentTheme = root.getAttribute("data-theme") || "dark";
            var nextTheme = currentTheme === "light" ? "dark" : "light";

            applyTheme(nextTheme);

            try {
                localStorage.setItem("portfolio-theme", nextTheme);
            } catch (error) {
                console.warn("Não foi possível salvar o tema.", error);
            }
        });
    }

    if (menuToggle && nav) {
        menuToggle.addEventListener("click", function () {
            var isOpen = nav.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMobileMenu);
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 720) {
                closeMobileMenu();
            }
        });
    }

    if (backToTop) {
        window.addEventListener("scroll", function () {
            backToTop.classList.toggle("is-visible", window.scrollY > 320);
        });

        backToTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    function setError(fieldName, message) {
        var field = document.querySelector("[name='" + fieldName + "']");
        var error = document.querySelector("[data-error-for='" + fieldName + "']");

        if (field) {
            field.classList.toggle("has-error", Boolean(message));
        }

        if (error) {
            error.textContent = message;
        }
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            var data = new FormData(form);
            var nome = String(data.get("nome") || "").trim();
            var email = String(data.get("email") || "").trim();
            var assunto = String(data.get("assunto") || "").trim();
            var mensagem = String(data.get("mensagem") || "").trim();
            var feedback = document.querySelector("#form-feedback");
            var hasError = false;

            setError("nome", "");
            setError("email", "");
            setError("assunto", "");
            setError("mensagem", "");

            if (!nome) {
                setError("nome", "Informe seu nome.");
                hasError = true;
            }

            if (!email) {
                setError("email", "Informe seu e-mail.");
                hasError = true;
            } else if (!isValidEmail(email)) {
                setError("email", "Informe um e-mail válido.");
                hasError = true;
            }

            if (!assunto) {
                setError("assunto", "Informe o assunto.");
                hasError = true;
            }

            if (!mensagem) {
                setError("mensagem", "Escreva sua mensagem.");
                hasError = true;
            }

            if (feedback) {
                feedback.textContent = hasError ? "Confira os campos destacados antes de enviar." : "Mensagem validada com sucesso. Obrigado pelo contato!";
                feedback.classList.toggle("success", !hasError);
            }

            if (!hasError) {
                form.reset();
            }
        });
    }
}());
