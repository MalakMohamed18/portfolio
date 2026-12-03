import { useState } from "react";
import { supabase } from "../supabase.js";
import { links } from "../data.js";
import { useLang } from "../i18n.jsx";
import Reveal from "./Reveal.jsx";
import { MaskTitle } from "../motion.jsx";

export default function Contact() {
  const { t } = useLang();
  const f_ = t.form;
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error | offline

  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!supabase) { setStatus("offline"); return; }
    setStatus("sending");
    const { error } = await supabase
      .from("messages")
      .insert({ name: f.get("name"), email: f.get("email"), body: f.get("body") });
    if (error) setStatus("error");
    else { setStatus("sent"); e.currentTarget.reset(); }
  }

  return (
    <section id="contact">
      <MaskTitle num="03" text={t.titles.contact} />
      <Reveal><p className="contact-intro">{t.contactIntro}</p></Reveal>
      <Reveal>
        <form onSubmit={submit} className="form">
          <input name="name" placeholder={f_.name} required />
          <input name="email" type="email" placeholder={f_.email} required />
          <textarea name="body" rows="4" placeholder={f_.body} required />
          <button className="btn" disabled={status === "sending"}>
            {status === "sending" ? f_.sending : f_.send}
          </button>
          <p className="form-status" role="status">
            {status === "sent" && f_.sent}
            {status === "error" && f_.error}
            {status === "offline" && f_.offline}
          </p>
        </form>
      </Reveal>
      <Reveal className="links">
        <a href={`mailto:${links.email}`}>{t.links.email}</a>
        <a href={links.github} target="_blank" rel="noreferrer">{t.links.github}</a>
        <a href={links.linkedin} target="_blank" rel="noreferrer">{t.links.linkedin}</a>
      </Reveal>
    </section>
  );
}
