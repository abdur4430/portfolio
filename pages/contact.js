import Layout, { Eyebrow } from "../components/Layout";
import data from "../data/portfolio.json";

export default function Contact() {
  const links = [...data.socials].sort(
    (a, b) => b.link.startsWith("mailto:") - a.link.startsWith("mailto:")
  );
  return (
    <Layout title="Contact" description="Contact Muhammad Abdur Rehman by email, LinkedIn or GitHub about software, automation and AI projects.">
      <div className="page">
        <Eyebrow>04 — Contact</Eyebrow>
        <h1>Get in touch.</h1>
        <p className="lede">Have a project or a role in mind? Email is the best way to reach me.</p>
        <div className="contact">
          {links.map((s, n) => (
            <a key={s.id} href={s.link} className="row">
              <b>0{n + 1}</b>
              <span>{s.link.replace(/^(mailto:|https?:\/\/(www\.)?)/, "").replace(/\/$/, "")}</span>
              <span className="label">↗ {s.title}</span>
            </a>
          ))}
        </div>
      </div>
    </Layout>
  );
}
