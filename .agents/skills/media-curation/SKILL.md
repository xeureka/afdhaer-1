---
name: media-curation
description: >
  Organizes, classifies, optimizes, and places GODCUSBO client photography and
  video without inventing subjects, identities, captions, or capabilities.
---

# GODCUSBO media curation standards

Inspect actual image/video content, not only filenames. Use contact sheets, dimensions, metadata, and representative video frames where available. Preserve original client media and never overwrite it destructively.

Use deterministic semantic roles from `content/media.ts` rather than scattering asset paths through JSX. Folder names are provisional evidence, not proof of a machine, process step, product type, location, person, or leadership identity. Mark uncertain assets for client review.

Use real client photography as evidence and composition: reserve, production, packaging, products, people, logistics, and community work. Do not add stock or AI-generated industrial imagery. Do not identify people or publish names without approval.

Every published asset needs stable dimensions, meaningful English alternative text, Amharic alternative text before bilingual publication, and a caption only when it adds factual context. Preserve aspect ratio, reserve hero priority for one image, lazy-load below-fold media, provide video posters and controls, and respect reduced motion/data constraints.

Keep `/gallery` comprehensive and preserve its existing interaction model. Curate only a small deterministic subset for the homepage and inner pages. Record counts, duplicates, low-quality assets, unclassified media, and client confirmations in `docs/media-inventory.md`.

## Gallery performance

- The gallery must render at most 15 media items initially and append further items in batches of 15.
- Use a native `IntersectionObserver` sentinel with a moderate prefetch margin; do not mount hidden future images or render the complete collection and hide it with CSS.
- Keep previously rendered items mounted, preserve scroll position, and disconnect observers when there is no remaining media or the component unmounts.
- Reserve each image's dimensions from its metadata, use responsive `sizes`, prioritize only the first few visible images, and lazy-load the rest.
- Never use original full-resolution photographs as gallery thumbnails or preload the complete lightbox collection. Large media should load only when explicitly opened.
- Failed images must keep their container and offer a bounded, accessible retry action. A failed item must not prevent other items from loading.
- Preserve the existing masonry, filtering, lightbox, video, bilingual, theme, and responsive behavior while optimizing delivery.
