/**
 * BRUMA · Script de interacción ligera (menú móvil y confirmación de reserva)
 * No recopila ni envía datos personales a ningún servidor externo.
 */

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector(".main-nav");
  const navLinks = document.querySelectorAll(".main-nav a");
  const form = document.getElementById("form-reserva");
  const statusEl = document.getElementById("estado-reserva");

  // Menú responsive en dispositivos móviles
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Validación y respuesta visual de la llamada a la acción (simulación local)
  if (form && statusEl) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nombre = form.nombre.value.trim();
      const correo = form.correo.value.trim();
      const franja = form.franja.value;
      const plazas = form.plazas.value;

      if (!nombre || !correo || !correo.includes("@")) {
        statusEl.textContent = "Por favor, introduce un nombre y un correo válido de ejemplo.";
        statusEl.classList.add("is-error");
        return;
      }

      statusEl.classList.remove("is-error");
      statusEl.textContent = `Solicitud simulada confirmada para ${nombre} (${plazas}, ${franja}).`;
      form.reset();
    });
  }
});
