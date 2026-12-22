// Modal con el formulario de contacto. Los envíos los recibe Netlify Forms.
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n.jsx";
import { EMAIL } from "../data/links.js";
import { StrokeIcon } from "./Icon.jsx";
import useModal from "./useModal.js";

const FORM_NAME = "contact";
const FIELD_CLASS =
  "mt-1.5 w-full rounded-lg border border-subtle bg-transparent px-3 py-2.5 text-base sm:text-sm text-main outline-none transition-colors focus:border-[color:var(--accent)]";

export default function ContactModal({ open, onClose }) {
  const { t } = useI18n();
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const closeRef = useRef(null);
  const { modalRef, displayed, active } = useModal(open, onClose, closeRef);

  // Tras un envío correcto, la próxima apertura muestra el formulario limpio.
  useEffect(() => {
    if (!open && !displayed) setStatus((current) => (current === "success" ? "idle" : current));
  }, [open, displayed]);

  // El botón de enviar desaparece al terminar: el foco pasa al de cerrar.
  useEffect(() => {
    if (status === "success") closeRef.current.focus();
  }, [status]);

  async function onSubmit(e) {
    e.preventDefault();
    const body = new URLSearchParams(new FormData(e.currentTarget)).toString();
    setStatus("sending");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      setStatus(response.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  const label = (key) => t("contact", key);

  return (
    <div
      id="contactModal"
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contactModalTitle"
      className={`${displayed ? "" : "hidden "}${active ? "is-open " : ""}fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-surface border border-subtle shadow-2xl text-left">
        <div className="flex items-center justify-between px-6 py-4">
          <h3 id="contactModalTitle" className="text-sm font-semibold text-main">
            {label("form-title")}
          </h3>
          <button
            ref={closeRef}
            type="button"
            aria-label={label("form-close")}
            className="p-1.5 text-muted hover:text-main transition-colors"
            onClick={onClose}
          >
            <StrokeIcon className="w-5 h-5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </StrokeIcon>
          </button>
        </div>

        {status === "success" ? (
          <div className="contact-success px-6 pb-8 pt-2 text-center space-y-4" role="status">
            <svg className="mx-auto w-14 h-14 text-main" viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="26" cy="26" r="23" pathLength="1" />
              <path d="M16 27l7 7 14-15" pathLength="1" />
            </svg>
            <p className="text-sm text-main">{label("form-success")}</p>
          </div>
        ) : (
          <form
            name={FORM_NAME}
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            className="contact-form px-6 pb-6 space-y-4 text-xs font-medium text-muted"
            onSubmit={onSubmit}
          >
            <input type="hidden" name="form-name" value={FORM_NAME} />
            <p className="hidden">
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </p>
            <label className="block">
              {label("form-name")}
              <input className={FIELD_CLASS} type="text" name="name" autoComplete="name" required maxLength={100} />
            </label>
            <label className="block">
              {label("form-email")}
              <input className={FIELD_CLASS} type="email" name="email" autoComplete="email" required maxLength={150} />
            </label>
            <label className="block">
              {label("form-message")}
              <textarea className={`${FIELD_CLASS} resize-none`} name="message" rows={4} required maxLength={2000} />
            </label>
            {status === "error" && (
              <p role="alert" className="text-main">
                {label("form-error")}{" "}
                <a className="underline" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </p>
            )}
            <div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full px-5 py-2.5 rounded-lg bg-accent text-accent-contrast hover:opacity-90 disabled:opacity-60 text-sm font-medium transition-opacity"
              >
                {label(status === "sending" ? "form-sending" : "form-send")}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
