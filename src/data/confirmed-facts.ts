export const confirmedFacts = {
  history: {
    // Gregorian equivalents pending client confirmation.
    originalEstablishmentDateEC: "03/02/1992 E.C.",
    officialRestructuringDateEC: "10/07/2005 E.C.",
    originalFoundingMembers: 229,
    initialCapitalETB: 835650,
  },
  membership: { total: 4295, male: 2730, female: 1565 },
  employment: { permanent: 235, nonPermanent: 1110, total: 1345 },
  committees: { permanent: 3, nonPermanent: 2 },
  location: {
    centre: "God-Cusbo",
    district: "Hargelle District",
    zone: "Afdher Zone",
    region: "Somali Region",
    country: "Ethiopia",
  },
  products: ["Edible/Table Salt", "Industrial Salt", "Livestock Salt"],
  waterProject: {
    status: "planned",
    approxDistributionChannels: 200,
    solarPowered: true,
  },
  communityContributions: [
    "Electricity",
    "Clean water projects",
    "Schools",
    "Healthcare facilities",
    "Bridges",
    "Religious institutions",
  ],
} as const;

function assertConfirmedFactIntegrity() {
  if (
    confirmedFacts.membership.male + confirmedFacts.membership.female !==
    confirmedFacts.membership.total
  ) {
    throw new Error("Confirmed membership figures do not add up to the total.");
  }

  if (
    confirmedFacts.employment.permanent +
      confirmedFacts.employment.nonPermanent !==
    confirmedFacts.employment.total
  ) {
    throw new Error("Confirmed employment figures do not add up to the total.");
  }
}

assertConfirmedFactIntegrity();

