const menu = document.querySelector("#menu");
const nav = document.querySelector("#nav");
const mobile = window.matchMedia("(max-width: 760px)");
const links = [...nav.querySelectorAll("a")];

document.documentElement.classList.add("js");

function setMenu(open) {
  nav.hidden = mobile.matches && !open;
  menu.setAttribute("aria-expanded", String(open));
}

function resetMenu() {
  menu.hidden = !mobile.matches;
  setMenu(false);
}

function highlightSection() {
  const current = links.find((link) => link.hash === location.hash) || links[0];
  for (const link of links) {
    if (link === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

menu.addEventListener("click", () => setMenu(nav.hidden));
nav.addEventListener("click", (event) => {
  if (mobile.matches && event.target.closest("a")) {
    menu.focus({ preventScroll: true });
    setMenu(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
mobile.addEventListener("change", resetMenu);
window.addEventListener("hashchange", highlightSection);
resetMenu();
highlightSection();
