// Reglas del formulario de contacto. Devuelve la clave del mensaje de error o null.
const EMAIL_PATTERN = /^[^\s@]+@([^\s@.]+\.)+[^\s@.]{2,}$/;
const MIN_LENGTH = { name: 2, message: 10 };

export const FIELDS = ["name", "email", "message"];

export function validateField(field, value) {
  const text = value.trim();
  if (!text) return "form-required";
  if (field === "email") return EMAIL_PATTERN.test(text) ? null : "form-email-invalid";
  return text.length < MIN_LENGTH[field] ? `form-${field}-short` : null;
}
