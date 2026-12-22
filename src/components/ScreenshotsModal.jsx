// Modal con carrusel de capturas: accesible por teclado, con foco atrapado y gesto táctil.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useI18n } from "../i18n.jsx";
import { SCREENSHOTS } from "../data/projects.js";
import { ChevronLeft, ChevronRight, StrokeIcon } from "./Icon.jsx";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const SWIPE_THRESHOLD = 50;
const CLOSE_MS = 300;
const TOTAL = SCREENSHOTS.length;
const ARROW_CLASS =
  "absolute top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors";

function trapFocus(e, modal) {
  const focusables = [...modal.querySelectorAll(FOCUSABLE)];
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

export default function ScreenshotsModal({ open, onClose }) {
  const { t } = useI18n();
  const [displayed, setDisplayed] = useState(false); // ocupa la pantalla (sin "hidden")
  const [active, setActive] = useState(false); // clase que dispara la transición
  const [slide, setSlide] = useState(0);
  const modalRef = useRef(null);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);
  const touchX = useRef(null);

  const move = (delta) => setSlide((current) => (current + delta + TOTAL) % TOTAL);

  // Mostrar primero y activar después, para que la transición de entrada arranque.
  useLayoutEffect(() => {
    if (!open) return;
    setDisplayed(true);
    setSlide(0);
  }, [open]);

  useLayoutEffect(() => {
    if (!open || !displayed) return;
    triggerRef.current = document.activeElement;
    modalRef.current.offsetWidth; // fuerza reflow
    setActive(true);
    document.body.style.overflow = "hidden";
    closeRef.current.focus();
    return () => {
      setActive(false);
      document.body.style.overflow = "";
    };
  }, [open, displayed]);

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
      else if (e.key === "ArrowLeft") move(-1);
      else if (e.key === "ArrowRight") move(1);
      else if (e.key === "Tab") trapFocus(e, modalRef.current);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  function onTouchEnd(e) {
    if (touchX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(deltaX) > SWIPE_THRESHOLD) move(deltaX < 0 ? 1 : -1);
  }

  return (
    <div
      id="proyecto2Modal"
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="proyecto2ModalTitle"
      className={`${displayed ? "" : "hidden "}${active ? "is-open " : ""}fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel relative w-full max-w-5xl rounded-2xl bg-surface border border-subtle shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4">
          <h3 id="proyecto2ModalTitle" className="text-sm font-semibold text-main">
            {t("modals", "modal-proyecto2")}
          </h3>
          <button
            ref={closeRef}
            type="button"
            aria-label="Cerrar"
            className="p-1.5 text-muted hover:text-main transition-colors"
            onClick={onClose}
          >
            <StrokeIcon className="w-5 h-5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </StrokeIcon>
          </button>
        </div>

        <div className="p-4 sm:p-6 pt-0 sm:pt-0">
          <div
            id="modalCarousel"
            className="relative rounded-xl overflow-hidden bg-badge touch-pan-y"
            role="group"
            aria-roledescription="carrusel"
            aria-label="Capturas del proyecto"
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={onTouchEnd}
          >
            <div
              id="modalCarouselTrack"
              className="flex h-full"
              style={{ transform: `translateX(-${slide * 100}%)` }}
            >
              {SCREENSHOTS.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-contain shrink-0 ${i === slide ? "is-active" : ""}`}
                  alt={`Pantallazo ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Captura anterior"
              className={`${ARROW_CLASS} left-3`}
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              aria-label="Captura siguiente"
              className={`${ARROW_CLASS} right-3`}
              onClick={() => move(1)}
            >
              <ChevronRight />
            </button>
            <p className="sr-only" aria-live="polite">
              {`${slide + 1} / ${TOTAL}`}
            </p>
          </div>
          <div className="flex justify-center gap-1.5 mt-4 text-main" aria-hidden="true">
            {SCREENSHOTS.map((src, i) => (
              <span key={src} className={`modal-dot ${i === slide ? "is-active" : ""}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
