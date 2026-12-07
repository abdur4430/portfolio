import Link from "next/link";
import Layout, { Eyebrow } from "../../components/Layout";
import Faq from "../../components/Faq";
import { projects, bySlug, faqSchema, SITE } from "../../lib/projects";

export const getStaticPaths = () => ({ paths: projects.map((p) => ({ params: { slug: p.slug } })), fallback: false });
export const getStaticProps = ({ params }) => ({ props: { slug: params.slug } });

export default function Project({ slug }) {
  const p = bySlug(slug);
  const n = projects.indexOf(p);
  const next = projects[(n + 1) % projects.length];
  const url = `${SITE}/work/${p.slug}`;
  const app = {
    "@type": p.code && !p.live ? "SoftwareSourceCode" : "SoftwareApplication",
    "@id": `${url}#project`,
    name: p.title,
    description: p.description,
    url: p.live || p.code || url,
    dateCreated: p.year,
    keywords: p.keywords.join(", "),
    author: { "@id": `${SITE}/#person` },
    image: p.imageSrc ? `${SITE}${p.imageSrc}` : undefined,
    ...(p.code && { codeRepository: p.code }),
    ...(!(p.code && !p.live) && { applicationCategory: /secur|phishing|scanner/i.test(p.kind) ? "SecurityApplication" : "DeveloperApplication" }),
  };
  return (
    <Layout
      title={`${p.title}: ${p.kind || p.tags.join(", ")}`}
      description={`${p.title} by Muhammad Abdur Rehman. ${p.description}`.slice(0, 300)}
      image={p.imageSrc}
      schema={[
        app,
        faqSchema(p.faq),
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Work", item: `${SITE}/work` },
            { "@type": "ListItem", position: 2, name: p.title, item: url },
          ],
        },
      ]}
    >
      <article className="page project">
        <Eyebrow>
          <Link href="/work"><a>Work</a></Link> / {p.year}
        </Eyebrow>
        <h1>{p.title}</h1>
        {p.kind && <p className="kind">{p.kind}</p>}
        <p className="lede body">{p.description}</p>
        <div className="links project-links">
          {p.live && <a href={p.live} target="_blank" rel="noreferrer">[Live site] ↗</a>}
          {p.code && <a href={p.code} target="_blank" rel="noreferrer">[Source code] ↗</a>}
        </div>
        {p.imageSrc && (
          <div className="shot">
            <i aria-hidden="true" />
            <img src={p.imageSrc} alt={`${p.title} screenshot`} width="1440" height="900" />
          </div>
        )}
        {p.how.length > 0 && (
          <section>
            <h2>How it works</h2>
            <ul className="how">{p.how.map((h) => <li key={h}>{h}</li>)}</ul>
          </section>
        )}
        <section>
          <h2>Built with</h2>
          <p className="label">{p.tags.join(" · ")}</p>
          <ul className="keywords" aria-label="Topics">{p.keywords.map((k) => <li key={k}>{k}</li>)}</ul>
        </section>
        <Faq items={p.faq} />
        <p className="next label">
          Next project:{" "}
          <Link href={`/work/${next.slug}`}><a>{next.title} →</a></Link>
        </p>
      </article>
    </Layout>
  );
}
