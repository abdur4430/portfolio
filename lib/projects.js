import data from "../data/portfolio.json";
import details from "../data/project-details.json";

export const SITE = "https://abdurrehman2.netlify.app";
export const slugOf = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Each project, with its details and answers to common questions.
export const projects = data.projects.map((p) => {
  const d = details[p.id] ?? {};
  const tech = p.tags.filter((t) => !/^(cybersecurity|ai)$/i.test(t));
  const live = p.url && !p.url.includes("github.com");
  const code = p.repo || (p.url.includes("github.com") ? p.url : "");
  const faq = [
    [`What is ${p.title}?`, `${p.title} is ${d.kind ? `${/^[aeiou]/i.test(d.kind) ? "an" : "a"} ${d.kind.charAt(0).toLowerCase()}${d.kind.slice(1)}` : "a project"} by Muhammad Abdur Rehman. ${p.description}`],
    [`What is ${p.title} built with?`, `${p.title} is built with ${tech.join(", ")}.`],
    ...(d.faq ?? []),
    [
      `Can I try ${p.title}?`,
      live
        ? `Yes. ${p.title} is online at ${p.url}${code ? `, and its source code is at ${code}` : ""}.`
        : code
        ? `The source code is public at ${code}.`
        : `${p.title} is not public yet. Screenshots are on this page.`,
    ],
  ];
  return { ...p, slug: slugOf(p.title), kind: d.kind ?? "", keywords: d.keywords ?? p.tags, how: d.how ?? [], faq, live: live ? p.url : "", code };
});
export const bySlug = (slug) => projects.find((p) => p.slug === slug);

export const faqSchema = (faq) => ({
  "@type": "FAQPage",
  mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
