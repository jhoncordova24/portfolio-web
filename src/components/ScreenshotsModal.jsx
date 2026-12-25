// Modal con carrusel de capturas: accesible por teclado, con foco atrapado y gesto táctil.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useI18n } from "../i18n.jsx";
import { ChevronLeft, ChevronRight, StrokeIcon } from "./Icon.jsx";
import useModal from "./useModal.js";

const SWIPE_THRESHOLD = 50;
const ARROW_CLASS =
  "absolute top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors";

export default function ScreenshotsModal({ project, open, onClose }) {
  const { t } = useI18n();
  const [slide, setSlide] = useState(0);
  const closeRef = useRef(null);
  const touchX = useRef(null);
  const { modalRef, displayed, active } = useModal(open, onClose, closeRef);

  // El proyecto se conserva al cerrar para que el contenido no desaparezca durante la animación.
  const screenshots = project?.screenshots ?? [];
  const total = screenshots.length;
  const move = (delta) => setSlide((current) => (current + delta + total) % total);

  useLayoutEffect(() => {
    if (open) setSlide(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") move(-1);
      else if (e.key === "ArrowRight") move(1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, total]);

  function onTouchEnd(e) {
    if (touchX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(deltaX) > SWIPE_THRESHOLD) move(deltaX < 0 ? 1 : -1);
  }

  return (
    <div
      id="screenshotsModal"
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="screenshotsModalTitle"
      className={`${displayed ? "" : "hidden "}${active ? "is-open " : ""}fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel relative w-full max-w-5xl rounded-2xl bg-surface border border-subtle shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4">
          <h3 id="screenshotsModalTitle" className="text-sm font-semibold text-main">
            {project && t("projects", `${project.key}-title`)}
          </h3>
          <button
            ref={closeRef}
            type="button"
            aria-label={t("a11y", "close")}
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
            aria-roledescription={t("a11y", "carousel")}
            aria-label={t("a11y", "screenshots")}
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
              {screenshots.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-contain shrink-0 ${i === slide ? "is-active" : ""}`}
                  alt={`${t("a11y", "screenshot")} ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label={t("a11y", "screenshot-prev")}
              className={`${ARROW_CLASS} left-3`}
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              aria-label={t("a11y", "screenshot-next")}
              className={`${ARROW_CLASS} right-3`}
              onClick={() => move(1)}
            >
              <ChevronRight />
            </button>
            <p className="sr-only" aria-live="polite">
              {`${slide + 1} / ${total}`}
            </p>
          </div>
          <div className="flex justify-center gap-1.5 mt-4 text-main" aria-hidden="true">
            {screenshots.map((src, i) => (
              <span key={src} className={`modal-dot ${i === slide ? "is-active" : ""}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
