import { useEffect, useState } from "react";
import { supabase } from "../supabase.js";
import { fallbackProjects } from "../data.js";
import { useLang } from "../i18n.jsx";
import Reveal from "./Reveal.jsx";
import { MaskTitle } from "../motion.jsx";

// A card opens into a case study: the problem, what she built, and the code.
// One card is open at a time; Esc closes it. The card still tilts toward the mouse.
function Card({ p, i, open, onToggle, dim }) {
  const { lang, t } = useLang();
  const title = lang === "ar" && p.title_ar ? p.title_ar : p.title;
  const summary = lang === "ar" && p.summary_ar ? p.summary_ar : p.summary;
  const problem = lang === "ar" && p.problem_ar ? p.problem_ar : p.problem;
  const built = lang === "ar" && p.built_ar ? p.built_ar : p.built;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const el = e.currentTarget;
    el.style.setProperty("--rx", `${(0.5 - y) * 5}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 6}deg`);
    el.style.setProperty("--cx", `${x * 100}%`);
    el.style.setProperty("--cy", `${y * 100}%`);
  };
  const onLeave = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <Reveal delay={i * 100} className={open ? "is-open" : dim ? "is-dim" : ""}>
      <article
        className={`card ${open ? "card-open" : ""}`}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(); }
        }}
        role="button"
        tabIndex={0}
        aria-expanded={open}
      >
        <div className="card-top">
          <span className="num">{String(i + 1).padStart(2, "0")}</span>
          <span className="card-toggle" aria-hidden="true">
            {open ? "−" : "+"} {open ? t.labels.close : t.labels.caseStudy}
          </span>
        </div>
        <h3>{title}</h3>
        <p>{summary}</p>
        <ul className="tags">{p.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>

        <div className="case-wrap">
          <div className="case">
            <div className="case-grid">
              <div>
                <span className="case-label">{t.labels.problem}</span>
                <p>{problem}</p>
              </div>
              <div>
                <span className="case-label">{t.labels.built}</span>
                <p>{built}</p>
              </div>
            </div>
            <div className="case-foot">
              {p.link && (
                <a className="case-link" href={p.link} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                  {t.labels.code} <b aria-hidden="true">↗</b>
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  const { t } = useLang();
  const [projects, setProjects] = useState(fallbackProjects);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    if (!supabase) return; // no keys yet: keep local data
    supabase
      .from("projects")
      .select("*")
      .order("sort_order")
      .then(({ data, error }) => {
        if (!error && data?.length) setProjects(data);
      });
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setOpenId(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="work">
      <MaskTitle num="01" text={t.titles.work} />
      <div className="grid">
        {projects.map((p, i) => (
          <Card
            key={p.id}
            p={p}
            i={i}
            open={openId === p.id}
            dim={openId !== null && openId !== p.id}
            onToggle={() => setOpenId(openId === p.id ? null : p.id)}
          />
        ))}
      </div>
    </section>
  );
}
