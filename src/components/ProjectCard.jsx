import { useI18n } from "../i18n.jsx";
import ExternalLink from "./ExternalLink.jsx";
import { Icon } from "./Icon.jsx";

export default function ProjectCard({ project, hidden, onOpenScreenshots }) {
  const { t } = useI18n();
  const { key, status, url, linkIcon, screenshots, image, cropScrollbar, tech } = project;

  // Con capturas la imagen abre el modal; sin ellas, la tarjeta es un enlace a la url.
  const gallery = screenshots && {
    Tag: "button",
    icon: "eye",
    props: { type: "button", "aria-label": t("a11y", "view-screenshots"), onClick: (e) => onOpenScreenshots(project, e) },
  };
  const link = url && {
    Tag: ExternalLink,
    icon: linkIcon,
    props: { href: url, "aria-label": t("projects", `${key}-link`) },
  };
  const actions = [gallery, link].filter(Boolean);
  const [main] = actions;

  return (
    <article className="group space-y-4" hidden={hidden}>
      <main.Tag
        {...main.props}
        className="block w-full overflow-hidden rounded-3xl ring-1 ring-inset ring-black/5 dark:ring-white/10"
      >
        <img
          src={`/assets/img/projects/${image}`}
          alt={t("projects", `${key}-alt`)}
          loading="lazy"
          decoding="async"
          className={`${cropScrollbar ? "crop-scrollbar " : ""}w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
        />
      </main.Tag>
      <div className="flex items-start justify-between gap-4 px-1">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h3 className="font-semibold text-base text-main">{t("projects", `${key}-title`)}</h3>
            <span className="px-2 py-0.5 rounded-full border border-subtle font-mono text-[10px] uppercase tracking-wider text-muted">
              {t("projects", `status-${status}`)}
            </span>
          </div>
          <p className="text-xs text-muted leading-relaxed font-light line-clamp-2">
            {t("projects", `${key}-desc`)}
          </p>
          <ul className="flex flex-wrap gap-1.5 pt-1.5" aria-label={t("a11y", "technologies")}>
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
        <div className="flex shrink-0">
          {actions.map(({ Tag, icon, props }) => (
            <Tag
              key={icon}
              {...props}
              className="p-2 rounded-full text-muted hover:text-main hover:bg-badge transition-colors"
            >
              <Icon name={icon} className="w-4 h-4 block" />
            </Tag>
          ))}
        </div>
      </div>
    </article>
  );
}
