import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GodcusboSite from "@/components/GodcusboSite";

const routes = ["/", "/about", "/products", "/products/edible-salt", "/products/industrial-salt", "/products/livestock-salt", "/production", "/centers", "/markets", "/export", "/invest", "/partnerships", "/leadership", "/governance", "/community", "/gallery", "/quote", "/contact"];

export function generateStaticParams() {
  return routes.flatMap((route) => [route, `/am${route === "/" ? "" : route}`]).map((route) => ({ slug: route.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const isAmharic = slug[0] === "am";
  const route = isAmharic ? slug.slice(1) : slug;
  const current = route.length ? `/${route.join("/")}` : "/";
  const titles: Record<string, string> = { "/": "GODCUSBO | High Quality Salt from Godusbo, Ethiopia", "/about": "About GODCUSBO | Our Story, Mission and Vision", "/products": "Salt Products | Edible, Industrial and Livestock", "/production": "Production, Capacity and Infrastructure | GODCUSBO", "/markets": "Market Opportunities | Ethiopia, Africa and International", "/export": "Export and Distribution | GODCUSBO", "/invest": "Invest with GODCUSBO", "/partnerships": "Business Partnerships | GODCUSBO", "/leadership": "Our Leadership Team | GODCUSBO", "/governance": "Governance and Transparency | GODCUSBO", "/community": "Community Impact | GODCUSBO", "/gallery": "Photos and Videos | GODCUSBO", "/quote": "Request a Quote | GODCUSBO", "/contact": "Contact GODCUSBO" };
  const title = titles[current] ?? "GODCUSBO | Salt from Godusbo, Ethiopia";
  const description = "Member-owned salt producer in Godusbo, Somali Region, Ethiopia. Iodized edible, industrial and livestock salt.";
  return { title: isAmharic ? `GODCUSBO | ${title.replace("GODCUSBO | ", "")}` : title, description, alternates: { canonical: current, languages: { en: current, am: `/am${current === "/" ? "" : current}` } }, openGraph: { title, description, type: "website" } };
}

export default async function RoutePage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const isAmharic = slug[0] === "am";
  const route = isAmharic ? slug.slice(1) : slug;
  const current = route.length ? `/${route.join("/")}` : "/";

  if (!routes.includes(current)) {
    notFound();
  }

  return <GodcusboSite path={route.length ? `/${route.join("/")}` : "/"} locale={isAmharic ? "am" : "en"} />;
}
