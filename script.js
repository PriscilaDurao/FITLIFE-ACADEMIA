document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      const id = link.getAttribute("href");
      const section = document.querySelector(id);

      section.scrollIntoView({
        behavior: "smooth",
      });
    });
  });

  const form = document.querySelector("form");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.querySelector('input[type="text"]').value;

    if (nome === "") {
      alert("Preencha o campo nome.");
      return;
    }

    alert(`${nome}, sua mensagem foi enviada com sucesso!`);

    form.reset();
  });

  const cards = document.querySelectorAll(".card, .card-plano");

  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-10px)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
    });
  });
});
