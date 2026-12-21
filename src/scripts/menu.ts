// Mobile menu (<details>): works without scripts; scripts add Esc and close-after-choice.
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  const close = (): void => { menu.open = false; };
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest(".menu__panel a")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      close();
      menu.querySelector<HTMLElement>("summary")?.focus();
    }
  });
  window.matchMedia("(min-width: 1000px)").addEventListener("change", (m) => { if (m.matches) close(); });
}
