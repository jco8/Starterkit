/*
  reveal.js — fade/slide elements in when they enter the viewport.

  Teaching notes:
  - Pages work with JS off. CSS only hides .reveal after this file adds
    class "js" to <html>.
  - prefers-reduced-motion: if the visitor asked for less motion, we skip
    the observer and show everything immediately.
  - IntersectionObserver is the browser API that tells us when an element
    is on screen. It is cheaper than listening to every scroll event.
*/

const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

root.classList.add("js");

const items = document.querySelectorAll(".reveal");

if (reduceMotion || !("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
  );

  items.forEach((el) => observer.observe(el));
}
