import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { translate, type Locale } from "@/lib/i18n";
import { contactConfig } from "@/data/contact-config";

export default function StickyActionBar({ excluded = false, locale = "en" }: { excluded?: boolean; locale?: Locale }) {
  if (excluded) return null;
  const prefix = locale === "am" ? "/am" : locale === "so" ? "/so" : "";
  const phoneHref = `tel:${contactConfig.primaryPhone.replace(/^0/, "+251")}`;
  return <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-px border-t border-neutral-200 bg-white p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] md:hidden">
    <a href={phoneHref} className="button-polish inline-flex items-center justify-center gap-1 rounded-full py-2 text-xs font-bold text-green-900"><Phone size={15}/> {translate(locale, "Call us")}</a>
    <a href={contactConfig.whatsapp} className="button-polish inline-flex items-center justify-center gap-1 rounded-full py-2 text-xs font-bold text-green-900"><MessageCircle size={15}/> {translate(locale, "WhatsApp")}</a>
    <Link href={`${prefix}/quote`} className="button-polish inline-flex items-center justify-center rounded-full bg-green-800 py-2 text-xs font-bold text-white">{translate(locale, "Request a quote")}</Link>
  </div>;
}
