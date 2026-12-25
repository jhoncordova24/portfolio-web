// Escribe y borra cada texto en bucle. El cursor queda fijo al escribir y parpadea en reposo.
import { useEffect, useRef, useState } from "react";

const TYPING_MS = 75;
const DELETING_MS = 50;
const PAUSE_MS = 1500;

export default function Typewriter({ words }) {
  const [{ index, count, deleting }, setState] = useState({ index: 0, count: 0, deleting: false });
  const [onScreen, setOnScreen] = useState(true);
  const ref = useRef(null);
  const word = words[index];
  const resting = !deleting && count === word.length;

  // Fuera de pantalla no se sigue escribiendo.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!onScreen) return;
    // Con movimiento reducido las palabras cambian enteras, sin escribirse.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let delay = 0;
    let next;
    if (resting) {
      delay = PAUSE_MS;
      next = { index, count, deleting: true };
    } else if (!deleting) {
      delay = reduce ? 0 : TYPING_MS;
      next = { index, count: reduce ? word.length : count + 1, deleting };
    } else if (count > 0) {
      delay = reduce ? 0 : DELETING_MS;
      next = { index, count: reduce ? 0 : count - 1, deleting };
    } else {
      next = { index: (index + 1) % words.length, count: 0, deleting: false };
    }
    const timer = setTimeout(() => setState(next), delay);
    return () => clearTimeout(timer);
  }, [onScreen, index, count, deleting, resting, word, words.length]);

  return (
    <span ref={ref}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">
        {word.slice(0, count)}
        <span className={`type-cursor ${resting || count === 0 ? "is-resting" : ""}`} />
      </span>
    </span>
  );
}
