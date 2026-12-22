import { useI18n } from "../i18n.jsx";
import { BACKEND, FRONTEND } from "../data/skills.js";
import { Icon } from "./Icon.jsx";
import SectionHeading from "./SectionHeading.jsx";

function SkillGroup({ title, skills, delay }) {
  return (
    <div className="space-y-4" data-aos="fade-up" data-aos-delay={delay}>
      <h3 className="text-xs font-semibold tracking-wider uppercase text-muted">{title}</h3>
      <div className="flex flex-wrap gap-2.5">
        {skills.map(({ name, icon }) => (
          <span
            key={icon}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-subtle text-xs font-medium text-main bg-surface"
          >
            <Icon name={icon} /> {name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const { t } = useI18n();
  return (
    <section className="space-y-10" id="skills">
      <SectionHeading
        number="03"
        title={t("skills", "skills-title")}
        subtitle={t("skills", "skills-subtitle")}
        data-aos="fade-up"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <SkillGroup title={t("skills", "frontend-title")} skills={FRONTEND} delay={100} />
        <SkillGroup title={t("skills", "backend-title")} skills={BACKEND} delay={200} />
      </div>
    </section>
  );
}
