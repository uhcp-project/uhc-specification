// SPDX-License-Identifier: GPL-3.0-only
import { cpSync, copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import MarkdownIt from "markdown-it";

export const md = new MarkdownIt();
const escape = md.utils.escapeHtml;
const output = "dist";
const languages = {
  en: { home: "Project overview", contents: "Contents", top: "Back to top", skip: "Skip to specification" },
  de: { home: "Projektübersicht", contents: "Inhalt", top: "Nach oben", skip: "Zur Spezifikation" },
};

md.renderer.rules.table_open = () => '<div class="table-wrap" tabindex="0"><table>\n';
md.renderer.rules.table_close = () => "</table></div>\n";

function prepareSections(tokens) {
  const chapters = [];
  const ids = new Set();
  for (let i = 0; i < tokens.length; i++) {
    // Preserve the Markdown's explicit targets, including those before paragraphs.
    // Arbitrary inline HTML remains disabled.
    if (tokens[i].type === "paragraph_open") {
      const anchor = tokens[i + 1].content.match(/^<a (?:id|name)="([\w.-]+)"><\/a>$/);
      if (anchor) {
        tokens.splice(i, 3);
        tokens[i].attrSet("id", anchor[1]);
      }
    }
    const token = tokens[i];
    let id = token.attrGet("id");
    if (token.type === "heading_open") {
      const text = tokens[i + 1].content;
      if (!id) {
        const slug = text.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
        id = slug;
        for (let suffix = 2; ids.has(id); suffix++) id = `${slug}-${suffix}`;
        token.attrSet("id", id);
      }
      if (token.tag === "h2") chapters.push({ id, text });
    }
    if (id) {
      if (ids.has(id)) throw new Error(`Duplicate document anchor: ${id}`);
      ids.add(id);
    }
  }
  return chapters;
}

function renderPage({ page, pages, env, name, section, extraStyles }) {
  const { source, files, raw } = page;
  const { lang } = env;
  const labels = languages[lang];
  const input = raw
    .replace(/^\uFEFF/, "")
    .replace(/^<!-- SPDX-License-Identifier: [\w.-]+ -->$/gm, "")
    .replace(/\$`([^`\n]+)`\$/g, (_, formula) => `$${formula}$`);

  // Use an existing Markdown contents list as the navigation when present.
  const contents = input.match(/^\*\*(?:Contents|Inhalt)\*\*\n\n(?:- \[.+\n)+/m);
  const body = contents ? input.replace(contents[0], "") : input;
  const tokens = md.parse(body, env);
  if (tokens[0]?.tag !== "h1") throw new Error(`Missing title in ${source}`);
  const title = tokens[1].content;
  const [heading, subtitle] = title.split(" – ", 2);
  tokens.splice(0, 3);
  const sections = prepareSections(tokens);
  const chapters = contents
    ? Array.from(contents[0].matchAll(/\[([^\]]+)\]\(#([\w.-]+)\)/g), ([, text, id]) => ({ id, text }))
    : sections;
  if (!chapters.length) throw new Error(`Missing chapters in ${source}`);
  const toc = chapters.map(({ id, text }) =>
    `<li><a href="#${escape(id)}">${escape(text)}</a></li>`
  ).join("\n");
  // Keep the relative Markdown links in downloads and use HTML on Pages.
  const destinations = new Map(pages.map(other => [other.source, other.files[lang]]));
  for (const token of tokens) {
    for (const child of token.children ?? []) {
      if (child.type !== "link_open") continue;
      const [path, fragment] = child.attrGet("href").split("#");
      if (!path.endsWith(".md")) continue;
      if (!destinations.has(path)) throw new Error(`Unknown document ${path} in ${source}`);
      child.attrSet("href", destinations.get(path) + (fragment ? `#${fragment}` : ""));
    }
  }
  const related = pages.filter(other => other !== page).map(other =>
    `<li><a href="${other.files[lang]}">${escape(other.title)}</a></li>`
  ).join("\n");
  const article = md.renderer.render(tokens, md.options, env);
  // Preserve inbound links to chapters now published on separate pages.
  const moved = {};
  if (page === pages[0]) {
    for (const other of pages.slice(1)) {
      for (const [, id] of other.raw.matchAll(/^<a name="([\w.-]+)"><\/a>$/gm)) {
        moved[id] = other.files[lang];
      }
    }
  }
  const languageLinks = Object.keys(languages).map(code =>
    `<a lang="${code}" hreflang="${code}" href="${files[code]}"${code === lang ? ' aria-current="page"' : ""}>${code === "en" ? "English" : "Deutsch"}</a>`
  ).join("\n");
  const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#000000">
  <title>${escape(title)} | UHCP</title>
  <link rel="alternate" hreflang="en" href="${files.en}">
  <link rel="alternate" hreflang="de" href="${files.de}">
  <link rel="icon" type="image/png" href="assets/uhcp-logo.png">
  ${extraStyles ? `<link rel="stylesheet" href="${extraStyles}">` : ""}
  <link rel="stylesheet" href="styles.css">
