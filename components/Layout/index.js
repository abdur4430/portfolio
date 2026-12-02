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

export default function Layout({ title, home, children }) {
  const { pathname, events } = useRouter();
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
        <title>{title ? `${title} | ${data.name}` : data.name}</title>
        <meta name="description" content={data.resume.description} />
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
