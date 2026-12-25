import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n.jsx";
import { ROUND, StrokeIcon } from "./Icon.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const SCROLL_THRESHOLD = 30;
const NAV_ITEMS = [
  { href: "#about-me", key: "about-me" },
  { href: "#projects", key: "proyects" },
  { href: "#skills", key: "skills" },
  { href: "#contact", key: "contact" },
];

// El navbar activa su fondo de cristal al hacer scroll (estilos en index.css).
function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  return scrolled;
}

function NavLinks({ onClick }) {
  const { t } = useI18n();
  return NAV_ITEMS.map(({ href, key }) => (
    <a key={key} className="hover:text-main transition-colors" href={href} onClick={onClick}>
      {t("header", key)}
    </a>
  ));
}

function LanguageButton({ code, flag }) {
  const { t, lang, changeLang } = useI18n();
  return (
    <button
      type="button"
      className="p-1 hover:text-main transition-colors"
      data-language={code}
      aria-label={t("a11y", `lang-${code}`)}
      aria-pressed={lang === code}
      onClick={() => changeLang(code)}
    >
      <img
        src={`/assets/img/flags/${flag}.svg`}
        alt=""
        width="20"
        height="15"
        className="w-5 h-[15px] rounded-[2px]"
      />
    </button>
  );
}

export default function Navbar() {
  const { t } = useI18n();
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const menuBtnRef = useRef(null);

  // El menú móvil se cierra al tocar fuera o con Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e) => {
      if (!menuRef.current.contains(e.target) && !menuBtnRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header id="navbar" className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 pt-4">
      <div
        id="navbar-container"
        className={`max-w-5xl mx-auto px-6 h-14 md:h-16 flex items-center justify-between rounded-full border border-transparent ${scrolled ? "is-scrolled" : ""}`}
      >
        <a href="#me" className="text-base font-semibold tracking-tight text-main">
          Jhon<span className="text-muted">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted">
          <NavLinks />
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-xs text-muted pr-1">
            <LanguageButton code="es" flag="es" />
            <span className="text-subtle">/</span>
            <LanguageButton code="en" flag="gb" />
          </div>

          <ThemeToggle />

          <button
            ref={menuBtnRef}
            type="button"
            className="p-1.5 text-muted hover:text-main transition-colors md:hidden"
            aria-label={t("a11y", "menu-open")}
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <StrokeIcon className="w-5 h-5" {...ROUND}>
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </StrokeIcon>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`md:hidden absolute top-full inset-x-4 sm:inset-x-6 max-w-sm mx-auto mt-2 p-5 rounded-2xl flex flex-col gap-3 text-sm font-medium ${menuOpen ? "is-open" : ""}`}
      >
        <NavLinks onClick={() => setMenuOpen(false)} />
      </div>
    </header>
  );
}
