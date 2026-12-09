// El navbar activa su fondo de cristal al hacer scroll (estilos en index.css).
const THRESHOLD = 30;

export function initNavbarScroll() {
  const navbar = document.getElementById("navbar-container");
  if (!navbar) return;

  let ticking = false;

  function update() {
    ticking = false;
    navbar.classList.toggle("is-scrolled", window.scrollY > THRESHOLD);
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
