"use strict";

(() => {
    const getAll = (selector, root = document) => Array.from(root.querySelectorAll(selector));

    const validators = {
        email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(value.trim()),
        phone: (value) => /^[+\d\s().-]{7,18}$/.test(value.trim()),
        date: (value) => {
            if (!value) {
                return false;
            }

            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const selected = new Date(`${value}T00:00:00`);
            return selected >= today;
        },
        time: (value) => {
            if (!value) {
                return false;
            }

            const [hours, minutes] = value.split(":").map(Number);
            const totalMinutes = hours * 60 + minutes;
            return totalMinutes >= 12 * 60 && totalMinutes <= 22 * 60 + 30;
        }
    };

    const messages = {
        required: "Acest camp este obligatoriu.",
        email: "Introdu o adresa de email valida.",
        phone: "Introdu un numar de telefon valid.",
        date: "Alege o data de astazi sau din viitor.",
        time: "Alege o ora intre 12:00 si 22:30.",
        guests: "Alege intre 1 si 12 persoane.",
        message: "Mesajul trebuie sa aiba maximum 500 de caractere.",
        privacy: "Este necesar acordul pentru politica de confidentialitate."
    };

    const findError = (field) => {
        const wrapper = field.closest(".form-field, .checkbox-field");
        return wrapper ? wrapper.querySelector(".field-error") : null;
    };

    const setFieldState = (field, message) => {
        const error = findError(field);
        const hasError = Boolean(message);

        field.setAttribute("aria-invalid", hasError.toString());

        if (error) {
            error.textContent = message || "";
        }
    };

    const getFieldError = (field) => {
        const value = field.value ? field.value.trim() : "";

        if (field.type === "checkbox") {
            if (field.required && !field.checked) {
                return messages.privacy;
            }
            return "";
        }

        if (field.required && !value) {
            return messages.required;
        }

        if (!value) {
            return "";
        }

        if (field.type === "email" && !validators.email(value)) {
            return messages.email;
        }

        if (field.type === "tel" && !validators.phone(value)) {
            return messages.phone;
        }

        if (field.type === "date" && !validators.date(value)) {
            return messages.date;
        }

        if (field.type === "time" && !validators.time(value)) {
            return messages.time;
        }

        if (field.type === "number") {
            const numericValue = Number(value);
            const min = Number(field.min || "1");
            const max = Number(field.max || "12");

            if (Number.isNaN(numericValue) || numericValue < min || numericValue > max) {
                return messages.guests;
            }
        }

        if (field.tagName === "TEXTAREA" && value.length > 500) {
            return messages.message;
        }

        return "";
    };

    const validateField = (field) => {
        const error = getFieldError(field);
        setFieldState(field, error);
        return !error;
    };

    const setStatus = (form, message, type) => {
        const status = form.querySelector(".form-status");
        if (!status) {
            return;
        }

        status.textContent = message;
        status.className = `form-status ${type}`;
    };

    const validateForm = (form) => {
        const fields = getAll("input, textarea, select", form)
            .filter((field) => !field.disabled && field.type !== "submit" && field.type !== "button");

        const results = fields.map(validateField);
        const firstInvalid = fields.find((field, index) => !results[index]);

        if (firstInvalid) {
            firstInvalid.focus();
        }

        return !firstInvalid;
    };

    const initMinDate = () => {
        const dateFields = getAll("input[type='date']");
        const today = new Date();
        const isoDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];

        dateFields.forEach((field) => {
            field.min = isoDate;
        });
    };

    const initForm = (form) => {
        const fields = getAll("input, textarea, select", form);

        fields.forEach((field) => {
            const eventName = field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "input";
            field.addEventListener(eventName, () => validateField(field));
            field.addEventListener("blur", () => validateField(field));
        });

        form.addEventListener("submit", (event) => {
            event.preventDefault();

            if (!validateForm(form)) {
                setStatus(form, "Verifica mesajele de langa campuri.", "error");
                return;
            }

            const formType = form.dataset.validate === "reservation" ? "rezervare" : "contact";
            setStatus(
                form,
                `Formularul de ${formType} este valid. Este demonstrativ si nu trimite date catre un server.`,
                "success"
            );
            form.reset();

            fields.forEach((field) => {
                field.setAttribute("aria-invalid", "false");
                const error = findError(field);
                if (error) {
                    error.textContent = "";
                }
            });
        });
    };

    document.addEventListener("DOMContentLoaded", () => {
        initMinDate();
        getAll("form[data-validate]").forEach(initForm);
    });
})();
