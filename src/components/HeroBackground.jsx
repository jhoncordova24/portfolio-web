import { useEffect, useState } from "react";
import Threads from "./Threads.jsx";

// Blanco sobre el tema oscuro; en el claro se usa zinc para que las líneas se vean.
const DARK_COLOR = "#ffffff";
const LIGHT_COLOR = "#3f3f46";

function useIsDark() {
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

  return isDark;
}

export default function HeroBackground() {
  const isDark = useIsDark();

  return (
    <div
      className="absolute inset-x-0 top-0 h-[30rem] md:h-[calc(70vh+10rem)] overflow-hidden pointer-events-none [mask-image:linear-gradient(to_bottom,black_65%,transparent)]"
      aria-hidden="true"
    >
      {isDark !== null && (
        <Threads
          color={isDark ? DARK_COLOR : LIGHT_COLOR}
          lineCount={90}
          thickness={0.6}
          softness={1.3}
          amplitude={1.7}
          distance={0.4}
          waves={1.05}
          speed={0.6}
          split={0.04}
          fray={0.5}
          angle={25}
          taper={0.85}
          brightness={1.4}
          parting={0}
          enableMouseInteraction
          fade={0}
          opacity={1}
          seed={0}
        />
      )}
    </div>
  );
}
