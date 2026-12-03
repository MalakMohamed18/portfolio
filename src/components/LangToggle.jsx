import { useLang } from "../i18n.jsx";

export default function LangToggle() {
  const { lang, setLang, t } = useLang();
  return (
    <button className="lang-toggle" onClick={() => setLang(lang === "en" ? "ar" : "en")}
      aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}>
      {t.toggles.lang}
    </button>
  );
}
