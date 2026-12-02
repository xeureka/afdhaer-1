"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

export default function GalleryGrid({
  images,
}: {
  images: (string | StaticImageData)[];
}) {
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  return (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
      {images.map((image, index) => {
        const key = typeof image === "string" ? image : image.src;
        return (
          <figure
            key={key}
            className={`relative mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-neutral-200 bg-green-50 ${loaded[key] || failed[key] ? "" : "min-h-40"}`}
          >
            {!loaded[key] && !failed[key] && (
              <div
                className="absolute inset-0 bg-green-100"
                aria-label="Loading image"
              />
            )}
            {failed[key] ? (
              <figcaption className="flex min-h-40 items-center justify-center p-6 text-center text-sm text-neutral-600">
                This image is temporarily unavailable.
              </figcaption>
            ) : (
              <Image
                src={image}
                alt={`GODCUSBO gallery image ${index + 1}`}
                width={1280}
                height={960}
                loading="lazy"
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
  );
}
