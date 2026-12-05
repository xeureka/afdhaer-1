"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { translate, type Locale } from "@/lib/i18n";

const BATCH_SIZE = 15;
const ROOT_MARGIN = "400px";

export default function GalleryGrid({
  images,
  locale = "en",
}: {
  images: (string | StaticImageData)[];
  locale?: Locale;
}) {
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const sentinelRef = useRef<HTMLDivElement>(null);
  const appendingRef = useRef(false);
  const hasMore = visibleCount < images.length;
  const imageSignature = images
    .map((image) => (typeof image === "string" ? image : image.src))
    .join("|");

  useEffect(() => {
    const reset = window.setTimeout(() => {
      setVisibleCount(BATCH_SIZE);
      setLoaded({});
      setFailed({});
    }, 0);
    return () => window.clearTimeout(reset);
  }, [imageSignature]);

  const appendBatch = useCallback(() => {
    if (!hasMore || appendingRef.current) return;
    appendingRef.current = true;
    setVisibleCount((count) => Math.min(count + BATCH_SIZE, images.length));
    window.requestAnimationFrame(() => {
      appendingRef.current = false;
    });
  }, [hasMore, images.length]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) appendBatch();
      },
      { rootMargin: ROOT_MARGIN },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [appendBatch, hasMore]);

  const visibleImages = images.slice(0, visibleCount);

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
      {visibleImages.map((image, index) => {
        const key = typeof image === "string" ? image : image.src;
        return (
          <figure
            key={`${key}-${index}`}
            className={`relative mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-neutral-200 bg-green-50 ${loaded[key] || failed[key] ? "" : "min-h-40"}`}
          >
            {!loaded[key] && !failed[key] && (
              <div
                className="absolute inset-0 bg-green-100"
                aria-label={translate(locale, "Loading image")}
              />
            )}
            {failed[key] ? (
              <figcaption className="flex min-h-40 flex-col items-center justify-center gap-3 p-6 text-center text-sm text-neutral-600">
                <span>{translate(locale, "This image is temporarily unavailable.")}</span>
                <button
                  type="button"
                  className="font-bold text-green-900 underline underline-offset-2 dark:text-green-300"
                  onClick={() => {
                    setFailed((current) => {
                      const next = { ...current };
                      delete next[key];
                      return next;
                    });
                    setLoaded((current) => ({ ...current, [key]: false }));
                  }}
                >
                  {translate(locale, "Try again")}
                </button>
              </figcaption>
            ) : (
              <Image
                src={image}
                alt={`${translate(locale, "GODCUSBO gallery image")} ${index + 1}`}
                width={typeof image === "string" ? 1280 : image.width}
                height={typeof image === "string" ? 960 : image.height}
                priority={index < 3}
                loading={index < 3 ? undefined : "lazy"}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                onLoad={() =>
                  setLoaded((current) => ({ ...current, [key]: true }))
                }
                onError={() =>
                  setFailed((current) => ({ ...current, [key]: true }))
                }
                className="h-auto w-full"
              />
            )}
          </figure>
        );
      })}
      </div>
      {hasMore && (
        <div ref={sentinelRef} className="mt-2 flex min-h-12 items-center justify-center">
          <button
            type="button"
            onClick={appendBatch}
            className="button-polish rounded-md border border-green-800 px-4 py-2 text-sm font-bold text-green-900 dark:border-green-400 dark:text-green-300"
          >
            {translate(locale, "Load more images")}
          </button>
        </div>
      )}
    </>
  );
}
