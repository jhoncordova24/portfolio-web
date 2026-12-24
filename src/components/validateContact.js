// Reglas del formulario de contacto. Devuelve la clave del mensaje de error o null.
const EMAIL_PATTERN = /^[^\s@]+@([^\s@.]+\.)+[^\s@.]{2,}$/;
// Letras (con tildes y ñ), espacios, apóstrofos, puntos y guiones.
const NAME_PATTERN = /^[\p{L}\p{M} '’.-]+$/u;
const MESSAGE_MIN = 10;

export const FIELDS = ["name", "email", "message"];

export function validateField(field, value) {
  const text = value.trim();
  if (!text) return "form-required";
  if (field === "email") return EMAIL_PATTERN.test(text) ? null : "form-email-invalid";
  if (field === "name") {
    if (!NAME_PATTERN.test(text)) return "form-name-invalid";
    const words = text.split(/\s+/).filter((word) => /\p{L}/u.test(word));
    return words.length < 2 ? "form-name-full" : null;
  }
  return text.length < MESSAGE_MIN ? "form-message-short" : null;
}
