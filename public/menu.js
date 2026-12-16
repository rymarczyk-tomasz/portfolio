// Obsługuje też podstrony wygenerowane bez Reacta.
(() => {
    const current = () => document.querySelector(".mobile-menu[open]");
    document.addEventListener("click", (event) => {
        const menu = current();
        if (menu && (!menu.contains(event.target) || event.target.closest("a"))) menu.open = false;
    });
    document.addEventListener("keydown", (event) => {
        const menu = current();
        if (menu && event.key === "Escape") {
            menu.open = false;
            menu.querySelector("summary").focus();
        }
    });
    document.addEventListener("focusin", (event) => {
        const menu = current();
        if (menu && !menu.contains(event.target)) menu.open = false;
    });
    function closeMenu() {
        const menu = current();
        if (menu) menu.open = false;
    }
    window.addEventListener("pageshow", closeMenu);
    window.matchMedia("(max-width: 1020px)").addEventListener("change", closeMenu);
})();
