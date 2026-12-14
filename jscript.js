document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  if (!form || !feedback) return;

  const nombreInput = document.getElementById("nombre");
  const emailInput = document.getElementById("email");
  const terapiaSelect = document.getElementById("terapia");
  const mensajeInput = document.getElementById("mensaje");

  function esEmailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function mostrarMensaje(tipo, texto) {
    feedback.textContent = texto;
    feedback.hidden = false;
    feedback.classList.remove("is-success", "is-error");
    feedback.classList.add(tipo === "exito" ? "is-success" : "is-error");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = nombreInput.value.trim();
    const email = emailInput.value.trim();
    const terapia = terapiaSelect.value;
    const mensaje = mensajeInput.value.trim();

    if (!nombre) {
      mostrarMensaje("error", "Por favor, ingresá tu nombre para que sepa cómo llamarte.");
      nombreInput.focus();
      return;
    }

    if (!email || !esEmailValido(email)) {
      mostrarMensaje("error", "Ingresá un correo electrónico válido (por ejemplo, nombre@correo.com).");
      emailInput.focus();
      return;
    }

    if (!mensaje) {
      mostrarMensaje("error", "Contame brevemente qué te gustaría consultar antes de enviar.");
      mensajeInput.focus();
      return;
    }

    mostrarMensaje(
      "exito",
      `Gracias por escribirme, ${nombre}. Recibí tu consulta sobre ${terapia} y te responderé a la brevedad.`
    );

    form.reset();
  });
});