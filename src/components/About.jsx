import { useLang } from "../i18n.jsx";
import Reveal from "./Reveal.jsx";
import { MaskTitle } from "../motion.jsx";

export default function About() {
  const { t } = useLang();
  const { skills, about, experience } = t;
  return (
    <section id="about">
      <MaskTitle num="02" text={t.titles.about} />
      <div className="about-text">
        {about.map((x, i) => <Reveal as="p" key={i} delay={i * 120}>{x}</Reveal>)}
      </div>

      <Reveal as="h3" className="sub-title">{t.titles.experience}</Reveal>
      <ol className="journey">
        {experience.map((j, i) => (
          <Reveal as="li" key={j.when + j.what} delay={i * 120}>
            <span className="when">{j.when}</span>
            <div><strong>{j.what}</strong><p>{j.text}</p></div>
          </Reveal>
        ))}
      </ol>

      <Reveal as="h3" className="sub-title">{t.titles.skills}</Reveal>
      <div className="skills">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 100}>
            <h4>{s.group}</h4>
            <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
