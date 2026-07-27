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
- **Review:** pending

## 2026-07-21 · 04-seo · 2026-07-21-seo · D-003
- **Decision:** First SEO run. Registered ZERO new experiments and evaluated zero (none active). Snapshot written to `metrics-snapshots/2026-07-21.json`.
- **Why:** Site was seeded today; 7-day window shows 2 total article_views (1 each on `best-ultralight-trekking-pole-tents`, `how-to-fit-a-backpack`), 0 affiliate_click, 0 email_signup — all classified `$virt_traffic_type=Regular`, i.e. launch-day QA, not organic demand. Every article is far below the L-008 floor (≥200 article_views/arm before any pre/post judgement). Registering an experiment now would require a degenerate baseline (0 clicks / ~1 view) that cannot be honestly compared later — that is exactly the fabricated-metric failure L-008 and the anti-force-output doctrine forbid. No page has ≥2 weeks of history, so no "decaying page" content-refresh target exists either.
- **Desired result:** Experiments begin only once at least one article accrues ≥200 article_views in a 7-day window. Until then, daily snapshots accumulate the pre-experiment baseline. Review by 2026-08-04, or sooner if any article crosses ~200 views.
- **Review:** pending

## 2026-07-27 · 05-meta · 2026-07-27-meta · D-004
- **Decision:** First 05-meta run. Made ZERO instruction changes and ZERO reverts.
- **Why:** (a) Regression tripwire checked first — cannot fire: no prior 05-meta run exists (instruction-changelog.md has only seed change 00; agent-runs.log on main carries only the 07-21 seed + 07-21 seo lines), so no two-consecutive-run regression is possible. (b) No meta-audit exists yet (agents/state/meta-audits/ has only README) → no UNSOUND verdict to action. (c) Evidence is a single launch-day snapshot (metrics-snapshots/2026-07-21.json: 2 article_views, 0 affiliate_click, all $virt_traffic_type=Regular QA noise, orders of magnitude below the L-008 200-view floor) and an empty experiment-log.json. There is no content-performance signal because the daily pipeline has shipped nothing since launch — see systemic findings below. Diagnosing a systemic pattern from zero operational data would be forced output (00-common §2/§3), so no agent instruction was edited.
- **Systemic findings (both OUTSIDE 05-meta's writable set → escalated, not edited):**
  1. **Egress denial blocks 01-research entirely.** Issue #3 (agent-blocked, open, recurring 2026-07-22→07-27): WebFetch returns 403 for every host incl. control host example.com — a session-wide org egress denial, not site bot-blocking. 01-research correctly BLOCKs rather than laundering blog snippets into "verified" specs (the integrity-preserving outcome). No instruction edit can fix this; the only "workaround" (blog-sourced numbers) is barred by 01-research.md + §5 integrity. Fix = org egress allowlist (human/infra). Already owner-flagged in #3; no meta action beyond noting it.
  2. **State fragmentation across per-run branches.** Per #3's drift note (explicitly addressed to 05-meta): each scheduled run logs on its own ephemeral branch and never consolidates to main, so agent-runs.log/state is split across branches and the learning loop cannot see its own history. Fix is a scheduling/harness change (consolidate runs to main) — outside my writable set (00-common git rules are human-owned; the branching is harness-imposed, not agent-file-imposed). Escalated via a new meta-review issue.
- **Desired result:** No measurable content outcome (no change shipped). Success criterion for this run = trustworthiness preserved: no guessed edit, tripwire honored, two real blockers escalated to the human. Next 05-meta run (2026-08-01) should first check whether the egress block cleared and whether run-state consolidated to main; only then will there be operational data to diagnose. Review by 2026-08-01.
- **Review:** pending
