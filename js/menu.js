"use strict";

const products = [
    {
        id: 1,
        name: "Margherita del Forno",
        category: "classica",
        price: 38,
        description: "Pizza napoletana clasica, simpla si echilibrata.",
        ingredients: ["sos de rosii", "fior di latte", "busuioc", "ulei de masline"],
        allergens: ["gluten", "lapte"],
        vegetarian: true,
        spicy: false,
        popular: true,
        image: "assets/images/pizza-margherita.jpg"
    },
    {
        id: 2,
        name: "Marinara Antica",
        category: "classica",
        price: 34,
        description: "Reteta istorica napoletana, intensa si aromata.",
        ingredients: ["sos de rosii", "usturoi", "oregano salbatic", "ulei de masline"],
        allergens: ["gluten"],
        vegetarian: true,
        spicy: false,
        popular: false,
        image: "assets/images/pizza-marinara.jpg"
    },
    {
        id: 3,
        name: "Diavola del Porto",
        category: "speciale",
        price: 47,
        description: "Picanta, luminoasa si echilibrata de dulceata rosiilor.",
        ingredients: ["sos de rosii", "fior di latte", "salam picant", "ardei iute", "miere picanta"],
        allergens: ["gluten", "lapte"],
        vegetarian: false,
        spicy: true,
        popular: true,
        image: "assets/images/pizza-diavola.jpg"
    },
    {
        id: 4,
        name: "Mortadella e Pistacchio",
        category: "speciale",
        price: 56,
        description: "Pizza alba premium cu crema fina de fistic si burrata.",
        ingredients: ["burrata", "mortadella", "crema de fistic", "busuioc", "coaja de lamaie"],
        allergens: ["gluten", "lapte", "fistic"],
        vegetarian: false,
        spicy: false,
        popular: true,
        image: "assets/images/pizza-mortadella.jpg"
    },
    {
        id: 5,
        name: "Quattro Formaggi Affumicata",
        category: "bianca",
        price: 49,
        description: "Patru branzeturi italiene cu nota discreta de fum.",
        ingredients: ["fior di latte", "gorgonzola", "provolone afumat", "parmezan", "piper"],
        allergens: ["gluten", "lapte"],
        vegetarian: true,
        spicy: false,
        popular: false,
        image: "assets/images/pizza-quattro-formaggi.jpg"
    },
    {
        id: 6,
        name: "Limone di Napoli",
        category: "bianca",
        price: 44,
        description: "Prospectime de lamaie, ricotta si ierburi mediteraneene.",
        ingredients: ["ricotta", "fior di latte", "lamaie", "busuioc", "ulei de masline"],
        allergens: ["gluten", "lapte"],
        vegetarian: true,
        spicy: false,
        popular: true,
        image: "assets/images/pizza-limone.jpg"
    },
    {
        id: 7,
        name: "San Gennaro",
        category: "speciale",
        price: 52,
        description: "Rosii San Marzano, carnati napoletani si friarielli.",
        ingredients: ["sos San Marzano", "carnati napoletani", "friarielli", "fior di latte"],
        allergens: ["gluten", "lapte"],
        vegetarian: false,
        spicy: false,
        popular: false,
        image: "assets/images/pizza-sangennaro.jpg"
    },
    {
        id: 8,
        name: "Capricciosa del Vesuvio",
        category: "classica",
        price: 46,
        description: "Un clasic bogat, cu anghinare si prosciutto cotto.",
        ingredients: ["sos de rosii", "fior di latte", "ciuperci", "anghinare", "prosciutto cotto"],
        allergens: ["gluten", "lapte"],
        vegetarian: false,
        spicy: false,
        popular: false,
        image: "assets/images/pizza-capricciosa.jpg"
    },
    {
        id: 9,
        name: "Ortolana Mediterranea",
        category: "speciale",
        price: 43,
        description: "Legume coapte, ulei de masline si busuioc proaspat.",
        ingredients: ["vinete", "dovlecel", "ardei copt", "fior di latte", "busuioc"],
        allergens: ["gluten", "lapte"],
        vegetarian: true,
        spicy: false,
        popular: false,
        image: "assets/images/pizza-ortolana.jpg"
    },
    {
        id: 10,
        name: "Tartufo Bianca",
        category: "bianca",
        price: 58,
        description: "Pizza alba eleganta, parfumata cu crema de trufe.",
        ingredients: ["fior di latte", "crema de trufe", "ciuperci", "parmezan", "rucola"],
        allergens: ["gluten", "lapte"],
        vegetarian: true,
        spicy: false,
        popular: true,
        image: "assets/images/pizza-tartufo.jpg"
    },
    {
        id: 11,
        name: "Bruschette al Pomodoro",
        category: "antipasti",
        price: 24,
        description: "Paine crocanta, rosii dulci, busuioc si ulei de masline.",
        ingredients: ["paine cu maia", "rosii", "busuioc", "usturoi", "ulei de masline"],
        allergens: ["gluten"],
        vegetarian: true,
        spicy: false,
        popular: false,
        image: "assets/images/antipasti-bruschette.jpg"
    },
    {
        id: 12,
        name: "Burrata con Limone",
        category: "antipasti",
        price: 36,
        description: "Burrata cremoasa, lamaie, ulei de masline si piper.",
        ingredients: ["burrata", "lamaie", "ulei de masline", "piper", "paine calda"],
        allergens: ["lapte", "gluten"],
        vegetarian: true,
        spicy: false,
        popular: true,
        image: "assets/images/antipasti-burrata.jpg"
    },
    {
        id: 13,
        name: "Arancini al Ragu",
        category: "antipasti",
        price: 29,
        description: "Bulete siciliene crocante, reinterpretate cu ragu lent.",
        ingredients: ["orez", "ragu", "mozzarella", "pesmet", "parmezan"],
        allergens: ["gluten", "lapte", "ou"],
        vegetarian: false,
        spicy: false,
        popular: false,
        image: "assets/images/antipasti-arancini.jpg"
    },
    {
        id: 14,
        name: "Tiramisu della Luna",
        category: "deserturi",
        price: 28,
        description: "Tiramisu catifelat cu espresso si cacao amaruie.",
        ingredients: ["mascarpone", "espresso", "piscoturi", "cacao", "ou"],
        allergens: ["gluten", "lapte", "ou"],
        vegetarian: true,
        spicy: false,
        popular: true,
        image: "assets/images/desert-tiramisu.jpg"
    },
    {
        id: 15,
        name: "Cannoli Pistacchio",
        category: "deserturi",
        price: 26,
        description: "Cannoli crocant cu crema de ricotta si fistic.",
        ingredients: ["ricotta", "fistic", "coaja de portocala", "ciocolata", "aluat crocant"],
        allergens: ["gluten", "lapte", "fistic"],
        vegetarian: true,
        spicy: false,
        popular: false,
        image: "assets/images/desert-cannoli.jpg"
    },
    {
        id: 16,
        name: "Limonata di Fatsso",
        category: "bauturi",
        price: 18,
        description: "Limonada cu lamaie, busuioc si apa minerala.",
        ingredients: ["lamaie", "busuioc", "apa minerala", "sirop de miere"],
        allergens: [],
        vegetarian: true,
        spicy: false,
        popular: false,
        image: "assets/images/bautura-limonata.jpg"
    },
    {
        id: 17,
        name: "Espresso Napoli",
        category: "bauturi",
        price: 12,
        description: "Espresso scurt, dens, cu crema catifelata.",
        ingredients: ["cafea arabica", "apa"],
        allergens: [],
        vegetarian: true,
        spicy: false,
        popular: false,
        image: "assets/images/bautura-espresso.jpg"
    },
    {
        id: 18,
        name: "Spritz Mediterraneo",
        category: "bauturi",
        price: 31,
        description: "Aperitiv racoritor cu note citrice si plante amare.",
        ingredients: ["aperitiv italian", "prosecco", "apa minerala", "portocala"],
        allergens: ["sulfiti"],
        vegetarian: true,
        spicy: false,
        popular: true,
        image: "assets/images/bautura-spritz.jpg"
    }
];

