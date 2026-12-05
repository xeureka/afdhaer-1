"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Music2,
  Phone,
} from "lucide-react";
import NetworkSlider from "@/components/NetworkSlider";
import StatCounter from "@/components/StatCounter";
import ImageSlider from "@/components/ImageSlider";
import GalleryGrid from "@/components/GalleryGrid";
import HeaderBehavior from "@/components/HeaderBehavior";
import MobileMenu from "@/components/MobileMenu";
import StickyActionBar from "@/components/StickyActionBar";
import ThemeToggle from "@/components/ThemeToggle";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import PageTransition from "@/components/motion/PageTransition";
import {
  rootAboutImages as godcusboAboutImages,
  rootCommunityImages,
  rootGalleryImages,
  rootGalleryImages as godcusboImages,
  rootHomeImages as godcusboHomeImages,
  rootProductImages as godcusboProductImages,
  rootProductionImages,
  rootProductionImages as godcusboWorksImages,
} from "@/lib/root-media";
import { useEffect, useState } from "react";
import { translate, type Locale } from "@/lib/i18n";
import { siteContent } from "../../content/site";

const phone = "0915332081";
const phoneHref = "tel:+251915332081";
const secondPhone = "+251 93 500 0008";
const whatsapp = "https://wa.me/251915332081";
const email = "afdherswalaalaha@gmail.com";
const facebook = "https://web.facebook.com/profile.php?id=61596851503709";
const nav = [
  ["About", "/about"],
  ["Products", "/products"],
  ["Production", "/production"],
  ["Markets", "/markets"],
  ["Invest", "/invest"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
] as const;
const branches = [
  "Godusbo",
  "Jigjiga",
  "Godey",
  "Harar",
  "Dire Dawa",
  "Negele Borana",
  "Adama",
  "Addis Ababa",
  "Bale Robe",
  "Gindhir",
];
const officeContacts = siteContent.officeContacts;
function tr(value: string, locale: Locale) {
  return translate(locale, value);
}
function localePrefix(locale: Locale) {
  return locale === "am" ? "/am" : locale === "so" ? "/so" : "";
}
function ContactLinks({ locale = "en" }: { locale?: Locale }) {
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-4 text-sm font-semibold text-green-900 dark:text-green-300">
        <a
          className="inline-flex items-center gap-2"
          href={phoneHref}
        >
          <Phone size={16} />
          {phone}
        </a>
        <a className="inline-flex items-center gap-2" href={`mailto:${email}`}>
          <Mail size={16} />
          {email}
        </a>
      </div>
      <SocialLinks locale={locale} />
    </div>
  );
}
function BackgroundSlider({
  images,
}: {
  images: (StaticImageData | string)[];
}) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setIndex((value) => (value + 1) % images.length),
      5200,
    );
    return () => window.clearInterval(timer);
  }, [images.length]);
  const image = images[index];
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <Image
        src={typeof image === "string" ? `/godcusbo/gallery/${image}` : image}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-green-900/55" />
    </div>
  );
}
function ReturnToTop({ locale = "en" }: { locale?: Locale }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-green-800 bg-white text-green-900 transition-colors hover:bg-green-800 hover:text-white dark:border-green-400 dark:bg-neutral-950 dark:text-green-300"
      aria-label={tr("Return to top", locale)}
    >
      <ArrowUp size={18} />
    </button>
  );
}
function SocialLinks({ locale = "en" }: { locale?: Locale }) {
  return (
    <div className="flex flex-wrap gap-4" aria-label={tr("Contact and social links", locale)}>
      <a href={phoneHref} aria-label={`Call ${phone}`}>
        <Phone size={19} />
      </a>
      <a href={whatsapp} target="_blank" rel="noreferrer" aria-label={tr("WhatsApp", locale)}>
        <MessageCircle size={19} />
      </a>
      <a href={`mailto:${email}`} aria-label={tr("Email", locale)}>
        <Mail size={19} />
      </a>
      <a href={facebook} target="_blank" rel="noreferrer" aria-label={tr("Facebook", locale)}>
        <Facebook size={19} />
      </a>
      <span
        title={tr("TikTok link not supplied by the cooperative", locale)}
        aria-label={tr("TikTok link not configured", locale)}
      >
        <Music2 size={19} />
      </span>
    </div>
  );
}

