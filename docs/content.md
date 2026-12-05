# GODCUSBO Website: Content and Design Brief

Version 1 | English master copy | Single source of truth for the development agent

## How to use this file

- Every section has **COPY** (publish as written) followed by **DESIGN** (how it looks and behaves).
- `{{double braces}}` are values read from `/content/site.ts`, so a number can be corrected in one place.
- `[TODO(client)]` marks information we do not have. Never invent it. Show the designed placeholder described, and list it in `/docs/TODO-CLIENT.md`.
- Languages: English (default), Amharic and Somali. Somali appears in the interface as an additional language and remains part of proper names and place names.
- Amharic is translated from this English master in a casual, friendly tone (see Part 8).
- Tone rule: we state goals as goals. "Leading" is our ambition, not a claim of status. No invented statistics, rankings, certifications, prices or partner names.

---

# PART 1. FOUNDATIONS

## 1.1 Identity

| Item                                            | Value                                                                                                                                                   |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Legal name                                      | Afdher Walaalaha Salt Production and General Trading Limited Liability Cooperative                                                                      |
| Brand name (wordmark)                           | GODCUSBO                                                                                                                                                |
| Somali name (proper name, logo and footer only) | Iskaashatada Soosaarka Milixda iyo Ganacsiga Guud ee Walaalaha Afdheer                                                                                  |
| Amharic name                                    | አፍዴር ዋላላሃ የጨው አምራችና አጠቃላይ ንግድ የህ/ስ/ማህበር                                                                                                                 |
| Head office                                     | Godusbo town, Hargele District, Afdher Zone, Somali Region, Ethiopia                                                                                    |
| Established                                     | 2005 E.C. (Ethiopian calendar)                                                                                                                          |
| Tagline 1                                       | High Quality Salt for a Healthy Life                                                                                                                    |
| Tagline 2                                       | GODCUSBO: Quality Salt for a Healthy Community                                                                                                          |
| Positioning                                     | A member-owned Ethiopian salt producer with an international ambition: quality salt, transparent governance, and open doors for investors and partners. |
| Vision (client's words, tidied)                 | To become a leading salt production and trading company in Ethiopia, and to expand our business across Africa and international markets.                |

[TODO(client)] The client writes the brand as "GODCUSBO", "Godcusubo" and "God-Cusbo". We use **GODCUSBO** until they confirm the official spelling.

## 1.2 Contact details

- Phones: 0915332081 and +251 93 500 0008 (primary); +251 93 073 2800 and +251 92 925 3376 (printed on product packs, secondary)
- WhatsApp: 0915332081 (prefilled message in the active language)
- Email: <afdherswalaalaha@gmail.com>
- Facebook: <https://web.facebook.com/profile.php?id=61596851503709>
- Head office: Godusbo town, Hargele District, Afdher Zone, Somali Region, Ethiopia
- Representative office: Jigjiga
- Branch and agency offices: Jigjiga, Godey, Harar, Dire Dawa, Negele Borana, Adama, Addis Ababa, Bale Robe, Gindhir

## 1.3 Facts and figures (use via tokens, confirm before launch)

| Token               | Value used                                                                      | Note                                                                                                                    |
| ------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `{{members}}`       | 4,295                                                                           | Client text says "4,295 male and 2,730 female". An earlier brochure says 4,295 total (2,730 men, 1,565 women). Confirm. |
| `{{permanent}}`     | 315                                                                             | Client text says 115. Brochures say 315. Confirm.                                                                       |
| `{{temporary}}`     | 750                                                                             | Consistent in all sources.                                                                                              |
| `{{families}}`      | about 15,000                                                                    | Families who benefit indirectly.                                                                                        |
| `{{branches}}`      | 9                                                                               | Plus the Godusbo head office.                                                                                           |
| Committees          | Steering/Meeting 7, Accounting 5, Auditing and Follow-up 2, Cooperative Board 7 | One brochure says the Board has 9. Confirm.                                                                             |
| Standard on packs   | CES 70:2017                                                                     | Never animated or counted. Confirm the certificate.                                                                     |
| Iodine level        | 20-40 mg/kg for iodized common salt at production; 30-40 mg/kg for table salt at production | Confirm the applicable product classification and documentation. |
| Current batch dates | MFG June 2025, EXP June 2028                                                    | From the product label.                                                                                                 |
| Governance rhythm   | General assembly every 6 months; elections every 3 years                        | From the client.                                                                                                        |

## 1.4 Voice and tone

Confident, warm, plain-spoken. Short sentences. Proof before hype. Write for an international reader: no idioms, dates explained ("2005 E.C., Ethiopian calendar"). Use "we" for the cooperative. Investor and partner copy is serious and specific, never promising returns.

---

# PART 2. DESIGN SYSTEM (applies to every section below)

**Mood:** fresh, calm, premium, trustworthy. A pale mint canvas, a large white rounded sheet, pastel mint panels behind small white cards, arch-topped frames, overlapping product cut-outs, bento grids, oversized typography, lots of whitespace. Everything is flat.

**Hard rules:** no box-shadow, drop-shadow, text-shadow or gradients anywhere. Depth comes from solid borders, flat tints, type scale, spacing and motion. Focus indicators use `outline`.

**Colors (tokens only, all derived from the logo):**

- forest (deep green, headings and dark sections)
- action (leaf green for buttons, white text at 4.5:1 or better; start at #1B8537 and lighten only while it passes)
- action-hover (darker green)
- lime (decoration on dark backgrounds only, never behind text)
- mint #DCEFD2, mint-wash #F1F8EC
- ink, ink-muted (4.5:1 or better on paper and mint), paper white, line

**Typography:** Poppins (400/500/600/700) for Latin; Noto Sans Ethiopic for Amharic (line-height about 1.7).

- Display: clamp(2.75rem, 6vw, 5rem), 600-700, leading 1.05, slight negative tracking
- H1 clamp(2.25rem, 4.5vw, 3.5rem); H2 clamp(1.75rem, 3vw, 2.5rem); H3 1.5rem; body 1rem/1.7 (max 60ch); small 0.875rem
- Eyebrow labels: 12px, 600, uppercase, tracking 0.08em, action green
- Tabular numerals for all figures; balanced headings; one hero word highlighted with a flat mint block behind it

**Layout:** 8px grid; 12 columns; container 1200px (wide sections to 1360px); section padding 96px desktop, 64px mobile; breakpoints 360, 480, 768, 1024, 1280, 1536.

**Shape:** radius scale 8, 12, 16, 24, pill. Borders: 2px solid on cards, inputs, buttons and frames; 1px on tables and dividers.

**Buttons:** pill shaped, 48-52px high, Poppins 600. Primary = action green with strong white text. Secondary = 2px outlined pill, fills green on hover. Text link = ink with an arrow that moves 4px on hover. On dark sections: white pill with forest text, or green pill with a 2px white border. Round 40-44px icon buttons for WhatsApp, language and menu.

**Cards:** white, 2px solid border, radius 16. Hover: border turns action green, card lifts 2-4px, background tints to mint-wash, arrow nudges. No shadow.

**Motion:** durations 150/220/360/600ms. Scroll reveal on every section (fade plus 16-24px rise, staggered 60-80ms, once). Count-up for {{members}}, {{permanent}}, {{temporary}} and {{families}} when scrolled into view (CES 70:2017 stays static). Sticky storytelling for the process section, slow marquee, gentle hero float, slow zoom on slider slides, View Transitions fade between pages. Everything reduced or off under `prefers-reduced-motion`.

**Images:** bordered rounded frames in fixed ratios (16:9, 4:3, 1:1, 3:4), lazy loaded, hero image priority. Product packs as transparent cut-outs. Many client photos are expected, so use sliders and albums. Placeholders are flat mint blocks with an icon.

**Dark "investor" sections:** forest background, paper text, lime used only as decoration, white-pill buttons. Used for INVEST WITH GODCUSBO and the closing CTA band, so the investment story feels distinct and premium.

---

# PART 3. NAVIGATION AND ROUTES

## 3.1 Header (glassy: translucent, blur, 1px bottom border)

Left: logo + GODCUSBO wordmark. Center: tabs. Right: WhatsApp round icon button, language toggle (EN | አማ), primary pill **Request a Quote**.

| Tab                | Goes to     | Dropdown items                                                                                |
| ------------------ | ----------- | --------------------------------------------------------------------------------------------- |
| About              | /about      | Our Story, Mission and Vision, Leadership Team, Governance and Transparency, Community Impact |
| Products           | /products   | Edible Salt, Industrial Salt, Livestock Salt                                                  |
| Production         | /production | Production Process, Capacity and Infrastructure, Centers and Branches                         |
| Markets and Export | /markets    | Market Opportunities, Export and Distribution                                                 |
| Invest             | /invest     | Why Invest, Business Partnerships                                                             |
| Gallery            | /gallery    | none                                                                                          |
| Contact            | /contact    | none                                                                                          |

The **Invest** tab is styled as a 2px outlined pill so it stands out from plain tabs. Mobile: logo, WhatsApp circle and menu circle; the menu is a bordered full-screen sheet with accordion groups and a pinned Request a Quote button. A sticky bottom action bar (Call, WhatsApp, Request a Quote) appears on every page except /quote and /contact.

## 3.2 Routes

| Route                               | Page                                                                     |
| ----------------------------------- | ------------------------------------------------------------------------ |
| /                                   | Home (long conversion landing page, Part 4)                              |
| /about                              | Our Story, Mission, Vision, Goals, Advantages                            |
| /products                           | Products overview                                                        |
| /products/edible-salt               | Iodized edible salt                                                      |
| /products/industrial-salt           | Industrial salt                                                          |
| /products/livestock-salt            | Livestock salt                                                           |
| /production                         | Production process, capacity, infrastructure, expansion plans            |
| /centers                            | Head office, branch offices, map                                         |
| /markets                            | Market opportunities (Ethiopia, Africa, international)                   |
| /export                             | Export and distribution                                                  |
| /invest                             | INVEST WITH GODCUSBO                                                     |
| /partnerships                       | Business partnerships                                                    |
| /leadership                         | Our Leadership Team and organizational structure                         |
| /governance                         | General assemblies, accountability, elections                            |
| /community                          | Community impact and public services                                     |
| /gallery                            | Photos and videos                                                        |
| /quote                              | Request a Quote / customer orders                                        |
| /contact                            | Contact and business inquiries                                           |
| /news                               | News, events, announcements (hidden everywhere while there are no items) |
| 404, error, robots.txt, sitemap.xml | System pages                                                             |

Out of scope for now (shown to nobody): member login, member registry, online voting, admin dashboard. Governance pages are informational.

## 3.3 Footer

Logo and a two-line blurb. Columns: About, Products, Production, Markets and Export, Invest, Contact. Contact block with phones, email and head office. Socials: Facebook (Afdher Salt Production) and WhatsApp. A large closing CTA band sits above the footer on every page. Bottom bar: copyright line only.

Footer blurb: "GODCUSBO is a member-owned salt production and trading cooperative from Godusbo, Somali Region, Ethiopia. Quality salt for a healthy community."

Copyright: "(c) 2026 Afdher Walaalaha Salt Production and General Trading Cooperative. All rights reserved."

---

# PART 4. HOME PAGE (section by section)

## H1. Hero

**COPY**

- Eyebrow: Godusbo | Somali Region | Ethiopia
- Headline: **High Quality Salt for a Healthy Life**
- Highlighted word: "Quality"
- Subline: GODCUSBO is a member-owned salt production and trading cooperative. We bring iodized edible, industrial and livestock salt from the natural Godusbo reserve to customers across Ethiopia, and we are building toward markets across Africa and beyond.
- Primary button: Request a Quote
- Text link: Invest with GODCUSBO
- Trust chips: Iodized | CES 70:2017 | 500 g and 50 kg packs | 9 branch offices | {{members}} members

**DESIGN**

- Two columns. Text on one side; on the other a large arch-topped, bordered image slider (3-5 production photos, slow crossfade with 1.00 to 1.05 zoom, pauses on hover and focus, dots and arrows).
- A transparent cut-out of the white jar and the 50 kg green bag overlaps the frame and floats gently.
- A bordered round "CES 70:2017" seal sits on the frame (static). Two small bordered chips float near it: "Iodized 20-40 mg/kg" and "500 g and 50 kg".
- Trust chips form a single bordered row under the buttons. On mobile the image sits under the text.

## H2. Network marquee

**COPY**
Godusbo (head office) | Jigjiga | Godey | Harar | Dire Dawa | Negele Borana | Adama | Addis Ababa | Bale Robe | Gindhir

**DESIGN**
Thin strip between 1px borders on a mint-wash background. Slow horizontal marquee in Poppins 500. Pauses on hover and focus, static under reduced motion.

## H3. Who we are

**COPY**

- Eyebrow: Who we are
- Heading: A cooperative built on salt, trust and community
- Body: GODCUSBO is the trading name of Afdher Walaalaha Salt Production and General Trading Limited Liability Cooperative. We were founded in 2005 E.C. (Ethiopian calendar) when small salt-producing and marketing cooperatives around Godusbo joined together. Today we turn the natural salt reserve beneath Godusbo into purified, packed and iodized salt for homes, industry and livestock, and we share the benefits with our members and the communities around us.
- Vision card: **Our vision.** To become a leading salt production and trading company in Ethiopia, and to expand our business across Africa and international markets.
- Link: Read our story

**DESIGN**
Left: image in an arch frame with a small bordered caption chip "Godusbo, Hargele District". Right: eyebrow, heading, body, and a forest-green bordered vision card with white text. Link is a text link with arrow.

## H4. Why GODCUSBO (bento grid)

**COPY**

- Heading: Why partners and customers choose GODCUSBO
- Tile 1, **A natural salt reserve.** Our head office sits on the Godusbo reserve, a natural source of salt that lets us produce at the source.
- Tile 2, **Quality you can check.** Edible salt must be iodized in accordance with Ethiopian Standard CES 70:2017. Iodine content must meet the specified limits at production, and packaging must clearly display the production date, expiry date, batch number, iodine content, and other required labeling information.
- Tile 3, **Owned by its members.** {{members}} cooperative members share in our success, and the cooperative answers to them.
- Tile 4, **A network across Ethiopia.** A head office and nine branch and agency offices help us deliver salt to customers in many parts of the country.
- Tile 5, **Real jobs, real families.** {{permanent}} permanent professionals and {{temporary}} seasonal workers, with about {{families}} families benefiting indirectly.
- Tile 6, **Giving back.** We have helped build a bridge, added classrooms to a secondary school, and supported clean water and families in need.

**DESIGN**
Bento grid on desktop (one wide tile, two tall tiles, three standard tiles), single column on mobile. Each tile: 2px border, icon in a mint circle, bold title, muted text. Tile 1 contains a looping muted video or a mini slider. Hover: border to action green, lift 2-4px, tint to mint-wash.

## H5. Numbers band

**COPY**

- {{members}} | Cooperative members
- {{permanent}} | Permanent staff
- {{temporary}} | Seasonal workers
- {{families}} | Families benefiting indirectly
- Static badge: CES 70:2017 | Standard printed on our iodized salt

**DESIGN**
Mint panel with a 2px border. Four big stat tiles (display size, tabular numerals) that count up from 0 once when scrolled into view; the fifth tile is a static badge with no animation. Final values reserved in width so nothing shifts; screen readers hear only the final value.

## H6. Our salt products

**COPY**

- Heading: Three kinds of salt, one standard of care
- **Iodized Edible Salt.** Edible salt must be iodized in accordance with Ethiopian Standard CES 70:2017. Iodine content must meet the specified production limits, and packaging must clearly display the required labeling information. Sold in 500 g retail jars and 50 kg bags. [View product]
- **Industrial Salt.** Pure, dependable salt for manufacturers and processing industries, supplied in quantities that suit your plant. Specifications on request. [View product]
- **Livestock Salt.** Salt for herders, farms and feed suppliers, packed in practical quantities. Specifications on request. [View product]
- Mini button on each card: Request price

**DESIGN**
Three arch-topped mint frames, each with a product cut-out overlapping the top edge and the name centered underneath. Hover: arch lifts and the border turns green. Edible is the visual lead (largest). Industrial and livestock use placeholder pack art until real photos arrive. [TODO(client): industrial and livestock specs and photos]

## H7. From salt flat to your table (sticky storytelling)

**COPY**

- Heading: From the Godusbo reserve to your table
- Step 1, **The reserve.** Natural salt found at Godusbo, our home and head office.
- Step 2, **Dug with the right equipment.** We use and keep developing machines and equipment for digging and producing salt.
- Step 3, **Purified.** Salt is purified before it goes anywhere near a pack.
- Step 4, **Iodized.** Edible salt must be iodized in accordance with Ethiopian Standard CES 70:2017. Iodine content must meet the specified production limits.
- Step 5, **Packed in the right sizes.** Prepared in different quantities, from 500 g jars to 50 kg bags.
- Step 6, **Delivered through our branches.** Branch and agency offices carry salt to customers across the country.
- Band under the section: Want to see how it works? Talk to us. [WhatsApp us] [Request a Quote]

**DESIGN**
Desktop: a pinned image or slider on one side changes as each numbered step scrolls past on the other side; a green progress line draws down the page. Mobile: stacked bordered step cards with a photo each. Step numbers are big outlined numerals.

## H8. Production capacity and infrastructure

**COPY**

- Eyebrow: Built to grow
- Heading: A production center ready for the next stage
- Body: Our production center at Godusbo brings together the natural reserve, digging and processing equipment, purification and packing under one roof. We are developing machines, equipment and techniques so we can produce more salt, at higher purity, for more customers.
- Spec card rows: Annual production capacity | Production facilities | Equipment | Storage and warehousing | Expansion plan
- Each row value: To be confirmed with the cooperative.
- Link: See capacity and infrastructure

**DESIGN**
A spec-sheet card (2px border, 1px row dividers) beside a warehouse photo in a bordered frame. Rows show a subtle "To be confirmed" tag until real numbers exist. [TODO(client): capacity in tons per year, list of equipment, facility size, storage, expansion roadmap, photos of the production center]

## H9. Market opportunities

**COPY**

- Heading: Three markets, one ambition
- **Ethiopia, our home market.** We sell purified salt to different parts of the country and keep winning new customers through our branch network.
- **Africa, our next horizon.** We aim to supply neighboring and regional markets as our capacity and partnerships grow.
- **International markets.** We welcome industrial buyers, importers and distributors who want a reliable source of pure salt.
- Link: Explore market opportunities

**DESIGN**
Three concentric or stepped bordered cards (home, region, world) with a simple flat map outline of Ethiopia, Africa and a globe icon. Each card has an arrow link. [TODO(client): any market data they want published]

## H10. INVEST WITH GODCUSBO (dark section)

**COPY**

- Eyebrow: Investment opportunities
- Heading: **Invest with GODCUSBO**
- Subline: We are a member-owned cooperative with a natural salt reserve, a growing network and a clear ambition: to become a leading salt production and trading company in Ethiopia and to grow across Africa and international markets. We are looking for serious investors and strategic partners who want to grow with us.
- Why invest (4 cards):
  - **A natural resource at the source.** Production starts at the Godusbo reserve, not at a distant supplier.
  - **A product people use every day.** Salt is a daily essential for households, industry and livestock.
  - **A proven cooperative base.** Established in 2005 E.C., with {{members}} members and a nationwide branch network.
  - **A clear growth path.** Modern production methods, wider markets, and export ambitions.
- Where investment can go (chips): Production expansion | Processing and packaging | Equipment and technology | Storage and logistics | Transport fleet | Export readiness
- How it works: 1. Introduce yourself. 2. Review the opportunity with our management. 3. Build the partnership.
- Primary button: Start an investor conversation
- Small line: Terms are discussed directly with our management and shaped around each partner's goals.

**DESIGN**
Full-bleed forest-green band with paper text. Large display heading. Four bordered cards (1px paper-tint borders, no fill difference needed) in a row. Chips are 2px outlined pills. The "How it works" row is a three-step horizontal timeline with outlined numerals. The button is a white pill with forest text, beside an outlined white pill "Download investor brief" (hidden until a PDF exists). Lime is used only for small decorative marks. Count-up not used here.

## H11. Business partnerships

**COPY**

- Heading: Partner with us
- Subline: We welcome companies interested in cooperation, distribution, technology and joint ventures.
- Tabs and copy:
  - **Distribution.** Become a GODCUSBO distributor and bring quality salt to your customers.
  - **Technology.** Help us modernize production, purification, packing and logistics.
  - **Joint ventures.** Build new salt products and markets together with an established cooperative.
  - **Importers and buyers.** Source pure salt for industrial or retail use.
- Each tab button: Talk to us about this (prefills the contact form with the topic)

**DESIGN**
Bordered tab bar (pill tabs) over a mint panel with a white card showing the tab's content, an icon and a CTA. Keyboard accessible tabs.

## H12. Export and distribution

**COPY**

- Heading: From Godusbo to your warehouse
- Subline: International buyers, distributors and importers are welcome. We supply retail packs and bulk quantities and deliver through our branch network.
- What we offer: Retail packs (500 g) | Bulk bags (50 kg) | Salt packed in different quantities | A branch and agency network | Transport coordination
- Steps: 1. Send an inquiry. 2. Receive a quote. 3. Confirm your order. 4. We pack and prepare it. 5. Transport and delivery.
- Primary button: Request an export quote
- [TODO(client): export documentation, minimum order quantities, ports and routes, Incoterms]

**DESIGN**
Left: a vertical bordered five-step timeline. Right: a mint panel with the offer list as checkmark rows and the CTA. A small flat route graphic (Godusbo to Djibouti or nearby ports) only if the client confirms routes; otherwise omit.

## H13. Governance and transparency

**COPY**

- Heading: A cooperative that answers to its members
- **Every six months: General Assembly.** All shareholders are invited to our general assembly, where we present income and expenditure, profits and losses, business and production performance, member benefits and profit distribution, and management's performance and accountability.
- **Every three years: Leadership elections.** Our management serves a three-year term. Shareholders elect their leaders democratically.
- Link: How governance works

**DESIGN**
Two large bordered cards side by side, each with a circular cycle graphic (6-month and 3-year rings) drawn in SVG with token colors. Below, a thin timeline showing "Assembly, Assembly, Assembly... Election". Informational only.

## H14. Leadership preview

**COPY**

- Heading: Meet our leadership team
- Subline: The people who guide GODCUSBO, represent our members and serve our customers.
- Card 1: **Siyad Bashir Muhumed**, General Representative, Jigjiga Office
- Other cards: Photo coming soon | Name and title to be added
- Link: See the full team

**DESIGN**
Three or four arch-framed portrait cards (3:4 ratio) with name and title underneath. Placeholder cards show a leaf icon and "Photo coming soon" on mint. Hover: lift and green border.

## H15. Community impact

**COPY**

- Heading: Growing with our community
- Cards: **A bridge** connecting the health center and Godusbo town. | **Five new classrooms** for the Godusbo secondary school. | **Clean drinking water** for the town. | **Water in dry seasons** when drought hits. | **Support for families in need.**

**DESIGN**
Horizontal scroll-snap row of bordered cards (photo on top, text below). Arrows and drag. Photo placeholders until supplied.

## H16. Gallery

**COPY**

- Heading: GODCUSBO in pictures
- Subline: Our reserve, our people, our salt.
- Button: See the full gallery

**DESIGN**
Full-width horizontal slider of bordered rounded images with captions, lightbox on click, keyboard and swipe. Supports dozens of images. Videos open in the lightbox with a poster.

## H17. FAQ

**COPY**

- **What is iodized salt, and why does it matter?** Iodine is a nutrient the body needs. Edible salt must be iodized in accordance with Ethiopian Standard CES 70:2017, with production limits of 20-40 mg/kg for iodized common salt and 30-40 mg/kg for table salt.
- **What pack sizes do you offer?** 500 g retail jars and 50 kg bags. Other quantities can be discussed.
- **Do you sell industrial and livestock salt?** Yes. Contact us with your needs and quantities and we will share specifications.
- **Where can I buy your salt?** Through our head office in Godusbo and our branch and agency offices in Jigjiga, Godey, Harar, Dire Dawa, Negele Borana, Adama, Addis Ababa, Bale Robe and Gindhir.
- **Do you export?** Expanding across Africa and into international markets is our goal. International buyers, importers and distributors are welcome to contact us to discuss supply.
- **How can I invest or partner?** Use the "Invest with GODCUSBO" form or contact us directly. Our management will respond personally.
- **How long does the salt keep?** Check the production and expiry dates printed on each pack. Our current batch carries a three-year shelf life.
- **How does the cooperative report to its members?** Through a general assembly every six months, covering finances, performance and management accountability.

**DESIGN**
Bordered accordion (2px, radius 16). The open item tints mint-wash and rotates a plus icon. Two columns on desktop.

## H18. Contact and business inquiries

**COPY**

- Heading: Let's talk business
- Subline: Investors, buyers, distributors, importers and partners: tell us what you need and our team will reply.
- Form (see Part 6)
- Side card: Phones, WhatsApp button, email, head office address, Facebook link.

**DESIGN**
Mint panel containing a white bordered form card on the left and a contact info card on the right. Inquiry type is a pill selector. WhatsApp button uses the WhatsApp icon. Success state replaces the form with a confirmation and reference code.

## H19. Closing CTA band (above footer, every page)

**COPY**

- Heading: Ready to work with GODCUSBO?
- Subline: Whether you want to buy, distribute or invest, we are one message away.
- Buttons: Request a Quote | Invest with GODCUSBO | WhatsApp icon button

**DESIGN**
Forest-green full-width band with rounded 24px corners inside the sheet. White pill and outlined white pill buttons. Oversized display text.

---

# PART 5. INNER PAGES

Every inner page uses: breadcrumb, compact hero (H1, one muted line, mint panel with an arch image), content in bordered cards and bento tiles, then the closing CTA band.

## /about

**COPY**

- H1: About GODCUSBO
- Intro: Afdher Walaalaha Salt Production and General Trading Limited Liability Cooperative, known as GODCUSBO, produces and trades salt from the natural reserve at Godusbo in Ethiopia's Somali Region.
- **Our story.** The cooperative was established in 2005 E.C. (Ethiopian calendar) when small salt-producing and marketing cooperatives around Godusbo joined together. Our aim was to upgrade and expand the production of natural resources, create jobs for members, and improve the benefits and shared interests of our {{members}} members.
- **Where we work.** Our head office is in Godusbo town, Hargele District, Afdher Zone, the place where natural salt is found. The Godusbo reserve allows us to continue salt production and marketing. Branch and agency offices in Jigjiga, Godey, Harar, Dire Dawa, Negele Borana, Adama, Addis Ababa, Bale Robe and Gindhir help deliver our salt to customers.
- **Our people.** {{permanent}} permanent professionals and {{temporary}} seasonal workers, and about {{families}} families who benefit indirectly. Every member of staff is dedicated to improving our services and our management. We run regular training sessions so our teams keep growing their knowledge and skills.
- **Our vision.** To become a leading salt production and trading company in Ethiopia, and to expand our business across Africa and international markets.
- **Our mission.** 1. Produce high-quality food salt. 2. Carry out domestic and foreign marketing. 3. Create job opportunities for cooperative members and the local population. 4. Develop machines and equipment for digging and producing salt, and promote salt production techniques. 5. Produce healthy, reliable, high-quality salt. 6. Win our customers' trust. 7. Become an effective competitor in the marketplace. 8. Promote sustainable salt production and offer associated services.
- **Our goals.** 1. Become a model best-quality salt producer. 2. Create the right conditions for producing and marketing the best food salt inside and outside the country. 3. Prove ourselves a highly appreciated production and service provider. 4. Build a thriving future for salt production that contributes to revenue and national economic growth. 5. Promote salt production through modern methods. 6. Become a reliable supplier of pure salt to salt-manufacturing industries in Ethiopia and abroad.
- **What we do.** We market our salt competitively in existing local markets, produce pure salt with the latest methods, purify and pack it in different quantities, and sell it to different parts of the country.
- **Our advantages.** Increasing our members' income. Sustainable salt production that can cover all existing market needs. Lasting business relationships with marketplaces.
- **In conclusion.** GODCUSBO plays an important role in the development of the regional economy. We work cooperatively and efficiently, searching for and producing quality salt so that we can succeed in the salt market.

**DESIGN**
Alternating white and mint-wash bands. Story in a two-column layout with an arch photo. Mission as a numbered bordered list (large outlined numerals), goals the same. A timeline component shows "2005 E.C. founded", then a placeholder for later milestones [TODO(client)]. A stats band repeats the four count-up numbers. Image slider closes the page.

## /products

**COPY**

- H1: Our salt products
- Intro: Edible, industrial and livestock salt from the Godusbo reserve, purified and packed in the quantities you need.
- Three large arch cards (copy as H6) and a comparison table: Use | Pack sizes | Standard | Specification | Order
- Edible: Table and cooking | 500 g, 50 kg | CES 70:2017 | 20-40 mg/kg common salt; 30-40 mg/kg table salt at production; required labeling | Request a quote
  - Industrial: Manufacturing and processing | Bulk [TODO(client)] | [TODO(client)] | On request | Request a quote
  - Livestock: Animal feeding | [TODO(client)] | [TODO(client)] | On request | Request a quote

**DESIGN**
Arch cards on top, bordered comparison table (1px dividers, sticky header) below. Mobile turns the table into stacked cards.

## /products/edible-salt

**COPY**

- H1: GODCUSBO Iodized Edible Salt
- Lead: Edible salt must be iodized in accordance with Ethiopian Standard CES 70:2017.
- Key facts: 20-40 mg/kg for iodized common salt at production | 30-40 mg/kg for table salt at production | 500 g retail jar and 50 kg bag | Packaging must display the production date, expiry date, batch number, iodine content and other required labeling information | Current batch: produced June 2025, expires June 2028
- Why iodized salt: Iodine is essential for health. Using iodized salt helps prevent iodine-deficiency disorders such as goiter and problems with mental development, hearing and sight.
- Health line (from the label): Use only iodized salt for your health.
- Packaging: **500 g jar.** Easy retail size for households and shops. **50 kg bag.** Bulk size for wholesalers and food businesses.
- Buttons: Request a quote | Chat on WhatsApp

**DESIGN**
Hero with a large product cut-out on a mint arch and a thumbnail slider (jar, bag, warehouse). Right side: facts in a bordered spec table. Packaging as two bordered cards with photos. FAQ accordion. Sticky mobile CTA.

## /products/industrial-salt

**COPY**

- H1: Industrial Salt
- Lead: Pure, dependable salt for manufacturers and processing industries. Our goal is to become a reliable pure salt supplier to industries in Ethiopia and abroad.
- Specifications, grades, packaging and delivery: Available on request. [TODO(client)]
- Buttons: Request specifications | Talk to our team

**DESIGN**
Same template as edible. Spec table rows show "Available on request" in a muted tag. A bordered "Tell us what your process needs" mini form (industry, monthly quantity, delivery city) replaces the missing specs.

## /products/livestock-salt

**COPY**

- H1: Livestock Salt
- Lead: Salt for herders, farms and feed suppliers, packed in practical quantities.
- Specifications, packaging and guidance: Available on request. [TODO(client)]
- Buttons: Ask about livestock salt | Chat on WhatsApp

**DESIGN**
Same template as industrial, with a herd or pastoral photo slider [TODO(client)] and a mini form (herd size, monthly quantity, location).

## /production

**COPY**

- H1: Production, capacity and infrastructure
- Intro: Everything starts at the Godusbo reserve and ends in a clean, labelled pack.
- **The process.** (six steps as H7)
- **Quality.** Edible salt must be iodized in accordance with Ethiopian Standard CES 70:2017. Iodine content must meet the specified production limits. Packaging must clearly display the production date, expiry date, batch number, iodine content, and other required labeling information.
- **Capacity and infrastructure.** Spec card from H8 in full. [TODO(client)]
- **Equipment.** We use and continue to develop machines and equipment for digging and producing salt. [TODO(client): equipment list and photos]
- **Expansion plans.** We aim to produce more, with higher purity and modern methods, to serve a growing home market and to reach African and international customers. [TODO(client): milestones and timing]
- **Training.** Regular staff training keeps our knowledge and skills current.
- CTA: Visit or partner with us

**DESIGN**
The sticky storytelling section (H7) as the page's centerpiece, then bordered capacity cards, an equipment photo slider, and an expansion roadmap shown as a horizontal bordered timeline with "To be confirmed" milestones.

## /centers

**COPY**

- H1: Centers and branches
- Intro: One production center and a network of branch and agency offices that bring our salt to customers.
- **Head office and production center.** Godusbo town, Hargele District, Afdher Zone, Somali Region.
- **Branch and agency offices.** Jigjiga | Godey | Harar | Dire Dawa | Negele Borana | Adama | Addis Ababa | Bale Robe | Gindhir
- Each branch card: name, role ("Facilitates delivery of our salt to customers"), phone, address [TODO(client)], "Get directions".

**DESIGN**
Left: bordered list with search and filters. Right: an OpenStreetMap map (no API key) with green markers in a bordered frame. The head office card is larger with a photo slider. Mobile: map on top, list below.

## /markets

**COPY**

- H1: Market opportunities
- Intro: Salt is a daily necessity for homes, industry and livestock, and our ambition is to serve all three, in more places.
- **Ethiopia.** We already sell purified salt in different parts of the country and keep adding customers. Our nationwide branch network helps us reach them.
- **Africa.** Our long-term plan is to expand across Africa as our capacity, partnerships and logistics grow.
- **International.** We want to supply industrial buyers, importers and distributors who need a reliable source of pure salt.
- **What buyers can count on.** Quality labelling, clear packaging sizes, a dependable source at Godusbo, and a cooperative that is open about how it is run.
- [TODO(client): market size, demand, import substitution or export figures only if the client supplies sourced data]
- CTA: Discuss your market with us

**DESIGN**
Three large stepped bordered cards (Ethiopia, Africa, International) with flat map graphics. A "what buyers can count on" four-icon row. A placeholder data tile reads "Market data coming soon" until real figures exist.

## /export

**COPY**

- H1: Export and distribution
- Intro: We welcome international buyers, distributors and importers. Tell us what you need and we will prepare a clear quote.
- **What we supply.** Retail packs (500 g), bulk bags (50 kg), and salt prepared in other quantities on request.
- **How it works.** (five steps as H12)
- **Distribution in Ethiopia.** Our branch and agency offices facilitate delivery of our salt to customers, and our team coordinates orders and transportation.
- **Documents and logistics.** [TODO(client): export documentation, minimum orders, ports, routes, Incoterms]
- CTA: Request an export quote

**DESIGN**
Process timeline, offer list in a mint panel, a bordered "Information buyers need" checklist with "Provided on request" tags, and the export quote mini form at the bottom.

## /invest

**COPY**

- H1: **Investment opportunities**
- Lead: Invest in the future of GODCUSBO salt production. We welcome investors, development partners and international companies interested in sustainable growth in Afdher Zone, Somali Region, Ethiopia.
- **Salt production expansion.** Increase salt production capacity, improve efficiency and introduce modern technologies.
- **Water supply and solar infrastructure.** Develop solar-powered water pumping systems, water canals, protected pipelines and reliable water access for salt production communities.
- **Modern salt processing factory.** Establish a modern factory for washing, refining, iodization, packaging and quality control.
- **Transportation and logistics.** Invest in heavy-duty salt transport trucks, improved road infrastructure and modern logistics and distribution systems.
- **Partnership opportunities.** Public-private partnerships, joint investment agreements, equipment financing, technical cooperation and development partnerships.
- **Why invest in GODCUSBO.** A natural salt reserve, opportunities to serve domestic and regional markets, potential employment creation and long-term business partnerships.
- **Who we welcome.** Investors, international companies, financial institutions and development organizations interested in working with GODCUSBO.
- **How we start.** Contact us by email or WhatsApp. Our management reviews the opportunity and discusses the information and terms directly with each partner.
- Investor inquiry actions: contact the management team by email or WhatsApp.
- Note under the actions: Terms are discussed directly with our management and shaped around each partner's goals.
- [TODO(client): investor brief PDF, opportunity details, capital needs, project descriptions]

**DESIGN**
Opens with the existing inner-page structure, investment opportunity sections, a production image slider and a direct contact CTA. Shows a bordered "Download investor brief" button only when a PDF exists. Adds a thin governance trust strip (assembly every 6 months, election every 3 years) when supported content is available.

## /partnerships

**COPY**

- H1: Business partnerships
- Intro: We welcome companies interested in cooperation, distribution, technology and joint ventures.
- Four partnership types with a short description each (as H11), then "What we look for": shared commitment to quality, long-term thinking, and respect for our members and community.
- CTA: Start a conversation

**DESIGN**
Four large bordered cards in a 2x2 bento, a partner logo grid ("Your logo here" placeholders in mint), and the contact form below.

## /leadership

**COPY**

- H1: Our leadership team
- Intro: The people who guide GODCUSBO, represent our members and serve our customers, government institutions and international partners.
- **Siyad Bashir Muhumed**, General Representative, Jigjiga Office
  - Bio: Siyad Bashir Muhumed represents GODCUSBO at the cooperative's Jigjiga office. He leads customer relations, develops market opportunities, promotes GODCUSBO salt products, coordinates orders and transportation, maintains business partnerships, and reports market activity to the cooperative's management.
  - Role: His role is to strengthen the cooperative's presence in Jigjiga, widen its market reach, and contribute to the sustainable growth of GODCUSBO.
  - Contact: Phone, email and WhatsApp [TODO(client): only if he agrees to publish them]
- **Organizational structure.** Our cooperative is run through four permanent committees: Steering (Meeting) Committee, 7 members; Accounting Committee, 5 members; Auditing and Follow-up Committee, 2 members; Cooperative Board, 7 members. [TODO(client): confirm numbers and add names]
- Other leaders: Photo coming soon. [TODO(client): names, titles, photos, bios, responsibilities]
- Note: Leaders serve a three-year term. This page is updated when new leaders are elected.

**DESIGN**
Grouped grid of arch-framed portrait cards (Management, Committees, Branch Representatives). Clicking a card opens a bordered panel with the bio, responsibilities and contact buttons. An organization chart in semantic HTML and SVG shows members, the general assembly, the Board and the three committees. Content is stored so photos and people can be swapped without code changes, and past management teams can be kept in an archive by term.

## /governance

**COPY**

- H1: Governance and transparency
- Intro: GODCUSBO belongs to its members. Here is how we stay accountable.
- **General Assembly every six months.** All shareholders receive the meeting announcement and can take part. Each assembly records the date, attendance, agenda and minutes, and publishes the reports and decisions.
- **What we present at every assembly.** Income and expenditure | Profits and losses | Business performance and production reports | Member benefits and profit distribution | Management performance and accountability
- **Leadership elections every three years.** Management serves a three-year term. Shareholders elect their leaders democratically, and the cooperative keeps the election dates, candidates, results and the history of previous management teams.
- **Member participation.** Shareholders follow cooperative activities, review meeting reports, understand financial performance and take part in important decisions.
- **Next general assembly.** Date to be announced. [TODO(client)]
- **Reports.** Published after each assembly. [TODO(client)]
- Our goal is a transparent, accountable and democratic cooperative where shareholders can monitor their cooperative and exercise their rights.

**DESIGN**
Two cycle graphics (6-month and 3-year), a bordered "what we present" checklist, and a calendar card with an empty state. No financial figures or documents are shown until supplied.

## /community

**COPY**

- H1: Community impact
- Intro: A cooperative is only as strong as its community.
- **Public services.** We have helped build a bridge connecting the health center and Godusbo town, expanded the Godusbo secondary school with five extra classrooms, helped find clean and sufficient drinking water for the town, supported water access in dry seasons, and given financial support to families in need.
- **Accomplishments.** Higher income for shareholders. Hundreds of markets connected to the cooperative. A visible increase in customers. A quality that has earned customers' trust.
- **Jobs.** {{permanent}} permanent professionals and {{temporary}} seasonal workers, with about {{families}} families benefiting indirectly.

**DESIGN**
Large photo cards, a before-and-after slider where photos exist [TODO(client)], and the counted stats band.

## /gallery

**COPY**

- H1: Photos and videos
- Filters: All | Production | Products | Branches | Community | Leadership | Transport
- Empty state: Photos from this album are coming soon.

**DESIGN**
Masonry grid in bordered rounded tiles, an album slider at the top, a lightbox with keyboard and swipe, captions in both languages, video tiles with a play button and poster, lazy loading. Built for dozens of images.

## /quote

**COPY**

- H1: Request a quote
- Intro: Tell us what you need. We will reply with a clear quote.
- Form (Part 6). Side card: reply promise "We reply as soon as we can" [TODO(client): confirm response time], WhatsApp button, phones.

**DESIGN**
Two columns: a white bordered form card and a mint contact card. Progress is a single page, five fields visible first, "More details" expands the rest.

## /contact

**COPY**

- H1: Contact us
- Intro: Investors, buyers, distributors, importers, members and partners: we would love to hear from you.
- Head office, phones, email, WhatsApp, Facebook, branch list, map, and the business inquiry form (Part 6).

**DESIGN**
Same as the home contact section, extended with the map, the branch list and a Facebook button.

## /news (hidden until items exist)

**COPY**

- H1: News and announcements
- Empty state: Our first update is on its way. Follow us on Facebook in the meantime.

**DESIGN**
Filter tabs (News, Events, Announcements), card grid with cover images, pinned item on top, a calendar view for events. The route, nav link, sitemap entry and footer link all stay hidden while the content list is empty.

## 404

**COPY**

- Heading: We could not find that page
- Text: The page may have moved. Try one of these instead.
- Buttons: Go to home | Request a quote

**DESIGN**
Centered bordered card on mint with a salt-crystal icon and three link tiles.

---

# PART 6. FORMS AND MICROCOPY

## Business inquiry form (home and /contact)

| Field        | Label                   | Placeholder                       | Notes                                                                                 |
| ------------ | ----------------------- | --------------------------------- | ------------------------------------------------------------------------------------- |
| inquiry_type | I am interested in      | none                              | Pills: Investing, Partnership, Buying salt, Distribution or import, Membership, Other |
| name         | Full name               | Your full name                    | required                                                                              |
| company      | Company or organization | Optional                          |                                                                                       |
| country      | Country                 | Where you are based               | required                                                                              |
| email        | Email                   | <name@company.com>                  | required                                                                              |
| phone        | Phone or WhatsApp       | +251...                           | optional                                                                              |
| message      | How can we help?        | Tell us a little about your plans | required, 10+ characters                                                              |

Button: Send inquiry | Success: **Thank you, we got your message.** Your reference is {{code}}. Our team will reply as soon as possible. | Secondary: Prefer WhatsApp? Chat with us | Error: Something went wrong. Please try again, or message us on WhatsApp.

## Investor form (/invest)

Fields: Full name | Organization | Country | Email | Phone or WhatsApp | Type of investor (Individual, Company, Fund or institution, Strategic partner) | Area of interest (multi-select: Production expansion, Processing and packaging, Equipment and technology, Storage and logistics, Transport fleet, Export readiness) | Message.
Button: Start the conversation | Success: **Thank you for your interest in GODCUSBO.** Our management will review your message and reply personally.

## Quote form (/quote)

Fields: Product (Edible, Industrial, Livestock) | Quantity and unit (kg, 50 kg bags, tons) | Packaging | Delivery city and country | Buyer type (Retailer, Wholesaler, Distributor, Importer, Industrial buyer, Livestock supplier) | Name | Company | Email | Phone or WhatsApp | Notes.
Button: Request my quote | Success: **Quote request received.** Reference {{code}}. We will contact you soon.

## Common behavior

Validation messages are friendly and specific ("Please enter a valid email address"). A hidden honeypot and rate limiting reduce spam. Every submission is emailed to <afdherswalaalaha@gmail.com>. A WhatsApp button always offers a prefilled summary as a fallback.

---

# PART 7. SEO METADATA

| Page          | Title                                   | Description                                                                                 |
| ------------- | --------------------------------------- | ------------------------------------------------------------------------------------------- |
| /             | GODCUSBO                                | High Quality Salt from Godusbo, Ethiopia                                                    | Member-owned salt producer in Godusbo, Somali Region. Iodized edible, industrial and livestock salt. Request a quote or invest with us. |
| /about        | About GODCUSBO                          | Our Story, Mission and Vision                                                               | Established in 2005 E.C. by salt-producing cooperatives around Godusbo. Meet the cooperative behind GODCUSBO salt.                      |
| /products     | Salt Products                           | Edible, Industrial, Livestock                                                               | Iodized edible salt, industrial salt and livestock salt from the Godusbo reserve in Ethiopia.                                           |
| /production   | Production, Capacity and Infrastructure | How GODCUSBO produces, purifies, iodizes and packs salt at Godusbo, and how we are growing. |
| /markets      | Market Opportunities                    | Ethiopia, Africa, International                                                             | Where GODCUSBO sells today and where we are heading: Ethiopia, Africa and international markets.                                        |
| /export       | Export and Distribution                 | Salt for Buyers and Importers                                                               | International buyers, distributors and importers: request an export quote from GODCUSBO.                                                |
| /invest       | Invest with GODCUSBO                    | Investment and Partnerships                                                                 | Invest in a member-owned Ethiopian salt cooperative with a natural reserve and a nationwide network.                                    |
| /partnerships | Business Partnerships                   | Distribution, Technology, Joint Ventures                                                    | Partner with GODCUSBO on distribution, technology and joint ventures.                                                                   |
| /leadership   | Our Leadership Team                     | The people leading GODCUSBO and its committees.                                             |
| /governance   | Governance and Transparency             | Six-month general assemblies, three-year elections and accountability at GODCUSBO.          |
| /community    | Community Impact                        | A bridge, classrooms, clean water and support for families around Godusbo.                  |
| /gallery      | Photos and Videos                       | The GODCUSBO reserve, people, products and community.                                       |
| /quote        | Request a Quote                         | Tell us your salt needs and receive a clear quote.                                          |
| /contact      | Contact GODCUSBO                        | Phones, email, WhatsApp, branches and a business inquiry form.                              |

Open Graph image: logo on mint with the tagline. JSON-LD: Organization, LocalBusiness and Product for each salt product.

---

# PART 8. AMHARIC (translate everything from this English master)

Style: warm, casual, everyday Amharic and Somali, as a friendly local business speaks to a customer. Short sentences. Direct, polite address. Common words over formal ones. Keep brand and technical terms (GODCUSBO, CES 70:2017, mg/kg). Every Amharic and Somali translation file is marked `TODO(client): native speaker review`.

| English              | Amharic starting point         |
| -------------------- | ------------------------------ |
| About                | ስለ እኛ                          |
| Products             | ምርቶቻችን                         |
| Production           | አመራረት                          |
| Markets and Export   | ገበያና ኤክስፖርት                    |
| Invest               | ኢንቨስት ያድርጉ                     |
| Gallery              | ፎቶዎች                           |
| Contact              | ያግኙን                           |
| Request a Quote      | ዋጋ ይጠይቁን                       |
| Invest with GODCUSBO | ከ GODCUSBO ጋር ኢንቨስት ያድርጉ       |
| Learn more           | ተጨማሪ ይወቁ                       |
| Chat on WhatsApp     | በዋትስአፕ ያውሩን                    |
| Call us              | ይደውሉልን                         |
| Send inquiry         | መልዕክት ላክ                       |
| Hero headline        | ጥራት ያለው ጨው ለጤናማ ሕይወት           |
| Success message      | ጥያቄዎን ተቀብለናል! በቅርቡ እንመልስልዎታለን። |

---

# PART 9. TODO(client) CHECKLIST

1. Confirm the official brand spelling (GODCUSBO, Godcusubo or God-Cusbo).
2. Confirm numbers: members (4,295 total, or 4,295 male and 2,730 female?), permanent staff (315 or 115?), Board size (7 or 9?).
3. Confirm the CES 70:2017 certificate and the iodine range.
4. Production capacity, facility size, equipment list, storage, expansion plans and photos.
5. Industrial and livestock salt specifications, pack sizes and photos.
6. Market data the client wants published, only if sourced.
7. Export details: documentation, minimum orders, ports, routes, Incoterms.
8. Investor brief PDF, opportunity details and any project descriptions.
9. Leadership: names, titles, photos, bios, responsibilities, and which contact details may be published.
10. Branch addresses, phones and photos.
11. Next general assembly date and any reports to publish.
12. Many photos and videos: production, products, centers, community, leadership, transport.
13. Native Amharic review of every translated string.
14. Preferred response time to inquiries, WhatsApp number to use, and a business email on the client's own domain.
