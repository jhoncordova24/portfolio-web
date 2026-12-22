import { useLayoutEffect, useRef, useState } from "react";
import AOS from "aos";
import { useI18n } from "../i18n.jsx";
import { PROJECTS } from "../data/projects.js";
import { ChevronLeft, ChevronRight, ROUND } from "./Icon.jsx";
import ProjectCard from "./ProjectCard.jsx";
import SectionHeading from "./SectionHeading.jsx";

const PAGE_SIZE = 4;
const TOTAL_PAGES = Math.ceil(PROJECTS.length / PAGE_SIZE);

export default function Projects({ onOpenScreenshots }) {
  const { t } = useI18n();
  const sectionRef = useRef(null);
  const [page, setPage] = useState(0);
  // Las tarjetas solo se animan al cambiar de página, no en la carga inicial.
  const [changed, setChanged] = useState(false);

  function goTo(next) {
    if (next < 0 || next >= TOTAL_PAGES || next === page) return;
    setPage(next);
    setChanged(true);
  }

  useLayoutEffect(() => {
    if (!changed) return;
    // Si el inicio de la sección quedó arriba de la pantalla, volver a él
    if (sectionRef.current.getBoundingClientRect().top < 0) sectionRef.current.scrollIntoView();
    // La altura cambió: recalcular las animaciones de las secciones de abajo
    AOS.refresh();
  }, [page, changed]);

  return (
    <section ref={sectionRef} className="space-y-12" id="projects" data-aos="fade-up">
      <SectionHeading
        number="02"
        title={t("projects", "projects-title")}
        subtitle={t("projects", "projects-subtitle")}
      />

      <div
        id="projectsGrid"
        className={`grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10 items-start ${changed ? "is-changing" : ""}`}
      >
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.key}
            project={project}
            hidden={Math.floor(i / PAGE_SIZE) !== page}
            onOpenScreenshots={onOpenScreenshots}
          />
        ))}
      </div>

      {TOTAL_PAGES > 1 && (
        <nav className="flex items-center justify-center gap-2" aria-label="Paginación de proyectos">
          {/* aria-disabled en vez de disabled para no perder el foco del teclado */}
          <button
            type="button"
            className="page-btn"
            aria-disabled={page === 0}
            onClick={() => goTo(page - 1)}
          >
            <ChevronLeft {...ROUND} />
            <span className="sr-only">{t("projects", "page-prev")}</span>
          </button>
          <div className="flex items-center gap-1">
            {Array.from({ length: TOTAL_PAGES }, (_, i) => (
              <button
                key={i}
                type="button"
                className="page-btn"
                aria-current={i === page ? "page" : undefined}
                onClick={() => goTo(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="page-btn"
            aria-disabled={page === TOTAL_PAGES - 1}
            onClick={() => goTo(page + 1)}
          >
            <ChevronRight {...ROUND} />
            <span className="sr-only">{t("projects", "page-next")}</span>
          </button>
        </nav>
      )}
    </section>
  );
}
