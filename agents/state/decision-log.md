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

## 2026-07-29 · 01-research · 2026-07-29-research · D-004
- **Decision:** Chose the "30-inch over-the-range microwaves (budget to mid)" cluster — GE JVM3160RFSS ($), Whirlpool WMH31017HS ($$), Samsung ME17R7021ES ($$) — as the next roundup, opening the empty `microwaves` category. Brief written to `content-pipeline/research/2026-07-29-over-the-range-microwaves.md`; three registry entries appended (all `PENDING_AFFILIATE_ID` + manufacturer fallback).
- **Why:** `microwaves` is empty (only `built-in-dishwashers` covered per published-index.json), so category-balance favors it; "best over the range microwave" is unused and an evergreen commercial query with 30"-fit/venting-CFM as the gating buyer questions — exactly the fit/venting lens BRAND.md promises; all three carried by our registered programs (AJ Madison confirmed). Runners-up (30" electric ranges, French-door refrigerators) deferred for broader/costlier spec surfaces.
- **Desired result:** Article, once published + indexed, earns first organic impressions on "best over the range microwave" / OTR-fit queries within 4–8 weeks of affiliate IDs + indexing; establishes the microwaves category. Review by 2026-09-30.
- **Review:** pending
