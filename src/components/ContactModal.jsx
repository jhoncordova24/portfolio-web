// Modal con el formulario de contacto. Los envíos los recibe Netlify Forms.
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n.jsx";
import { EMAIL } from "../data/links.js";
import { StrokeIcon } from "./Icon.jsx";
import useModal from "./useModal.js";
import { FIELDS, validateField } from "./validateContact.js";

const FORM_NAME = "contact";
const FIELD_CLASS =
  "mt-1.5 w-full rounded-lg border border-subtle bg-transparent px-3 py-2.5 text-base sm:text-sm text-main outline-none transition-colors focus:border-[color:var(--accent)]";

export default function ContactModal({ open, onClose }) {
  const { t } = useI18n();
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errors, setErrors] = useState({}); // campo -> clave del mensaje, null si es válido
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
    const form = e.currentTarget;
    const data = new FormData(form);
    const found = {};
    for (const field of FIELDS) {
      data.set(field, data.get(field).trim());
      found[field] = validateField(field, data.get(field));
    }
    setErrors(found);
    const invalid = FIELDS.find((field) => found[field]);
    if (invalid) {
      form.elements.namedItem(invalid).focus();
      return;
    }
    const body = new URLSearchParams(data).toString();
    setStatus("sending");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      setStatus(response.ok ? "success" : "error");
      if (response.ok) setErrors({});
    } catch {
      setStatus("error");
    }
  }

  // Validación en vivo: el visto bueno sale en cuanto el campo es válido, pero un error
  // nuevo espera a que se salga del campo. Uno ya visible se actualiza al escribir.
  function onChange(e) {
    const { name, value } = e.target;
    if (!FIELDS.includes(name)) return;
    const error = validateField(name, value);
    // Un número o símbolo en el nombre no se arregla escribiendo más: se avisa al instante.
    const now = error === "form-name-invalid";
    setErrors((current) => ({ ...current, [name]: error && (now || current[name] ? error : undefined) }));
  }

  // Pasar por un campo sin escribir nada no marca error.
  function onBlur(e) {
    const { name, value } = e.target;
    if (!FIELDS.includes(name) || !value.trim()) return;
    setErrors((current) => ({ ...current, [name]: validateField(name, value) }));
  }

  const label = (key) => t("contact", key);

  const fieldProps = (field) => ({
    id: `contact-${field}`,
    name: field,
    className: `${FIELD_CLASS}${errors[field] ? " !border-red-500" : errors[field] === null ? " !border-green-500" : ""}`,
    required: true,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
  });

  const fieldLabel = (field) => (
    <label className="flex items-center justify-between" htmlFor={`contact-${field}`}>
      {label(`form-${field}`)}
      {errors[field] === null && (
        <StrokeIcon className="w-3.5 h-3.5 text-green-500">
          <polyline points="20 6 9 17 4 12" />
        </StrokeIcon>
      )}
    </label>
  );

  // La línea del error ocupa sitio siempre, para que el modal no salte al validar.
  const fieldError = (field) => (
    <p id={`contact-${field}-error`} className="mt-1 min-h-4 text-red-500" aria-live="polite">
      {errors[field] && label(errors[field])}
    </p>
  );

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
            className="contact-form px-6 pb-6 space-y-1 text-xs font-medium text-muted"
            noValidate
            onSubmit={onSubmit}
            onChange={onChange}
            onBlur={onBlur}
          >
            <input type="hidden" name="form-name" value={FORM_NAME} />
            <p className="hidden">
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </p>
            <div>
              {fieldLabel("name")}
              <input {...fieldProps("name")} type="text" autoComplete="name" maxLength={100} />
              {fieldError("name")}
            </div>
            <div>
              {fieldLabel("email")}
              <input {...fieldProps("email")} type="email" autoComplete="email" maxLength={150} />
              {fieldError("email")}
            </div>
            <div>
              {fieldLabel("message")}
              <textarea {...fieldProps("message")} className={`${fieldProps("message").className} resize-none`} rows={4} maxLength={2000} />
              {fieldError("message")}
            </div>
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
