import { useLayoutEffect, useRef, useState } from "react";
import AOS from "aos";
import { useI18n } from "../i18n.jsx";
import { PROJECTS } from "../data/projects.js";
import { ChevronLeft, ChevronRight, ROUND } from "./Icon.jsx";
import ProjectCard from "./ProjectCard.jsx";
import SectionHeading from "./SectionHeading.jsx";

const PAGE_SIZE = 4;
const FILTERS = ["all", "prod", "dev", "academic"];
const byStatus = (status) =>
  status === "all" ? PROJECTS : PROJECTS.filter((project) => project.status === status);

export default function Projects({ onOpenScreenshots }) {
  const { t } = useI18n();
  const sectionRef = useRef(null);
  const [page, setPage] = useState(0);
  const [filter, setFilter] = useState("all");
  // Las tarjetas solo se animan al cambiar de página o de filtro, no en la carga inicial.
  const [changed, setChanged] = useState(false);

  const filtered = byStatus(filter);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const visible = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  function changeFilter(next) {
    if (next === filter) return;
    setFilter(next);
    setPage(0);
    setChanged(true);
  }

  function goTo(next) {
    if (next < 0 || next >= totalPages || next === page) return;
    setPage(next);
    setChanged(true);
  }

  useLayoutEffect(() => {
    if (!changed) return;
    // Si el inicio de la sección quedó arriba de la pantalla, volver a él
    if (sectionRef.current.getBoundingClientRect().top < 0) sectionRef.current.scrollIntoView();
    // La altura cambió: recalcular las animaciones de las secciones de abajo
    AOS.refresh();
  }, [page, filter, changed]);

  return (
    <section ref={sectionRef} className="space-y-12" id="projects" data-aos="fade-up">
      <SectionHeading
        number="02"
        title={t("projects", "projects-title")}
        subtitle={t("projects", "projects-subtitle")}
      />

      {/* En móvil las píldoras van en una fila deslizable hasta los bordes de la pantalla */}
      <div
        className="flex gap-2 overflow-x-auto -mx-6 px-6 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:mx-0 sm:px-0"
        role="group"
        aria-label={t("projects", "filter-label")}
      >
        {FILTERS.map((id) => (
          <button
            key={id}
            type="button"
            className="filter-pill shrink-0 whitespace-nowrap"
            aria-pressed={id === filter}
            onClick={() => changeFilter(id)}
          >
            {t("projects", `filter-${id}`)}
            <span className="font-mono text-[10px] opacity-60">{byStatus(id).length}</span>
          </button>
        ))}
      </div>

      <div
        id="projectsGrid"
        className={`grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10 items-start ${changed ? "is-changing" : ""}`}
      >
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.key}
            project={project}
            hidden={!visible.includes(project)}
            onOpenScreenshots={onOpenScreenshots}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <nav className="flex items-center justify-center gap-2" aria-label={t("a11y", "pagination")}>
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
            {Array.from({ length: totalPages }, (_, i) => (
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
            aria-disabled={page === totalPages - 1}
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
