/* ==========================================================================
   ARQUIVO PRINCIPAL DE JAVASCRIPT (INDEX / ENTRY POINT)
   Importa todos os módulos individuais da pasta ./js/ e inicializa o site.
   ========================================================================== */

// 1. Importação dos módulos específicos
import { initLoadingScreen } from "./js/loading.js";
import { initMobileMenu } from "./js/menu.js";
import { initSmoothScroll } from "./js/scroll.js";
import { initScrollReveal } from "./js/reveal.js";
import { initContactForm } from "./js/contact.js";
import { initTacticalCursor } from "./js/cursor.js";
import { initCRTEffect } from "./js/crt.js";
import { initCodecModule } from "./js/codec.js";
import modelSrc from "./assets/3d/high-frequence_vibration_muramasa.glb";

function initPerformanceOptimizations() {
  const model = document.querySelector("model-viewer");
  const video = document.querySelector(".hero-bg-container video");
  const projects = document.getElementById("projects");

  if (model) model.setAttribute("src", modelSrc);

  if (projects && "IntersectionObserver" in window) {
    const backgroundObserver = new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      projects.classList.add("projects-bg-loaded");
      observer.disconnect();
    }, { rootMargin: "300px 0px" });

    backgroundObserver.observe(projects);
  }

  if (!video) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  if ("IntersectionObserver" in window) {
    const videoObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }, { rootMargin: "100px 0px" });

    videoObserver.observe(video);
  }
}

// 2. Inicialização quando a árvore DOM estiver totalmente carregada
document.addEventListener("DOMContentLoaded", () => {
  initLoadingScreen();  // Barra de carregamento simulada
  initMobileMenu();      // Botão de menu hamburguer mobile
  initSmoothScroll();   // Rolagem suave dos links de navegação
  initScrollReveal();   // Efeito de entrada suave dos elementos ao rolar
  initContactForm();    // Validação e envio do formulário de transmissão
  initTacticalCursor(); // Cursor com mira de retículo tático HUD
  initCRTEffect();      // Efeitos visuais analógicos de monitor CRT
  initCodecModule();    // Interface Codec do Metal Gear Solid
  initPerformanceOptimizations();
});
