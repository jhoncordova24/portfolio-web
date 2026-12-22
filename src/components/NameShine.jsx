import { useEffect, useState } from "react";
import ShinyText from "./ShinyText.jsx";

// En el tema claro un brillo blanco borraría el texto, así que se usan tonos zinc.
const DARK = { color: "#b5b5b5", shineColor: "#ffffff" };
const LIGHT = { color: "#18181b", shineColor: "#a1a1aa" };

export default function NameShine({ text }) {
  // null hasta montar: en el prerenderizado no se conoce el tema.
  const [isDark, setIsDark] = useState(null);

  useEffect(() => {
    const html = document.documentElement;
    const sync = () => setIsDark(html.classList.contains("dark"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  if (isDark === null) return text;

  return <ShinyText text={text} {...(isDark ? DARK : LIGHT)} speed={2} shineWidth={40} softness={0.8} angle={120} />;
}
