"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { translate, type Locale } from "@/lib/i18n";

export default function ThemeToggle({ locale = "en" }: { locale?: Locale }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("godcusbo-theme");
    const next = saved === "dark";
    document.documentElement.classList.toggle("dark", next);
  }, []);

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("godcusbo-theme", next ? "dark" : "light");
    setDark(next);
  };

  return <button type="button" onClick={toggle} className="button-polish theme-toggle hidden md:inline-flex rounded-md border border-neutral-200 p-2 text-green-800" aria-label={translate(locale, dark ? "Use light theme" : "Use dark theme")}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>;
}
