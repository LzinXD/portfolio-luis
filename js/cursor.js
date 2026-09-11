/* ==========================================================================
   CURSOR TÁTICO (MILITARY RETICLE)
   Cursor customizado estilo HUD com mira de retículo e trailing effect.
   ========================================================================== */

export function initTacticalCursor() {
  // Não ativa em dispositivos touch (celular/tablet)
  if (window.matchMedia("(pointer: coarse)").matches) return;

  // 1. Criar os elementos do cursor no DOM
  const reticle   = document.createElement("div");
  const dot       = document.createElement("div");
  const trail     = document.createElement("div");

  reticle.id  = "cursor-reticle";
  dot.id      = "cursor-dot";
  trail.id    = "cursor-trail";

  document.body.appendChild(trail);
  document.body.appendChild(reticle);
  document.body.appendChild(dot);

  // 2. Esconde o cursor nativo
  document.documentElement.style.cursor = "none";
  document.querySelectorAll("a, button, [role='button'], input, textarea, select, label").forEach((el) => {
    el.style.cursor = "none";
  });

  // 3. Posição atual e destino para interpolação suave
  let mouseX = -100, mouseY = -100;
  let trailX  = -100, trailY = -100;
  let isActive = false;
  let trailTimeout;
  let trailFrame = null;

  // 4. Acompanha movimento do mouse
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    trail.classList.add("cursor-trailing");
    clearTimeout(trailTimeout);
    trailTimeout = setTimeout(() => {
      trail.classList.remove("cursor-trailing");
    }, 120);

    // Posiciona o dot e o retículo imediatamente (sem lag)
    dot.style.left     = `${mouseX}px`;
    dot.style.top      = `${mouseY}px`;
    reticle.style.left = `${mouseX}px`;
    reticle.style.top  = `${mouseY}px`;

    if (!trailFrame) trailFrame = requestAnimationFrame(animateTrail);
  });

  // 5. Trail com lerp (interpolação) para efeito de lag suave
  function animateTrail() {
    trailFrame = null;
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;
    trail.style.left = `${trailX}px`;
    trail.style.top  = `${trailY}px`;

    if (Math.abs(mouseX - trailX) > 0.1 || Math.abs(mouseY - trailY) > 0.1) {
      trailFrame = requestAnimationFrame(animateTrail);
    }
  }

  // 6. Estado de hover sobre elementos interativos — expande o retículo
  const interactives = "a, button, [role='button'], .btn-tactical, .btn-outline, .hero-social-btn, .radar-blip, .nav-link, .nav-logo";

  document.addEventListener("pointerover", (e) => {
    const interactive = e.target.closest(interactives);
    if (interactive && !interactive.contains(e.relatedTarget)) {
      if (!isActive) {
        isActive = true;
        reticle.classList.add("cursor-active");
        dot.classList.add("cursor-active");
      }
    }
  });

  document.addEventListener("pointerout", (e) => {
    const interactive = e.target.closest(interactives);
    if (interactive && !interactive.contains(e.relatedTarget)) {
      isActive = false;
      reticle.classList.remove("cursor-active");
      dot.classList.remove("cursor-active");
    }
  });

  // 7. Clique — pulsa o retículo
  document.addEventListener("mousedown", () => {
    reticle.classList.add("cursor-click");
    dot.classList.add("cursor-click");
  });

  document.addEventListener("mouseup", () => {
    reticle.classList.remove("cursor-click");
    dot.classList.remove("cursor-click");
  });

  // 8. Sai e entra na janela
  document.addEventListener("mouseleave", () => {
    reticle.style.opacity = "0";
    dot.style.opacity     = "0";
    trail.style.opacity   = "0";
    trail.classList.remove("cursor-trailing");
  });

  document.addEventListener("mouseenter", () => {
    reticle.style.opacity = "";
    dot.style.opacity     = "";
    trail.style.opacity   = "";
  });
}
