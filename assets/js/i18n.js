// Cambio de idioma (es/en). Los textos viven en languages/<lang>.json y se enlazan con
// los atributos data-section / data-value del HTML.
const DEFAULT_LANG = "es";
const SUPPORTED_LANGS = ["es", "en"];

export function initI18n(typewriter) {
  const langButtons = document.querySelectorAll("[data-language]");
  const textNodes = document.querySelectorAll("[data-section]");
  const cache = new Map();
  let requestedLang = null;

  function load(lang) {
    if (!cache.has(lang)) {
      const request = fetch(`languages/${lang}.json`)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .catch((err) => {
          cache.delete(lang);
          throw err;
        });
      cache.set(lang, request);
    }
    return cache.get(lang);
  }

  function apply(lang, data) {
    textNodes.forEach((el) => {
      const { section, value } = el.dataset;
      const text = data[section]?.[value];
      if (!text) return;

      if (section === "hero" && value === "hero-second") {
        const variants = data[section]["hero-variants"] || [];
        const desktop = [text, ...variants];
        const mobile = [
          data[section][typewriter?.mobileValueKey] || text,
          ...(data[section]["hero-variants-mobile"] || variants),
        ];
        typewriter?.setWords(desktop, mobile);
      } else {
        el.innerHTML = text;
      }
    });

    document.documentElement.lang = lang;
    markActive(lang);
  }

  function markActive(lang) {
    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.language === lang));
    });
  }

  async function change(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    requestedLang = lang;
    try {
      const data = await load(lang);
      // Si el usuario eligió otro idioma mientras cargaba, ignorar esta respuesta.
      if (requestedLang !== lang) return;
      apply(lang, data);
      try {
        localStorage.setItem("lang", lang);
      } catch {}
    } catch (err) {
      console.error("Error al cargar idioma:", err);
    }
  }

  function getSaved() {
    try {
      const saved = localStorage.getItem("lang");
      return SUPPORTED_LANGS.includes(saved) ? saved : DEFAULT_LANG;
    } catch {
      return DEFAULT_LANG;
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => change(btn.dataset.language));
  });

  const initial = getSaved();
  markActive(initial);
  if (initial !== DEFAULT_LANG) change(initial);

  // Precargar el otro idioma cuando el navegador esté libre para que el cambio sea instantáneo.
  const prefetch = () =>
    SUPPORTED_LANGS.filter((l) => l !== initial).forEach((l) =>
      load(l).catch(() => {}),
    );
  window.addEventListener("load", () => {
    if ("requestIdleCallback" in window) requestIdleCallback(prefetch);
    else setTimeout(prefetch, 1500);
  });
}
