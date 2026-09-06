/* ==========================================================================
   ROLAGEM SUAVE (SMOOTH SCROLL)
   Desliza suavemente a janela do navegador até a seção clicada no menu.
   ========================================================================== */

export function initSmoothScroll() {
  // Seleciona todos os links internos que começam com "#"
  const allNavLinks = document.querySelectorAll('a[href^="#"]');

  allNavLinks.forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");

      // Se o link for apenas "#", sobe ao topo da página
      if (targetId === "#") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      // Localiza a seção alvo pelo ID correspondente
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}
