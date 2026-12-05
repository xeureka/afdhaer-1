"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { translate, type Locale } from "@/lib/i18n";

export default function MobileMenu({ items, locale = "en" }: { items: readonly (readonly [string, string])[]; locale?: Locale }) {
  const pathname = usePathname();
  const prefix = pathname.startsWith("/am") ? "/am" : pathname.startsWith("/so") ? "/so" : "";
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKeyDown); };
  }, [open]);

  return <>
    <button type="button" className="button-polish xl:hidden rounded-full border border-neutral-200 p-2.5 text-green-800" aria-label={translate(locale, open ? "Close menu" : "Open menu")} aria-expanded={open} onClick={() => setOpen((value) => !value)}>{open ? <X size={18}/> : <Menu size={18}/>}</button>
    {open && <div className="fixed inset-0 z-[55] bg-white px-6 pb-8 pt-24" role="dialog" aria-modal="true" aria-label={translate(locale, "Main menu")}>
      <button ref={closeButton} type="button" onClick={() => setOpen(false)} className="button-polish absolute right-6 top-6 rounded-full border border-neutral-200 p-2.5 text-green-800" aria-label={translate(locale, "Close menu")}><X size={20}/></button>
      <nav className="grid gap-2" aria-label={translate(locale, "Mobile navigation")}>{items.map(([label, href]) => <Link key={href} href={`${prefix}${href}`} onClick={() => setOpen(false)} className="button-polish rounded-2xl border border-neutral-200 px-5 py-4 text-lg font-bold text-neutral-800">{label}</Link>)}</nav>
      <Link href={`${prefix}/quote`} onClick={() => setOpen(false)} className="button-polish mt-6 block rounded-full bg-green-800 px-6 py-3 text-center font-bold text-white">{translate(locale, "Request a quote")}</Link>
    </div>}
  </>;
}
