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

// 2. Inicialização quando a árvore DOM estiver totalmente carregada
document.addEventListener("DOMContentLoaded", () => {
  initLoadingScreen();  // Barra de carregamento simulada
  initMobileMenu();      // Botão de menu hamburguer mobile
  initSmoothScroll();   // Rolagem suave dos links de navegação
  initScrollReveal();   // Efeito de entrada suave dos elementos ao rolar
  initContactForm();    // Validação e envio do formulário de transmissão
  initTacticalCursor(); // Cursor com mira de retículo tático HUD
});
