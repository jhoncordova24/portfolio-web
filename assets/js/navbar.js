// El navbar se compacta al hacer scroll.
const SCROLLED = [
  "max-w-2xl",
  "h-12",
  "rounded-full",
  "bg-surface",
  "md:bg-surface/75",
  "md:backdrop-blur-md",
  "border-subtle",
  "shadow-lg",
  "shadow-black/5",
];
const TOP = ["max-w-5xl", "h-16", "border-transparent"];
const THRESHOLD = 30;

export function initNavbarScroll() {
  const navbar = document.getElementById("navbar-container");
  if (!navbar) return;

  let scrolled = null;
  let ticking = false;

  function update() {
    ticking = false;
    const next = window.scrollY > THRESHOLD;
    if (next === scrolled) return;
    scrolled = next;
    navbar.classList.add(...(next ? SCROLLED : TOP));
    navbar.classList.remove(...(next ? TOP : SCROLLED));
  }

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}
