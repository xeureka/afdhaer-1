import { confirmedFacts } from "@/data/confirmed-facts";

export const siteContent = {
  brand: {
    name: "GODCUSBO",
    legalName:
      "Afdher Walaalaha Salt Production and General Trading Limited Liability Cooperative",
  },
  location: confirmedFacts.location,
  products: confirmedFacts.products.map((name, index) => ({
    id: ["edible-salt", "industrial-salt", "livestock-salt"][index],
    name,
    href: [
      "/products/edible-salt",
      "/products/industrial-salt",
      "/products/livestock-salt",
    ][index],
  })),
} as const;

export type ProductId = (typeof siteContent.products)[number]["id"];
