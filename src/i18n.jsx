import { createContext, useContext, useEffect, useState } from "react";
import { content } from "./data.js";

// English is the default. The choice is saved in localStorage; <html> gets
// lang and dir so Arabic flips to right-to-left automatically.
const Ctx = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("lang") || "en"; } catch (e) { return "en"; }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }, [lang]);
  return <Ctx.Provider value={{ lang, setLang, t: content[lang] }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
