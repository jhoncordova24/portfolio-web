import { useI18n } from "../i18n.jsx";
import { Icon } from "./Icon.jsx";
import SectionHeading from "./SectionHeading.jsx";

const FACTS = [
  { key: "about2-u", icon: "university", delay: 200 },
  { key: "about2-e", icon: "check", delay: 300 },
];

export default function About() {
  const { t } = useI18n();
  return (
    <section className="space-y-10" id="about-me">
      <SectionHeading
        number="01"
        title={t("about", "about2-title")}
        subtitle={t("about", "about-sub")}
        data-aos="fade-up"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4" data-aos="fade-up" data-aos-delay="100">
          <p className="text-sm sm:text-base text-muted font-light leading-relaxed">
            {t("about", "about2-text")}
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
          {FACTS.map(({ key, icon, delay }) => (
            <div
              key={key}
              className="flex items-center gap-3.5 p-3.5 rounded-xl border border-subtle bg-surface"
              data-aos="fade-up"
              data-aos-delay={delay}
            >
              <div className="w-9 h-9 rounded-lg bg-badge flex items-center justify-center shrink-0 text-main">
                <Icon name={icon} />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] uppercase tracking-wider text-muted font-medium">
                  {t("about", `${key}-label`)}
                </span>
                <span className="text-xs font-semibold text-main">{t("about", key)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
