const accordions = document.querySelectorAll(".accordion");

function openAccordion(button) {
  const panelId = button.getAttribute("aria-controls");
  const panel = document.getElementById(panelId);

  button.setAttribute("aria-expanded", "true");
  panel.hidden = false;
}

function closeAccordion(button) {
  const panelId = button.getAttribute("aria-controls");
  const panel = document.getElementById(panelId);

  button.setAttribute("aria-expanded", "false");
  panel.hidden = true;
}

accordions.forEach((button) => {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";

    if (expanded) {
      closeAccordion(button);
    } else {
      openAccordion(button);
    }
  });
});

window.addEventListener("DOMContentLoaded", () => {
  const hash = window.location.hash;

  if (hash) {
    const panel = document.querySelector(hash);

    if (panel && panel.classList.contains("panel")) {
      panel.hidden = false;

      const buttonId = panel.getAttribute("aria-labelledby");
      const button = document.getElementById(buttonId);

      if (button) {
        button.setAttribute("aria-expanded", "true");

        setTimeout(() => {
          panel.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }
});