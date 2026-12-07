// TODO(client): Amharic and Somali strings require native-speaker review.
export type Locale = "en" | "am" | "so";

const amharic: Record<string, string> = {
  About: "ስለ እኛ", Products: "ምርቶች", Production: "ምርት", Markets: "ገበያዎች", Invest: "ኢንቨስትመንት", Gallery: "ፎቶዎች", Contact: "ያግኙን",
  "Request a quote": "የዋጋ ጥያቄ ይላኩ", "Explore products": "ምርቶችን ይመልከቱ", "Call us": "ይደውሉልን", WhatsApp: "ዋትስአፕ", Language: "ቋንቋ", Explore: "ይወቁ",
  "The cooperative": "ህብረት ስራ ማህበሩ", "Salt production rooted in God-Cusbo": "በGod-Cusbo ላይ የተመሰረተ የጨው ምርት", "Our products": "ምርቶቻችን",
  "Production and dispatch": "ምርትና ማሰራጫ", "Production and dispatch centre": "የምርትና ማሰራጫ ማዕከል", Established: "የተመሰረተበት", "Officially restructured": "በይፋ እንደገና የተዋቀረበት", Today: "ዛሬ",
  Members: "አባላት", "Founding members": "መስራች አባላት", "Initial capital": "የመጀመሪያ ካፒታል", "Initial capital (ETB)": "የመጀመሪያ ካፒታል (ETB)", "Employment opportunities": "የሥራ ዕድሎች", "Permanent employees": "ቋሚ ሰራተኞች", "Non-permanent employees": "ቋሚ ያልሆኑ ሰራተኞች", "Male members": "ወንድ አባላት", "Female members": "ሴት አባላት",
  "Our history": "ታሪካችን", with: "ከ", "founding members and initial capital of": "መስራች አባላትና የመጀመሪያ ካፒታል", "members and": "አባላትና", "employment opportunities": "የሥራ ዕድሎች", Membership: "አባልነት", "Members and employment opportunities": "አባላትና የሥራ ዕድሎች", "Membership gender breakdown": "የአባላት የፆታ ክፍፍል",
  "Product photographs pending client approval": "የምርት ፎቶዎች የደንበኛ ማረጋገጫ ይጠብቃሉ", "Product information and specifications are pending client confirmation.": "የምርት መረጃና መግለጫዎች የደንበኛ ማረጋገጫ ይጠብቃሉ።", "Approved product photographs are pending client confirmation.": "የተፈቀዱ የምርት ፎቶዎች የደንበኛ ማረጋገጫ ይጠብቃሉ።",
  "Community development": "የማህበረሰብ ልማት", "Community development contributions": "የማህበረሰብ ልማት አስተዋፅኦዎች", Electricity: "ኤሌክትሪክ", "Clean water projects": "የንጹህ ውሃ ፕሮጀክቶች", Schools: "ትምህርት ቤቶች", "Healthcare facilities": "የጤና ተቋማት", Bridges: "ድልድዮች", "Religious institutions": "የሃይማኖት ተቋማት",
  "Planned water development project": "የታቀደ የውሃ ልማት ፕሮጀክት", "permanent committees": "ቋሚ ኮሚቴዎች", "non-permanent committees": "ቋሚ ያልሆኑ ኮሚቴዎች", "Management and committees": "አስተዳደርና ኮሚቴዎች", "Confirmed committee structure": "የተረጋገጠ የኮሚቴ አወቃቀር", "Office addresses are pending official confirmation.": "የቢሮ አድራሻዎች ይፋዊ ማረጋገጫ ይጠብቃሉ።",
  "Edible/Table Salt": "የምግብ/የጠረጴዛ ጨው", "Industrial Salt": "የኢንዱስትሪ ጨው", "Livestock Salt": "የእንስሳት ጨው",
};

