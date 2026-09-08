/* ==========================================================================
   TELA DE CARREGAMENTO (BOOT SCREEN)
   Controla a ativação interativa do som do Codec e o carregamento do sistema.
   ========================================================================== */

import callSound from "../assets/sons/call.mp3";

export function initLoadingScreen() {
  const screen = document.getElementById("loading-screen");
  const bar = document.getElementById("loading-bar");
  const percentText = document.getElementById("loading-percent");
  const statusText = document.getElementById("loading-status");
  const audioEl = document.getElementById("loading-audio");
  const startBtn = document.getElementById("loading-start-btn");
  const triggerContainer = document.getElementById("loading-trigger-container");
  const progressArea = document.getElementById("loading-progress-area");

  // Se algum elemento essencial não existir no DOM, encerra com segurança
  if (!screen || !bar || !percentText || !statusText) return;

  // 1. Configuração do elemento de áudio (call.mp3)
  const audio = audioEl || new Audio();
  if (callSound) {
    audio.src = callSound;
  } else if (!audio.src) {
    audio.src = "./assets/sons/call.mp3";
  }
  audio.volume = 1.0;

  // 2. Mensagens técnicas de inicialização
  const messages = [
    { at: 15, text: "ESTABLISHING SECURE LINK..." },
    { at: 35, text: "LOADING OPERATIVE DATA..." },
    { at: 55, text: "DECRYPTING INTEL..." },
    { at: 75, text: "CALIBRATING iDROID..." },
    { at: 90, text: "SYSTEM READY" },
  ];

  let hasStarted = false;

  // Inicia a sequência de áudio e animação de progresso
  const startSystem = (e) => {
    if (e && e.stopPropagation) {
      e.stopPropagation();
    }
    if (hasStarted) return;
    hasStarted = true;

    // Remove ouvintes de evento para evitar múltiplas execuções
    if (startBtn) startBtn.removeEventListener("click", startSystem);
    screen.removeEventListener("click", startSystem);
    window.removeEventListener("keydown", startSystem);

    // Oculta o botão e exibe a barra de carregamento
    if (triggerContainer) triggerContainer.style.display = "none";
    if (progressArea) progressArea.style.display = "block";

    // Reprodução garantida do áudio pelo gesto de clique do usuário
    audio.currentTime = 0;
    audio.play().catch((err) => {
      console.warn("Falha ao tocar áudio:", err);
    });

    let progress = 0;

    // Avanço da barra de carregamento calibrado com a chamada do Codec
    const timer = setInterval(() => {
      progress += Math.random() * 2.8 + 1.2;

      if (progress >= 100) {
        progress = 100;
        bar.style.width = "100%";
        percentText.textContent = "100%";
        statusText.textContent = "SYSTEM READY";
        clearInterval(timer);

        setTimeout(() => {
          screen.classList.add("hidden");
        }, 450);
        return;
      }

      bar.style.width = `${progress}%`;
      percentText.textContent = `${Math.floor(progress)}%`;

      for (let i = messages.length - 1; i >= 0; i--) {
        if (progress >= messages[i].at) {
          statusText.textContent = messages[i].text;
          break;
        }
      }
    }, 50);
  };

  // 3. Ouvintes de clique e teclado
  if (startBtn) {
    startBtn.addEventListener("click", startSystem);
  }
  screen.addEventListener("click", startSystem);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
      startSystem(e);
    }
  });
}
