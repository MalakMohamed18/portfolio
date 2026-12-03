import { useEffect, useState } from "react";

// A small "editor window" in the hero. Lines appear one after another and the
// last line types itself out, then loops through a few phrases.
const lines = [
  ["const", " dev ", "=", " {"],
  ["  name:", ' "Malak Mohamed"', ","],
  ["  role:", ' "Full-Stack"', ","],
  ["  stack:", ' ["React", "Node", "SQL"]', ","],
  ["  secure:", " true", ","],
];
const phrases = ["shipping()", "learning()", "hireable: true"];

export default function CodeCard() {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0, j = 0, dir = 1, t;
    const tick = () => {
      const p = phrases[i];
      j += dir;
      setText(p.slice(0, j));
      if (dir === 1 && j === p.length) { dir = -1; t = setTimeout(tick, 1600); return; }
      if (dir === -1 && j === 0) { dir = 1; i = (i + 1) % phrases.length; }
      t = setTimeout(tick, dir === 1 ? 90 : 45);
    };
    t = setTimeout(tick, 2600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="codecard" aria-hidden="true">
      <div className="dots"><i /><i /><i /></div>
      <pre>
        {lines.map((l, n) => (
          <div className="cl" key={n} style={{ animationDelay: `${1400 + n * 280}ms` }}>
            <span className="k">{l[0]}</span><span className="v">{l[1]}</span><span className="p">{l[2]}</span>{l[3] && <span className="p">{l[3]}</span>}
          </div>
        ))}
        <div className="cl" style={{ animationDelay: "2800ms" }}>
          <span className="p">  </span><span className="k">{text}</span><b className="caret" />
        </div>
        <div className="cl" style={{ animationDelay: "3000ms" }}><span className="p">{"}"}</span></div>
      </pre>
    </div>
  );
}
