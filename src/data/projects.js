// Para agregar un proyecto: suma un objeto aquí, su imagen en public/assets/img/projects/
// y los textos "<key>-title", "<key>-desc", "<key>-alt" y "<key>-link" (si tiene url)
// en languages/es.json y en.json.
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
    linkIcon: "web",
    image: "apsis.avif",
    cropScrollbar: true,
    tech: tech("nextjs", "typescript", "tailwindcss"),
  },
  {
    key: "maxidescuento",
    status: "dev",
    url: "https://maxidescuentos.pages.dev/",
    linkIcon: "web",
    image: "maxidescuento.avif",
    screenshots: screenshots("maxidescuento", 8),
    tech: tech("react", "javascript", "tailwindcss", "laravel", "mysql"),
  },
  {
    key: "vri",
    status: "prod",
    url: "https://vri.unp.edu.pe/",
    linkIcon: "web",
    image: "vri-unp.avif",
    cropScrollbar: true,
    tech: tech("react", "javascript", "tailwindcss", "supabase", "postgresql"),
  },
  {
    key: "gestion",
    status: "prod",
    image: "gestion-documentaria.avif",
    screenshots: ["/assets/img/projects/gestion-documentaria.avif", ...screenshots("gestion-documentaria", 7)],
    tech: tech("laravel", "javascript", "html5", "css3", "mysql"),
  },
  {
    key: "conversor",
    status: "prod",
    url: "https://convertidor-de-monedas.vercel.app/",
    linkIcon: "web",
    image: "convertidor-monedas.avif",
    cropScrollbar: true,
    tech: tech("react", "javascript", "tailwindcss"),
  },
  {
    key: "bunker",
    status: "prod",
    url: "https://bunkerlicoreria.netlify.app/",
    linkIcon: "web",
    image: "el-bunker.avif",
    cropScrollbar: true,
    tech: tech("astro", "tailwindcss"),
  },
  {
    key: "colegio",
    status: "academic",
    url: "https://github.com/jhoncordova24/school-management-system-with-admin-panel",
    linkIcon: "github",
    image: "colegio-isaac-newton.avif",
    cropScrollbar: true,
    tech: tech("java", "javascript", "html5", "css3", "mysql"),
  },
  {
    key: "portal",
    status: "academic",
    url: "https://github.com/jhoncordova24/faculty-of-systems-portal",
    linkIcon: "github",
    image: "portal-ing-sistemas.avif",
    cropScrollbar: true,
    tech: tech("java", "javascript", "html5", "css3", "mysql"),
  },
];
