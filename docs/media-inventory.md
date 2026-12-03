# GODCUSBO media inventory

## Current repository evidence

- Existing curated public gallery: 49 image files under `public/godcusbo/gallery`, including `about`, `products`, `works`, and `team` folders.
- Existing role arrays: `src/lib/godcusbo-images.ts`.
- New uncommitted client media is present under `images/`, including JPEGs and MP4s. These files are preserved as user changes and are not moved or overwritten by this pass.
- The active website now imports the 70 root JPEGs directly through `src/lib/root-media.ts`; the only active public image dependency remains the logo. Product, production, community, homepage and gallery roles are mapped to deterministic root-image arrays.
- Two newly supplied client photographs are now included in the deterministic product and gallery roles: `images/photo_46_salt_bags.png` (stacked green salt bags) and `images/photo_47_open_salt_bag.png` (open bag showing salt). They are used as visual product/storage evidence without assigning an unsupported product grade or facility claim.
- Nine additional supplied photographs are classified as product packaging (`photo_48_green_salt_sack.png`, `photo_52_iodized_salt_pack.png`, `photo_53_salt_pack_in_vehicle.png`) and production/facility evidence (`photo_49_packaging_line.png`, `photo_50_factory_interior.png`, `photo_51_factory_salt_bags.png`, `photo_54_packaging_equipment.png`, `photo_55_filling_machine.png`, `photo_56_control_panel.png`). The duplicate supplied image was not added twice.
- Visual review of a generated contact sheet identified product packaging/salt, reserve/facility, people/events, documents and community/operations groupings. Exact individual identities and unsupported production claims remain unconfirmed.
- Existing public image dimensions were inspected with ImageMagick. They range from square and portrait assets to landscape assets suitable for hero and production compositions.
- A contact sheet was generated in `/tmp/godcusbo-new-media.jpg` for this pass. Video frame extraction and publication-grade captions remain outstanding.

## Classification policy

Folder names provide a provisional category only. No person is identified, no machine is named, and no production step is asserted from a filename alone. The typed provisional manifest is `content/media.ts`; every entry requiring visual/client confirmation is marked `needs-client-review`.

## Placement policy

Use deterministic semantic roles (`home.hero`, `home.production`, `products.edible`, `production.processing`, `leadership.portraits`) rather than scattered paths. Keep the gallery comprehensive; use only curated, approved media on commercial pages.

## Remaining media work

- Extract representative frames and metadata from all new videos.
- Deduplicate near-identical files and retain originals.
- Confirm captions, alternative text, publication eligibility, and leadership identities with the client.
- Create optimized public derivatives only after the source files and Git/LFS policy are confirmed.
