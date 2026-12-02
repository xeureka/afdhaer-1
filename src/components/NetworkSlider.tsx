"use client";

const locations = ["Godusbo", "Jigjiga", "Godey", "Harar", "Dire Dawa", "Negele Borana", "Adama", "Addis Ababa", "Bale Robe", "Gindhir"];

export default function NetworkSlider() {
  return <div className="border-y border-neutral-200 bg-green-50 py-4" aria-label="GODCUSBO locations">
    <div className="network-slider-track mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6">
      {locations.map((location) => <span key={location} className="network-location text-sm font-bold text-green-900 whitespace-nowrap">{location}</span>)}
    </div>
  </div>;
}
