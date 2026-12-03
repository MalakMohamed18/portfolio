import { useLang } from "../i18n.jsx";
import { Counter } from "../motion.jsx";

// Four numbers that count up as they come into view.
export default function Stats() {
  const { t } = useLang();
  return (
    <section className="stats" aria-label="At a glance">
      {t.stats.map((s, i) => (
        <div className="stat" key={s.label} style={{ transitionDelay: `${i * 90}ms` }}>
          <Counter to={s.n} className="stat-n" />
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
