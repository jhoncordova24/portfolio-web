import { useI18n } from "../i18n.jsx";
import { EMAIL } from "../data/links.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Contact({ onOpenForm }) {
  const { t } = useI18n();
  return (
    <section className="text-center space-y-6 pt-4" id="contact" data-aos="fade-up">
      <SectionHeading
        centered
        number="04"
        title={t("contact", "contact-title")}
        subtitle={t("contact", "contact-subtitle")}
      />
      <div className="pt-2">
        <a
          href={`mailto:${EMAIL}`}
          aria-haspopup="dialog"
          onClick={onOpenForm}
          className="inline-block px-5 py-2.5 rounded-lg bg-accent text-accent-contrast hover:opacity-90 text-xs sm:text-sm font-medium transition-all"
        >
          {t("contact", "contact-button")}
        </a>
      </div>
    </section>
  );
}
