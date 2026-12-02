# GODCUSBO media inventory

## Current repository evidence

- Existing curated public gallery: 49 image files under `public/godcusbo/gallery`, including `about`, `products`, `works`, and `team` folders.
- Existing role arrays: `src/lib/godcusbo-images.ts`.
- New uncommitted client media is present under `images/`, including JPEGs and MP4s. These files are preserved as user changes and are not moved or overwritten by this pass.
- Existing public image dimensions were inspected with ImageMagick. They range from square and portrait assets to landscape assets suitable for hero and production compositions.
- A contact-sheet command was attempted; the repository currently needs a stable contact-sheet output path and video frame extraction before publication-grade subject classification.

## Classification policy

Folder names provide a provisional category only. No person is identified, no machine is named, and no production step is asserted from a filename alone. The typed provisional manifest is `content/media.ts`; every entry requiring visual/client confirmation is marked `needs-client-review`.

## Placement policy

Use deterministic semantic roles (`home.hero`, `home.production`, `products.edible`, `production.processing`, `leadership.portraits`) rather than scattered paths. Keep the gallery comprehensive; use only curated, approved media on commercial pages.

## Remaining media work

- Generate a readable contact sheet for all new `images/` assets.
- Extract representative frames and metadata from all new videos.
- Deduplicate near-identical files and retain originals.
- Confirm captions, alternative text, publication eligibility, and leadership identities with the client.
- Create optimized public derivatives only after the source files and Git/LFS policy are confirmed.
