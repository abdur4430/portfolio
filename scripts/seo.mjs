// Writes sitemap.xml, robots.txt, llms.txt and llms-full.txt from data/portfolio.json.
// Runs before every build, so these files always match the site.
import { readFileSync, writeFileSync } from "node:fs";

const SITE = "https://abdurrehman2.netlify.app";
const d = JSON.parse(readFileSync(new URL("../data/portfolio.json", import.meta.url)));
const r = d.resume;
const pages = [
  ["/", "Home"], ["/about", "About"], ["/work", "Work"],
  ...(d.showResume ? [["/resume", "Resume"]] : []), ["/contact", "Contact"],
];
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
pages.push(...d.projects.map((p) => [`/work/${slug(p.title)}`, p.title]));
const today = new Date().toISOString().slice(0, 10);
const list = (a) => (Array.isArray(a) ? a.map((x) => (typeof x === "string" ? x : x.name ?? x.title)).filter(Boolean).join(", ") : "");
const write = (name, text) => writeFileSync(new URL(`../public/${name}`, import.meta.url), text);

write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([p]) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`);

// Search engines and AI assistants may read every public page.
write("robots.txt", `User-agent: *
Allow: /
Disallow: /edit
Disallow: /api/

Sitemap: ${SITE}/sitemap.xml
`);

const projects = d.projects.map((p) =>
  `- [${p.title}](${SITE}/work/${slug(p.title)}): ${p.description}${p.url && !p.url.includes("github.com") ? ` Site: ${p.url}` : ""}${p.repo || p.url.includes("github.com") ? ` Code: ${p.repo || p.url}` : ""}`);
const contact = d.socials.map((s) => `- ${s.title}: ${s.link.replace(/^mailto:/, "")}`);

write("llms.txt", `# ${d.name.trim()}

> ${r.tagline}. ${r.description}

## Pages

${pages.filter(([p]) => !p.startsWith("/work/")).map(([p, t]) => `- [${t}](${SITE}${p})`).join("\n")}
- [Full profile in plain text](${SITE}/llms-full.txt): experience, skills and every project

## Recent projects

${projects.filter((_, i) => d.projects[i].group === "new").join("\n")}

## Contact

${contact.join("\n")}
`);

write("llms-full.txt", `# ${d.name.trim()}

${r.tagline}. ${r.description}

## About

${d.aboutpara}

## Experience

${r.experiences.map((e) => `### ${e.position}, ${e.type} (${e.dates})\n\n${(e.bullets ?? []).map((b) => `- ${b}`).join("\n")}`).join("\n\n")}

## Education

${(r.education ? [r.education].flat() : []).map((e) => `- ${typeof e === "string" ? e : [e.universityName, e.universityPara, e.universityDate].filter(Boolean).join(", ")}`).join("\n")}

## Certificates

${(r.certificates ?? []).map((c) => `- ${typeof c === "string" ? c : c.name ?? c.title}`).join("\n")}

## Skills

- Languages: ${list(r.languages)}
- Frameworks: ${list(r.frameworks)}
- AI: ${list(r.ai)}
- Other: ${list(r.others)}

## Services

${d.services.map((s) => `- ${s.title}: ${s.description}`).join("\n")}

## Projects

${projects.join("\n")}

## Contact

${contact.join("\n")}
`);
console.log("Wrote sitemap.xml, robots.txt, llms.txt and llms-full.txt");
