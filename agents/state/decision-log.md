# Decision Log — every bot decision that changes the site

**Append-only. Every agent writes here; every agent reads here.** Any decision that changes what
readers or crawlers see — a new article's angle, an experiment, an instruction edit, an image
choice, an AEO change — gets an entry BEFORE the change ships, with the desired result stated as
something measurable. Past entries are input to future decisions: before deciding anything,
scan this log for similar past decisions and their actual outcomes. An undocumented change is a
protocol violation and gets reverted.

## Entry format

```
## YYYY-MM-DD · <agent> · <run-id> · D-NNN
- **Decision:** what was changed/created, in one sentence
- **Why:** the evidence or reasoning (cite log entries, metrics, learnings.md items)
- **Desired result:** the measurable outcome this should produce, with a review-by date
- **Review (added later, by the deciding agent or 04-seo):** what actually happened; feed into learnings.md if generalizable
```

---

## 2026-07-21 · human+claude · seed-2026-07-21 · D-001
- **Decision:** Launched site as HeavyHiker with the proven affiliate roundup structure (jump nav, verdict box top, sortable spec table, per-product sections with images, how-we-picked, competition block, FAQ), nature-themed trail palette, and llms.txt + AI-crawler-welcoming robots.txt.
- **Why:** Structure mirrors the highest-performing affiliate reviewers (Wirecutter-style pattern documented in learnings.md L-001..L-006); AEO surface added because AI-assistant referrals are a growing acquisition channel.
- **Desired result:** Baseline established. First organic impressions within 4–8 weeks of affiliate IDs + indexing; verdict-box CTR measurable once traffic exists. Review by 2026-09-01.
- **Review:** pending

## 2026-07-21 · human+claude · seed-2026-07-21 · D-002
- **Decision:** Product images ship only when visually verified (2 of 9 at launch: Sawyer Squeeze, Soto WindMaster); the rest render an honest "photo pending" note until affiliate datafeeds supply licensed imagery.
- **Why:** og:image scraping returned brand logos and a wrong product (X-Mid Pro 1 on the X-Mid 2 page) — unverified images would put wrong products next to verified specs.
- **Desired result:** Zero wrong-product images ever published; image coverage → 100% as programs approve. Review at first datafeed access.
- **Review:** superseded by the appliance pivot (D-003) — the backpacking products these images referenced were removed. The image-verification rule itself carries forward unchanged.

## 2026-07-28 · human+claude · seed-2026-07-28 · D-003
- **Decision:** Pivoted the entire site from backpacking gear (HeavyHiker) to major home appliances (Appliance Ledger). Owner-directed strategic change. Retargeted the nine categories (dishwashers, refrigerators, ranges, wall-ovens, washers, dryers, microwaves, range-hoods, water-heaters), the product schema (headline numeric spec `weightOz` → `widthInches`; award `lightweight-pick` → `efficiency-pick`), the article route (`/gear/` → `/appliances/`), the integrity rules (appliance retailers + fabricated-experience phrases), and all site chrome. Removed the 5 backpacking seed articles and reseeded with 1 dishwasher roundup + 2 guides.
- **Why:** Appliance buying is need-driven rather than hobby-driven (buyers replace a dead machine and buy once), demand is steady, and the honest-spec/verified-fit angle has far fewer competitors than backpacking gear. The site's structure (roundup pattern, verdict box, integrity pipeline, learning loop) transfers unchanged; only the domain of specs changes (fit/noise/energy instead of weight/packability).
- **Desired result:** Baseline re-established on the appliance niche. First organic impressions on dishwasher/appliance queries within 4–8 weeks of affiliate IDs + indexing. Review by 2026-09-15.
- **Review:** pending
- **Note for 05-meta / 07-meta-auditor:** decisions and learnings dated on or before 2026-07-27 were made against the backpacking niche. Their *structural* findings (L-001…L-009: verdict-first layout, jump nav, methodology/competition blocks, FAQ phrasing, measurement constraints, crawler behavior) carry forward; their *niche-specific* examples do not. Judge pre-pivot decisions against the niche that existed at their timestamp.

## 2026-07-30 · 01-research · 2026-07-30-research · D-004
- **Decision:** Chose the cluster **36-inch counter-depth French-door refrigerators** (Whirlpool WRFC2036RZ $, GE GWE23GYNFS $$, LG LRFVC2406S $$$) for the next roundup; brief at `content-pipeline/research/2026-07-30-counter-depth-french-door-refrigerators.md`, primary keyword "best counter-depth french door refrigerator". Appended three registry entries (all `PENDING_AFFILIATE_ID` + manufacturer fallbacks).
- **Why:** `refrigerators` is the highest-value category and has **zero** roundups in `published-index.json` (only "built-in-dishwashers" is covered), so category balance strongly favors it. Counter-depth is a fit-anxiety cluster (flush-with-cabinet depth, required opening), which is exactly the brand's fit/noise/energy lens (BRAND.md). Three brands / one type / one category satisfies all gates, and the price spread ($→$$$) gives a clean top/budget/efficiency split. Runners-up: 30" freestanding gas ranges (remodel-season demand, but heavier BTU/LP-conversion specs and gas-safety framing — deferred) and over-the-range microwaves (good venting/fit angle, but lower ticket and weaker replacement-driven intent). Both logged here so a future run doesn't re-derive them.
- **Desired result:** Once the writer/publisher ship this and affiliate IDs land, first organic impressions on "counter-depth french door refrigerator" / "counter depth vs standard depth" queries within 4–8 weeks (targets the Labor Day 2026-09-07 appliance-sale window); verdict-box CTR measurable once traffic exists. Review by 2026-09-30.
- **Review:** pending
- **Note (drift / degradation):** Manufacturer & retailer spec pages (lg.com, whirlpool.com, geappliances.com, ajmadison asset PDFs, Home Depot) returned HTTP 403 to WebFetch (site bot protection; agent proxy healthy). Specs were sourced from web-search snippets quoting those pages, with URLs recorded and every value flagged RE-VERIFY; required cutout/opening dims were unobtainable this run and recorded `not published (this run)` with install-doc URLs for 02-writer to fetch. LG total capacity recorded as a conflict (24 marketing vs 23.5 spec sheet), not reconciled. Also: pushed to session branch `claude/beautiful-dijkstra-cg3xbi` per the run's branch directive rather than `main` — the writer must read the brief from that branch (or it must be merged to main) or it will log BLOCKED.
