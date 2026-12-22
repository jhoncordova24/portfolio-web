// Comportamiento común de los modales: transición de entrada y salida, foco atrapado y Escape.
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])';
const CLOSE_MS = 300;

function trapFocus(e, modal) {
  // Se descartan los elementos sin caja (p. ej. el campo trampa anti-spam).
  const focusables = [...modal.querySelectorAll(FOCUSABLE)].filter((el) => el.getClientRects().length);
  const first = focusables[0];
  const last = focusables.at(-1);
  const active = document.activeElement;

  if (!modal.contains(active) || (!e.shiftKey && active === last)) {
    e.preventDefault();
    first.focus();
  } else if (e.shiftKey && active === first) {
    e.preventDefault();
    last.focus();
  }
}

export default function useModal(open, onClose, initialFocusRef) {
  const [displayed, setDisplayed] = useState(false); // ocupa la pantalla (sin "hidden")
  const [active, setActive] = useState(false); // clase que dispara la transición
  const modalRef = useRef(null);
  const triggerRef = useRef(null);

  // Mostrar primero y activar después, para que la transición de entrada arranque.
  useLayoutEffect(() => {
    if (open) setDisplayed(true);
  }, [open]);

  useLayoutEffect(() => {
    if (!open || !displayed) return;
    triggerRef.current = document.activeElement;
    modalRef.current.offsetWidth; // fuerza reflow
    setActive(true);
    document.body.style.overflow = "hidden";
    initialFocusRef.current.focus();
    return () => {
      setActive(false);
      document.body.style.overflow = "";
    };
  }, [open, displayed, initialFocusRef]);

  // Al cerrar: devolver el foco y ocultar del todo cuando termina la transición.
  // (El foco va en useEffect: durante el commit React restauraría el anterior.)
  useEffect(() => {
    if (open || !displayed) return;
    triggerRef.current?.focus();
    const timer = setTimeout(() => setDisplayed(false), CLOSE_MS);
    return () => clearTimeout(timer);
  }, [open, displayed]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "Tab") trapFocus(e, modalRef.current);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return { modalRef, displayed, active };
}
