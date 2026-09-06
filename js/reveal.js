/* ==========================================================================
   REVELAÇÃO DE CONTEÚDO AO ROLAR (SCROLL REVEAL)
   Utiliza IntersectionObserver para animar elementos ao entrarem na tela.
   ========================================================================== */

export function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!revealElements.length) return;

  // Dispara a animação quando pelo menos 10% do elemento estiver visível
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          // Deixa de observar o elemento após a primeira animação
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((el) => observer.observe(el));
}
