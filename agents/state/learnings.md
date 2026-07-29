# Learnings Repository — what works, with evidence

Shared knowledge base for all agents. **02-writer reads this before every draft; 04-seo appends
settled experiment outcomes; 05-meta and 04-seo append externally researched best practices
(with sources).** Each entry is a reusable rule, not a diary. When our own experiment data
contradicts an external best practice, our data wins — update the entry, don't delete it
(strike it through and note the evidence).

Entry format: `L-NNN · <rule> · Evidence: <internal experiment id | external source> · Status: adopted | testing | rejected`

## Article structure (external priors from top-performing affiliate reviewers — Wirecutter, Consumer Reports, NYT-style commerce content; verify against our own data as it accumulates)

- **L-001** · Answer first: the verdict (top pick / budget / efficiency) must be visible without scrolling. Readers arriving from "best X" queries want the answer, then the justification. · Evidence: universal pattern across Wirecutter/CR-class sites; our verdict box + `verdictPosition: top` default. · Status: adopted (A/B-able via `verdictPosition`)
- **L-002** · Jump-link table of contents near the top increases engagement on long comparisons and earns sitelink-style SERP features. · Evidence: standard on top commerce content; implemented as JumpNav. · Status: adopted
- **L-003** · "How we picked" + "The competition (what we cut and why)" blocks build trust and capture long-tail queries for excluded products. · Evidence: Wirecutter's signature blocks; our Methodology + AlsoConsidered components. · Status: adopted
- **L-004** · FAQ written in people-also-ask phrasing wins featured snippets and AI-assistant citations. · Evidence: widely documented SERP behavior; FAQPage JSON-LD emitted. · Status: adopted
- **L-005** · CTA density: one CTA per product section + verdict box outperforms link-stuffing; excessive links depress per-link CTR and read as spam. · Evidence: external affiliate-marketing consensus; needs internal confirmation. · Status: testing
- **L-006** · Product images near the CTA lift click-through vs text-only sections. · Evidence: external consensus; only verified images allowed (see D-002). · Status: testing

## Tone & voice

- **L-007** · Plainspoken, trade-off-naming copy converts better with enthusiast audiences than hype; "what you give up" sections increase trust-to-click. · Evidence: brand thesis + external pattern (enthusiast forums punish hype); confirm with time-on-page + CTR. · Status: testing

## Measurement constraints (read before designing experiments)

- **L-008** · This is a static site with no per-user bucketing: experiments are pre/post on one article (time comparison) or matched-cohort across similar articles — never call them randomized. Minimum sample before judging: 200 article_views per arm. · Evidence: architecture. · Status: adopted
- **L-009** · AI crawlers don't execute JS, so PostHog cannot see crawler visits on GitHub Pages. The measurable AEO signal is **referral traffic from assistant domains** (chatgpt.com, perplexity.ai, claude.ai, gemini.google.com, copilot.microsoft.com) — tracked on the "Appliance Ledger · AI Search" dashboard. Crawler-level visibility requires a CDN/proxy with logs (add Cloudflare when the custom domain lands). · Evidence: architecture. · Status: adopted

## External priors — added 2026-07-29 by 04-seo (first-run-of-month research; validate against our own data before adopting)

- **L-010** · **CTA copy should be action- and benefit-oriented, not a generic verb** — e.g. "Check today's price at {retailer}" tends to beat bare "View" / "Buy" / "Submit". Testable in our verdict box + per-product CTAs (frontmatter/copy). · Evidence: external CRO consensus — [VentureHarbour, 15 CTA best practices (2026)](https://ventureharbour.com/15-call-action-best-practices-increase-conversions/), [HubSpot CRO guide (2026)](https://blog.hubspot.com/marketing/conversion-rate-optimization-guide). Must win a CTA-copy experiment here before becoming a directive; keep every claim spec-true and within integrity rules (no invented prices/urgency). · Status: testing
- **L-011** · **On long buyer-intent pages, repeating the CTA (after the key comparison and at content end) may lift clicks** because a large share of visitors never scroll past the first screen and buyer-intent readers want a low-friction second exit point. This is in tension with our current L-005 / directive #9 ("one CTA per product section + verdict box; no extra inline links"), so it must be settled by a placement experiment, not adopted on prior. · Evidence: external CRO consensus — [OptiMonk affiliate conversion benchmarks (2026)](https://www.optimonk.com/affiliate-marketing-conversion-rate), [AutomateToProfit, CRO for affiliate pages (2026)](https://automatetoprofit.com/conversion-rate-optimisation-affiliate-pages/). · Status: testing
- **L-012** · **Affiliate conversion-rate reference band:** external benchmarks put average affiliate conversion (click→sale) at ~0.5–1%, with 1–5% considered good. Recorded as context for interpreting affiliate_click→conversion once retail attribution exists; our own on-site metric remains affiliate_click / article_view (CTR), which is a different, upstream number — do not conflate the two. · Evidence: [OptiMonk (2026)](https://www.optimonk.com/affiliate-marketing-conversion-rate), [Digistore24 (2026)](https://digistore24.com/en/blog/increase-affiliate-conversions/). · Status: testing (reference only)
- **L-013** · **AEO citation priors** (owned by 06-ai-search / human for any schema change; noted here for cross-agent visibility, not for me to implement): dense, third-person, verifiable factual statements and Q&A phrased exactly as users type get cited more; `SpeakableSpecification` schema is a direct citability signal; all major AI bots (GPTBot, PerplexityBot, ClaudeBot, Applebot, OAI-SearchBot) must be un-blocked in robots.txt. Overlaps our adopted L-004 (PAA-phrased FAQ). · Evidence: [Frase AEO guide (2026)](https://www.frase.io/blog/what-is-answer-engine-optimization-the-complete-guide-to-getting-cited-by-ai), [Gray Group Intl AEO (2026)](https://www.graygroupintl.com/blog/answer-engine-optimization-aeo-guide-2026/). · Status: testing (defer to 06-ai-search)
