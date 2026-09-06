/* ==========================================================================
   MENU MOBILE
   Gerencia a abertura, fechamento e acessibilidade do menu hamburguer.
   ========================================================================== */

export function initMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (!menuToggle || !mobileMenu) return;

  // Abre ou fecha o menu ao clicar no botão
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuToggle.textContent = isOpen ? "[FECHAR]" : "[MENU]";
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Fecha o menu automaticamente quando qualquer link interno for clicado
  const links = mobileMenu.querySelectorAll("a");
  links.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuToggle.textContent = "[MENU]";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}
