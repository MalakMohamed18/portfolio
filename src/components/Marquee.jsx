import { useEffect, useRef } from "react";

const items = ["React", "Next.js", "TypeScript", "Node.js", "Express", "Laravel", "PostgreSQL", "MongoDB", "Socket.io", "JWT", "RSA", "Supabase", "React Native", "Tailwind"];

// The strip drifts on its own, and scrolling pushes it: down the page it runs
// faster, up the page it slides back the other way. One animation frame loop,
// no CSS keyframes, so the speed can follow the scroll.
export default function Marquee() {
  const track = useRef(null);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0;
    let raf = 0;
    const loop = () => {
      const vel = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--scroll-vel")) || 0;
      x -= 0.35 + vel * 4;
      const half = el.scrollWidth / 2;
      if (half > 0) {
        if (x <= -half) x += half;
        if (x > 0) x -= half;
      }
      el.style.transform = `translate3d(${x}px, 0, 0) skewX(${(-vel * 2.5).toFixed(2)}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="marquee" aria-hidden="true">
      <div className="track" ref={track}>
        {[...items, ...items].map((t, i) => <span key={i}>{t}<em>✦</em></span>)}
      </div>
    </div>
  );
}
