/* ==========================================================================
   MÓDULO CODEC - METAL GEAR SOLID TACTICAL INTERFACE
   Simulação da interface de rádio Codec com equalizador de voz em tempo real,
   efeitos sonoros sintetizados via Web Audio API e sincronização visual.
   ========================================================================== */

export function initCodecModule() {
  const meter = document.getElementById("codec-signal-meter");
  const dialog = document.getElementById("codec-dialog");
  const dialogText = document.getElementById("codec-dialog-text");
  const statusEl = document.getElementById("codec-transmitting-status");
  const sfxToggleBtn = document.getElementById("codec-sfx-toggle");
  const operativePortrait = document.querySelector(".codec-portrait");

  if (!meter || !dialog || !dialogText) return;

  // Estado dos efeitos sonoros
  let sfxEnabled = localStorage.getItem("foxhound_codec_sfx") !== "disabled";
  let audioCtx = null;

  function getAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // Som tático de digitação de caractere estilo MGS Codec
  function playTypeBip() {
    if (!sfxEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      // Frequência harmônica tática metálica
      osc.frequency.setValueAtTime(1050 + Math.random() * 80, ctx.currentTime);

      gain.gain.setValueAtTime(0.018, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.022);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.025);
    } catch (e) {
      // AudioContext restrição de autoplay
    }
  }

  // Som clássico de troca de mensagem / sintonia de rádio Codec
  function playTuneSfx() {
    if (!sfxEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      // Tom duplo de rádio militar
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = "square";
      osc2.type = "sawtooth";

      osc1.frequency.setValueAtTime(440, now);
      osc1.frequency.exponentialRampToValueAtTime(880, now + 0.08);

      osc2.frequency.setValueAtTime(660, now);
      osc2.frequency.exponentialRampToValueAtTime(1320, now + 0.08);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.13);
      osc2.stop(now + 0.13);
    } catch (e) {
      // Ignora erro de áudio
    }
  }

  // Atualização do botão SFX
  function updateSfxButton() {
    if (sfxToggleBtn) {
      sfxToggleBtn.textContent = sfxEnabled ? "[SFX: ON]" : "[SFX: OFF]";
      sfxToggleBtn.classList.toggle("active", sfxEnabled);
    }
  }
  updateSfxButton();

  if (sfxToggleBtn) {
    sfxToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      sfxEnabled = !sfxEnabled;
      localStorage.setItem("foxhound_codec_sfx", sfxEnabled ? "enabled" : "disabled");
      updateSfxButton();
      if (sfxEnabled) playTuneSfx();
    });
  }

  // Construção do medidor de sinal tático (12 barras de espectro)
  meter.innerHTML = "";
  const bars = [];
  for (let index = 0; index < 12; index += 1) {
    const bar = document.createElement("span");
    bar.className = `codec-meter-bar${index < 9 ? " active" : ""}`;
    bar.style.width = `${Math.max(100 - index ** 1.6, 20)}%`;
    meter.appendChild(bar);
    bars.push(bar);
  }

  // Controle de oscilação do equalizador durante a fala
  let isSpeaking = false;
  let waveTimer = null;

  function updateVoiceWave() {
    if (!isSpeaking) {
      // Modo Standby: pulso suave calmo
      bars.forEach((bar, i) => {
        bar.classList.toggle("active", i < 7);
        bar.style.opacity = "0.75";
      });
      return;
    }

    // Modo Falando: barras oscilam em resposta à voz militar do rádio
    bars.forEach((bar) => {
      const shouldBeActive = Math.random() > 0.28;
      bar.classList.toggle("active", shouldBeActive);
      const intensity = 0.5 + Math.random() * 0.5;
      bar.style.opacity = shouldBeActive ? intensity.toFixed(2) : "0.2";
    });
  }

  function startVoiceWave() {
    isSpeaking = true;
    if (operativePortrait) operativePortrait.classList.add("transmitting");
    if (statusEl) statusEl.textContent = "TX // TRANSMITTING";
    if (waveTimer) clearInterval(waveTimer);
    waveTimer = setInterval(updateVoiceWave, 65);
  }

  function stopVoiceWave() {
    isSpeaking = false;
    if (operativePortrait) operativePortrait.classList.remove("transmitting");
    if (statusEl) statusEl.textContent = "RX // STANDBY";
    if (waveTimer) {
      clearInterval(waveTimer);
      waveTimer = null;
    }
    updateVoiceWave();
  }

  const messages = [
    "Meu nome é João Luis mas gosto de ser chamado so de Luis, atualmente estou cursando Analise e Desenvolvimento de Sistemas na UNDB, tenho formação técnica em Desenvolvimento de Sistemas pelo SENAI. Tenho interesse em novas tecnologia, programação, IA e DADOS, Minha linguagem de programação favorita é Python.",
    "Participei do 2º Hackathon do CREA MA 2026, no qual minha equipe recebeu Menção Honrosa, e também participei do Hackathon da Transparência do STC Maranhão, experiências nas quais contribuíram para o meu desenvolvimento",
    "Além disso, faço parte do Programa Jovem Tech, uma iniciativa do Grupo Mateus em parceria com o Porto do Itaqui, voltada ao desenvolvimento e à preparação de jovens para o mercado de tecnologia por meio de trilhas formatvas na plataforma Alura. A participação no programa representa uma oportunidade de conhecimento técnico, desenvolver competências profissionais e conhecer mais de perto o dia a dia dentro de grandes organizações.",
    "Além da tecnologia sou apaixonado por jogos, Meu jogo favorito é The Witcher 3, principalmente pela construção do seu universo e pela forma como suas escolhas influenciam a experiência. Também tenho grande interesse pela franquia Metal Gear, especialmente pela narrativa, personagens e a maneira como os jogos misturam tecnologia, estratégia e questões relacionadas à humanidade.",
    "Também gosto bastante de música e estou quase sempre com fones de ouvido, seja estudando, programando ou simplesmente durante o dia. Outro dos meus hobbies é assistir animes e séries, especialmente obras que apresentam histórias envolventes, personagens bem desenvolvidos e universos interessantes.",
    "Acredito que esses interesses também fazem parte de quem sou e influenciam minha forma de enxergar criatividade, tecnologia e entretenimento."
  ];

  let messageIndex = 0;
  let characterIndex = 0;
  let typingTimer;

  const typeMessage = () => {
    const message = messages[messageIndex];
    if (characterIndex >= message.length) {
      stopVoiceWave();
      return;
    }

    dialogText.textContent += message[characterIndex];
    
    // Toca som a cada 2 ou 3 caracteres para não sobrecarregar
    if (characterIndex % 3 === 0 && message[characterIndex] !== " ") {
      playTypeBip();
    }

    characterIndex += 1;
    typingTimer = window.setTimeout(typeMessage, 26);
  };

  const startMessage = () => {
    window.clearTimeout(typingTimer);
    characterIndex = 0;
    dialogText.textContent = "";

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialogText.textContent = messages[messageIndex];
      characterIndex = messages[messageIndex].length;
      stopVoiceWave();
      return;
    }

    startVoiceWave();
    typeMessage();
  };

  dialog.addEventListener("click", () => {
    playTuneSfx();
    const message = messages[messageIndex];
    if (characterIndex < message.length) {
      window.clearTimeout(typingTimer);
      dialogText.textContent = message;
      characterIndex = message.length;
      stopVoiceWave();
      return;
    }

    messageIndex = (messageIndex + 1) % messages.length;
    startMessage();
  });

  startMessage();
}
