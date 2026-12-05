export const siteContent = {
  brand: {
    name: "GODCUSBO",
    legalName: "Afdher Walaalaha Salt Production and General Trading Limited Liability Cooperative",
    established: "2005 E.C. (Ethiopian calendar)",
    headOffice: "Godusbo town, Hargele District, Afdher Zone, Somali Region, Ethiopia",
  },
  contact: {
    primaryPhone: "0915332081",
    secondaryPhone: "+251 93 500 0008",
    whatsapp: "https://wa.me/251915332081",
    email: "afdherswalaalaha@gmail.com",
    facebook: "https://web.facebook.com/profile.php?id=61596851503709",
  },
  products: [
    { id: "edible-salt", name: "Iodized edible salt", href: "/products/edible-salt", description: "Edible salt must be iodized in accordance with Ethiopian Standard CES 70:2017.", specifications: ["20–40 mg/kg for iodized common salt at production", "30–40 mg/kg for table salt at production", "Production date, expiry date, batch number, iodine content and required labeling information"] },
    { id: "industrial-salt", name: "Industrial salt", href: "/products/industrial-salt", description: "Salt for manufacturers and processing industries.", specifications: ["Specifications available on request"] },
    { id: "livestock-salt", name: "Livestock salt", href: "/products/livestock-salt", description: "Salt for herders, farms, and feed suppliers.", specifications: ["Packaging and guidance available on request"] },
  ],
  branches: ["Jigjiga", "Godey", "Harar", "Dire Dawa", "Negele Borana", "Adama", "Addis Ababa", "Bale Robe", "Gindhir"],
  officeContacts: [
    { office: "Jigjiga", phone: "0939980187" },
    { office: "Godusbo", phone: "0915332081" },
    { office: "Addis Ababa", phone: "0930732800" },
  ],
  facts: {
    members: { value: 4295, status: "needs-client-confirmation" },
    permanentStaff: { value: 315, status: "needs-client-confirmation" },
    seasonalWorkers: { value: 750, status: "source-consistent" },
    indirectFamilies: { value: 15000, status: "needs-client-confirmation" },
  },
} as const;

export type ProductId = (typeof siteContent.products)[number]["id"];