const somali: Record<string, string> = {
  About: "Nagu saabsan", Products: "Alaabooyinka", Production: "Wax-soo-saarka", Markets: "Suuqyada", Invest: "Maalgashi", Gallery: "Sawirrada", Contact: "Nala soo xiriir",
  "Request a quote": "Codso qiimeyn", "Explore products": "Eeg alaabooyinka", "Call us": "Nala soo wac", WhatsApp: "WhatsApp", Language: "Luqad", Explore: "Baadh",
  "The cooperative": "Iskaashatada", "Salt production rooted in God-Cusbo": "Wax-soo-saarka milixda ee God-Cusbo ku salaysan", "Our products": "Alaabooyinkayaga", "Production and dispatch": "Wax-soo-saar iyo diris", "Production and dispatch centre": "Xarunta wax-soo-saarka iyo dirista", Established: "La aasaasay", "Officially restructured": "Si rasmi ah dib loo habeeyay", Today: "Maanta",
  Members: "Xubnaha", "Founding members": "Xubnihii aasaasay", "Initial capital": "Raasumaalka bilowga", "Initial capital (ETB)": "Raasumaalka bilowga (ETB)", "Employment opportunities": "Fursadaha shaqo", "Permanent employees": "Shaqaale joogto ah", "Non-permanent employees": "Shaqaale aan joogto ahayn", "Male members": "Xubnaha ragga", "Female members": "Xubnaha dumarka", "Our history": "Taariikhdeena", Membership: "Xubinnimada", "Members and employment opportunities": "Xubnaha iyo fursadaha shaqo", "Membership gender breakdown": "Qaybinta jinsiga xubnaha",
  "Product photographs pending client approval": "Sawirrada alaabtu waxay sugayaan ansixinta macmiilka", "Product information and specifications are pending client confirmation.": "Macluumaadka iyo qeexitaannada alaabtu waxay sugayaan xaqiijinta macmiilka.", "Approved product photographs are pending client confirmation.": "Sawirrada alaabta ee la ansixiyay waxay sugayaan xaqiijinta macmiilka.",
  "Community development": "Horumarinta bulshada", "Community development contributions": "Waxqabadka horumarinta bulshada", Electricity: "Koronto", "Clean water projects": "Mashaariicda biyaha nadiifka ah", Schools: "Dugsiyo", "Healthcare facilities": "Xarumaha caafimaadka", Bridges: "Buundooyin", "Religious institutions": "Hay'adaha diinta", "Planned water development project": "Mashruuc biyo oo la qorsheeyay", "permanent committees": "guddiyo joogto ah", "non-permanent committees": "guddiyo aan joogto ahayn", "Management and committees": "Maamulka iyo guddiyada", "Confirmed committee structure": "Qaab-dhismeedka guddiyada ee la xaqiijiyay", "Office addresses are pending official confirmation.": "Cinwaannada xafiisyadu waxay sugayaan xaqiijin rasmi ah.",
  "Edible/Table Salt": "Milixda Cuntada/Miiska", "Industrial Salt": "Milixda Warshadaha", "Livestock Salt": "Milixda Xoolaha",
};

const metadata: Record<string, { title: string; description: string }> = {
  "/": { title: "GODCUSBO | Salt production in God-Cusbo, Ethiopia", description: "Confirmed information about GODCUSBO's cooperative membership, employment and salt production centre." },
  "/about": { title: "About GODCUSBO", description: "GODCUSBO history, membership and cooperative profile." },
  "/products": { title: "Salt products | GODCUSBO", description: "Edible/Table Salt, Industrial Salt and Livestock Salt." },
  "/production": { title: "Production and infrastructure | GODCUSBO", description: "Confirmed production area and dispatch centre information." },
  "/markets": { title: "Market opportunities | GODCUSBO", description: "Opportunity-oriented trade inquiries for GODCUSBO." },
  "/export": { title: "Export and distribution inquiries | GODCUSBO", description: "Contact GODCUSBO about export and distribution opportunities." },
  "/invest": { title: "Investment opportunities | GODCUSBO", description: "Future development and planned water infrastructure opportunities." },
  "/partnerships": { title: "Partnership inquiries | GODCUSBO", description: "Opportunity-oriented partnership inquiries for GODCUSBO." },
  "/leadership": { title: "Management and committees | GODCUSBO", description: "Confirmed aggregate committee structure." },
  "/governance": { title: "Governance and committees | GODCUSBO", description: "Confirmed committee structure and pending organizational details." },
  "/community": { title: "Community development | GODCUSBO", description: "Confirmed community development contribution areas." },
  "/gallery": { title: "Gallery | GODCUSBO", description: "GODCUSBO media gallery." },
  "/quote": { title: "Request a quote | GODCUSBO", description: "Send a product or business inquiry to GODCUSBO." },
  "/contact": { title: "Contact GODCUSBO", description: "Contact GODCUSBO about products and opportunities." },
};

export function localizedMetadata(locale: Locale, route: string) {
  return locale === "en" ? undefined : metadata[route];
}

export function translate(locale: Locale, value: string): string {
  if (locale === "am") return amharic[value] ?? value;
  if (locale === "so") return somali[value] ?? value;
  return value;
}
