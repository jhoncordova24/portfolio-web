// Falla la compilación si es.json y en.json no tienen exactamente las mismas claves.
import fs from "node:fs";
import path from "node:path";

const dir = path.join(import.meta.dirname, "..", "src", "languages");
const keys = (lang) => {
  const texts = JSON.parse(fs.readFileSync(path.join(dir, `${lang}.json`), "utf8"));
  return Object.entries(texts).flatMap(([section, values]) =>
    Object.keys(values).map((key) => `${section}.${key}`),
  );
};

const es = keys("es");
const en = keys("en");
const missing = [
  ...es.filter((key) => !en.includes(key)).map((key) => `en.json: falta ${key}`),
  ...en.filter((key) => !es.includes(key)).map((key) => `es.json: falta ${key}`),
];

if (missing.length) {
  console.error(missing.join("\n"));
  process.exit(1);
}
