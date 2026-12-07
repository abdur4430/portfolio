import { useEffect, useState } from "react";
import Layout, { Eyebrow } from "../components/Layout";
import data from "../data/portfolio.json";

const SECTIONS = [
  { id: "new", label: "Recent projects", items: data.projects.filter((p) => p.group === "new") },
  { id: "earlier", label: "Earlier work", items: data.projects.filter((p) => p.group !== "new") },
];

export default function Work() {
  const [active, setActive] = useState("new");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-25% 0px -65% 0px" }
    );
    document.querySelectorAll(".work-section").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <Layout
      title="Work"
      description="Projects by Muhammad Abdur Rehman, including AI apps, open-source security tools, automation and full-stack web apps."
      schema={[
        {
          "@type": "ItemList",
          name: "Projects",
          itemListElement: data.projects.map((p, n) => ({
            "@type": "ListItem",
            position: n + 1,
            item: {
              "@type": "CreativeWork",
              name: p.title,
              description: p.description,
              dateCreated: p.year,
              keywords: p.tags.join(", "),
              author: { "@id": "https://abdurrehman2.netlify.app/#person" },
              ...((p.url || p.repo) && { url: p.url || p.repo }),
              ...(p.repo && { codeRepository: p.repo }),
            },
          })),
        },
      ]}
    >
      <div className="page">
        <Eyebrow>02 — Selected work</Eyebrow>
        <h1>Work.</h1>
        <p className="lede">Apps, tools, and experiments I have designed and built.</p>
        <div className="split">
          <aside>
            <p className="label">Contents</p>
            {SECTIONS.map((s, n) => (
              <a key={s.id} href={`#${s.id}`} className={active === s.id ? "on" : ""}>
                <b>0{n + 1}</b> {s.label}
              </a>
            ))}
          </aside>
          <div>
            {SECTIONS.map((s, n) => (
              <section key={s.id} id={s.id} className="work-section">
                <p className="label">0{n + 1} — {s.label}</p>
                <h2>{s.label}</h2>
                {s.items.map((p) => (
                  <article key={p.id} className="row">
                    {p.imageSrc && (
                      <div className="shot">
                        <i aria-hidden="true" />
                        <img src={p.imageSrc} alt={`${p.title} screenshot`} width="1440" height="900" loading="lazy" />
                      </div>
                    )}
                    <div>
                      <h3>
                        {p.url ? <a href={p.url} target="_blank" rel="noreferrer">{p.title}</a> : p.title}
                      </h3>
                      <p>{p.description}</p>
                      {p.tags && <p className="label">{p.tags.join(" · ")}</p>}
                    </div>
                    <div className="links">
                      {p.url && (
                        <a href={p.url} target="_blank" rel="noreferrer">
                          [{p.url.includes("github.com") ? "Code" : "Live site"}] ↗
                        </a>
                      )}
                      {p.repo && p.repo !== p.url && (
                        <a href={p.repo} target="_blank" rel="noreferrer">[Code] ↗</a>
                      )}
                    </div>
                  </article>
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
