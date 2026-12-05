"use client";

import { translate, type Locale } from "@/lib/i18n";

const locations = ["Godusbo", "Jigjiga", "Godey", "Harar", "Dire Dawa", "Negele Borana", "Adama", "Addis Ababa", "Bale Robe", "Gindhir"];

export default function NetworkSlider({ locale = "en" }: { locale?: Locale }) {
  const items = locations.map((location) => translate(locale, location));
  return (
    <div className="network-slider border-y border-neutral-200 bg-green-50 py-4" aria-label={translate(locale, "GODCUSBO locations")}>
      <div className="network-slider-viewport overflow-hidden">
        <div className="network-slider-track flex w-max items-center gap-x-6 px-6">
          {[...items, ...items].map((location, index) => (
            <span
              key={`${location}-${index}`}
              aria-hidden={index >= items.length}
              className="network-location whitespace-nowrap text-sm font-bold text-green-900"
            >
              {location}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
