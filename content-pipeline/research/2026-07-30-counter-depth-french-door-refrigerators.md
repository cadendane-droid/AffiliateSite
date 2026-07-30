# Research brief — counter-depth French-door refrigerators

- **Date:** 2026-07-30
- **Agent run:** 2026-07-30-research (01-research)
- **Cluster:** 36-inch counter-depth French-door refrigerators, three brands, budget-to-premium
- **Category:** refrigerators
- **Target article:** roundup — `/appliances/refrigerators/best-counter-depth-french-door-refrigerators/`
- **Primary keyword:** best counter-depth french door refrigerator
- **Status:** UNCONSUMED

> ⚠️ **Sourcing-degradation caveat (read before using this brief as a spec source).** During this
> run, direct fetches of manufacturer and major-retailer spec pages (lg.com, whirlpool.com,
> geappliances.com, ajmadison.com asset PDFs, Home Depot) were blocked by those sites' bot
> protection (HTTP 403 through the agent proxy; the proxy itself reported healthy with no relay
> failures). The values below were therefore compiled from web-search result snippets that quote
> those same manufacturer/retailer pages, with the source URL recorded for each. This follows the
> degrade-gracefully doctrine (00-common §2): a partial, honestly-flagged run over a guessed one.
> **Before 02-writer publishes any number from this brief, it MUST re-verify each value against the
> listed source URL on a working fetch — especially the exact required cutout/opening dimensions,
> which no source in this run stated numerically (recorded below as `not published (this run)`).**
> Any mismatch: correct the value and log it. All three registry entries are `PENDING_AFFILIATE_ID`
> (all appliance programs remain un-joined — see Flags).

## Products & sourced claims

### Whirlpool WRFC2036RZ (registry: `whirlpool-wrfc2036rz`)

| Claim | Value | Source |
|---|---|---|
| Overall dimensions (H×W×D) | 70.13" H × 35.63" W × 29.38" D (35.63" = 35-5/8") | ajmadison.com listing + Whirlpool spec sheet (documents.trailappliances.com/…/WRFC2036RZ_Specifications.pdf) — RE-VERIFY |
| Total capacity | 20 cu. ft. | whirlpool.com product page WRFC2036RZ + ajmadison.com — RE-VERIFY |
| ENERGY STAR | Yes | Whirlpool listing + ENERGY STAR cert (device.report/energystar/3554163) — RE-VERIFY |
| Ice / water | Internal icemaker + internal water dispenser | ajmadison.com listing — RE-VERIFY |
| Door-swing clearance | 3-3/4" (9.5 cm) minimum between the fridge and a fixed wall for the door to open | Whirlpool user/installation guide (device.report/manual/14629370) — RE-VERIFY |
| Required cutout / opening (W×H×D) | not published (this run) — pull from Whirlpool installation instructions before publishing | Whirlpool install guide (device.report/manual/14629370) — NEEDS FETCH |
| Price band | $ (lowest of the three; ~ budget end of the counter-depth band) | multiple retailer listings (abt.com, us-appliance.com) relative to cluster — RE-VERIFY |
| Owner pattern: clean counter-depth look at the lowest price in class; internal (non-through-door) dispenser is the simpler, fewer-failure-point choice; fewer premium features than the LG/GE | recurring theme, not a single review | verified-purchase reviews across multiple retailers + buyer-guide consensus (yaleappliance.com blog; buyer guides) — pattern, not a quote |