</head>
<body id="top">
  <a class="skip" href="#specification">${labels.skip}</a>
  <header class="masthead">
    <a class="brand" href="https://uhcp-project.github.io/#projects">
      <img src="assets/uhcp-logo.png" width="1105" height="1424" alt="UHCP">
      <span>${labels.home}</span>
    </a>
    <nav class="languages" aria-label="${lang === "en" ? "Language" : "Sprache"}">${languageLinks}</nav>
  </header>
  <main>
    <details class="contents" open>
      <summary>${labels.contents}</summary>
      <nav aria-label="${labels.contents}"><ul>${toc}</ul><ul>${related}</ul></nav>
      <a class="top-link" href="#top">${labels.top}</a>
    </details>
    <article id="specification" tabindex="-1">
      <h1>${escape(heading)}</h1>
      ${subtitle ? `<p class="subtitle">${escape(subtitle)}</p>` : ""}
      ${article}
    </article>
  </main>
  <footer>
    <a href="https://uhcp-project.github.io/#${section}">${name}</a>
    <a href="${encodeURIComponent(source)}" download>Markdown</a>
    <a href="#top">${labels.top}</a>
  </footer>
  <script>
    const moved = ${JSON.stringify(moved)};
    const target = location.hash.slice(1);
    if (Object.hasOwn(moved, target)) location.replace(moved[target] + location.search + location.hash);
    const contents = document.querySelector(".contents");
    const narrow = matchMedia("(max-width: 62rem)");
    function fitContents() {
      contents.open = !narrow.matches;
    }
    fitContents();
    narrow.addEventListener("change", fitContents);
  </script>
</body>
</html>
`;
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
    if (!html.includes(`id="${target}"`)) throw new Error(`Broken fragment #${target} in ${source}`);
  }
  writeFileSync(`${output}/${files[lang]}`, html);
  copyFileSync(`../${source}`, `${output}/${source}`);
  console.log(`${source} → ${files[lang]} (${sections.length} chapters)`);
}

export function build({ sources, name, section, extraStyles }) {
  mkdirSync(output, { recursive: true });
  for (const path of ["assets", "styles.css", "LOGO-USAGE.md", "LICENSES"]) {
    cpSync(path, `${output}/${path}`, { recursive: true });
  }
  cpSync("../LICENSES", `${output}/LICENSES`, { recursive: true });
  for (const lang of Object.keys(languages)) {
    const pages = sources.map(item => {
      const source = item[lang];
      const raw = readFileSync(`../${source}`, "utf8").replace(/\r\n?/g, "\n");
      const title = raw.split("\n", 1)[0].split(" – ")[1];
      return { source, files: item.files, raw, title };
    });
    // Number diagrams continuously so companion documents cannot overwrite earlier figures.
    const env = { lang, diagram: 0 };
    for (const page of pages) renderPage({ page, pages, env, name, section, extraStyles });
    for (const page of pages) {
      const html = readFileSync(`${output}/${page.files[lang]}`, "utf8");
      for (const [, file, id] of html.matchAll(/href="([\w.-]+\.html)#([\w.-]+)"/g)) {
        const linked = readFileSync(`${output}/${file}`, "utf8");
        if (!linked.includes(`id="${id}"`)) throw new Error(`Broken link ${file}#${id} in ${page.source}`);
      }
    }
  }
}
