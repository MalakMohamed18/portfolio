import { useEffect, useRef, useState } from "react";

// Everything in this file is hand-written: no animation library.
// The rule for all of it: if the visitor asked their system for less motion,
// nothing moves. Each piece checks that first.

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* 1. Scroll and pointer values published as CSS variables             */
/*    --scroll-y   how far down the page we are, in px                 */
/*    --scroll-vel how fast we are scrolling, -1 to 1                  */
/*    --pointer-x / --pointer-y  cursor position, -1 to 1 from centre  */
/* ------------------------------------------------------------------ */
export function useMotionVars() {
  useEffect(() => {
    if (reduced()) return;
    const root = document.documentElement;
    let last = window.scrollY;
    let vel = 0;
    let raf = 0;

    const tick = () => {
      const y = window.scrollY;
      vel = vel * 0.88 + (y - last) * 0.12;
      last = y;
      root.style.setProperty("--scroll-y", `${y}px`);
      root.style.setProperty("--scroll-vel", `${Math.max(-1, Math.min(1, vel / 45)).toFixed(3)}`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e) => {
      root.style.setProperty("--pointer-x", `${(e.clientX / window.innerWidth - 0.5) * 2}`.slice(0, 6));
      root.style.setProperty("--pointer-y", `${(e.clientY / window.innerHeight - 0.5) * 2}`.slice(0, 6));
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
}

/* ------------------------------------------------------------------ */
/* 1b. Buttons that lean towards the cursor                            */
/* ------------------------------------------------------------------ */
export function useMagnetic(selector = ".btn, .case-link, .links a") {
  useEffect(() => {
    if (reduced() || !window.matchMedia("(pointer: fine)").matches) return;
    const nodes = [...document.querySelectorAll(selector)];
    const cleanups = nodes.map((el) => {
      const move = (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        el.style.transform = `translate(${dx * 10}px, ${dy * 8}px)`;
      };
      const leave = () => { el.style.transform = ""; };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    });
    return () => cleanups.forEach((c) => c());
  }, [selector]);
}

/* ------------------------------------------------------------------ */
/* 2. Text that rises word by word, each word masked by its own box.   */
/* ------------------------------------------------------------------ */
export function SplitLine({ text, start = 0, step = 70, className = "" }) {
  if (reduced()) return <span className={className}>{text}</span>;
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span className="word" key={`${w}-${i}`}>
          <span style={{ animationDelay: `${start + i * step}ms` }}>{w}&nbsp;</span>
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* 3. A title that reveals itself the first time it scrolls into view. */
/* ------------------------------------------------------------------ */
export function MaskTitle({ text, as: Tag = "h2", className = "", num }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`section-title ${shown ? "is-shown" : ""} ${className}`}>
      {num && <span className="num">{num}</span>}
      <SplitLine text={text} step={60} />
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Numbers that count up when they come into view.                  */
/* ------------------------------------------------------------------ */
export function Counter({ to, className = "" }) {
  const ref = useRef(null);
  const [n, setN] = useState(reduced() ? to : 0);
  useEffect(() => {
    if (reduced()) { setN(to); return; }
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const run = (t) => {
        const p = Math.min(1, (t - start) / 1100);
        const eased = 1 - Math.pow(1 - p, 3);
        setN(Math.round(to * eased));
        if (p < 1) raf = requestAnimationFrame(run);
      };
      raf = requestAnimationFrame(run);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span className={className} ref={ref}>{n}</span>;
}

/* ------------------------------------------------------------------ */
/* 5. The opening curtain: her initials, a line drawing under them,    */
/*    then the whole thing lifts away. Plays once per visit.           */
/* ------------------------------------------------------------------ */
export function IntroCurtain() {
  const [gone, setGone] = useState(false);
  const [show, setShow] = useState(true);
  useEffect(() => {
    if (reduced()) { setShow(false); return; }
    try {
      if (sessionStorage.getItem("intro")) { setShow(false); return; }
      sessionStorage.setItem("intro", "1");
    } catch (e) {}
    const a = setTimeout(() => setGone(true), 1150);
    const b = setTimeout(() => setShow(false), 1900);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (!show) return null;
  return (
    <div className={`curtain ${gone ? "is-gone" : ""}`} aria-hidden="true">
      <span className="curtain-mark">M.</span>
      <svg viewBox="0 0 120 10" className="curtain-line">
        <path d="M2 6 C 30 2, 60 9, 118 4" />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. The chapter rail on the right: three dots that fill as you go.   */
/* ------------------------------------------------------------------ */
export function ChapterRail({ items }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav className="rail" aria-label="Sections">
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} className={active === i.id ? "is-active" : ""}>
          <i aria-hidden="true" />
          <span>{i.label}</span>
        </a>
      ))}
    </nav>
  );
}
