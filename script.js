const whatsappNumber = "59899987017";
const whatsappText = encodeURIComponent(
  "Hola, quiero agendar una consulta para evaluar mi sonrisa."
);

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.setAttribute("href", `https://wa.me/${whatsappNumber}?text=${whatsappText}`);
  link.setAttribute("target", "_blank");
  link.setAttribute("rel", "noreferrer");
});

const header = document.querySelector(".site-header");
const setHeaderState = () => {
  header.dataset.elevated = window.scrollY > 10 ? "true" : "false";
};
setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);
revealItems.forEach((item) => revealObserver.observe(item));

const cards = [...document.querySelectorAll(".case-card")];
let activeCase = 0;

const showCase = (index) => {
  activeCase = (index + cards.length) % cards.length;
  cards.forEach((card, cardIndex) => {
    card.classList.toggle("is-active", cardIndex === activeCase);
  });
};

document.querySelector(".slider-btn.prev")?.addEventListener("click", () => showCase(activeCase - 1));
document.querySelector(".slider-btn.next")?.addEventListener("click", () => showCase(activeCase + 1));

document.querySelectorAll(".faq-list details").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    document.querySelectorAll(".faq-list details").forEach((other) => {
      if (other !== item) other.removeAttribute("open");
    });
  });
});
