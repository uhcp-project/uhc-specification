// SPDX-License-Identifier: GPL-3.0-only
import { cpSync, copyFileSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { katex } from "@mdit/plugin-katex";
import { renderMermaidSVG } from "beautiful-mermaid";
import { build, md } from "./document.mjs";

const files = readdirSync("..");
function latest(prefix) {
  const versions = files.filter(file => file.startsWith(prefix) && /-v\d+(?:\.\d+)*\.md$/.test(file));
  const file = versions.sort((a, b) => a.localeCompare(b, "en", { numeric: true })).at(-1);
  if (!file) throw new Error(`Missing source file matching ${prefix}*.md`);
  return file;
}
const sources = [
  {
    en: latest("Autonomous-Neural-Network-Specification-v"),
    de: latest("Autonomes-neuronales-Netzwerk-Spezifikation-v"),
    files: { en: "index.html", de: "de.html" },
  },
  {
    en: latest("Potential-Emergent-Properties-v"),
    de: latest("Potenziell-emergente-Eigenschaften-v"),
    files: { en: "emergence.html", de: "emergence-de.html" },
  },
  {
    en: latest("Experimental-Framework-v"),
    de: latest("Experimenteller-Rahmen-v"),
    files: { en: "experiments.html", de: "experiments-de.html" },
  },
];
const versions = sources.flatMap(({ en, de }) => [en, de].map(file => file.split("-v").at(-1)));
if (new Set(versions).size !== 1) {
  throw new Error("All three UHC documents must have matching versions in English and German.");
}

md.use(katex, { mathFence: true, throwOnError: true, trust: false });
const defaultFence = md.renderer.rules.fence;

// Wrap long flowchart labels without changing the Mermaid source document.
function wrapLabel(text, limit) {
  const lines = [""];
  for (const word of text.split(" ")) {
    if (lines.at(-1) && lines.at(-1).length + word.length + 1 > limit) lines.push("");
    const last = lines.length - 1;
    lines[last] = lines[last] ? `${lines[last]} ${word}` : word;
  }
  return lines.join("<br/>");
}

md.renderer.rules.fence = (tokens, index, options, env, renderer) => {
  const token = tokens[index];
  if (token.info.trim() !== "mermaid") return defaultFence(tokens, index, options, env, renderer);

  const chart = token.content
    .replace(/\["([^"\n]+)"\]/g, (_, text) => `["${wrapLabel(text, 30)}"]`)
    .replace(/\|([^|\n]+)\|/g, (_, text) => `|${wrapLabel(text, 25)}|`);
  const svg = renderMermaidSVG(chart, {
    bg: "#000000", fg: "#a7a9ef", line: "#9395da", accent: "#a7a9ef",
    muted: "#c5c6f5", surface: "#0d0e1b", border: "#7476aa", font: "Arial", padding: 22,
  }).replace(/@import url\([^\n]*\);/g, "");
  // Reserve the diagram's space so lazy loading cannot move a chapter link.
  const [, width, height] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const number = ++env.diagram;
  const path = `assets/diagram-${env.lang}-${number}.svg`;
  writeFileSync(`dist/${path}`, svg);
  const label = env.lang === "de" ? "Flussdiagramm" : "Flowchart";
  const expand = env.lang === "de" ? "Originalgröße" : "Full size";
  const description = env.lang === "de" ? "Mermaid-Quelltext" : "Mermaid source";
  return `<figure>
    <div class="diagram" tabindex="0">
      <img loading="lazy" src="${path}" width="${Math.ceil(width)}" height="${Math.ceil(height)}" alt="${label} ${number}">
    </div>
    <figcaption>
      <a href="${path}">${expand}</a>
      <details><summary>${description}</summary><pre><code>${md.utils.escapeHtml(token.content)}</code></pre></details>
    </figcaption>
  </figure>\n`;
};

build({ sources, name: "UHC", section: "network", extraStyles: "katex/katex.min.css" });
const katexDir = "node_modules/katex";
mkdirSync("dist/katex", { recursive: true });
copyFileSync(`${katexDir}/dist/katex.min.css`, "dist/katex/katex.min.css");
copyFileSync(`${katexDir}/LICENSE`, "dist/katex/LICENSE");
cpSync(`${katexDir}/dist/fonts`, "dist/katex/fonts", { recursive: true });
