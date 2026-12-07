// Efecto de escritura del título del hero. Las palabras cambian según idioma y ancho de pantalla.
export function initTypewriter() {
  const target = document.getElementById("hero-typewriter");
  const heading = target?.closest("[data-section='hero']") ?? null;

  let desktopWords = [
    target ? target.textContent.trim() : "Ingeniero de Sistemas e Informática",
    "Desarrollador de Software",
    "Desarrollador Web",
    "Full Stack Developer",
  ];
  let mobileWords = [
    heading?.dataset.mobileText || desktopWords[0],
    "Desarrollador de Software",
    "Desarrollador Web",
  ];

  let timeout = null;
  let isDeleting = false;
  let charIndex = 0;
  let wordIndex = 0;

  const media = window.matchMedia("(min-width: 640px)");
  const getWords = () => (media.matches ? desktopWords : mobileWords);

  let visible = true;
  function step() {
    if (!target) return;
    if (!visible) { timeout = null; return; }
    const words = getWords();
    const word = words[wordIndex % words.length];

    if (!isDeleting) {
      charIndex++;
      target.textContent = word.substring(0, charIndex);
      if (charIndex >= word.length) {
        isDeleting = true;
        timeout = setTimeout(step, 2500);
        return;
      }
      timeout = setTimeout(step, 75);
    } else {
      charIndex--;
      target.textContent = word.substring(0, charIndex);
      if (charIndex <= 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        timeout = setTimeout(step, 600);
        return;
      }
      timeout = setTimeout(step, 35);
    }
  }

  function restart() {
    if (!target) return;
    clearTimeout(timeout);
    isDeleting = false;
    charIndex = 0;
    wordIndex = 0;
    target.textContent = "";
    timeout = setTimeout(step, 150);
  }

  media.addEventListener("change", restart);

  // Pausa la escritura (y el parpadeo del cursor) mientras el hero no se ve.
  const cursor = document.getElementById("hero-typewriter-cursor");
  if (target && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (cursor) cursor.style.animationPlayState = visible ? "running" : "paused";
      if (visible && timeout === null) timeout = setTimeout(step, 150);
    }).observe(target);
  }

  if (target) {
    target.textContent = "";
    timeout = setTimeout(step, 500);
  }

  return {
    /** Atributo data-mobile-value del título (clave del texto móvil en el JSON de idioma). */
    mobileValueKey: heading?.dataset.mobileValue,
    setWords(desktop, mobile) {
      desktopWords = desktop;
      mobileWords = mobile;
      restart();
    },
  };
}
