"use strict";

(() => {
    const SELECTORS = {
        header: ".site-header",
        navToggle: ".nav-toggle",
        nav: ".main-nav",
        navLink: ".nav-link",
        backToTop: ".back-to-top",
        newsletterForm: ".newsletter-form",
        reveal: ".reveal",
        optionalImage: ".optional-image",
        testimonialSlider: ".testimonial-slider",
        statValue: ".stat-value[data-target]"
    };

    const state = {
        scrollPosition: 0
    };

    const getAll = (selector, root = document) => Array.from(root.querySelectorAll(selector));

    const lockScroll = () => {
        state.scrollPosition = window.scrollY || document.documentElement.scrollTop;
        document.body.classList.add("scroll-locked");
        document.body.style.top = `-${state.scrollPosition}px`;
        document.body.style.position = "fixed";
        document.body.style.width = "100%";
    };

    const unlockScroll = () => {
        document.body.classList.remove("scroll-locked");
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        window.scrollTo(0, state.scrollPosition);
    };

    const loadOptionalImages = (root = document) => {
        getAll(SELECTORS.optionalImage, root).forEach((media) => {
            if (media.dataset.loaded === "true") {
                return;
            }

            const source = media.dataset.image;
            if (!source) {
                media.classList.add("image-missing");
                media.dataset.loaded = "true";
                return;
            }

            const img = new Image();
            img.alt = media.dataset.alt || media.dataset.title || "";
            img.loading = "eager";
            img.decoding = "async";

            img.addEventListener("load", () => {
                media.classList.add("has-image");
                media.insertBefore(img, media.firstChild);
            }, { once: true });

            img.addEventListener("error", () => {
                media.classList.add("image-missing");
            }, { once: true });

            img.src = source;
            media.dataset.loaded = "true";
        });
    };

    const setCurrentYear = () => {
        getAll("[data-current-year]").forEach((element) => {
            element.textContent = new Date().getFullYear().toString();
        });
    };

    const initHeader = () => {
        const header = document.querySelector(SELECTORS.header);
        if (!header) {
            return;
        }

        const updateHeader = () => {
            header.classList.toggle("is-scrolled", window.scrollY > 12);
        };

        updateHeader();
        window.addEventListener("scroll", updateHeader, { passive: true });
    };

    const initNavigation = () => {
        const navToggle = document.querySelector(SELECTORS.navToggle);
        const nav = document.querySelector(SELECTORS.nav);
        const currentPage = document.body.dataset.page;

        getAll(SELECTORS.navLink).forEach((link) => {
            if (link.dataset.page === currentPage) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        if (!navToggle || !nav) {
            return;
        }

        const openMenu = () => {
            document.body.classList.add("nav-open");
            navToggle.setAttribute("aria-expanded", "true");
        };

        const closeMenu = () => {
            document.body.classList.remove("nav-open");
            navToggle.setAttribute("aria-expanded", "false");
        };

        const toggleMenu = () => {
            if (document.body.classList.contains("nav-open")) {
                closeMenu();
                return;
            }

            openMenu();
        };

        navToggle.addEventListener("click", toggleMenu);

        getAll(SELECTORS.navLink, nav).forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", (event) => {
            if (!document.body.classList.contains("nav-open")) {
                return;
            }

            const header = document.querySelector(SELECTORS.header);
            if (header && !header.contains(event.target)) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });
    };

    const initBackToTop = () => {
        const button = document.querySelector(SELECTORS.backToTop);
        if (!button) {
            return;
        }

        button.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    };

    const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(value.trim());

    const initNewsletter = () => {
        getAll(SELECTORS.newsletterForm).forEach((form) => {
            const input = form.querySelector("input[type='email']");
            const status = form.querySelector(".newsletter-status");

            form.addEventListener("submit", (event) => {
                event.preventDefault();

                if (!input || !status) {
                    return;
                }

                if (!isValidEmail(input.value)) {
                    status.textContent = "Introdu o adresa de email valida.";
                    status.className = "newsletter-status form-status error";
                    input.setAttribute("aria-invalid", "true");
                    input.focus();
                    return;
                }

                input.setAttribute("aria-invalid", "false");
                status.textContent = "Multumim! Abonarea este demonstrativa si nu trimite date catre un server.";
                status.className = "newsletter-status form-status success";
                form.reset();
            });
        });
    };

    const initRevealAnimations = () => {
        const revealItems = getAll(SELECTORS.reveal);
        if (!revealItems.length) {
            return;
        }

        if (!("IntersectionObserver" in window)) {
            revealItems.forEach((item) => item.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.16 });

        revealItems.forEach((item) => observer.observe(item));
    };

    const initTestimonials = () => {
        const slider = document.querySelector(SELECTORS.testimonialSlider);
        if (!slider) {
            return;
        }

        const slides = getAll(".testimonial-slide", slider);
        const prevButton = slider.querySelector("[data-slider-prev]");
        const nextButton = slider.querySelector("[data-slider-next]");
        const dotsWrapper = slider.querySelector(".slider-dots");
        const position = slider.querySelector("[data-slider-position]");
        let activeIndex = 0;
        let autoplayId = null;

        if (!slides.length || !prevButton || !nextButton || !dotsWrapper) {
            return;
        }

        const stopAutoplay = () => {
            if (autoplayId !== null) {
                window.clearInterval(autoplayId);
                autoplayId = null;
            }
        };

        const render = () => {
            slides.forEach((slide, index) => {
                const isActive = index === activeIndex;
                slide.hidden = !isActive;
                slide.setAttribute("aria-hidden", (!isActive).toString());
            });

            getAll("button", dotsWrapper).forEach((dot, index) => {
                dot.setAttribute("aria-current", (index === activeIndex).toString());
            });

            if (position) {
                position.textContent = `${activeIndex + 1} / ${slides.length}`;
            }
        };

        const goTo = (index) => {
            activeIndex = (index + slides.length) % slides.length;
            render();
        };

        slides.forEach((_, index) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.setAttribute("aria-label", `Afiseaza testimonialul ${index + 1}`);
            dot.addEventListener("click", () => {
                stopAutoplay();
                goTo(index);
            });
            dotsWrapper.appendChild(dot);
        });

        prevButton.addEventListener("click", () => {
            stopAutoplay();
            goTo(activeIndex - 1);
        });

        nextButton.addEventListener("click", () => {
            stopAutoplay();
            goTo(activeIndex + 1);
        });

        slider.addEventListener("keydown", (event) => {
            if (event.key === "ArrowLeft") {
                stopAutoplay();
                goTo(activeIndex - 1);
            }

            if (event.key === "ArrowRight") {
                stopAutoplay();
                goTo(activeIndex + 1);
            }
        });

        autoplayId = window.setInterval(() => {
            goTo(activeIndex + 1);
        }, 7000);

        render();
    };

    const animateNumber = (element) => {
        if (element.dataset.started === "true") {
            return;
        }

        element.dataset.started = "true";
        const target = Number(element.dataset.target || "0");
        const suffix = element.dataset.suffix || "";
        const duration = 1300;
        const start = performance.now();

        const step = (timestamp) => {
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(target * eased);
            element.textContent = `${value}${suffix}`;

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };

        window.requestAnimationFrame(step);
    };

    const initStats = () => {
        const stats = getAll(SELECTORS.statValue);
        if (!stats.length) {
            return;
        }

        stats.forEach((stat) => {
            stat.textContent = `0${stat.dataset.suffix || ""}`;
        });

        if (!("IntersectionObserver" in window)) {
            stats.forEach(animateNumber);
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateNumber(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.35 });

        stats.forEach((stat) => observer.observe(stat));
    };

    document.addEventListener("DOMContentLoaded", () => {
        window.IlFornoDiFatsso = {
            loadOptionalImages,
            lockScroll,
            unlockScroll,
            isValidEmail
        };

        setCurrentYear();
        initHeader();
        initNavigation();
        initBackToTop();
        initNewsletter();
        initRevealAnimations();
        initTestimonials();
        initStats();
        loadOptionalImages(document);
    });
})();
