import ScrollBar from "./components/ScrollBar.jsx";
import LangToggle from "./components/LangToggle.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Stats from "./components/Stats.jsx";
import Projects from "./components/Projects.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import { useMouseGlow } from "./hooks.js";
import { useLang } from "./i18n.jsx";
import { useMotionVars, useMagnetic, IntroCurtain, ChapterRail } from "./motion.jsx";

export default function App() {
  useMouseGlow();
  useMotionVars();
  useMagnetic();
  const { t, lang } = useLang();

  const chapters = [
    { id: "work", label: t.nav.work },
    { id: "about", label: t.nav.about },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <>
      <IntroCurtain />
      <ScrollBar />
      <div className="grain" aria-hidden="true" />
      <div className="glow" aria-hidden="true" />
      <div className="orb orb-a" aria-hidden="true" />
      <div className="orb orb-b" aria-hidden="true" />
      <nav className="nav">
        <a href="#top" className="logo">M.</a>
        <div>
          <a href="#work">{t.nav.work}</a>
          <a href="#about">{t.nav.about}</a>
          <a href="#contact">{t.nav.contact}</a>
          <LangToggle />
          <ThemeToggle />
        </div>
      </nav>
      <ChapterRail items={chapters} />
      <main key={lang}>
        <Hero />
        <Marquee />
        <Stats />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer>© {new Date().getFullYear()} {t.name}</footer>
    </>
  );
}
