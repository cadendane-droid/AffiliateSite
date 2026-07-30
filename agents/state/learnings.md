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

## Conversion & AEO priors — external research (2026-07-30-seo, first-run-of-month §3b)

External priors only. Each must win a pre/post or matched-cohort experiment here (≥200 article_views per arm, L-008) before it can become a `seo-directives.md` rule. Recorded on a zero-traffic day, so none has been tested yet.

- **L-010** · Per-row CTA in the comparison spec table (a "Check price"/"See at retailer" link in the rightmost column of every product row) lets a decided reader click without scrolling back to the product section, and is claimed to lift affiliate CTR on roundup pages. Distinct surface from L-005 (which governs *prose* CTA density) — this adds a CTA to the sortable table, not to the body text, so the two do not conflict; if adopted, the table gains one CTA column while prose still holds to one CTA per product section + verdict box. · Evidence: external — [optimonk affiliate conversion best practices 2026](https://www.optimonk.com/affiliate-marketing-conversion-rate), [automatetoprofit CRO for affiliate pages 2026](https://automatetoprofit.com/conversion-rate-optimisation-affiliate-pages/). Vendor blogs; treat cited lift figures as directional, not measured — our own data wins. Candidate experiment type: `cta` or `table-columns`. · Status: testing
- **L-011** · Comparison-table legibility ceiling: keep spec-table columns to ~5–7 and product rows to ~4–8; past that, readers reportedly abandon the comparison (cognitive load). Our current dishwasher roundup runs 3 rows, well inside the range, so this is a guardrail for future larger roundups rather than a change to existing pages. · Evidence: external — [optimonk 2026](https://www.optimonk.com/affiliate-marketing-conversion-rate). · Status: testing
- **L-012** · AEO citation behaviour differs by engine: Perplexity is reported to favour higher word/sentence counts and explicit structured answers, while ChatGPT weights domain trust and readability. Bears on answer-first phrasing and FAQ length — **06-ai-search's answer-phrasing lane**, not 04-seo's; logged here as a shared prior for that agent to test against AI-referral data (L-009), not to action as a site edit by 04-seo. · Evidence: external — [poweredbysearch AEO best practices 2026](https://www.poweredbysearch.com/blog/aeo-llm-seo-best-practices/). · Status: testing
