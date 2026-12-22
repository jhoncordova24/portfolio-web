// Idioma (es/en). Los textos viven en languages/<lang>.json y se leen con t("seccion", "clave").
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import es from "./languages/es.json";
import en from "./languages/en.json";

const DEFAULT_LANG = "es";
const LANGUAGES = { es, en };
const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  // Se empieza en español, igual que el HTML prerenderizado, y luego se aplica el guardado.
  const [lang, setLang] = useState(DEFAULT_LANG);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (Object.hasOwn(LANGUAGES, saved)) setLang(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      changeLang(next) {
        setLang(next);
        try {
          localStorage.setItem("lang", next);
        } catch {}
      },
      t: (section, key) => LANGUAGES[lang][section][key],
    }),
    [lang],
  );

  return <I18nContext value={value}>{children}</I18nContext>;
}

export const useI18n = () => useContext(I18nContext);
