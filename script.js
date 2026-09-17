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
    "Meu nome é João Luis mas gosto de ser chamado so de Luis, atualmente estou cursando Analise e Desenvolvimento de Sistemas na UNDB, tenho formação técnica em Desenvolvimento de Sistemas pelo SENAI. Tenho interesse em novas tecnologia, programação, IA e DADOS, Minha lingua de programação favoria e Python.",
    "Participei do 2º Hackathon do CREA MA 2026, no qual minha equipe recebeu Menção Honrosa, e também participei do Hackathon da Transparência do STC Maranhão, experiências nas quais contribuíram para o meu desenvolvimento",
    "Além disso, faço parte do Programa Jovem Tech, uma iniciativa do Grupo Mateus em parceria com o Porto do Itaqui, voltada ao desenvolvimento e à preparação de jovens para o mercado de tecnologia. A participação no programa representa uma oportunidade de conhecimento técnico, desenvolver competências profissionais e conhecer mais de perto os desafios e as possibilidades da área de tecnologia dentro de grandes organizações.",
    "Além da tecnologia sou apaixonado por jogos, Meu jogo favorito é The Witcher 3, principalmente pela construção do seu universo e pela forma como suas escolhas influenciam a experiência. Também tenho grande interesse pela franquia Metal Gear, especialmente pela narrativa, personagens e a maneira como os jogos misturam tecnologia, estratégia e questões relacionadas à humanidade.",
    "Também gosto bastante de música e estou quase sempre com fones de ouvido, seja estudando, programando ou simplesmente durante o dia. Outro dos meus hobbies é assistir animes e séries, especialmente obras que apresentam histórias envolventes, personagens bem desenvolvidos e universos interessantes.",
    "Acredito que esses interesses também fazem parte de quem sou e influenciam minha forma de enxergar criatividade, tecnologia e entretenimento."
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
