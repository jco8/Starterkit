/*
  menu.js — open and close the small-screen navigation panel.

  Teaching notes:
  - The button's aria-expanded tells assistive tech whether the menu is open.
  - Escape closes the menu and returns focus to the button.
  - Desktop CSS hides the button and panel, so this script is harmless there.
*/

const toggle = document.querySelector("[data-menu-toggle]");
const panel = document.querySelector("[data-menu-panel]");

if (toggle && panel) {
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("is-open", open);
  };

  setOpen(false);

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    setOpen(open);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
}
