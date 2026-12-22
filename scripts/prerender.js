// Inserta el HTML de la app en dist/index.html para que el contenido se vea
// (y lo lean los buscadores) antes de que cargue React.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.join(import.meta.dirname, "..");
const page = path.join(root, "dist", "index.html");
const ssrDir = path.join(root, "dist-ssr");
const MARKER = "<!--app-html-->";

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")));
const template = fs.readFileSync(page, "utf8");
if (!template.includes(MARKER)) throw new Error(`Falta ${MARKER} en index.html`);

fs.writeFileSync(page, template.replace(MARKER, () => render()));
fs.rmSync(ssrDir, { recursive: true });
console.log("dist/index.html prerenderizado");
