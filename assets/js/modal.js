// Modal con carrusel de capturas: accesible por teclado, con foco atrapado y gesto táctil.
const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const SWIPE_THRESHOLD = 50;

export function initModal() {
  const modal = document.getElementById("proyecto2Modal");
  if (!modal) return;

  const track = document.getElementById("modalCarouselTrack");
  const carousel = document.getElementById("modalCarousel");
  const prevSlide = document.getElementById("prevSlide");
  const nextSlide = document.getElementById("nextSlide");
  const slideStatus = document.getElementById("modalSlideStatus");

  let currentSlide = 0;
  let lastTrigger = null;

  const isOpen = () => !modal.classList.contains("hidden");

  function goToSlide(index) {
    if (!track) return;
    const total = track.children.length;
    currentSlide = (index + total) % total;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    if (slideStatus) slideStatus.textContent = `${currentSlide + 1} / ${total}`;
  }

  function open(trigger) {
    lastTrigger = trigger || document.activeElement;
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    goToSlide(0);
    modal.querySelector("[data-modal-close]")?.focus();
  }

  function close() {
    if (!isOpen()) return;
    modal.classList.add("hidden");
    document.body.style.overflow = "";
    lastTrigger?.focus();
    lastTrigger = null;
  }

  function trapFocus(e) {
    const focusables = [...modal.querySelectorAll(FOCUSABLE)];
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (!modal.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
    } else if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  document
    .querySelectorAll("[data-modal-target='proyecto2Modal']")
    .forEach((btn) => btn.addEventListener("click", () => open(btn)));

  modal
    .querySelectorAll("[data-modal-close]")
    .forEach((btn) => btn.addEventListener("click", close));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });

  document.addEventListener("keydown", (e) => {
    if (!isOpen()) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") goToSlide(currentSlide - 1);
    else if (e.key === "ArrowRight") goToSlide(currentSlide + 1);
    else if (e.key === "Tab") trapFocus(e);
  });

  prevSlide?.addEventListener("click", () => goToSlide(currentSlide - 1));
  nextSlide?.addEventListener("click", () => goToSlide(currentSlide + 1));

  // Deslizar con el dedo en pantallas táctiles
  if (carousel) {
    let startX = null;
    carousel.addEventListener(
      "touchstart",
      (e) => {
        startX = e.touches[0].clientX;
      },
      { passive: true },
    );
    carousel.addEventListener("touchend", (e) => {
      if (startX === null) return;
      const deltaX = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
        goToSlide(currentSlide + (deltaX < 0 ? 1 : -1));
      }
    });
  }
}
