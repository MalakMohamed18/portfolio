import { useLang } from "../i18n.jsx";
import CodeCard from "./CodeCard.jsx";
import { SplitLine } from "../motion.jsx";

export default function Hero() {
  const { t: profile } = useLang();
  return (
    <header className="hero" id="top">
      <div className="hero-text">
        <p className="eyebrow fade-in" style={{ animationDelay: "100ms" }}>
          {profile.name} · {profile.role}
        </p>
        <h1>
          <span className="line" key={profile.line1}><SplitLine text={profile.line1} start={250} step={90} /></span>
          <span className="line accent" key={profile.line2}>
            <SplitLine text={profile.line2} start={700} step={90} />
            <svg className="scribble" viewBox="0 0 420 18" preserveAspectRatio="none" aria-hidden="true">
              <path d="M3 14 C 85 3, 165 17, 245 8 S 355 3, 417 13" />
            </svg>
          </span>
        </h1>
        <p className="intro fade-in" style={{ animationDelay: "1300ms" }}>{profile.intro}</p>
        <p className="hero-status fade-in" style={{ animationDelay: "1400ms" }}>
          <i aria-hidden="true" />{profile.status}
        </p>
        <div className="cta fade-in" style={{ animationDelay: "1500ms" }}>
          <a href="#work" className="btn">{profile.cta.work}</a>
          <a href="#contact" className="btn ghost">{profile.cta.hello}</a>
        </div>
      </div>
      <div className="codecard-wrap">
        <CodeCard />
      </div>
      <a href="#work" className="scroll-hint fade-in" style={{ animationDelay: "2000ms" }} aria-label="Scroll">
        <span />
      </a>
    </header>
  );
}
