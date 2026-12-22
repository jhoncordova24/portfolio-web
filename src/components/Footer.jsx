import { useI18n } from "../i18n.jsx";
import { SOCIAL_LINKS } from "../data/links.js";
import ExternalLink from "./ExternalLink.jsx";
import { Icon } from "./Icon.jsx";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="py-12 border-t border-subtle">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-muted">
        <p>{t("footer", "footer-copy")}</p>
        <div className="flex items-center gap-5">
          {SOCIAL_LINKS.map(({ label, icon, url }) => (
            <ExternalLink
              key={label}
              href={url}
              className="inline-flex items-center gap-2 hover:text-main transition-colors"
              aria-label={label}
            >
              <Icon name={icon} className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </ExternalLink>
          ))}
        </div>
      </div>
    </footer>
  );
}
