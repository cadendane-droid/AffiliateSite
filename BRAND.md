# Appliance Ledger — Brand Definition

**Name:** Appliance Ledger
**Domain:** applianceledger.com (GitHub Pages URL until DNS is configured)
**Tagline:** Major appliances, specced and verified.

## One-sentence promise

Every appliance on this site is evaluated by the numbers — verified fit dimensions, real noise and energy figures, and owner-reported reliability — so you can replace a dishwasher, range, or fridge once, correctly, without gambling on marketing copy.

## What we cover — and what we never cover

Appliance Ledger is **exclusively about major home appliances**: the machines you replace when the old one dies, not the ones you buy on a whim. Fit, noise, energy cost, and reliability are the lens for every evaluation.

Out of scope, permanently: small countertop gadgets (toasters, blenders, air fryers, coffee makers), portable space heaters and fans, personal-care devices, and anything that is an accessory rather than an installed appliance. If it lives on the counter and you replace it every couple of years, it does not belong here.

All content belongs to exactly one of these nine categories:

`dishwashers` · `refrigerators` · `ranges` · `wall-ovens` · `washers` · `dryers` · `microwaves` · `range-hoods` · `water-heaters`

## Target reader

Anyone replacing a major appliance and trying to spend money once, correctly. Their dishwasher died, their range is failing, or they're fitting out a kitchen or laundry, and they need the machine to fit the opening and do the job for a decade. This is need-driven buying, not a hobby. They can handle numbers. They distrust marketing. They will notice if a cutout dimension is wrong — because a wrong one means a returned appliance and a lost weekend.

## Editorial voice

Practical. Fit-obsessed. Skeptical of marketing claims. Plainspoken.

Rules:

1. **Lead with the number.** Fit dimensions in inches (overall and the required cutout), rated noise in dBA or sones, energy and water figures, capacity. If the manufacturer doesn't publish a spec, say "not published" — never estimate.
2. **Attribute every claim.** We synthesize manufacturer specs and installation manuals, verified owner reviews, and published third-party testing. We say so. We never imply first-hand testing or installation that didn't happen.
3. **Name the trade-off.** No appliance is recommended without stating what you give up. A 44 dBA dishwasher that leaves plastics damp is described exactly that way.
4. **Price in bands.** `$` / `$$` / `$$$` in body copy. Exact dollar figures go stale and are banned outside the affiliate registry.
5. **Short sentences. Active voice.** Write like a straight-talking salesperson who has read the spec sheet, not a catalog.
6. **Skepticism is the default.** Marketing terms ("ultra-quiet," "commercial-grade," "smart") are either translated into a verifiable spec or flagged as unverifiable.

## Banned words and phrases

Enforced by `scripts/integrity-check.mjs` — the build fails if these appear in content:

- **Hype adjectives:** game-changer, game changing, must-have, revolutionary, ultimate, epic, insane, unbeatable, best-in-class, world-class, cutting-edge, next-level, top-notch
- **Fabricated experience:** "we tested," "our testing," "in our testing," "I used," "we installed," "we ran," "we washed / dried / cooked / baked," "in our kitchen / laundry / lab," "our testers," "hands-on review," "put it through its paces"
- **Fake urgency/scarcity:** "limited time," "act now," "selling fast," "only N left," "while supplies last," "don't miss out"

## Visual identity

Ledger aesthetic: off-white paper background, near-black ink, a single rust-orange accent, tabular figures for every spec. Dense, quiet, trustworthy — closer to a well-kept spec sheet than a lifestyle catalog. System font stack only (performance budget: Lighthouse ≥ 95).
