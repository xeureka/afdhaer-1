"use client";

import Image, { type StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { rootGalleryImages } from "@/lib/root-media";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { translate, type Locale } from "@/lib/i18n";

export default function ImageSlider({
  images = rootGalleryImages,
  alt = "GODCUSBO salt cooperative",
  compact = false,
  locale = "en",
}: {
  images?: (string | StaticImageData)[];
  alt?: string;
  compact?: boolean;
  locale?: Locale;
}) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const next = useCallback(
    () => setCurrent((value) => (value + 1) % images.length),
    [images.length],
  );
  const previous = useCallback(
    () => setCurrent((value) => (value - 1 + images.length) % images.length),
    [images.length],
  );
  const mediaKey = (image: string | StaticImageData, index?: number) =>
    `${typeof image === "string" ? image : image.src}-${index ?? "active"}`;

  useEffect(() => {
    if (paused || !playing || prefersReducedMotion || images.length < 2) return;
    const timer = window.setInterval(next, 4200);
    return () => window.clearInterval(timer);
  }, [next, paused, playing, prefersReducedMotion, images.length]);

  useEffect(() => {
    const onVisibilityChange = () => setPlaying(!document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  return (
    <div
      className={`relative mx-auto w-full overflow-hidden rounded-[1.5rem] ${compact ? "max-w-4xl" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
      onTouchEnd={(event) => {
        if (touchStart === null) return;
        const distance = touchStart - event.changedTouches[0].clientX;
        if (Math.abs(distance) > 45) {
          if (distance > 0) next();
          else previous();
        }
        setTouchStart(null);
      }}
    >
      <div
        className={`relative ${compact ? "aspect-[16/9]" : "aspect-[16/10]"} bg-green-100 cursor-grab active:cursor-grabbing`}
      >
        <Image
          key={mediaKey(images[current], current)}
          src={images[current]}
          alt={`${alt} ${current + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="slider-image object-contain p-2 md:p-4"
          priority={current === 0}
        />
      </div>
      <button
        type="button"
        onClick={previous}
        aria-label={translate(locale, "Previous image")}
        className="button-polish absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-green-900 hover:bg-green-800 hover:text-white"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label={translate(locale, "Next image")}
        className="button-polish absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-green-900 hover:bg-green-800 hover:text-white"
      >
        <ChevronRight size={20} />
      </button>
      <button
        type="button"
        onClick={() => setPlaying((value) => !value)}
        aria-label={translate(locale, playing ? "Pause slideshow" : "Play slideshow")}
        className="button-polish absolute right-4 bottom-4 rounded-full border border-white/70 bg-black/35 p-2 text-white hover:bg-green-800"
      >
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <div className="absolute bottom-4 left-1/2 flex max-w-[80%] -translate-x-1/2 gap-1.5 overflow-hidden rounded-full bg-black/25 px-3 py-2">
        {images.map((image, index) => (
          <button
            type="button"
            key={mediaKey(image, index)}
            onClick={() => setCurrent(index)}
            aria-label={`${translate(locale, "Show image")} ${index + 1}`}
            className={`h-2 rounded-full transition-all ${index === current ? "w-6 bg-white" : "w-2 bg-white/60"}`}
          />
        ))}
      </div>
    </div>
  );
}
