// Genera assets/img/icons/sprite.svg a partir de los SVG individuales de assets/img/icons/.
// Uso: npm run build:sprite
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "assets", "img", "icons");
const out = path.join(dir, "sprite.svg");

const symbols = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".svg") && f !== "sprite.svg")
  .sort()
  .map((file) => {
    const id = path.basename(file, ".svg");
    const src = fs.readFileSync(path.join(dir, file), "utf8");
    const viewBox = src.match(/viewBox="([^"]+)"/)?.[1] ?? "0 0 24 24";
    const inner = src
      .replace(/^[\s\S]*?<svg[^>]*>/, "")
      .replace(/<\/svg>\s*$/, "")
      .trim();
    return `<symbol id="${id}" viewBox="${viewBox}">${inner}</symbol>`;
  });

fs.writeFileSync(
  out,
  `<svg xmlns="http://www.w3.org/2000/svg">\n${symbols.join("\n")}\n</svg>\n`,
);
console.log(`sprite.svg: ${symbols.length} iconos, ${fs.statSync(out).size} bytes`);
