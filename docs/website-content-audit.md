# GODCUSBO website content audit

Source: `docs/content.md` (the supplied English master brief), current routes, and active components. The content brief is the factual source of truth; the existing JSX is treated as an implementation snapshot, not editorial authority.

## Route map and hierarchy

| Route | Purpose/audience | Preserve | Primary action | Media role |
|---|---|---|---|---|
| `/` | Establish producer identity for buyers, partners, and investors | Origin, products, reserve, distribution, contact | Request a quote | `home.hero`, `home.production` |
| `/about` | Explain cooperative identity and history | 2005 E.C., mission, vision, people | Read the company story | `about.cooperative` |
| `/products` | Orient commercial buyers | Three product categories and known specifications | Request a quote | `products.overview` |
| Product routes | Answer product-specific buying questions | Edible facts; industrial/livestock on-request limits | Request product information | `products.edible` and confirmed future roles |
| `/production` | Demonstrate source-to-pack process | Reserve, purification, iodization, packing | Request specifications | `production.extraction`, `production.processing` |
| `/centers` | Explain production center and network | Godusbo and listed branches | Contact the team | Branch data requires confirmation |
| `/markets` | Separate current domestic activity from ambitions | Ethiopia, Africa, international goals | Discuss distribution | Production/logistics media after review |
| `/export` | Help importers understand inquiry steps | Retail/bulk quantities and on-request details | Request an export quote | Logistics media requires review |
| `/invest` | Give serious partners an opportunity overview | Investment areas, cooperative governance | Discuss investment | Production/facility media |
| `/partnerships` | Explain distribution, technology, joint venture routes | Four partnership types | Start a conversation | Company/production media |
| `/leadership` | Identify confirmed representatives and structure | Siyad entry and committees | Contact the office | `leadership.portraits` only after approval |
| `/governance` | Explain accountability | Six-month assembly, three-year elections | Review governance | No invented reports |
| `/community` | Show supported public initiatives | Bridge, classrooms, water, family support | Learn about community work | Community media after subject review |
| `/gallery` | Comprehensive media archive | Existing layout and functionality | Browse media | All approved albums |
| `/quote` | Collect a structured local inquiry | Product, quantity, packaging, delivery, buyer | Continue via WhatsApp/email | None required |
| `/contact` | Provide verified contact channels | Phones, email, Facebook, WhatsApp, office | Call or contact | Optional office media |

## Repetition and content decisions

- Product descriptions, contact facts, branch names, and organization facts should have one typed source rather than independent JSX copies.
- Statistics are not publication-safe until the client confirms members, permanent staff, board size, standard documentation, and product details.
- “Leading”, export expansion, and investment language must remain ambitions, not current-status claims.
- The supplied brief contains design instructions that conflict with the reconstruction brief; arches, floating packs, fake seals, animated counters, marquees, glass navigation, and generic card grids are not carried forward.
- The current quote/investor forms are frontend-only. They must not show fake submission success or invented reference codes.
- `/news` remains unpublished while there are no real items.

## Required client confirmations

See `docs/TODO-CLIENT.md`. The highest priority confirmations are brand spelling, numerical facts, product specifications, certification documentation, export capability/details, leadership identity approvals, branch contacts, media captions, and Amharic review.
