import { useEffect, useState } from "react";
import { useI18n } from "../i18n.jsx";
import { EMAIL } from "../data/links.js";
import NameShine from "./NameShine.jsx";
import TextType from "./TextType.jsx";

function Portrait({ className, imgClassName }) {
  return (
    <div
      className={`relative rounded-full overflow-hidden bg-gradient-to-b from-zinc-900 to-white dark:from-white dark:to-zinc-950 flex items-end justify-center shadow-sm ${className}`}
    >
      {/* Ola desenfocada: mueve el degradado sin dibujar bordes. Sobresale 1.5rem para que el blur no aclare los lados. */}
      <svg
        className="wave absolute -bottom-6 -left-6 w-[calc(200%+6rem)] h-[65%] blur-lg opacity-60 fill-white dark:fill-zinc-950"
        viewBox="0 0 200 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 27Q25 4 50 27T100 27T150 27T200 27V100H0Z" />
      </svg>
      <img
        src="/assets/img/perfil.webp"
        width="240"
        height="288"
        alt="Jhon Cordova"
        decoding="async"
        className={`relative h-auto object-contain ${imgClassName}`}
      />
    </div>
  );
}

export default function Hero({ onOpenForm }) {
  const { t } = useI18n();
  // En móvil se usan textos más cortos. El prerenderizado asume escritorio.
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 640px)");
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const suffix = isDesktop ? "" : "-mobile";
  const words = [t("hero", `hero-second${suffix}`), ...t("hero", `hero-variants${suffix}`)];

  return (
    <section className="md:min-h-[70vh] flex items-center py-2 md:py-0" id="me">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-0 md:gap-8 items-center w-full">
        <div
          className="md:col-span-8 space-y-3 sm:space-y-6"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <div className="flex items-center gap-4 sm:gap-5">
            <Portrait
              className="md:hidden shrink-0 w-20 h-20 sm:w-24 sm:h-24"
              imgClassName="w-[82%] translate-y-0.5"
            />
            <div className="min-w-0 space-y-0.5 sm:space-y-2">
              <h1 className="text-3xl min-[400px]:text-4xl sm:text-6xl font-bold tracking-tight text-main leading-tight">
                <NameShine text="Jhon Cordova" />
              </h1>
              <h2 className="text-sm sm:text-xl text-muted font-normal tracking-tight min-h-[1.75rem] sm:min-h-[2rem]">
                <TextType
                  // La key reinicia la escritura al cambiar de idioma o de ancho.
                  key={words.join()}
                  as="span"
                  text={words}
                  typingSpeed={75}
                  pauseDuration={1500}
                  deletingSpeed={50}
                  deleteMode="backspace"
                  typeEffect="none"
                  mistakes={0}
                  cursorStyle="underscore"
                  cursorGlide
                  showCursor
                  cursorColor="currentColor"
                  cursorBlinkDuration={0.5}
                  cursorCharacter="_"
                  prefix=""
                />
              </h2>
            </div>
          </div>

          <p className="max-w-xl text-sm sm:text-base text-muted font-light leading-relaxed">
            {t("hero", "hero-third")}
          </p>

          <div className="flex items-center gap-3 sm:gap-4 pt-0 sm:pt-2">
            <a
              href="#projects"
              className="flex-1 sm:flex-none px-4 sm:px-5 py-2.5 rounded-lg bg-accent text-accent-contrast hover:opacity-90 text-xs sm:text-sm font-medium transition-all text-center whitespace-nowrap"
            >
              {t("hero", "hero-btn-projects")}
            </a>
            <a
              href={`mailto:${EMAIL}`}
              aria-haspopup="dialog"
              onClick={onOpenForm}
              className="flex-1 sm:flex-none px-4 sm:px-5 py-2.5 rounded-lg border border-subtle hover:border-muted text-main text-xs sm:text-sm font-medium transition-all text-center whitespace-nowrap"
            >
              {t("contact", "contact-button")}
            </a>
          </div>
        </div>

        <div
          className="hidden md:flex md:col-span-4 justify-end"
          data-aos="zoom-in"
          data-aos-delay="250"
          data-aos-duration="1100"
        >
          <Portrait className="w-56 h-56" imgClassName="w-48 translate-y-1" />
        </div>
      </div>
    </section>
  );
}
