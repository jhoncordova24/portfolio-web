import { useEffect, useRef, useState } from "react";

// Efecto de escritura. Las palabras cambian según idioma y ancho de pantalla.
export default function Typewriter({ desktopWords, mobileWords }) {
  // El HTML prerenderizado muestra el título completo; la animación empieza al montar.
  const [text, setText] = useState(desktopWords[0]);
  const [visible, setVisible] = useState(true);
  const targetRef = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 640px)");
    let timeout = null;
    let onScreen = true;
    let isDeleting = false;
    let charIndex = 0;
    let wordIndex = 0;

    const schedule = (ms) => {
      timeout = setTimeout(step, ms);
    };

    function step() {
      timeout = null;
      if (!onScreen) return; // en pausa mientras el hero no se ve
      const words = media.matches ? desktopWords : mobileWords;
      const word = words[wordIndex % words.length];

      charIndex += isDeleting ? -1 : 1;
      setText(word.substring(0, charIndex));

      if (!isDeleting && charIndex >= word.length) {
        isDeleting = true;
        schedule(2500);
      } else if (isDeleting && charIndex <= 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        schedule(600);
      } else {
        schedule(isDeleting ? 35 : 75);
      }
    }

    function restart(delay) {
      clearTimeout(timeout);
      isDeleting = false;
      charIndex = 0;
      wordIndex = 0;
      setText("");
      schedule(delay);
    }

    const onResize = () => restart(150);
    media.addEventListener("change", onResize);

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      setVisible(onScreen);
      if (onScreen && timeout === null) schedule(150);
    });
    observer.observe(targetRef.current);

    restart(startedRef.current ? 150 : 500);
    startedRef.current = true;

    return () => {
      clearTimeout(timeout);
      media.removeEventListener("change", onResize);
      observer.disconnect();
    };
  }, [desktopWords, mobileWords]);

  return (
    <>
      <span ref={targetRef}>{text}</span>
      <span
        className="typewriter-cursor"
        style={{ animationPlayState: visible ? "running" : "paused" }}
      >
        |
      </span>
    </>
  );
}
