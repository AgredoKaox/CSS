const filterPanel = document.querySelector(".sidebar__panel");
const desktopLayout = window.matchMedia("(min-width: 768px)");

function syncFilterPanel(event) {
    filterPanel.open = event.matches;
}

syncFilterPanel(desktopLayout);
if (typeof desktopLayout.addEventListener === "function") {
    desktopLayout.addEventListener("change", syncFilterPanel);
} else {
    desktopLayout.addListener(syncFilterPanel);
}

document.querySelector("[data-open-filters]").addEventListener("click", () => {
    filterPanel.open = true;
});

const cardMenus = document.querySelectorAll(".card__menu");

cardMenus.forEach((menu) => {
    menu.addEventListener("toggle", () => {
        if (menu.open) {
            cardMenus.forEach((otherMenu) => {
                if (otherMenu !== menu) {
                    otherMenu.open = false;
                }
            });
        }
    });
});

document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element) || event.target.closest(".card__menu")) {
        return;
    }

    cardMenus.forEach((menu) => {
        menu.open = false;
    });
});

const toast = document.querySelector(".app-toast");
let toastTimeout;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
        toast.classList.remove("is-visible");
    }, 2400);
}

async function copyText(text, unavailableMessage) {
    if (!navigator.clipboard || !window.isSecureContext) {
        showToast(unavailableMessage);
        return false;
    }

    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (error) {
        showToast("No se pudo copiar. Inténtalo de nuevo.");
        return false;
    }
}

document.addEventListener("click", async (event) => {
    if (!(event.target instanceof Element)) {
        return;
    }

    const action = event.target.closest("[data-card-action]");
    if (!action) {
        return;
    }

    const card = action.closest(".card");
    const productName = card.querySelector(".card__title").textContent.trim();
    const menu = action.closest(".card__menu");

    if (action.dataset.cardAction === "copy") {
        const copied = await copyText(
            productName,
            `Copia manualmente el nombre: ${productName}`,
        );
        if (copied) {
            showToast("Nombre del producto copiado");
        }
    }

    if (action.dataset.cardAction === "share") {
        const productUrl = new URL(`#${card.id}`, window.location.href).href;
        if (navigator.share) {
            try {
                await navigator.share({ title: productName, url: productUrl });
            } catch (error) {
                if (error.name !== "AbortError") {
                    showToast("No se pudo compartir el producto.");
                }
            }
        } else {
            const copied = await copyText(
                productUrl,
                "Compartir no está disponible en este navegador.",
            );
            if (copied) {
                showToast("Enlace del producto copiado");
            }
        }
    }

    menu.open = false;
});
