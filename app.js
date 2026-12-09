const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const header = document.querySelector(".header");

const updateHeader = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const quoteForm = document.querySelector("#quote-form");
const currentYear = document.querySelector("#current-year");

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

quoteForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(quoteForm);
  const name = data.get("name") || "Not provided";
  const phone = data.get("phone") || "Not provided";
  const service = data.get("service") || "Not specified";
  const message = data.get("message") || "No additional details";
  const text = [
    "Hello, I would like to request a glass project quote.",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service: ${service}`,
    `Project details: ${message}`
  ].join("\n");

  window.open(`https://wa.me/237677773152?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});