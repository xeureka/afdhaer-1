import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GodcusboSite from "@/components/GodcusboSite";
import { localizedMetadata, type Locale } from "@/lib/i18n";

const routes = ["/", "/about", "/products", "/products/edible-salt", "/products/industrial-salt", "/products/livestock-salt", "/production", "/centers", "/markets", "/export", "/invest", "/partnerships", "/leadership", "/governance", "/community", "/gallery", "/quote", "/contact"];

export function generateStaticParams() {
  return routes.flatMap((route) => [route, `/am${route === "/" ? "" : route}`, `/so${route === "/" ? "" : route}`]).map((route) => ({ slug: route.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const localePrefix = slug[0] === "am" || slug[0] === "so" ? slug[0] : undefined;
  const route = localePrefix ? slug.slice(1) : slug;
  const current = route.length ? `/${route.join("/")}` : "/";
  const titles: Record<string, string> = { "/": "GODCUSBO | High Quality Salt from Godusbo, Ethiopia", "/about": "About GODCUSBO | Our Story, Mission and Vision", "/products": "Salt Products | Edible, Industrial and Livestock", "/production": "Production, Capacity and Infrastructure | GODCUSBO", "/markets": "Market Opportunities | Ethiopia, Africa and International", "/export": "Export and Distribution | GODCUSBO", "/invest": "Invest with GODCUSBO", "/partnerships": "Business Partnerships | GODCUSBO", "/leadership": "Our Leadership Team | GODCUSBO", "/governance": "Governance and Transparency | GODCUSBO", "/community": "Community Impact | GODCUSBO", "/gallery": "Photos and Videos | GODCUSBO", "/quote": "Request a Quote | GODCUSBO", "/contact": "Contact GODCUSBO" };
  const title = titles[current] ?? "GODCUSBO | Salt from Godusbo, Ethiopia";
  const description = "Member-owned salt producer in Godusbo, Somali Region, Ethiopia. Iodized edible, industrial and livestock salt.";
  const locale: Locale = localePrefix === "am" || localePrefix === "so" ? localePrefix : "en";
  const localized = localizedMetadata(locale, current);
  const finalTitle = localized?.title ?? (localePrefix ? `GODCUSBO | ${title.replace("GODCUSBO | ", "")}` : title);
  const finalDescription = localized?.description ?? description;
  return { title: finalTitle, description: finalDescription, alternates: { canonical: current, languages: { en: current, am: `/am${current === "/" ? "" : current}`, so: `/so${current === "/" ? "" : current}` } }, openGraph: { title: finalTitle, description: finalDescription, type: "website" } };
}

export default async function RoutePage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const locale: Locale = slug[0] === "am" || slug[0] === "so" ? slug[0] : "en";
  const route = locale !== "en" ? slug.slice(1) : slug;
  const current = route.length ? `/${route.join("/")}` : "/";

  if (!routes.includes(current)) {
    notFound();
  }

  return <GodcusboSite path={route.length ? `/${route.join("/")}` : "/"} locale={locale} />;
}
