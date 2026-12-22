import { useI18n } from "../i18n.jsx";
import ExternalLink from "./ExternalLink.jsx";
import { Icon } from "./Icon.jsx";

export default function ProjectCard({ project, hidden, onOpenScreenshots }) {
  const { t } = useI18n();
  const { key, url, linkLabel, linkIcon, image, alt, cropScrollbar, tech } = project;

  // Con url la tarjeta es un enlace; sin url, un botón que abre las capturas.
  const Action = url ? ExternalLink : "button";
  const actionProps = {
    "aria-label": linkLabel,
    ...(url ? { href: url } : { type: "button", onClick: onOpenScreenshots }),
  };

  return (
    <article className="group space-y-4" hidden={hidden}>
      <Action
        {...actionProps}
        className="block w-full overflow-hidden rounded-3xl ring-1 ring-inset ring-black/5 dark:ring-white/10"
      >
        <img
          src={`/assets/img/projects/${image}`}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`${cropScrollbar ? "crop-scrollbar " : ""}w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
        />
      </Action>
      <div className="flex items-start justify-between gap-4 px-1">
        <div className="space-y-1.5">
          <h3 className="font-semibold text-base text-main">{t("projects", `${key}-title`)}</h3>
          <p className="text-xs text-muted leading-relaxed font-light line-clamp-2">
            {t("projects", `${key}-desc`)}
          </p>
          <ul className="flex flex-wrap gap-1.5 pt-1.5" aria-label="Tecnologías">
            {tech.map(({ name, icon }) => (
              <li
                key={icon}
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border border-subtle text-[11px] font-medium text-muted bg-surface"
              >
                <Icon name={icon} className="w-3 h-3" /> {name}
              </li>
            ))}
          </ul>
        </div>
        <Action
          {...actionProps}
          className="shrink-0 p-2 rounded-full text-muted hover:text-main hover:bg-badge transition-colors"
        >
          <Icon name={linkIcon} className="w-4 h-4 block" />
        </Action>
      </div>
    </article>
  );
}
