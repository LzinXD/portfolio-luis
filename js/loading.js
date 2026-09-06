/* ==========================================================================
   TELA DE CARREGAMENTO (BOOT SCREEN)
   Controla a animação da barra de progresso e as mensagens de inicialização.
   ========================================================================== */

export function initLoadingScreen() {
  const screen = document.getElementById("loading-screen");
  const bar = document.getElementById("loading-bar");
  const percentText = document.getElementById("loading-percent");
  const statusText = document.getElementById("loading-status");

  // Se algum elemento não existir no DOM, encerra a execução com segurança
  if (!screen || !bar || !percentText || !statusText) return;

  // Lista de mensagens técnicas que alternam conforme o progresso avança
  const messages = [
    { at: 15, text: "ESTABLISHING SECURE LINK..." },
    { at: 35, text: "LOADING OPERATIVE DATA..." },
    { at: 55, text: "DECRYPTING INTEL..." },
    { at: 75, text: "CALIBRATING iDROID..." },
    { at: 90, text: "SYSTEM READY" },
  ];

  let progress = 0;

  // Intervalo que incrementa a porcentagem a cada 60 milissegundos
  const timer = setInterval(() => {
    // Incremento aleatório suave entre 1 e 5%
    progress += Math.random() * 4 + 1;

    // Quando conclui os 100%
    if (progress >= 100) {
      progress = 100;
      bar.style.width = "100%";
      percentText.textContent = "100%";
      statusText.textContent = "SYSTEM READY";
      clearInterval(timer);

      // Aguarda 400ms para exibir 100% antes de esmaecer a tela
      setTimeout(() => {
        screen.classList.add("hidden");
      }, 400);
      return;
    }

    // Atualiza largura da barra e percentual numérico
    bar.style.width = `${progress}%`;
    percentText.textContent = `${Math.floor(progress)}%`;

    // Atualiza a mensagem de acordo com a faixa atual
    for (let i = messages.length - 1; i >= 0; i--) {
      if (progress >= messages[i].at) {
        statusText.textContent = messages[i].text;
        break;
      }
    }
  }, 60);
}