Note: Home Depot lists the width as "35 in" (rounded); the spec-sheet figure is 35.63". Treated as a
rounding discrepancy, not a conflict — publish the spec-sheet value (35-5/8").

### GE GWE23GYNFS (registry: `ge-gwe23gynfs`)

| Claim | Value | Source |
|---|---|---|
| Overall height | 69-7/8" to top of hinge; 69" to top of case | geappliances.com product page + ajmadison SPECS_GWE23GYNFS.pdf — RE-VERIFY |
| Overall width | 35-3/4" | geappliances.com + us-appliance.com — RE-VERIFY |
| Overall depth | 31-1/4" with handle; 29-3/4" without handle | geappliances.com + us-appliance.com — RE-VERIFY |
| Total capacity | 23.1 cu. ft. | geappliances.com product page GWE23GYNFS — RE-VERIFY |
| ENERGY STAR | Yes (ENERGY STAR qualified) | geappliances.com product title — RE-VERIFY |
| Ice maker | Internal filtered ice maker (no through-door dispenser) | geappliances.com + ajmadison.com — RE-VERIFY |
| Cooling | TwinChill evaporators (separate fresh-food / freezer climates) | geappliances.com — RE-VERIFY |
| Required cutout / opening (W×H×D) | not published (this run) — pull from GE installation spec before publishing | products.geappliances.com/appliance/gea-specs/GWE23GYNFS/install — NEEDS FETCH |
| Price band | $$ (mid of the three) | retailer listings (bestbuy.com, ajmadison.com) relative to cluster — RE-VERIFY |
| Owner pattern: strongest long-term reliability of the three; internal ice maker preferred for fewer failure points; largest usable capacity without a through-door dispenser | recurring theme, not a single review | J.D. Power / Yale reliability rankings (GE, Bosch, Whirlpool highest in counter-depth) + retailer reviews — pattern |

### LG LRFVC2406S (registry: `lg-lrfvc2406s`)

| Claim | Value | Source |
|---|---|---|
| Overall dimensions (H×W×D) | 70-1/4" H × 35-3/4" W × 30-3/4" D (with handles); Amazon lists 70.1" × 35.7" × 30.7" | lg.com product page LRFVC2406S + amazon.com listing — RE-VERIFY |
| Total capacity | **Conflicting sources:** marketed/model-named "24 cu. ft."; LG spec sheet + LG Business page + Amazon state **23.5 cu. ft.** total. Publish 23.5 (the spec-sheet figure); note "sold as 24 cu ft." | lg.com/us/business/refrigerators/lg-lrfvc2406s + LG builder spec sheet (lg.com/us/business/download/…CT00021979…) + amazon.com — RE-VERIFY |
| Fridge / freezer split | 15.4 cu. ft. fresh food / 8.1 cu. ft. freezer | LG Business spec page + LG builder spec sheet — RE-VERIFY |
| ENERGY STAR | Yes (ENERGY STAR certified) | lg.com product page + retailer listings — RE-VERIFY |
| Ice / dispenser | InstaView Door-in-Door; Craft Ice maker; external through-door water + ice dispenser | lg.com product page LRFVC2406S — RE-VERIFY |
| Required cutout / opening (W×H×D) | not published (this run) — pull from LG installation manual before publishing | lg.com LRFVC2406S support/installation docs — NEEDS FETCH |
| Price band | $$$ (highest of the three; InstaView + Craft Ice premium) | retailer listings (abt.com, us-appliance.com) relative to cluster — RE-VERIFY |
| Owner pattern: most features (InstaView glass panel, Craft Ice, door-in-door); through-door dispenser adds convenience but is a more common failure point; some older-LG ice-maker complaints reported | recurring theme, not a single review | Consumer Reports 2026 survey + r/Appliances threads + retailer reviews — pattern, not a quote |

## Cluster rationale

- Three different brands ✔ (Whirlpool, GE, LG) — no two products share a maker.
- Same product type ✔ (36-inch, counter-depth, French-door refrigerators).
- One category ✔ (`refrigerators`).
- Strictly a major home appliance ✔ — need-driven replacement; the fit/noise/energy/reliability
  lens applies directly, and **fit is the gating spec**: counter-depth buyers are specifically
  trying to sit flush with cabinetry, so overall depth (with vs. without handles) and the required
  opening are the make-or-break numbers this brand exists to nail.
- Spans price bands $ → $$$ (Whirlpool budget, GE mid, LG premium), keeping the cluster comparable
  while giving the roundup a clear top/budget/efficiency split to fill.
- Category balance ✔ — the site currently has **zero** refrigerator roundups (only one
  refrigerator-tagged guide); refrigerators are the single highest-value appliance category and are
  wide open in `published-index.json`.
- Seasonality ✔ — publishing 2026-07-30 targets the 4–8-week indexing window (D-001/D-003) landing
  right into Labor Day (2026-09-07), the largest US appliance-sale event; refrigerators and laundry
  are the headline Labor Day categories.
- Search opportunity ✔ — "best counter-depth french door refrigerator" and "counter depth vs
  standard depth" are standing high-intent commercial queries; evidence of active head-to-head
  comparison in buyer guides and the Yale "LG vs Samsung counter-depth" comparison.

## People-also-ask questions (for the article's FAQ; searcher phrasing)

1. What is the difference between counter-depth and standard-depth refrigerators?
2. Do counter-depth French-door refrigerators actually fit flush with my cabinets?
3. How much cabinet opening / cutout width do I need for a 36-inch refrigerator?
4. Are counter-depth refrigerators worth it if you lose interior capacity?
5. Which counter-depth French-door refrigerator brand is most reliable?
6. Is an internal ice maker more reliable than a through-the-door dispenser?

## Explicitly NOT claimed (integrity rule 1)

No first-hand testing, installation, measurement, or use of any unit. Every performance,
reliability, and fit statement is attributed to a manufacturer spec page/spec sheet, ENERGY STAR
certification, published reliability rankings, or a recurring owner-review pattern across multiple
retailers — never a single anecdote presented as consensus, and no fabricated or paraphrased-as-real
quotes. No review counts are stated. Required cutout/opening dimensions are recorded as
`not published (this run)` rather than estimated; the LG total capacity is recorded as a conflict
(24 marketing vs. 23.5 spec sheet) rather than reconciled to the nicer number.

## Also considered (excluded, with reasons — feeds the article's "competition" block)

| Product | Exclusion reason | Basis |
|---|---|---|
| Samsung RF23-series counter-depth French door | Ranks lowest for owner satisfaction in Consumer Reports' 2026 survey; compressor and ice-maker complaints are the most common on r/Appliances after year two — kept out of the top cluster on reliability grounds | Consumer Reports 2026 survey + r/Appliances threads — RE-VERIFY |
| KitchenAid KRFC300-series counter-depth | Strong build but overlaps the GE on features at a higher price; panel-ready/premium positioning pushes it above this cluster's comparability band | bestbuy.com / kitchenaid.com listings — RE-VERIFY |
| LG LRFVS-/LRFGC-series (larger 26–27 cu ft counter-depth) | Same brand as the chosen LG and a step up in size/price; excluded to keep one product per brand and a comparable 20–23.5 cu ft band | lg.com listings — RE-VERIFY |
| Bosch 800-series counter-depth French door | High reliability, but typically panel-ready/premium and priced above the cluster's budget-to-mid center of gravity | Yale reliability rankings + retailer listings — RE-VERIFY |

## Flags (owner / manual action needed)

- **Affiliate programs not joined.** All three products map to programs still marked
  `PENDING_SIGNUP` in `src/data/affiliate-links.json` (Whirlpool→`home-depot`, GE→`home-depot`,
  LG→`best-buy`). Registry entries were appended this run with `url: PENDING_AFFILIATE_ID` and a
  manufacturer `fallbackUrl`; links resolve to the fallback (still `rel=sponsored`) until the owner
  completes Home Depot (Impact) and Best Buy (Impact/CJ) signups.
- **Cutout dimensions need a working fetch.** The exact required opening (W×H×D) for each model was
  not obtainable this run (manufacturer-page bot protection). Install-doc URLs are recorded per
  product; 02-writer must fetch and verify these before the fit section is published, or render them
  `not published`.
