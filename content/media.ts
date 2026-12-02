export type MediaAsset = {
  id: string;
  src: string;
  type: "image";
  category: "products" | "production" | "about" | "leadership";
  alt: string;
  caption?: string;
  roles: string[];
  confidence: "confirmed-by-folder" | "needs-client-review";
};

// Folder-based roles are deterministic and intentionally conservative until the client confirms subject matter.
export const mediaAssets: MediaAsset[] = [
  { id: "product-10", src: "/godcusbo/gallery/products/photo_10_2026-12-02_12-41-09.jpg", type: "image", category: "products", alt: "GODCUSBO salt product packaging", roles: ["home.hero", "products.edible"], confidence: "needs-client-review" },
  { id: "product-49", src: "/godcusbo/gallery/products/photo_2026-12-02_12-41-49.jpg", type: "image", category: "products", alt: "GODCUSBO salt product", roles: ["products.edible", "products.overview"], confidence: "needs-client-review" },
  { id: "product-9", src: "/godcusbo/gallery/products/photo_9_2026-12-02_12-41-09.jpg", type: "image", category: "products", alt: "GODCUSBO packaged salt", roles: ["products.overview"], confidence: "needs-client-review" },
  { id: "works-14", src: "/godcusbo/gallery/works/photo_14_2026-12-02_12-41-09.jpg", type: "image", category: "production", alt: "GODCUSBO production activity", roles: ["home.production", "production.extraction"], confidence: "needs-client-review" },
  { id: "works-1", src: "/godcusbo/gallery/works/photo_1_2026-12-02_12-41-09.jpg", type: "image", category: "production", alt: "GODCUSBO salt production", roles: ["home.production", "production.processing"], confidence: "needs-client-review" },
  { id: "works-2", src: "/godcusbo/gallery/works/photo_2_2026-12-02_12-41-09.jpg", type: "image", category: "production", alt: "GODCUSBO production facility", roles: ["production.facilities"], confidence: "needs-client-review" },
  { id: "works-3", src: "/godcusbo/gallery/works/photo_3_2026-12-02_12-41-09.jpg", type: "image", category: "production", alt: "GODCUSBO production work", roles: ["production.processing"], confidence: "needs-client-review" },
  { id: "about-40", src: "/godcusbo/gallery/about/photo_2026-12-02_12-41-40.jpg", type: "image", category: "about", alt: "GODCUSBO cooperative activity", roles: ["home.identity", "about.cooperative"], confidence: "needs-client-review" },
  { id: "about-43", src: "/godcusbo/gallery/about/photo_2026-12-02_12-41-43.jpg", type: "image", category: "about", alt: "GODCUSBO people and activities", roles: ["about.cooperative", "community"], confidence: "needs-client-review" },
  { id: "team-siyad", src: "/godcusbo/gallery/team/siyad.jpg", type: "image", category: "leadership", alt: "GODCUSBO leadership portrait", roles: ["leadership.portraits"], confidence: "needs-client-review" },
];

export const mediaFor = (role: string) => mediaAssets.filter((asset) => asset.roles.includes(role));
