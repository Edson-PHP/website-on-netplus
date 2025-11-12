document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      const targetId = link.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        // Acessibilidade: move o foco para o elemento destino
        targetElement.setAttribute("tabindex", "-1");
        targetElement.focus({ preventScroll: true });
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const elementoAno = document.getElementById("ano-atual");
  if (elementoAno) {
    const ano = new Date().getFullYear();
    elementoAno.textContent = ano;
  }
});
