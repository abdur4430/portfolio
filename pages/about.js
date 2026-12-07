import Layout, { Eyebrow } from "../components/Layout";
import data from "../data/portfolio.json";

export default function About() {
  return (
    <Layout title="About" description="About Muhammad Abdur Rehman: software engineer working on web development, automation, AI integration, CRM and data dashboards.">
      <div className="page">
        <Eyebrow>01 — About</Eyebrow>
        <h1>Creativity, strategy, and technology.</h1>
        <div className="split">
          <aside>
            <p className="label">Focus</p>
            {data.services.map((s) => (
              <span key={s.id}>{s.title}</span>
            ))}
          </aside>
          <div>
            <p className="lede body">{data.aboutpara}</p>
            <h2>Services</h2>
            {data.services.map((s) => (
              <article key={s.id} className="row stack">
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
