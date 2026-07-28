"use strict";

(() => {
    const state = {
        activeFilter: "all",
        visibleItems: [],
        activeIndex: 0,
        lastFocusedElement: null
    };

    const getAll = (selector, root = document) => Array.from(root.querySelectorAll(selector));

    const updateVisibleItems = () => {
        const items = getAll("[data-gallery-item]");
        state.visibleItems = items.filter((item) => state.activeFilter === "all" || item.dataset.category === state.activeFilter);

        items.forEach((item) => {
            const isVisible = state.visibleItems.includes(item);
            item.classList.toggle("is-hidden", !isVisible);
            item.setAttribute("aria-hidden", (!isVisible).toString());
        });
    };

    const setFilter = (filter) => {
        state.activeFilter = filter;
        getAll("[data-gallery-filter]").forEach((button) => {
            button.setAttribute("aria-pressed", (button.dataset.galleryFilter === filter).toString());
        });
        updateVisibleItems();
    };

    const renderLightbox = () => {
        const item = state.visibleItems[state.activeIndex];
        const lightbox = document.querySelector("[data-lightbox]");
        const media = document.querySelector("[data-lightbox-media]");
        const title = document.querySelector("[data-lightbox-title]");
        const caption = document.querySelector("[data-lightbox-caption]");
        const position = document.querySelector("[data-lightbox-position]");

        if (!item || !lightbox || !media || !title || !caption || !position) {
            return;
        }

        const itemTitle = item.dataset.title || "Galerie Il Forno di Fatsso";
        const itemCaption = item.dataset.caption || "Imagine demonstrativa pentru galeria pizzeriei.";
        const itemImage = item.dataset.image || "";

        media.innerHTML = `<div class="image-shell image-tall optional-image" data-image="${itemImage}" data-title="${itemTitle}" data-alt="${itemTitle}" role="img" aria-label="${itemTitle}"></div>`;
        title.textContent = itemTitle;
        caption.textContent = itemCaption;
        position.textContent = `${state.activeIndex + 1} / ${state.visibleItems.length}`;

        if (window.IlFornoDiFatsso) {
            window.IlFornoDiFatsso.loadOptionalImages(media);
        }
    };

    const openLightbox = (item) => {
        const lightbox = document.querySelector("[data-lightbox]");
        const closeButton = lightbox ? lightbox.querySelector("[data-lightbox-close]") : null;

        if (!lightbox || !closeButton) {
            return;
        }

        state.lastFocusedElement = document.activeElement;
        state.activeIndex = Math.max(state.visibleItems.indexOf(item), 0);
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");

        if (window.IlFornoDiFatsso) {
            window.IlFornoDiFatsso.lockScroll();
        }

        renderLightbox();
        closeButton.focus();
    };

    const closeLightbox = () => {
        const lightbox = document.querySelector("[data-lightbox]");
        const media = document.querySelector("[data-lightbox-media]");

        if (!lightbox || !lightbox.classList.contains("is-open")) {
            return;
        }

        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");

        if (media) {
            media.innerHTML = "";
        }

        if (window.IlFornoDiFatsso) {
            window.IlFornoDiFatsso.unlockScroll();
        }

        if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
            state.lastFocusedElement.focus();
        }
    };

    const goTo = (direction) => {
        if (!state.visibleItems.length) {
            return;
        }

        state.activeIndex = (state.activeIndex + direction + state.visibleItems.length) % state.visibleItems.length;
        renderLightbox();
    };

    const initGallery = () => {
        const lightbox = document.querySelector("[data-lightbox]");
        const previous = document.querySelector("[data-lightbox-prev]");
        const next = document.querySelector("[data-lightbox-next]");

        getAll("[data-gallery-filter]").forEach((button) => {
            button.addEventListener("click", () => setFilter(button.dataset.galleryFilter || "all"));
        });

        getAll("[data-gallery-item]").forEach((item) => {
            item.addEventListener("click", () => openLightbox(item));
        });

        if (previous) {
            previous.addEventListener("click", () => goTo(-1));
        }

        if (next) {
            next.addEventListener("click", () => goTo(1));
        }

        if (lightbox) {
            lightbox.addEventListener("click", (event) => {
                if (event.target === lightbox || event.target.closest("[data-lightbox-close]")) {
                    closeLightbox();
                }
            });
        }

        document.addEventListener("keydown", (event) => {
            const isOpen = lightbox && lightbox.classList.contains("is-open");

            if (!isOpen) {
                return;
            }

            if (event.key === "Escape") {
                closeLightbox();
            }

            if (event.key === "ArrowLeft") {
                goTo(-1);
            }

            if (event.key === "ArrowRight") {
                goTo(1);
            }
        });

        setFilter("all");
    };

    document.addEventListener("DOMContentLoaded", initGallery);
})();
