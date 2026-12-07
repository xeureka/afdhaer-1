"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Construction,
  Droplets,
  HeartPulse,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Music2,
  Phone,
  School,
  Zap,
  X,
} from "lucide-react";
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
  rootGalleryImages,
  rootGalleryImages as godcusboImages,
  rootProductionImages,
  rootProductionImages as godcusboWorksImages,
} from "@/lib/root-media";
import { useEffect, useId, useRef, useState } from "react";
import { translate, type Locale } from "@/lib/i18n";
import { confirmedFacts } from "@/data/confirmed-facts";
import { contactConfig } from "@/data/contact-config";

const phone = contactConfig.primaryPhone;
const phoneHref = `tel:${phone.replace(/^0/, "+251")}`;
const secondPhone = contactConfig.secondaryPhone;
const whatsapp = contactConfig.whatsapp;
const email = contactConfig.email;
const tiktok = contactConfig.tiktok;
const nav = [
  ["About", "/about"],
  ["Products", "/products"],
  ["Production", "/production"],
  ["Markets", "/markets"],
  ["Invest", "/invest"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
] as const;
function tr(value: string, locale: Locale) {
  return translate(locale, value);
}
function formatNumber(value: number) {
  return value.toLocaleString("en-US");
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
      <a href={tiktok} target="_blank" rel="noreferrer" aria-label={tr("TikTok", locale)}>
        <Music2 size={19} />
      </a>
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
            href={tiktok}
            target="_blank"
            rel="noreferrer"
            aria-label={tr("TikTok", locale)}
            className="button-polish rounded-md border border-green-200 p-2.5 text-green-800 dark:border-green-800 dark:text-green-300"
          >
            <Music2 size={18} />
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
          <p className="mt-5 text-sm leading-7 text-neutral-400">{secondPhone}</p>
          <div className="mt-5 flex gap-4">
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label={tr("WhatsApp", locale)}
            >
              <MessageCircle />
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
            {tr("God-Cusbo · Hargelle District · Afdher Zone · Somali Region · Ethiopia", locale)}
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
            {tr("GODCUSBO operates in the God-Cusbo salt production area and has its main production and dispatch centre in Hargelle District, Afdher Zone, Somali Region, Ethiopia.", locale)}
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
              images={[...rootProductionImages, ...godcusboAboutImages]}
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
  const products = confirmedFacts.products.map((name, index) => [
    name,
    ["/products/edible-salt", "/products/industrial-salt", "/products/livestock-salt"][index],
  ] as const);
  return (
    <div className="grid gap-10 lg:grid-cols-3">
      {products.map(([name, href]) => (
        <article
          key={href}
          className="border-t-2 border-green-800 pt-5 dark:border-green-400"
        >
          {/* PENDING:product-photographs */}
          <div className="relative mb-6 flex aspect-[4/3] items-center justify-center overflow-hidden border border-neutral-200 bg-green-50 px-6 text-center text-sm text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
            {tr("Product photographs pending client approval", locale)}
          </div>
          <h3 className="text-2xl font-bold">{tr(name, locale)}</h3>
          <p className="mt-3 leading-7 text-neutral-600 dark:text-neutral-300">
            {tr("Product information and specifications are pending client confirmation.", locale)}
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

function HistoryBlock({ locale }: { locale: Locale }) {
  const { history, membership, employment } = confirmedFacts;
  return (
    <Section locale={locale} eyebrow="Our history" title="A cooperative with a documented history">
      <ol className="grid gap-6 md:grid-cols-3">
        <li className="border-t-2 border-green-800 pt-5 dark:border-green-400">
          <h3 className="text-xl font-bold">{tr("Established", locale)}</h3>
          <p className="mt-3 leading-8 text-neutral-600 dark:text-neutral-300">
            {history.originalEstablishmentDateEC} {tr("with", locale)} {formatNumber(history.originalFoundingMembers)} {tr("founding members and initial capital of", locale)} ETB {formatNumber(history.initialCapitalETB)}.
          </p>
        </li>
        <li className="border-t-2 border-green-800 pt-5 dark:border-green-400">
          <h3 className="text-xl font-bold">{tr("Officially restructured", locale)}</h3>
          <p className="mt-3 leading-8 text-neutral-600 dark:text-neutral-300">
            {history.officialRestructuringDateEC}.
          </p>
        </li>
        <li className="border-t-2 border-green-800 pt-5 dark:border-green-400">
          <h3 className="text-xl font-bold">{tr("Today", locale)}</h3>
          <p className="mt-3 leading-8 text-neutral-600 dark:text-neutral-300">
            {formatNumber(membership.total)} {tr("members and", locale)} {formatNumber(employment.total)} {tr("employment opportunities", locale)}.
          </p>
        </li>
      </ol>
    </Section>
  );
}

function CommunityDevelopment({ locale }: { locale: Locale }) {
  // PENDING:community-project-details
  const icons = [Zap, Droplets, School, HeartPulse, Construction, Landmark];
  return (
    <Section locale={locale} eyebrow="Community development" title="Community development contributions">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {confirmedFacts.communityContributions.map((item, index) => {
          const Icon = icons[index];
          return (
            <div key={item} className="flex items-center gap-4 border-t-2 border-green-800 pt-5 dark:border-green-400">
              <Icon aria-hidden="true" className="shrink-0 text-green-800 dark:text-green-300" size={22} />
              <span className="font-semibold">{tr(item, locale)}</span>
            </div>
          );
        })}
      </div>
    </Section>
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
      <Section
        locale={locale}
        eyebrow="The cooperative"
        title="Salt production rooted in God-Cusbo"
      >
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="max-w-2xl text-xl leading-9 text-neutral-700 dark:text-neutral-300">
              {tr("GODCUSBO is the trading name of Afdher Walaalaha Salt Production and General Trading Limited Liability Cooperative. The cooperative operates in the God-Cusbo salt production area.", locale)}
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
              <dd className="mt-1 text-xl font-bold">{confirmedFacts.history.originalEstablishmentDateEC}</dd>
            </div>
            <div>
              <dt className="text-sm text-neutral-500">{tr("Members", locale)}</dt>
              <dd className="mt-1 text-xl font-bold">{formatNumber(confirmedFacts.membership.total)}</dd>
            </div>
            <div>
              <dt className="text-sm text-neutral-500">{tr("Founding members", locale)}</dt>
              <dd className="mt-1 text-xl font-bold">{formatNumber(confirmedFacts.history.originalFoundingMembers)}</dd>
            </div>
            <div>
              <dt className="text-sm text-neutral-500">{tr("Initial capital", locale)}</dt>
              <dd className="mt-1 text-xl font-bold">ETB {formatNumber(confirmedFacts.history.initialCapitalETB)}</dd>
            </div>
          </dl>
        </div>
      </Section>
      <HistoryBlock locale={locale} />
      <Section
        locale={locale}
        eyebrow="Our products"
        title="Salt for households, industry and livestock"
      >
          <Products prefix={prefix} locale={locale} />
      </Section>
      <Section
        locale={locale}
        eyebrow="Production and dispatch"
        title="Production and dispatch centre"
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
              ["01", "Production area", "The cooperative operates in the God-Cusbo salt production area."],
              ["02", "Main centre", "The main production and dispatch centre is in God-Cusbo, Hargelle District, Afdher Zone, Somali Region, Ethiopia."],
              ["03", "Current information", "Production capacity, facilities, equipment and storage information are pending client confirmation."],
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
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
          <StatCounter value={confirmedFacts.membership.total} label={tr("Members", locale)} />
          <StatCounter value={confirmedFacts.history.originalFoundingMembers} label={tr("Founding members", locale)} />
          <StatCounter value={confirmedFacts.employment.total} label={tr("Employment opportunities", locale)} />
          <StatCounter value={confirmedFacts.history.initialCapitalETB} label={tr("Initial capital (ETB)", locale)} />
          <StatCounter value={confirmedFacts.membership.male} label={tr("Male members", locale)} />
          <StatCounter value={confirmedFacts.membership.female} label={tr("Female members", locale)} />
          <StatCounter value={confirmedFacts.employment.permanent} label={tr("Permanent employees", locale)} />
          <StatCounter value={confirmedFacts.employment.nonPermanent} label={tr("Non-permanent employees", locale)} />
        </div>
      </section>
      <Section
        locale={locale}
        eyebrow="Membership"
        title="Members and employment opportunities"
      >
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <p className="max-w-xl text-xl leading-9 text-neutral-700 dark:text-neutral-300">
            {tr("The cooperative has confirmed membership and employment figures. Gender percentages are calculated from the confirmed member counts.", locale)}
          </p>
          <div className="border-t border-neutral-200 pt-5 dark:border-neutral-800">
            <div className="flex h-4 overflow-hidden rounded-full border border-green-900" aria-label={tr("Membership gender breakdown", locale)}>
              <div className="bg-green-800" style={{ width: `${(confirmedFacts.membership.male / confirmedFacts.membership.total) * 100}%` }} />
              <div className="bg-green-300" style={{ width: `${(confirmedFacts.membership.female / confirmedFacts.membership.total) * 100}%` }} />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-6 text-sm">
              <p>{tr("Male members", locale)}: <strong>{formatNumber(confirmedFacts.membership.male)}</strong></p>
              <p>{tr("Female members", locale)}: <strong>{formatNumber(confirmedFacts.membership.female)}</strong></p>
            </div>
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
            {tr("We welcome product, trade, investment and partnership inquiries. Confirmed business information will be shared directly after inquiry.", locale)}
          </p>
          <InquiryActions locale={locale} />
        </div>
      </Section>
      <CommunityDevelopment locale={locale} />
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
    intro: "A member-owned cooperative operating in the God-Cusbo salt production area.",
    sections: [
      ["Our profile", "GODCUSBO is the trading name of Afdher Walaalaha Salt Production and General Trading Limited Liability Cooperative."],
      ["Production area", "The cooperative operates in the God-Cusbo salt production area."],
      ["Location", "The main production and dispatch centre is in God-Cusbo, Hargelle District, Afdher Zone, Somali Region, Ethiopia."],
    ],
  },
  "/production": {
    title: "Production and infrastructure",
    intro: "The cooperative operates in the God-Cusbo salt production area.",
    // PENDING:production-capacity-and-technical-specifications
    sections: [
      ["Main production and dispatch centre", "God-Cusbo, Hargelle District, Afdher Zone, Somali Region, Ethiopia."],
      ["Production information", "The cooperative's production capacity, factory facilities, equipment and storage capacity are pending client confirmation."],
      ["Technical information", "Technical specifications and approved infrastructure photographs are pending."],
    ],
  },
  "/markets": {
    title: "Market opportunities",
    intro: "We welcome opportunity-oriented trade inquiries while market information is being confirmed.",
    // PENDING:market-information
    sections: [
      ["Trade inquiries", "We welcome buyers and distribution inquiries. Current markets and routes are pending client confirmation."],
      ["Product inquiries", "Use the inquiry form to tell the cooperative what you need."],
    ],
  },
  "/export": {
    title: "Export and distribution",
    intro: "We welcome export and distribution inquiries while documentation and logistics are being confirmed.",
    // PENDING:export-documentation-and-logistics
    sections: [
      ["Export inquiries", "Tell us about your intended market, product and delivery needs."],
      ["Pending details", "Export documentation, routes, ports, minimum orders and Incoterms require client confirmation."],
    ],
  },
  "/invest": {
    title: "Investment opportunities",
    intro: "We welcome investment inquiries about future development in the God-Cusbo salt production area.",
    sections: [
      ["Future development", "Investment information and expansion plans are pending client confirmation."],
      ["Opportunity inquiries", "We welcome investors and development-focused inquiries about the cooperative's future."],
    ],
  },
  "/partnerships": {
    title: "Business partnerships",
    intro: "We welcome partnership inquiries while existing partners and arrangements remain pending confirmation.",
    // PENDING:business-partners
    sections: [
      ["Partnership inquiries", "Tell us about a potential distribution, investment or technical cooperation opportunity."],
      ["Pending confirmation", "Business partners, agreements and current market relationships are not published until verified."],
    ],
  },
  "/governance": {
    title: "Governance and transparency",
    intro:
      "GODCUSBO belongs to its members. Here is how the cooperative stays accountable.",
    sections: [
      [
        "Committee structure",
        "The cooperative has a confirmed committee structure.",
      ],
      [
        "Verification note",
        "The composition follows the cooperative's official structure and will be published after verification against official organizational documents.",
      ],
    ],
  },
  "/community": {
    title: "Community impact",
    intro: "The cooperative has confirmed the following community development contribution areas.",
    sections: [
      ["Community development", "Electricity, clean water projects, schools, healthcare facilities, bridges and religious institutions."],
      ["Project details", "Named projects, dates, photographs and beneficiary information are pending client confirmation."],
    ],
  },
  "/leadership": {
    title: "Management and committees",
    intro: "Committee structure is shown only at the confirmed aggregate level.",
    sections: [
      ["Committee structure", "The confirmed aggregate committee structure is shown below."],
      ["Verification note", "The composition follows the cooperative's official structure and will be published after verification against official organizational documents."],
    ],
  },
  "/centers": {
    title: "Production centre",
    intro: "The confirmed production and dispatch centre is in God-Cusbo.",
    sections: [["Location", "God-Cusbo, Hargelle District, Afdher Zone, Somali Region, Ethiopia."], ["Pending details", "Additional office addresses, branch information and map details are pending client confirmation."]],
  },
};

function ContactModal({ locale = "en", triggerLabel = "Contact us" }: { locale?: Locale; triggerLabel?: string }) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const triggerButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const trigger = triggerButton.current;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button ref={triggerButton} type="button" onClick={() => setOpen(true)} className="button-polish rounded-md bg-green-800 px-5 py-3 font-bold text-white hover:bg-green-900">
        {tr(triggerLabel, locale)}
      </button>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-neutral-950/70 px-5 py-8" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
          <div ref={dialogRef} className="max-h-full w-full max-w-lg overflow-y-auto border border-neutral-200 bg-white p-6 text-neutral-950 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white" role="dialog" aria-modal="true" aria-labelledby={titleId}>
            <div className="flex items-start justify-between gap-5 border-b border-neutral-200 pb-5 dark:border-neutral-800">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700 dark:text-green-300">{tr("Contact", locale)}</p>
                <h2 id={titleId} className="mt-2 text-2xl font-bold">{tr("Contact us", locale)}</h2>
              </div>
              <button ref={closeButton} type="button" onClick={() => setOpen(false)} className="button-polish rounded-md border border-neutral-200 p-2 text-green-800 dark:border-neutral-700 dark:text-green-300" aria-label={tr("Close contact dialog", locale)}>
                <X size={18} />
              </button>
            </div>
            <div className="mt-6 grid gap-4">
              <a className="flex items-center gap-3 font-semibold" href={phoneHref}><Phone className="text-green-800 dark:text-green-300" size={18} />{phone}</a>
              <a className="flex items-center gap-3 font-semibold" href={`tel:${secondPhone.replaceAll(" ", "")}`}><Phone className="text-green-800 dark:text-green-300" size={18} />{secondPhone}</a>
              <a className="flex items-center gap-3 font-semibold" href={`mailto:${email}`}><Mail className="text-green-800 dark:text-green-300" size={18} />{email}</a>
              <a className="flex items-center gap-3 font-semibold" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle className="text-green-800 dark:text-green-300" size={18} />{tr("WhatsApp", locale)}</a>
              <a className="flex items-center gap-3 font-semibold" href={tiktok} target="_blank" rel="noreferrer"><Music2 className="text-green-800 dark:text-green-300" size={18} />{tr("TikTok", locale)}</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function WaterProject({ locale }: { locale: Locale }) {
  return (
    <Section locale={locale} dark title="Planned water development project">
      {/* PENDING:water-project-technical-details */}
      <p className="max-w-3xl text-xl leading-9 text-green-50">
        {tr("The cooperative is planning to improve water infrastructure in the salt production area through a modern solar-powered water supply system. The proposed project includes approximately", locale)} {formatNumber(confirmedFacts.waterProject.approxDistributionChannels)} {tr("water distribution channels to provide reliable water access to production areas.", locale)}
      </p>
    </Section>
  );
}

function CommitteeStructure({ locale }: { locale: Locale }) {
  // PENDING:leadership-details
  return (
    <Section locale={locale} eyebrow="Management and committees" title="Confirmed committee structure">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="border-t-2 border-green-800 pt-5 dark:border-green-400">
          <h3 className="text-2xl font-bold">{formatNumber(confirmedFacts.committees.permanent)} {tr("permanent committees", locale)}</h3>
        </div>
        <div className="border-t-2 border-green-800 pt-5 dark:border-green-400">
          <h3 className="text-2xl font-bold">{formatNumber(confirmedFacts.committees.nonPermanent)} {tr("non-permanent committees", locale)}</h3>
        </div>
      </div>
      {/* PENDING:management-structure */}
      <p className="mt-8 max-w-3xl leading-8 text-neutral-600 dark:text-neutral-300">
        {tr("The composition follows the cooperative's official structure and will be published after verification against official organizational documents.", locale)}
      </p>
    </Section>
  );
}

function Inner({ path, locale }: { path: string; locale: Locale }) {
  const prefix = localePrefix(locale);
  if (path === "/products")
    return (
      <>
        <Section locale={locale} eyebrow="Products" title="Our salt products">
          <p className="mb-12 max-w-2xl text-xl leading-9 text-neutral-700 dark:text-neutral-300">
            {tr("GODCUSBO offers exactly three confirmed product categories: Edible/Table Salt, Industrial Salt and Livestock Salt.", locale)}
          </p>
          <Products prefix={prefix} locale={locale} />
        </Section>
        <Section locale={locale} title="Product inquiry">
          <p className="max-w-2xl text-xl leading-9 text-neutral-700 dark:text-neutral-300">{tr("Contact us directly about product availability and your requirements.", locale)}</p>
          <div className="mt-6"><ContactModal locale={locale} /></div>
        </Section>
      </>
    );
  if (path.startsWith("/products/")) {
    const productName = path.includes("edible")
      ? confirmedFacts.products[0]
      : path.includes("industrial")
        ? confirmedFacts.products[1]
        : confirmedFacts.products[2];
    return (
      <>
        <Section locale={locale} eyebrow="Product information" title={productName}>
          {/* PENDING:product-technical-specifications */}
          {/* PENDING:quality-certification */}
          <p className="max-w-3xl text-xl leading-9 text-neutral-700 dark:text-neutral-300">
            {tr("Technical specifications, packaging sizes and approved product photographs are pending client confirmation.", locale)}
          </p>
          <Link href={`${prefix}/quote`} className="mt-8 inline-flex rounded-md bg-green-800 px-6 py-3 font-bold text-white">
            {tr("Request a quote", locale)}
          </Link>
        </Section>
        <Section locale={locale} title="Product photographs">
          {/* PENDING:product-photographs */}
          <p className="text-xl leading-9 text-neutral-600 dark:text-neutral-300">{tr("Approved product photographs are pending client confirmation.", locale)}</p>
        </Section>
        <Section locale={locale} title="Tell us what you need">
          <ContactModal locale={locale} />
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
      <Section locale={locale} title="Contact us">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.7fr]">
          <div className="border-t-2 border-green-800 pt-6 dark:border-green-400">
            <p className="max-w-xl text-xl leading-9 text-neutral-700 dark:text-neutral-300">{tr("Contact us directly by phone, WhatsApp, email or TikTok.", locale)}</p>
            <div className="mt-6"><ContactModal locale={locale} /></div>
          </div>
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
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 font-semibold"
              >
                <MessageCircle className="text-green-800" size={18} />
                {tr("WhatsApp", locale)}
              </a>
            </div>
            {/* PENDING:office-addresses */}
            <p className="mt-6 leading-8 text-neutral-700 dark:text-neutral-300">
              {tr("Office addresses are pending official confirmation.", locale)}
            </p>
          </div>
        </div>
      </Section>
    );
  if (path === "/leadership" || path === "/governance")
    return <CommitteeStructure locale={locale} />;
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
      {path === "/about" && <HistoryBlock locale={locale} />}
      {["/about", "/production"].includes(path) && (
        <Section locale={locale} title="GODCUSBO at work">
          <ImageSlider
            images={
              path === "/about" ? godcusboAboutImages : godcusboWorksImages
            }
            alt={tr("GODCUSBO work", locale)}
            compact
            locale={locale}
          />
        </Section>
      )}
      {path === "/invest" && <WaterProject locale={locale} />}
      {path === "/community" && <CommunityDevelopment locale={locale} />}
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
