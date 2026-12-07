// Restauración de scroll y animaciones de entrada (AOS, cargado desde CDN).
export function initScrollReset() {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  window.scrollTo(0, 0);
}

export function initAnimations() {
  if (typeof AOS === "undefined") return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  AOS.init({
    duration: 900,
    easing: "ease-out-cubic",
    once: true,
    offset: 60,
    delay: 0,
    disable: reduceMotion,
  });
  window.addEventListener("load", () => AOS.refresh());
}
