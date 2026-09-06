/* ==========================================================================
   FORMULÁRIO DE TRANSMISSÃO (CONTATO)
   Captura os dados enviados, previne recarregamento e limpa os campos.
   ========================================================================== */

export function initContactForm() {
  const form = document.getElementById("contact-form");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Impede o envio padrão que recarregaria a página

    // Captura os valores digitados pelo usuário
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    console.log("Transmissão recebida:", { name, email, message });

    // Exibe notificação de confirmação direta
    alert("Mensagem enviada com sucesso 🚀");

    // Limpa os campos do formulário para novo envio
    form.reset();
  });
}
