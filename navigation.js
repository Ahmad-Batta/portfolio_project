const menu = document.querySelector(".menu");
const links = document.querySelector("#links");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close" : "Menu";
  links.classList.toggle("open", open);
}

menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && links.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector("nav").addEventListener("focusout", (event) => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
window.matchMedia("(max-width: 760px)").addEventListener("change", () => setMenu(false));
