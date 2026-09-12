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

function initCodecInterface() {
  const meter = document.getElementById("codec-signal-meter");
  const dialog = document.getElementById("codec-dialog");
  const dialogText = document.getElementById("codec-dialog-text");

  if (!meter || !dialog || !dialogText) return;

  for (let index = 0; index < 12; index += 1) {
    const bar = document.createElement("span");
    bar.className = `codec-meter-bar${index < 10 ? " active" : ""}`;
    bar.style.width = `${Math.max(100 - index ** 1.6, 15)}%`;
    meter.appendChild(bar);
  }

  const messages = [
    "Sou um desenvolvedor full-stack com paixão por criar soluções inovadoras e eficientes.",
    "Estudante de Análise e Desenvolvimento de Sistemas, com interesse em IA, Dados e Automação."
  ];
  let messageIndex = 0;
  let characterIndex = 0;
  let typingTimer;

  const typeMessage = () => {
    const message = messages[messageIndex];
    if (characterIndex >= message.length) return;

    dialogText.textContent += message[characterIndex];
    characterIndex += 1;
    typingTimer = window.setTimeout(typeMessage, 28);
  };

  const startMessage = () => {
    window.clearTimeout(typingTimer);
    characterIndex = 0;
    dialogText.textContent = "";

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialogText.textContent = messages[messageIndex];
      characterIndex = messages[messageIndex].length;
      return;
    }

    typeMessage();
  };

  dialog.addEventListener("click", () => {
    const message = messages[messageIndex];
    if (characterIndex < message.length) {
      window.clearTimeout(typingTimer);
      dialogText.textContent = message;
      characterIndex = message.length;
      return;
    }

    messageIndex = (messageIndex + 1) % messages.length;
    startMessage();
  });

  startMessage();
}

// 2. Inicialização quando a árvore DOM estiver totalmente carregada
document.addEventListener("DOMContentLoaded", () => {
  initLoadingScreen();  // Barra de carregamento simulada
  initMobileMenu();      // Botão de menu hamburguer mobile
  initSmoothScroll();   // Rolagem suave dos links de navegação
  initScrollReveal();   // Efeito de entrada suave dos elementos ao rolar
  initContactForm();    // Validação e envio do formulário de transmissão
  initTacticalCursor(); // Cursor com mira de retículo tático HUD
  initPerformanceOptimizations();
  initCodecInterface();   // Interface Codec da seção Intel
});
