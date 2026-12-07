import Layout, { Eyebrow } from "../components/Layout";
import data from "../data/portfolio.json";

const { resume } = data;

export async function getStaticProps() {
  return data.showResume ? { props: {} } : { notFound: true };
}

export default function Resume() {
  return (
    <Layout title="Resume" description="Resume of Muhammad Abdur Rehman: experience in technical operations, automation and web development, plus skills in TypeScript, Python, React and AI.">
      <div className="page">
        <Eyebrow>03 — Resume</Eyebrow>
        <h1>Resume.</h1>
        <p className="lede">{resume.description}</p>
        <div className="split">
          <aside>
            {[
              ["Languages", resume.languages],
              ["Frameworks and data", resume.frameworks],
              ["AI", resume.ai],
              ["Tools", resume.others],
            ].map(([label, list]) => (
              <div key={label} className="skill">
                <p className="label">{label}</p>
                {(list || []).map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
            ))}
          </aside>
          <div>
            <h2>Experience</h2>
            {resume.experiences.map((e) => (
              <article key={e.id} className="row stack">
                <p className="label">{e.dates} · {e.type}</p>
                <h3>{e.position}</h3>
                <ul>
                  {[].concat(e.bullets).map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
            <h2>Education</h2>
            <article className="row stack">
              <p className="label">{resume.education.universityDate}</p>
              <h3>{resume.education.universityName}</h3>
              <p>{resume.education.universityPara}</p>
            </article>
            {[
              ["Projects", resume.projects],
              ["Certificates", resume.certificates],
            ].map(([label, list]) => (
              <section key={label} className="resume-list">
                <h2>{label}</h2>
                <ul className="row stack">
                  {(list || []).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
