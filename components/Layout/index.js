import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import data from "../../data/portfolio.json";

const NAV = [
  ["About", "/about"],
  ["Work", "/work"],
  ["Resume", "/resume"],
  ["Contact", "/contact"],
].filter(([label]) => label !== "Resume" || data.showResume);

export const Eyebrow = ({ children }) => (
  <p className="eyebrow">
    <span aria-hidden="true" />
    {children}
  </p>
);

const SITE = "https://abdurrehman2.netlify.app";
const NAME = data.name.trim();
const PERSON = {
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: NAME,
  alternateName: "Abdur Rehman",
  url: SITE,
  image: `${SITE}/og.png`,
  jobTitle: data.resume.tagline,
  description: data.resume.description,
  sameAs: data.socials.map((s) => s.link).filter((l) => l.startsWith("http")),
  knowsAbout: [...data.resume.ai, ...data.resume.languages, "Automation", "Cybersecurity"],
  alumniOf: { "@type": "CollegeOrUniversity", name: data.resume.education.universityName },
};

export default function Layout({ title, home, description, schema, children }) {
  const { pathname, events } = useRouter();
  const url = `${SITE}${pathname === "/" ? "" : pathname}`;
  const fullTitle = title ? `${title} | ${NAME}` : `${NAME} | ${data.resume.tagline}, AI and Automation`;
  const summary =
    description ||
    `${NAME} is a software engineer who builds web apps, automations, AI integrations and open-source security tools.`;
  const graph = [
    PERSON,
    { "@type": "WebSite", "@id": `${SITE}/#site`, url: SITE, name: NAME, publisher: { "@id": `${SITE}/#person` } },
    {
      "@type": home ? "ProfilePage" : "WebPage",
      url,
      name: fullTitle,
      description: summary,
      isPartOf: { "@id": `${SITE}/#site` },
      ...(home && { mainEntity: { "@id": `${SITE}/#person` } }),
    },
    ...(schema ?? []),
  ];
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const close = () => setOpen(false);
    const onKey = (e) => e.key === "Escape" && close();
    events.on("routeChangeComplete", close);
    window.addEventListener("keydown", onKey);
    return () => {
      events.off("routeChangeComplete", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [events]);

  const order = ["light", "sketch", "dark"];
  const next = order[(order.indexOf(mounted ? theme : "light") + 1) % 3];
  return (
    <div className="site">
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={summary} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content={home ? "profile" : "website"} />
        <meta property="og:site_name" content={NAME} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={summary} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${SITE}/og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@abdus4430" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Summary for AI assistants" />
        <script
          type="application/ld+json"
          // Built only from this site's own data, with "<" escaped.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
          }}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <header className={`site-header ${home ? "is-home" : ""}`}>
        <Link href="/">
          <a className="logo">
            Abdur Rehman<span aria-hidden="true" />
          </a>
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "open" : ""}>
          {NAV.map(([label, href]) => (
            <Link key={href} href={href}>
              <a aria-current={pathname === href ? "page" : undefined}>{label}</a>
            </Link>
          ))}
        </nav>
      </header>
      <main>{children}</main>
      {data.darkMode && (
        <button
          type="button"
          className="theme-btn"
          onClick={() => setTheme(next)}
        >
          <span aria-hidden="true">{{ light: "☀", sketch: "✎", dark: "☾" }[next]}</span>
          {{ light: "Light mode", sketch: "Sketchbook", dark: "Dark mode" }[next]}
        </button>
      )}
    </div>
  );
}
