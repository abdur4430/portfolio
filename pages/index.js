import Link from "next/link";
import Hero from "../components/Hero";
import Layout, { Eyebrow } from "../components/Layout";
import Faq from "../components/Faq";
import data from "../data/portfolio.json";
import { faqSchema } from "../lib/projects";

const r = data.resume;
const job = r.experiences[0];
export const FAQ = [
  ["Who is Muhammad Abdur Rehman?", `Muhammad Abdur Rehman (Abdur Rehman) is a software engineer who builds web apps, automations, AI integrations and open-source security tools. He works in ${job.position} at ${job.type.split("|")[0].trim()}.`],
  ["What does Abdur Rehman build?", "Full-stack web apps, workflow automations, AI agents and chat tools, dashboards, and open-source security tools such as Latchkey, a secret scanner, and Baitline, an AI phishing checker."],
  ["What AI experience does Abdur Rehman have?", `He builds ${r.ai.slice(0, 4).join(", ").toLowerCase()} features, and has worked with ${r.ai.slice(4).join(", ")}. Several of his apps run AI models on the user's own computer for privacy.`],
  ["Which programming languages does Abdur Rehman use?", `${r.languages.join(", ")}, with frameworks including ${r.frameworks.slice(0, 6).join(", ")}.`],
  ["What automation tools does Abdur Rehman use?", `${r.others.filter((t) => /zapier|n8n|gohighlevel|hubspot|salesforce|clickup/i.test(t)).join(", ")}, connected through REST APIs.`],
  ["Where did Abdur Rehman study?", `${r.education.universityPara} at ${r.education.universityName}, ${r.education.universityDate}.`],
  ["How can I contact Abdur Rehman?", `By email at ${data.socials.find((s) => s.link.startsWith("mailto:")).link.slice(7)}, or on LinkedIn and GitHub. Links are on the contact page.`],
];

export default function Home() {
  return (
    <Layout home schema={[faqSchema(FAQ)]}>
      <section className="hero">
        <div className="hero-copy">
          <Eyebrow>Hi, I&apos;m Abdur Rehman</Eyebrow>
          <h1>
            {[data.headerTaglineOne, data.headerTaglineTwo, data.headerTaglineThree, data.headerTaglineFour]
              .filter(Boolean)
              .join(" ")}
          </h1>
          <p>{data.resume.description}</p>
          <Link href="/contact">
            <a className="pill">Get in touch ↗</a>
          </Link>
        </div>
        <Hero />
      </section>
      <div className="page home-faq">
        <Faq items={FAQ} title="About Abdur Rehman" />
      </div>
    </Layout>
  );
}