function Header({ locale, currentPath }: { locale: Locale; currentPath: string }) {
  const path = localePrefix(locale);
  const items = nav.map(([label, href]) => [tr(label, locale), href] as const);
  const localizedPath = (target: Locale) => `${localePrefix(target)}${currentPath === "/" ? "" : currentPath}` || "/";
  return (
    <header
      data-site-header
      className="site-header fixed inset-x-0 top-0 z-50 border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-3">
        <Link href={path || "/"} className="flex shrink-0 items-center gap-3">
          <Image
            src="/godcusbo/logo.png"
            width={44}
            height={44}
            alt={tr("GODCUSBO logo", locale)}
            priority
          />
          <span className="hidden font-extrabold tracking-tight text-neutral-900 dark:text-white sm:block">
            Afdher
          </span>
        </Link>
        <nav className="hidden items-center gap-1 xl:flex">
          {items.map(([label, href]) => (
            <Link
              key={href}
              href={`${path}${href}`}
              className="rounded-md px-3 py-2 text-sm font-semibold text-neutral-700 transition-colors hover:bg-green-50 hover:text-green-900 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-green-300"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={phoneHref}
            aria-label={`Call ${phone}`}
            className="button-polish hidden rounded-md border border-neutral-200 p-2.5 text-green-800 md:inline-flex dark:border-neutral-700 dark:text-green-300"
          >
            <Phone size={18} />
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label={tr("WhatsApp", locale)}
            className="button-polish rounded-md border border-green-200 p-2.5 text-green-800 dark:border-green-800 dark:text-green-300"
          >
            <MessageCircle size={18} />
          </a>
          <a
            href={facebook}
            target="_blank"
            rel="noreferrer"
            aria-label={tr("Facebook", locale)}
            className="button-polish rounded-md border border-green-200 p-2.5 text-green-800 dark:border-green-800 dark:text-green-300"
          >
            <Facebook size={18} />
          </a>
          <div
            className="inline-flex items-center rounded-md border border-neutral-200 p-0.5 text-xs font-bold dark:border-neutral-700"
            aria-label={tr("Language", locale)}
          >
            {([["en", "EN"], ["am", "አማ"], ["so", "SOM"]] as const).map(([code, label]) => (
              <Link
                key={code}
                href={localizedPath(code)}
                aria-current={locale === code ? "true" : undefined}
                className={`rounded px-2 py-1 transition-colors ${locale === code ? "bg-green-800 text-white" : "text-neutral-600 hover:text-green-800 dark:text-neutral-300 dark:hover:text-green-300"}`}
              >
                {label}
              </Link>
            ))}
          </div>
          <ThemeToggle locale={locale} />
          <Link
            href={`${path}/quote`}
            className="button-polish hidden rounded-md bg-green-800 px-5 py-2.5 text-sm font-bold text-white hover:bg-green-900 sm:inline-flex"
          >
            {tr("Request a quote", locale)}
          </Link>
          <MobileMenu items={items} locale={locale} />
        </div>
      </div>
    </header>
  );
}

function Footer({ locale }: { locale: Locale }) {
  const path = localePrefix(locale);
  return (
    <footer className="border-t border-neutral-200 bg-neutral-950 px-6 py-16 text-white dark:border-neutral-800">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Image
            src="/godcusbo/logo.png"
            width={64}
            height={64}
            alt={tr("GODCUSBO logo", locale)}
          />
          <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-400">
            {tr("GODCUSBO is a member-owned salt production and trading cooperative from Godusbo, Somali Region, Ethiopia.", locale)}
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold text-green-300">{tr("Explore", locale)}</h2>
          <div className="grid gap-3 text-sm text-neutral-400">
            {nav.slice(0, 5).map(([label, href]) => (
              <Link
                key={href}
                href={`${path}${href}`}
                className="hover:text-white"
              >
                {tr(label, locale)}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold text-green-300">{tr("Products", locale)}</h2>
          <div className="grid gap-3 text-sm text-neutral-400">
            <Link href={`${path}/products/edible-salt`}>
              {tr("Iodized edible salt", locale)}
            </Link>
            <Link href={`${path}/products/industrial-salt`}>
              {tr("Industrial salt", locale)}
            </Link>
            <Link href={`${path}/products/livestock-salt`}>{tr("Livestock salt", locale)}</Link>
            <Link href={`${path}/export`}>{tr("Export and distribution", locale)}</Link>
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold text-green-300">{tr("Contact", locale)}</h2>
          <ContactLinks locale={locale} />
          <p className="mt-5 text-sm leading-7 text-neutral-400">
            {secondPhone}
            <br />
            Godusbo town, Hargele District, Afdher Zone, Somali Region, Ethiopia
          </p>
          <div className="mt-5 flex gap-4">
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label={tr("WhatsApp", locale)}
            >
              <MessageCircle />
            </a>
            <a
              href={facebook}
              target="_blank"
              rel="noreferrer"
              aria-label={tr("Facebook", locale)}
            >
              <Facebook />
            </a>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-xs text-neutral-500">
        (c) 2026 Afdher Walaalaha Salt Production and General Trading
        Cooperative. All rights reserved.
      </p>
    </footer>
  );
}

function Hero({ locale }: { locale: Locale }) {
  const path = localePrefix(locale);
  return (
    <section className="border-b border-neutral-200 bg-[#f8fafc] px-6 pb-16 pt-36 dark:border-neutral-800 dark:bg-neutral-950 md:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-green-700 dark:text-green-300">
            <MapPin size={14} />
            {tr("Godusbo · Somali Region · Ethiopia", locale)}
          </p>
          <h1 className="max-w-2xl text-5xl font-extrabold leading-[0.98] tracking-[-0.04em] text-neutral-950 dark:text-white md:text-7xl">
            {locale === "am" ? (
              "ጥራት ያለው ጨው ለጤናማ ሕይወት"
            ) : locale === "so" ? (
              <>
                Cusbo ka timid <span className="text-green-800 dark:text-green-400">Godusbo.</span>
                <br />
                Loogu talagalay suuqyo ballaaran.
              </>
            ) : (
              <>
                Salt from{" "}
                <span className="text-green-800 dark:text-green-400">
                  Godusbo.
                </span>
                <br />
                Built for wider markets.
              </>
            )}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-neutral-600 dark:text-neutral-300">
            {locale === "am"
              ? "GODCUSBO ከጎዱስቦ የሚመጣ ጨው አምራችና ንግድ የህ/ስ/ማህበር ነው።"
              : tr("GODCUSBO produces iodized edible salt, industrial salt and livestock salt from the natural reserve at Godusbo, Ethiopia.", locale)}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`${path}/quote`}
              className="button-polish rounded-md bg-green-800 px-6 py-3 font-bold text-white hover:bg-green-900"
            >
              {tr("Request a quote", locale)}
            </Link>
            <Link
              href={`${path}/products`}
              className="button-polish inline-flex items-center gap-2 rounded-md border border-green-800 px-6 py-3 font-bold text-green-900 hover:bg-green-50 dark:text-green-300 dark:hover:bg-neutral-900"
            >
              {tr("Explore products", locale)}
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="mt-10 border-t border-neutral-200 pt-5 dark:border-neutral-800">
            <ContactLinks locale={locale} />
          </div>
        </div>
        <div className="min-w-0">
          <ImageReveal>
            <ImageSlider
              images={godcusboHomeImages}
              alt={tr("GODCUSBO salt production and people", locale)}
              compact
              locale={locale}
            />
          </ImageReveal>
        </div>
      </div>
    </section>
  );
}
function Section({
  eyebrow,
  title,
  children,
  dark = false,
  backgroundImages,
  locale = "en",
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  dark?: boolean;
  backgroundImages?: StaticImageData[];
  locale?: Locale;
}) {
  return (
    <Reveal>
      <section
      data-editorial-section
      className={`${dark ? "relative overflow-hidden bg-green-950 text-white" : "bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white"} border-b border-neutral-200 px-6 py-20 dark:border-neutral-800 md:py-28`}
    >
      {dark && (
        <BackgroundSlider images={backgroundImages ?? godcusboWorksImages} />
      )}
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          {eyebrow && (
            <p
              className={`${dark ? "text-green-300" : "text-green-700 dark:text-green-300"} mb-4 text-xs font-bold uppercase tracking-[0.2em]`}
            >
              {tr(eyebrow, locale)}
            </p>
          )}
          <h2 className="text-4xl font-extrabold leading-tight tracking-[-0.03em] md:text-6xl">
            {tr(title, locale)}
          </h2>
        </div>
        {children}
      </div>
      </section>
    </Reveal>
  );
}
function Products({ prefix = "", locale = "en" }: { prefix?: string; locale?: Locale }) {
  const products: [string, string, string, StaticImageData][] = [
    [
      "Iodized edible salt",
      "Edible salt must be iodized in accordance with Ethiopian Standard CES 70:2017. Iodine content must meet the specified limits at production, and packaging must clearly display the required labeling information.",
      "/products/edible-salt",
      godcusboProductImages[0],
    ],
    [
      "Industrial salt",
      "For manufacturers and processing industries. Specifications available on request.",
      "/products/industrial-salt",
      godcusboProductImages[1] ?? godcusboProductImages[0],
    ],
    [
      "Livestock salt",
      "For herders, farms and feed suppliers. Packaging and guidance available on request.",
      "/products/livestock-salt",
      godcusboProductImages[2] ?? godcusboProductImages[0],
    ],
  ];
  return (
    <div className="grid gap-10 lg:grid-cols-3">
      {products.map(([name, description, href, image]: [string, string, string, StaticImageData]) => (
        <article
          key={href}
          className="border-t-2 border-green-800 pt-5 dark:border-green-400"
        >
          <div className="relative mb-6 aspect-[4/3] overflow-hidden bg-green-50 dark:bg-neutral-900">
            <Image
              src={image}
              alt={name}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
          <h3 className="text-2xl font-bold">{tr(name, locale)}</h3>
          <p className="mt-3 leading-7 text-neutral-600 dark:text-neutral-300">
            {tr(description, locale)}
          </p>
          <Link
            href={`${prefix}${href}`}
            className="mt-6 inline-flex items-center gap-2 font-bold text-green-800 dark:text-green-300"
          >
            {tr("View product", locale)} <ArrowUpRight size={17} />
          </Link>
        </article>
      ))}
    </div>
  );
}
function InquiryActions({ locale = "en" }: { locale?: Locale }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={`mailto:${email}?subject=GODCUSBO%20business%20inquiry`}
        className="button-polish rounded-md bg-green-800 px-5 py-3 font-bold text-white hover:bg-green-900"
      >
        {tr("Open email", locale)}
      </a>
      <a
        href={`${whatsapp}?text=Hello%20GODCUSBO%2C%20I%20would%20like%20to%20discuss%20a%20business%20inquiry.`}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-action button-polish inline-flex items-center gap-2 rounded-md border border-green-800 px-5 py-3 font-bold text-green-900 dark:text-green-300"
      >
        <MessageCircle size={17} /> {tr("Continue on WhatsApp", locale)}
      </a>
    </div>
  );
}

function Home({ locale }: { locale: Locale }) {
  const prefix = localePrefix(locale);
  return (
    <>
      <Hero locale={locale} />
      <NetworkSlider locale={locale} />
      <Section
        locale={locale}
        eyebrow="The cooperative"
        title="Salt production rooted in Godusbo"
      >
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="max-w-2xl text-xl leading-9 text-neutral-700 dark:text-neutral-300">
              {tr("GODCUSBO is the trading name of Afdher Walaalaha Salt Production and General Trading Limited Liability Cooperative. Established in 2005 E.C., we turn a natural salt reserve into purified, packed and iodized salt for homes, industry and livestock.", locale)}
            </p>
            <Link
              href={`${prefix}/about`}
              className="mt-8 inline-flex items-center gap-2 font-bold text-green-800 dark:text-green-300"
            >
              {tr("Read about the cooperative", locale)} <ArrowUpRight size={17} />
            </Link>
          </div>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-7 border-l border-green-800 pl-6 dark:border-green-400">
            <div>
              <dt className="text-sm text-neutral-500">{tr("Established", locale)}</dt>
              <dd className="mt-1 text-xl font-bold">2005 E.C.</dd>
            </div>
            <div>
              <dt className="text-sm text-neutral-500">{tr("Members", locale)}</dt>
              <dd className="mt-1 text-xl font-bold">4,295</dd>
            </div>
            <div>
              <dt className="text-sm text-neutral-500">{tr("Branch offices", locale)}</dt>
              <dd className="mt-1 text-xl font-bold">3</dd>
            </div>
            <div>
              <dt className="text-sm text-neutral-500">{tr("Head office", locale)}</dt>
              <dd className="mt-1 text-xl font-bold">Godusbo</dd>
            </div>
          </dl>
        </div>
        <div className="mt-10 overflow-x-auto border-y border-neutral-200 dark:border-neutral-800">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <caption className="sr-only">{tr("Office contacts", locale)}</caption>
            <thead className="border-b border-neutral-200 text-xs uppercase tracking-[0.08em] text-neutral-500 dark:border-neutral-800">
              <tr>
                <th className="px-4 py-3 font-semibold">{tr("Office", locale)}</th>
                <th className="px-4 py-3 font-semibold">{tr("Contact number", locale)}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
              {officeContacts.map(({ office, phone: officePhone }) => (
                <tr key={office}>
                  <th scope="row" className="px-4 py-4 font-semibold text-neutral-900 dark:text-white">
                    {office}
                  </th>
                  <td className="px-4 py-4">
                    <a
                      className="select-text text-green-800 underline-offset-4 hover:underline dark:text-green-300"
                      href={`tel:${officePhone.replace(/^0/, "+251")}`}
                    >
                      {officePhone}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section
        locale={locale}
        eyebrow="Our products"
        title="Salt for households, industry and livestock"
      >
          <Products prefix={prefix} locale={locale} />
      </Section>
      <Section
        locale={locale}
        eyebrow="From reserve to customer"
        title="A clear production story"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <ImageReveal>
            <ImageSlider
              images={rootProductionImages}
              alt={tr("GODCUSBO production and work", locale)}
              compact
              locale={locale}
            />
          </ImageReveal>
          <ol className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
            {[
              [
                "01",
                "The reserve",
                "Natural salt at Godusbo, our home and head office.",
              ],
              ["02", "Purification", "Salt is purified before packing."],
              ["03", "Iodization", "Edible salt is iodized to 20–40 mg/kg."],
              [
                "04",
                "Packing and delivery",
                "Packs are prepared in practical quantities and delivered through our network.",
              ],
            ].map(([number, title, copy]) => (
              <li key={number} className="grid grid-cols-[48px_1fr] gap-4 py-5">
                <span className="font-mono text-sm text-green-800 dark:text-green-300">
                  {number}
                </span>
                <div>
                <h3 className="text-xl font-bold">{tr(title, locale)}</h3>
                  <p className="mt-2 text-neutral-600 dark:text-neutral-300">
                    {tr(copy, locale)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>
      <section className="border-b border-neutral-200 bg-green-100 px-6 py-14 dark:border-neutral-800 dark:bg-green-950">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-5">
          <StatCounter value={4295} label={tr("Members", locale)} />
          <StatCounter value={315} label={tr("Permanent staff", locale)} />
          <StatCounter value={750} label={tr("Seasonal workers", locale)} />
          <StatCounter value={15000} label={tr("Families benefiting", locale)} />
          <div className="border-l border-green-800 pl-5 dark:border-green-400">
            <div className="text-2xl font-extrabold text-green-950 dark:text-white">
              CES 70:2017
            </div>
            <p className="mt-2 text-sm text-green-900 dark:text-green-200">
              {tr("Standard printed on packs", locale)}
            </p>
          </div>
        </div>
      </section>
      <Section
        locale={locale}
        eyebrow="Markets"
        title="A domestic network with wider ambitions"
      >
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <p className="max-w-xl text-xl leading-9 text-neutral-700 dark:text-neutral-300">
            {tr("We serve customers through our head office and branch network across Ethiopia. Expansion across Africa and international markets is a long-term goal as capacity, partnerships and logistics grow.", locale)}
          </p>
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-neutral-200 pt-5 text-lg font-semibold dark:border-neutral-800">
            {branches.map((branch) => (
              <span key={branch}>{branch}</span>
            ))}
          </div>
        </div>
      </Section>
      <Section
        locale={locale}
        dark
        eyebrow="Business inquiries"
        title="Tell us what your business needs"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-2xl text-xl leading-9 text-green-50">
            {tr("Buy salt, discuss distribution, explore investment or talk with us about a partnership. Our team can continue the conversation by email or WhatsApp.", locale)}
          </p>
          <InquiryActions locale={locale} />
        </div>
      </Section>
      <Section
        locale={locale}
        eyebrow="Community"
        title="Growing with the communities around us"
      >
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <ImageReveal>
            <ImageSlider
              images={rootCommunityImages}
              alt={tr("GODCUSBO community and people", locale)}
              compact
              locale={locale}
            />
          </ImageReveal>
          <div>
            <p className="text-xl leading-9 text-neutral-700 dark:text-neutral-300">
              {tr("GODCUSBO has supported a bridge, additional classrooms, clean drinking water, dry-season water access and families in need.", locale)}
            </p>
            <Link
              href={`${prefix}/community`}
              className="mt-8 inline-flex items-center gap-2 font-bold text-green-800 dark:text-green-300"
            >
              {tr("Community impact", locale)} <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </Section>
      <Section locale={locale} title="GODCUSBO in pictures">
        <div className="flex items-end justify-between gap-5">
          <p className="max-w-xl text-lg text-neutral-600 dark:text-neutral-300">
            {tr("Our reserve, people, products and work.", locale)}
          </p>
          <Link
            href={`${prefix}/gallery`}
            className="font-bold text-green-800 dark:text-green-300"
          >
            {tr("View gallery", locale)} <ArrowUpRight className="inline" size={17} />
          </Link>
        </div>
        <div className="mt-10">
          <GalleryGrid images={rootGalleryImages.slice(0, 12)} locale={locale} />
        </div>
      </Section>
    </>
  );
}

const pageData: Record<
  string,
  { title: string; intro: string; sections: [string, string][] }
> = {
  "/about": {
    title: "About GODCUSBO",
    intro:
      "A member-owned salt production and trading cooperative from Godusbo in Ethiopia's Somali Region.",
    sections: [
      [
        "Our story",
        "Small salt-producing and marketing cooperatives around Godusbo joined together in 2005 E.C. to improve production, create jobs and share benefits with members.",
      ],
      [
        "Our mission",
        "We produce reliable food salt, market domestically and internationally, create opportunities, develop production methods, build trust and pursue sustainable salt production.",
      ],
      [
        "Our vision",
        "To become a leading salt production and trading company in Ethiopia, and to expand across Africa and international markets.",
      ],
    ],
  },
  "/production": {
    title: "Production, capacity and infrastructure",
    intro:
      "Everything starts at the Godusbo reserve and ends in a clean, labelled pack.",
    sections: [
      [
        "The process",
        "Extraction, purification, iodization for edible salt, packaging and delivery through our branch network.",
      ],
      [
        "Quality information",
        "Edible salt must be iodized in accordance with Ethiopian Standard CES 70:2017. Iodine content must meet the specified limits: 20–40 mg/kg for iodized common salt at production, and 30–40 mg/kg for table salt at production. Packaging must clearly display the production date, expiry date, batch number, iodine content, and other required labeling information.",
      ],
      [
        "Built to grow",
        "We continue developing machines, equipment and techniques so we can produce more salt at higher purity. Capacity and equipment details are available on request.",
      ],
    ],
  },
  "/markets": {
    title: "Market opportunities",
    intro:
      "Salt is a daily necessity for homes, industry and livestock, and our ambition is to serve all three in more places.",
    sections: [
      [
        "Ethiopia",
        "Our home market. The branch network helps us reach customers in different parts of the country.",
      ],
      [
        "Africa",
        "Our long-term plan is to expand across Africa as capacity, partnerships and logistics grow.",
      ],
      [
        "International",
        "We welcome industrial buyers, importers and distributors who need a reliable source of pure salt.",
      ],
    ],
  },
  "/export": {
    title: "Export and distribution",
    intro:
      "International buyers, distributors and importers are welcome to tell us what they need.",
    sections: [
      [
        "What we supply",
        "Retail packs, bulk bags and other quantities on request.",
      ],
      [
        "How it works",
        "Send an inquiry, receive a quote, confirm your order, then we pack and prepare it for transport.",
      ],
      [
        "Information available on request",
        "Export documentation, minimum orders, ports, routes and Incoterms require confirmation from the cooperative.",
      ],
    ],
  },
  "/invest": {
    title: "Investment opportunities",
    intro:
      "Invest in the future of GODCUSBO salt production. We welcome investors, development partners and international companies interested in sustainable growth in Afdher Zone, Somali Region, Ethiopia.",
    sections: [
      [
        "Salt production expansion",
        "We are seeking investment to increase salt production capacity, improve efficiency and introduce modern technologies.",
      ],
      [
        "Water supply and solar infrastructure",
        "Investment can support solar-powered water pumping systems, water canals, protected pipelines and reliable water access for salt production communities.",
      ],
      [
        "Modern salt processing factory",
        "We welcome investors interested in a modern factory for washing, refining, iodization, packaging and quality control.",
      ],
      [
        "Transportation and logistics",
        "Investment opportunities include heavy-duty salt transport trucks, improved road infrastructure and modern logistics and distribution systems.",
      ],
      [
        "Partnership opportunities",
        "GODCUSBO is open to public-private partnerships, joint investment agreements, equipment financing, technical cooperation and development partnerships.",
      ],
      [
        "Why invest in GODCUSBO",
        "A natural salt reserve, opportunities to serve domestic and regional markets, potential employment creation and long-term business partnerships.",
      ],
      [
        "Who we welcome",
        "Investors, international companies, financial institutions and development organizations interested in working with GODCUSBO.",
      ],
    ],
  },
  "/partnerships": {
    title: "Business partnerships",
    intro:
      "We welcome companies interested in cooperation, distribution, technology and joint ventures.",
    sections: [
      ["Distribution", "Bring GODCUSBO salt to your customers."],
      [
        "Technology",
        "Help us modernize production, purification, packing and logistics.",
      ],
      [
        "Joint ventures and buyers",
        "Build new products and markets together, or source salt for industrial and retail use.",
      ],
    ],
  },
  "/governance": {
    title: "Governance and transparency",
    intro:
      "GODCUSBO belongs to its members. Here is how the cooperative stays accountable.",
    sections: [
      [
        "General assembly every six months",
        "Assemblies review income and expenditure, profits and losses, performance, member benefits and management accountability.",
      ],
      [
        "Leadership elections every three years",
        "Shareholders elect their leaders democratically for a three-year term.",
      ],
      [
        "Member participation",
        "Shareholders follow activities, review reports and take part in important decisions. Reports are published after each assembly when available.",
      ],
    ],
  },
  "/community": {
    title: "Community impact",
    intro: "A cooperative is only as strong as its community.",
    sections: [
      [
        "Public services",
        "A bridge, five extra classrooms, clean drinking water, dry-season water access and financial support for families in need.",
      ],
      [
        "Jobs and livelihoods",
        "315 permanent professionals and 750 seasonal workers, with about 15,000 families benefiting indirectly. These figures require client confirmation where noted in the content record.",
      ],
      [
        "More to document",
        "Additional photographs and supporting project information will be added when supplied by the cooperative.",
      ],
    ],
  },
  "/leadership": {
    title: "Our leadership team",
    intro:
      "The people who guide GODCUSBO, represent its members and serve its customers.",
    sections: [
      [
        "Siyad Bashir Muhumed",
        "General Representative, Jigjiga Office. He leads customer relations, market opportunities, orders, transportation and business partnerships.",
      ],
      [
        "Committee structure",
        "Steering/Meeting Committee, Accounting Committee, Auditing and Follow-up Committee, and Cooperative Board. Committee sizes and names require confirmation.",
      ],
      [
        "Leadership archive",
        "Additional names, portraits, bios and approved contact details will be published after confirmation.",
      ],
    ],
  },
  "/centers": {
    title: "Centers and branches",
    intro:
      "One production center and a network of branch and agency offices bring our salt to customers.",
    sections: branches.map((branch) => [
      branch,
      branch === "Godusbo"
        ? "Head office and production center in Hargele District, Afdher Zone, Somali Region."
        : "Facilitates delivery of our salt to customers. Address and phone details are available on request.",
    ]),
  },
};

function ContactForm({ quote = false, locale = "en" }: { quote?: boolean; locale?: Locale }) {
  const field =
    "mt-2 w-full rounded-md border border-neutral-300 bg-white px-4 py-3 outline-none focus:border-green-800 focus:ring-2 focus:ring-green-800/20 dark:border-neutral-700 dark:bg-neutral-900";
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="border-t-2 border-green-800 pt-6 dark:border-green-400"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label>
          {tr(quote ? "Product" : "I am interested in", locale)}
          <select className={field}>
            <option>{tr(quote ? "Edible salt" : "Buying salt", locale)}</option>
            <option>{tr("Industrial salt", locale)}</option>
            <option>{tr("Livestock salt", locale)}</option>
            <option>{tr("Distribution or import", locale)}</option>
            <option>{tr("Investment", locale)}</option>
            <option>{tr("Partnership", locale)}</option>
          </select>
        </label>
        <label>
          {tr("Full name", locale)}
          <input className={field} required />
        </label>
        <label>
          {tr("Company or organization", locale)}
          <input className={field} />
        </label>
        <label>
          {tr("Country", locale)}
          <input className={field} required />
        </label>
        <label>
          {tr("Email", locale)}
          <input className={field} type="email" required />
        </label>
        <label>
          {tr("Phone or WhatsApp", locale)}
          <input className={field} />
        </label>
      </div>
      <label className="mt-5 block">
        {quote
          ? tr("Quantity, packaging and delivery details", locale)
          : tr("Tell us about your inquiry", locale)}
        <textarea className={`${field} min-h-36`} required />
      </label>
      <div className="mt-6">
        <InquiryActions locale={locale} />
      </div>
    </form>
  );
}

function Inner({ path, locale }: { path: string; locale: Locale }) {
  const prefix = localePrefix(locale);
  if (path === "/products")
    return (
      <>
        <Section locale={locale} eyebrow="Products" title="Our salt products">
          <p className="mb-12 max-w-2xl text-xl leading-9 text-neutral-700 dark:text-neutral-300">
            Edible, industrial and livestock salt from the Godusbo reserve,
            purified and packed in the quantities you need.
          </p>
          <Products prefix={prefix} locale={locale} />
        </Section>
        <Section locale={locale} title="Product inquiry">
          <ContactForm quote locale={locale} />
        </Section>
      </>
    );
  if (path.startsWith("/products/")) {
    const product = path.includes("edible")
      ? [
          "GODCUSBO iodized edible salt",
          "Edible salt must be iodized in accordance with Ethiopian Standard CES 70:2017. Iodine content must meet the specified limits at production, and packaging must clearly display the required labeling information.",
          [
            "500 g retail jar",
            "50 kg bag",
            "Edible salt must be iodized in accordance with Ethiopian Standard CES 70:2017.",
            "Iodine content must meet the specified limits: 20–40 mg/kg for iodized common salt at production, and 30–40 mg/kg for table salt at production.",
            "Packaging must clearly display the production date, expiry date, batch number, iodine content, and other required labeling information.",
            "Current batch produced June 2025, expires June 2028",
          ],
        ]
      : path.includes("industrial")
        ? [
            "Industrial salt",
            "Salt for manufacturers and processing industries. Specifications, grades, packaging and delivery are available on request.",
            [
              "Manufacturing and processing",
              "Bulk quantities on request",
              "Specifications available on request",
            ],
          ]
        : [
            "Livestock salt",
            "Salt for herders, farms and feed suppliers, packed in practical quantities.",
            [
              "Practical quantities",
              "Packaging available on request",
              "Guidance available on request",
            ],
          ];
    return (
      <>
        <Section locale={locale} eyebrow="Product information" title={product[0] as string}>
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="text-xl leading-9 text-neutral-700 dark:text-neutral-300">
                {tr(product[1] as string, locale)}
              </p>
              <Link
                href={`${prefix}/quote`}
                className="mt-8 inline-flex rounded-md bg-green-800 px-6 py-3 font-bold text-white"
              >
                {tr("Request a quote", locale)}
              </Link>
            </div>
            <ul className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
              {(product[2] as string[]).map((item, index) => (
                <li className="flex gap-3 py-4" key={`${item}-${index}`}>
                  <Check
                    className="mt-1 shrink-0 text-green-800 dark:text-green-300"
                    size={18}
                  />
                  {tr(item, locale)}
                </li>
              ))}
            </ul>
          </div>
        </Section>
        <Section locale={locale} title="Product photographs">
          <ImageSlider
            images={godcusboProductImages}
            alt={tr("GODCUSBO salt product", locale)}
            compact
            locale={locale}
          />
        </Section>
        <Section locale={locale} title="Tell us what you need">
          <ContactForm quote locale={locale} />
        </Section>
      </>
    );
  }
  if (path === "/gallery")
    return (
      <Section locale={locale} title="Photos and videos">
        <p className="mb-10 max-w-2xl text-xl leading-9 text-neutral-700 dark:text-neutral-300">
          {tr("Our reserve, our people, our salt.", locale)}
        </p>
        <GalleryGrid images={godcusboImages} locale={locale} />
      </Section>
    );
  if (path === "/quote" || path === "/contact")
    return (
      <Section locale={locale} title={path === "/quote" ? "Request a quote" : "Contact us"}>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.7fr]">
          <ContactForm quote={path === "/quote"} locale={locale} />
          <div className="border-t-2 border-green-800 pt-6 dark:border-green-400">
            <h3 className="text-2xl font-bold">GODCUSBO</h3>
            <p className="mt-5 leading-8 text-neutral-700 dark:text-neutral-300">
              {tr("Investors, buyers, distributors, importers, members and partners can contact our team directly.", locale)}
            </p>
            <div className="mt-6 grid gap-4">
              <a
                href={phoneHref}
                className="flex items-center gap-3 font-semibold"
              >
                <Phone className="text-green-800" size={18} />
                {phone}
              </a>
              <a
                href={`tel:${secondPhone.replaceAll(" ", "")}`}
                className="flex items-center gap-3 font-semibold"
              >
                <Phone className="text-green-800" size={18} />
                {secondPhone}
              </a>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 font-semibold"
              >
                <Mail className="text-green-800" size={18} />
                {email}
              </a>
              <a
                href={facebook}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 font-semibold"
              >
                <Facebook className="text-green-800" size={18} />
                Afdher Salt Production
              </a>
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 font-semibold"
              >
                <MessageCircle className="text-green-800" size={18} />
                {tr("WhatsApp", locale)}
              </a>
            </div>
            <p className="mt-6 leading-8 text-neutral-700 dark:text-neutral-300">
              Godusbo town, Hargele District, Afdher Zone, Somali Region,
              Ethiopia
            </p>
          </div>
        </div>
      </Section>
    );
  const data = pageData[path];
  if (!data)
    return (
      <Section locale={locale} title="We could not find that page">
        <p className="text-xl text-neutral-600 dark:text-neutral-300">
          {tr("The page may have moved.", locale)}
        </p>
        <Link
          href={prefix || "/"}
          className="mt-7 inline-flex rounded-md bg-green-800 px-6 py-3 font-bold text-white"
        >
          Go to home
        </Link>
      </Section>
    );
  return (
    <>
      <Section locale={locale} eyebrow="GODCUSBO" title={data.title}>
        <p className="mb-12 max-w-3xl text-xl leading-9 text-neutral-700 dark:text-neutral-300">
          {tr(data.intro, locale)}
        </p>
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {data.sections.map(([title, copy], index) => (
            <article
              className="border-t-2 border-green-800 pt-5 dark:border-green-400"
              key={`${title}-${index}`}
            >
              <h3 className="text-2xl font-bold">{tr(title, locale)}</h3>
              <p className="mt-3 max-w-xl leading-8 text-neutral-600 dark:text-neutral-300">
                {tr(copy, locale)}
              </p>
            </article>
          ))}
        </div>
      </Section>
      {["/about", "/production", "/community", "/centers", "/invest"].includes(path) && (
        <Section locale={locale} title="GODCUSBO at work">
          <ImageSlider
            images={
              path === "/about" || path === "/community"
                ? godcusboAboutImages
                : godcusboWorksImages
            }
            alt={tr("GODCUSBO work", locale)}
            compact
            locale={locale}
          />
        </Section>
      )}
      {path === "/invest" && (
        <Section locale={locale} dark title="Let's build the future together">
          <p className="max-w-2xl text-xl leading-9 text-green-50">
            {tr("Contact us to explore investment and partnership opportunities. Terms are discussed directly with our management and shaped around each partner's goals.", locale)}
          </p>
          <div className="mt-7">
            <InquiryActions locale={locale} />
          </div>
        </Section>
      )}
      {path === "/partnerships" && (
        <Section locale={locale} title="Start a conversation">
          <InquiryActions locale={locale} />
        </Section>
      )}
    </>
  );
}

export default function GodcusboSiteRebuilt({
  path = "/",
  locale = "en",
}: {
  path?: string;
  locale?: Locale;
}) {
  return (
    <>
      <Header locale={locale} currentPath={path} />
      <HeaderBehavior />
      <PageTransition key={`${locale}:${path}`}>
        <main>
          {path === "/" ? <Home locale={locale} /> : <Inner path={path} locale={locale} />}
        </main>
      </PageTransition>
      <Footer locale={locale} />
      <ReturnToTop locale={locale} />
      <StickyActionBar excluded={path === "/quote" || path === "/contact"} locale={locale} />
    </>
  );
}