(() => {
    const categoryLabels = {
        classica: "Pizza Classica",
        speciale: "Pizza Speciale",
        bianca: "Pizza Bianca",
        antipasti: "Antipasti",
        deserturi: "Deserturi",
        bauturi: "Băuturi"
    };

    const state = {
        query: "",
        category: "all",
        vegetarian: false,
        spicy: false,
        sort: "default",
        lastFocusedElement: null
    };

    const getAll = (selector, root = document) => Array.from(root.querySelectorAll(selector));
    const normalize = (value) => value.toString().toLocaleLowerCase("ro-RO").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const formatPrice = (price) => `${price} lei`;

    const escapeHtml = (value) => value.toString()
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

    const getFilteredProducts = () => {
        const query = normalize(state.query.trim());
        let visible = products.filter((product) => {
            const matchesCategory = state.category === "all" || product.category === state.category;
            const matchesVegetarian = !state.vegetarian || product.vegetarian;
            const matchesSpicy = !state.spicy || product.spicy;
            const haystack = normalize(`${product.name} ${product.description} ${product.ingredients.join(" ")}`);
            const matchesQuery = !query || haystack.includes(query);
            return matchesCategory && matchesVegetarian && matchesSpicy && matchesQuery;
        });

        if (state.sort === "price-asc") {
            visible = visible.sort((a, b) => a.price - b.price);
        }

        if (state.sort === "price-desc") {
            visible = visible.sort((a, b) => b.price - a.price);
        }

        return visible;
    };

    const renderTags = (product) => {
        const tags = [];

        if (product.popular) {
            tags.push("<span class=\"tag gold\">Popular</span>");
        }

        if (product.vegetarian) {
            tags.push("<span class=\"tag olive\">Vegetarian</span>");
        }

        if (product.spicy) {
            tags.push("<span class=\"tag ember\">Picant</span>");
        }

        tags.push(`<span class="tag">${categoryLabels[product.category]}</span>`);
        return tags.join("");
    };

    const createProductCard = (product) => `
        <article class="product-card reveal" data-product-id="${product.id}">
            <div class="image-shell optional-image" data-image="${escapeHtml(product.image)}" data-title="${escapeHtml(product.name)}" data-alt="${escapeHtml(product.name)}" role="img" aria-label="${escapeHtml(product.name)}"></div>
            <div class="product-content">
                <div class="product-topline">
                    <h2>${escapeHtml(product.name)}</h2>
                    <strong class="price">${formatPrice(product.price)}</strong>
                </div>
                <p>${escapeHtml(product.description)}</p>
                <p class="ingredients"><strong>Ingrediente:</strong> ${escapeHtml(product.ingredients.join(", "))}</p>
                <div class="tags">${renderTags(product)}</div>
                <button class="btn btn-small" type="button" data-open-product="${product.id}">Detalii</button>
            </div>
        </article>
    `;

    const renderProducts = () => {
        const grid = document.querySelector("[data-products-grid]");
        const count = document.querySelector("[data-results-count]");
        const empty = document.querySelector("[data-empty-state]");

        if (!grid || !count || !empty) {
            return;
        }

        const visible = getFilteredProducts();
        grid.innerHTML = visible.map(createProductCard).join("");
        count.textContent = `${visible.length} ${visible.length === 1 ? "rezultat" : "rezultate"} din ${products.length}`;
        empty.classList.toggle("is-visible", visible.length === 0);

        if (window.IlFornoDiFatsso) {
            window.IlFornoDiFatsso.loadOptionalImages(grid);
        }

        getAll("[data-open-product]", grid).forEach((button) => {
            button.addEventListener("click", () => openProductModal(Number(button.dataset.openProduct)));
        });

        window.requestAnimationFrame(() => {
            getAll(".reveal", grid).forEach((item) => item.classList.add("is-visible"));
        });
    };

    const setCategory = (category) => {
        state.category = category;
        getAll("[data-category-filter]").forEach((button) => {
            button.setAttribute("aria-pressed", (button.dataset.categoryFilter === category).toString());
        });
        renderProducts();
    };

    const resetFilters = () => {
        const search = document.querySelector("[data-menu-search]");
        const vegetarian = document.querySelector("[data-filter-vegetarian]");
        const spicy = document.querySelector("[data-filter-spicy]");
        const sort = document.querySelector("[data-sort-products]");

        state.query = "";
        state.vegetarian = false;
        state.spicy = false;
        state.sort = "default";
        setCategory("all");

        if (search) {
            search.value = "";
        }

        if (vegetarian) {
            vegetarian.checked = false;
        }

        if (spicy) {
            spicy.checked = false;
        }

        if (sort) {
            sort.value = "default";
        }

        renderProducts();
    };

    const createModalContent = (product) => `
        <div class="modal-content">
            <div class="image-shell image-tall optional-image" data-image="${escapeHtml(product.image)}" data-title="${escapeHtml(product.name)}" data-alt="${escapeHtml(product.name)}" role="img" aria-label="${escapeHtml(product.name)}"></div>
            <div class="modal-body">
                <p class="eyebrow">${categoryLabels[product.category]}</p>
                <h2 id="product-modal-title">${escapeHtml(product.name)}</h2>
                <p>${escapeHtml(product.description)}</p>
                <strong class="price">${formatPrice(product.price)}</strong>
                <div class="tags">${renderTags(product)}</div>
                <div>
                    <h3>Ingrediente</h3>
                    <ul class="detail-list">${product.ingredients.map((ingredient) => `<li>${escapeHtml(ingredient)}</li>`).join("")}</ul>
                </div>
                <div>
                    <h3>Alergeni</h3>
                    <p>${product.allergens.length ? escapeHtml(product.allergens.join(", ")) : "Nu sunt alergeni principali declarati."}</p>
                </div>
                <p class="ingredients">Produs demonstrativ pentru proiect frontend static. Nu se plaseaza comenzi reale.</p>
            </div>
        </div>
    `;

    const openProductModal = (productId) => {
        const product = products.find((item) => item.id === productId);
        const modal = document.querySelector("[data-product-modal]");
        const modalSlot = document.querySelector("[data-product-modal-content]");
        const closeButton = modal ? modal.querySelector("[data-modal-close]") : null;

        if (!product || !modal || !modalSlot || !closeButton) {
            return;
        }

        state.lastFocusedElement = document.activeElement;
        modalSlot.innerHTML = createModalContent(product);
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");

        if (window.IlFornoDiFatsso) {
            window.IlFornoDiFatsso.lockScroll();
            window.IlFornoDiFatsso.loadOptionalImages(modalSlot);
        }

        closeButton.focus();
    };

    const closeProductModal = () => {
        const modal = document.querySelector("[data-product-modal]");
        const modalSlot = document.querySelector("[data-product-modal-content]");

        if (!modal || !modal.classList.contains("is-open")) {
            return;
        }

        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");

        if (modalSlot) {
            modalSlot.innerHTML = "";
        }

        if (window.IlFornoDiFatsso) {
            window.IlFornoDiFatsso.unlockScroll();
        }

        if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
            state.lastFocusedElement.focus();
        }
    };

    const initMenuControls = () => {
        const search = document.querySelector("[data-menu-search]");
        const vegetarian = document.querySelector("[data-filter-vegetarian]");
        const spicy = document.querySelector("[data-filter-spicy]");
        const sort = document.querySelector("[data-sort-products]");
        const reset = document.querySelector("[data-reset-filters]");
        const modal = document.querySelector("[data-product-modal]");

        if (search) {
            search.addEventListener("input", () => {
                state.query = search.value;
                renderProducts();
            });
        }

        getAll("[data-category-filter]").forEach((button) => {
            button.addEventListener("click", () => setCategory(button.dataset.categoryFilter || "all"));
        });

        if (vegetarian) {
            vegetarian.addEventListener("change", () => {
                state.vegetarian = vegetarian.checked;
                renderProducts();
            });
        }

        if (spicy) {
            spicy.addEventListener("change", () => {
                state.spicy = spicy.checked;
                renderProducts();
            });
        }

        if (sort) {
            sort.addEventListener("change", () => {
                state.sort = sort.value;
                renderProducts();
            });
        }

        if (reset) {
            reset.addEventListener("click", resetFilters);
        }

        if (modal) {
            modal.addEventListener("click", (event) => {
                if (event.target === modal || event.target.closest("[data-modal-close]")) {
                    closeProductModal();
                }
            });
        }

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeProductModal();
            }
        });
    };

    document.addEventListener("DOMContentLoaded", () => {
        initMenuControls();
        setCategory("all");
        renderProducts();
    });
})();
