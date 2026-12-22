// Para agregar un proyecto: suma un objeto aquí, su imagen en public/assets/img/projects/
// y los textos "<key>-title" y "<key>-desc" en languages/es.json y en.json.
//
// status: "prod" (en producción) | "dev" (en desarrollo) | "academic" (académico)
// linkIcon: "web" | "github" | "eye"
// cropScrollbar: recorta la barra de scroll que salió en la captura
// screenshots: con capturas, la imagen abre el modal; la url (si hay) queda como botón aparte.
const TECH = {
  astro: "Astro",
  css3: "CSS",
  html5: "HTML",
  java: "Java",
  javascript: "JavaScript",
  laravel: "Laravel",
  mysql: "MySQL",
  nextjs: "Next.js",
  postgresql: "PostgreSQL",
  react: "React",
  supabase: "Supabase",
  tailwindcss: "Tailwind",
  typescript: "TypeScript",
};
const tech = (...icons) => icons.map((icon) => ({ icon, name: TECH[icon] }));

const screenshots = (folder, total) =>
  Array.from({ length: total }, (_, i) => `/assets/img/projects/${folder}/captura-${i + 1}.avif`);

export const PROJECTS = [
  {
    key: "apsis",
    status: "dev",
    url: "https://apsis-pe.pages.dev/",
    linkLabel: "Visitar APSIS",
    linkIcon: "web",
    image: "apsis.avif",
    alt: "APSIS - Desarrollo de software",
    cropScrollbar: true,
    tech: tech("nextjs", "typescript", "tailwindcss"),
  },
  {
    key: "maxidescuento",
    status: "dev",
    url: "https://maxidescuentos.pages.dev/",
    linkLabel: "Visitar MaxiDescuento",
    linkIcon: "web",
    image: "maxidescuento.avif",
    alt: "MaxiDescuento - Tienda online con panel de administración",
    screenshots: screenshots("maxidescuento", 4),
    tech: tech("react", "javascript", "tailwindcss", "laravel", "mysql"),
  },
  {
    key: "vri",
    status: "prod",
    url: "https://vri.unp.edu.pe/",
    linkLabel: "Visitar Portal VRI",
    linkIcon: "web",
    image: "vri-unp.avif",
    alt: "Portal VRI - UNP",
    cropScrollbar: true,
    tech: tech("react", "javascript", "tailwindcss", "supabase", "postgresql"),
  },
  {
    key: "project2",
    status: "prod",
    image: "gestion-documentaria.avif",
    alt: "Sistema de Gestión Administrativa",
    screenshots: ["/assets/img/projects/gestion-documentaria.avif", ...screenshots("gestion-documentaria", 7)],
    tech: tech("laravel", "javascript", "html5", "css3", "mysql"),
  },
  {
    key: "project5",
    status: "prod",
    url: "https://convertidor-de-monedas.vercel.app/",
    linkLabel: "Demo en vivo",
    linkIcon: "web",
    image: "convertidor-monedas.avif",
    alt: "FX Rate - Conversor de divisas",
    cropScrollbar: true,
    tech: tech("react", "javascript", "tailwindcss"),
  },
  {
    key: "bunker",
    status: "prod",
    url: "https://bunkerlicoreria.netlify.app/",
    linkLabel: "Demo en vivo",
    linkIcon: "web",
    image: "el-bunker.avif",
    alt: "El Bunker - Licorería",
    tech: tech("astro", "tailwindcss"),
  },
  {
    key: "project4",
    status: "academic",
    url: "https://github.com/jhoncordova24/school-management-system-with-admin-panel",
    linkLabel: "Repositorio GitHub",
    linkIcon: "github",
    image: "colegio-isaac-newton.avif",
    alt: "Colegio Isaac Newton",
    cropScrollbar: true,
    tech: tech("java", "javascript", "html5", "css3", "mysql"),
  },
  {
    key: "project6",
    status: "academic",
    url: "https://github.com/jhoncordova24/faculty-of-systems-portal",
    linkLabel: "Repositorio GitHub",
    linkIcon: "github",
    image: "portal-ing-sistemas.avif",
    alt: "Portal de Ingeniería de Sistemas",
    cropScrollbar: true,
    tech: tech("java", "javascript", "html5", "css3", "mysql"),
  },
];
