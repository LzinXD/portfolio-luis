/* ==========================================================================
   GERENCIADOR DE EFEITO CRT (CATHODE-RAY TUBE MONITOR)
   Permite alternar o filtro de tela e persistir a escolha do usuário.
   ========================================================================== */

export function initCRTEffect() {
  const toggleBtn = document.getElementById("crt-toggle");
  const toggleBtnMobile = document.getElementById("crt-toggle-mobile");
  const toggleText = document.getElementById("crt-toggle-text");
  const toggleTextMobile = document.getElementById("crt-toggle-text-mobile");

  // Recupera estado anterior ou ativa por padrão
  const savedState = localStorage.getItem("foxhound_crt_mode");
  let isCrtEnabled = savedState !== "disabled";

  function updateCRTState(enabled) {
    isCrtEnabled = enabled;
    if (enabled) {
      document.body.classList.remove("crt-off");
      if (toggleText) toggleText.textContent = "CRT: ON";
      if (toggleTextMobile) toggleTextMobile.textContent = "CRT: ON";
      localStorage.setItem("foxhound_crt_mode", "enabled");
    } else {
      document.body.classList.add("crt-off");
      if (toggleText) toggleText.textContent = "CRT: OFF";
      if (toggleTextMobile) toggleTextMobile.textContent = "CRT: OFF";
      localStorage.setItem("foxhound_crt_mode", "disabled");
    }
  }

  // Inicializa o estado atual
  updateCRTState(isCrtEnabled);

  function handleToggle() {
    updateCRTState(!isCrtEnabled);
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", handleToggle);
  }

  if (toggleBtnMobile) {
    toggleBtnMobile.addEventListener("click", handleToggle);
  }
}
