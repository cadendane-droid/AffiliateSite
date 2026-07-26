# Learnings Repository — what works, with evidence

Shared knowledge base for all agents. **02-writer reads this before every draft; 04-seo appends
settled experiment outcomes; 05-meta and 04-seo append externally researched best practices
(with sources).** Each entry is a reusable rule, not a diary. When our own experiment data
contradicts an external best practice, our data wins — update the entry, don't delete it
(strike it through and note the evidence).

Entry format: `L-NNN · <rule> · Evidence: <internal experiment id | external source> · Status: adopted | testing | rejected`

## Article structure (external priors from top-performing affiliate reviewers — Wirecutter, OutdoorGearLab, NYT-style commerce content; verify against our own data as it accumulates)

- **L-001** · Answer first: the verdict (top pick / budget / lightweight) must be visible without scrolling. Readers arriving from "best X" queries want the answer, then the justification. · Evidence: universal pattern across Wirecutter/OGL-class sites; our verdict box + `verdictPosition: top` default. · Status: adopted (A/B-able via `verdictPosition`)
- **L-002** · Jump-link table of contents near the top increases engagement on long comparisons and earns sitelink-style SERP features. · Evidence: standard on top commerce content; implemented as JumpNav. · Status: adopted
- **L-003** · "How we picked" + "The competition (what we cut and why)" blocks build trust and capture long-tail queries for excluded products. · Evidence: Wirecutter's signature blocks; our Methodology + AlsoConsidered components. · Status: adopted
- **L-004** · FAQ written in people-also-ask phrasing wins featured snippets and AI-assistant citations. · Evidence: widely documented SERP behavior; FAQPage JSON-LD emitted. · Status: adopted
- **L-005** · CTA density: one CTA per product section + verdict box outperforms link-stuffing; excessive links depress per-link CTR and read as spam. · Evidence: external affiliate-marketing consensus; needs internal confirmation. · Status: testing
- **L-006** · Product images near the CTA lift click-through vs text-only sections. · Evidence: external consensus; only verified images allowed (see D-002). · Status: testing

## Tone & voice

- **L-007** · Plainspoken, trade-off-naming copy converts better with enthusiast audiences than hype; "what you give up" sections increase trust-to-click. · Evidence: brand thesis + external pattern (enthusiast forums punish hype); confirm with time-on-page + CTR. · Status: testing

## Measurement constraints (read before designing experiments)

- **L-008** · This is a static site with no per-user bucketing: experiments are pre/post on one article (time comparison) or matched-cohort across similar articles — never call them randomized. Minimum sample before judging: 200 article_views per arm. · Evidence: architecture. · Status: adopted
- **L-009** · AI crawlers don't execute JS, so PostHog cannot see crawler visits on GitHub Pages. The measurable AEO signal is **referral traffic from assistant domains** (chatgpt.com, perplexity.ai, claude.ai, gemini.google.com, copilot.microsoft.com) — tracked on the "HeavyHiker · AI Search" dashboard. Crawler-level visibility requires a CDN/proxy with logs (add Cloudflare when the custom domain lands). · Evidence: architecture. · Status: adopted

## External priors — researched 2026-07-21 (04-seo, first-run monthly research). Unvalidated on our own data; must win an internal experiment before becoming a directive.

- **L-010** · CTA copy specificity: an outcome-specific verdict/CTA label (e.g. naming the product or the action) is reported to out-convert generic labels like "click here"/"view", and keeping the primary CTA above the fold matters. Multiple 2026 CRO write-ups claim outcome-specific copy + above-fold CTA + a comparison table on multi-product pages together lift affiliate CTR ~40–80%. · Evidence: external secondary sources — [sender.net CTA statistics](https://www.sender.net/blog/call-to-action-statistics/), [6smarketers CTA optimization](https://6smarketers.com/10-cta-optimization-tactics-for-higher-conversions/), [automatetoprofit affiliate CRO](https://automatetoprofit.com/conversion-rate-optimisation-affiliate-pages/) (direct fetch 403-blocked 2026-07-21; figures are as-reported in search summaries, not independently verified). Distinct from L-005 (CTA density): this is about label wording, which maps to our `cta` experiment type. · Status: testing
- **L-011** · AEO extraction structure: a page that pairs a question-matched heading with a short direct answer (~≤40 words) backed by sourced data and wrapped in FAQPage schema gives AI answer engines multiple extraction points and is reported to earn citations "within weeks". Zero-click is high (~65% overall; ~83% on AI-Overview-triggered queries per 2026 stats), but commercial/comparison queries retain meaningful organic CTR. · Evidence: external secondary sources — [cmswire AEO data](https://www.cmswire.com/digital-experience/is-aeo-actually-working-the-data-behind-the-hype/), [Frase AEO guide](https://www.frase.io/blog/what-is-answer-engine-optimization-the-complete-guide-to-getting-cited-by-ai), [GoodFirms AI SEO stats](https://www.goodfirms.co/resources/seo-statistics-ai-search-rankings-zero-click-trends) (direct fetch 403-blocked 2026-07-21). Refines L-004; the answer-phrasing lever is 06-ai-search's to test. · Status: testing

## AEO — AI-search optimization (06-ai-search)

- **L-012** · For a brand-new site, the on-page AEO levers (answer-first verdict/summary, people-also-ask FAQ + FAQPage schema, specific entity naming, freshness dates, extraction-ready descriptions) can all already be in place at launch — in which case citation absence in the first weeks is NOT a phrasing problem. The binding constraint is indexing + domain authority + time: assistants cite established reviewers, and an unindexed few-days-old domain cannot be cited regardless of on-page quality. Implication: 06 should NOOP on content until the site is indexed (verify with a `site:` search each run), spending early runs establishing the baseline and standing spot-checks rather than forcing edits that have no measurable lever. · Evidence: `2026-07-26-aisearch` run — 0 assistant-domain referrals over 30d (PostHog SQL), 0/5 standing spot-check citations, site not indexed (`site:` search empty); all six 06 content levers already present from D-001. · Status: adopted
