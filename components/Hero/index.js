import { useEffect, useState } from "react";
import data from "../../data/portfolio.json";

const slides = data.projects.filter((p) => p.group === "new").slice(0, 6);
const pad = (n) => String(n).padStart(2, "0");

// Rotating panel of recent projects.
export default function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, [paused, i]);

  const p = slides[i];
  return (
    <div className="hero-side">
      <a className="panel" href={p.url || "/work"} {...(p.url && { target: "_blank", rel: "noreferrer" })}>
        <span className="mono">{p.year} / Recent work</span>
        {p.imageSrc && (
          <div className="shot" key={p.imageSrc}>
            <i aria-hidden="true" />
            <img src={p.imageSrc} alt="" width="1440" height="900" />
          </div>
        )}
        <strong key={p.id}>{p.title}</strong>
        <span className="panel-text">{p.description}</span>
        <span className="mono">{p.tags.join(" · ")} ↗</span>
      </a>
      <div className="pager">
        <button
          type="button"
          className="mono"
          aria-pressed={paused}
          aria-label={paused ? "Resume rotation" : "Pause rotation"}
          onClick={() => setPaused(!paused)}
        >
          <b>{pad(i + 1)}</b> / {pad(slides.length)}
        </button>
        {slides.map((s, n) => (
          <button
            key={s.id}
            type="button"
            className="dash"
            aria-label={`Show ${s.title}`}
            aria-current={n === i ? "true" : undefined}
            onClick={() => setI(n)}
          />
        ))}
      </div>
    </div>
  );
}
