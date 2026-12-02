import Link from "next/link";
import Hero from "../components/Hero";
import Layout, { Eyebrow } from "../components/Layout";
import data from "../data/portfolio.json";

export default function Home() {
  return (
    <Layout home>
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
    </Layout>
  );
}
