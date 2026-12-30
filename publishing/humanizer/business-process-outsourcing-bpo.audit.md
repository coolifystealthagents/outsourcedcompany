# Humanizer audit — business-process-outsourcing-bpo (2026-12-29)

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Pre-edit input: publishing/humanizer/business-process-outsourcing-bpo.before.md (sha256 2ea5e3d40b5f40e0d9b39b29341bfe34db9cb83e3defc75c8195ec061f36e0cb).
Final output: publishing/2026-12-29/business-process-outsourcing-bpo.md (sha256 e7e996b880084648c547b23fee7cbdb877e9b2de96af70df177dada033a8a716).

## Tells found in the pre-edit draft

- Repeated sentence openings: 26 body paragraphs began with "IBM ...", which created a list-like rhythm instead of natural prose.
- Staged run-up before a list ("Here are the ones firms use most.").
- Writer-facing filler ("We will cover the rest later.") instead of stating the cost point.
- A few paragraphs still carried an extra sentence layer around the core idea.
- Short FAQ paragraphs repeated the same "No." / "It can be" shape and needed cleaner two- to three-sentence blocks.

## Humanize pass

- Rewrote the whole article in short, plain sentences with one idea each and everyday words, aiming at a grade 3 reading level.
- Defined BPO, back office, front office, KPO, LPO, SLA, onshore, nearshore, and offshore at first use.
- Kept paragraph blocks to two or three sentences and split long blocks at natural idea boundaries.
- Kept the exact primary keyword in the H1, all five sheet outline H2s, the required FAQ H2, the single contextual link to the Outsourced Company back-office operations service, and the References section.

## Audit pass

- Checked every factual claim against the two cited first-party sources: IBM Think, "What is business process outsourcing (BPO)?" and Outsourced Company, "Back-Office Operations."
- Verified IBM claims used: BPO definition and scope, front-office and back-office examples, location models (onshore, nearshore, offshore), KPO and LPO, benefits (core focus, lower-cost labor markets, access to tech and know-how, global presence, speed and skill, standardization), risks (culture, communication, over-reliance, regulatory and security, hidden costs), and provider steps (SLA, deal types, requirements, RFP, performance review).
- Verified the Outsourced Company service page details used: write down requests and approval points, named owner for blocked items, source/owner/next-step handoff record, named accounts with least-privilege access, sample-based accuracy checks, aging checks, and final decisions staying with internal owners.
- Confirmed no prices, statistics, client names, testimonials, or measured outcomes were invented. No numeric claims appear in the final article.

## Final fix pass

- Varied repeated "IBM ..." paragraph openings to 8 remaining and rewrote the rest with the source named inline or later in the sentence.
- Replaced "Here are the ones firms use most." with "Firms send these jobs out most often."
- Replaced "We will cover the rest later." with a direct cost sentence: "The rate is not the whole cost, though. Setup time, tools, and your own check time add to the bill."
- Fixed the FAQ small-firm answer so every body paragraph has two or three sentences.
- Removed all em dashes and en dashes; confirmed none remain.
- Confirmed total article word count 3,087 (target 2,200-3,300), average sentence words 9.93, estimated Flesch-Kincaid grade 3.42, and 0 sentences over 25 words.
- Confirmed links, headings, keyword use, and cited facts are preserved. humanizer_gate.review_errors returns no errors.

## Render repair evidence refresh (2026-12-29)

- Rechecked on 2026-12-29 after the layout-only repair. Article prose, headings, citations, keyword, and link targets are unchanged; the reviewed Markdown hash remains e7e996b880084648c547b23fee7cbdb877e9b2de96af70df177dada033a8a716.
- The repair changed only rendering: section H2 ids now match the table of contents, References is excluded from sidebar navigation, top/middle/bottom banner CTAs and the sidebar CTA use accessible button styling, and the mobile table of contents opens in flow for the new guide. No prose was rewritten for the layout failure.

## Publisher correction (2026-12-29)

- The reviewed prose is unchanged. This correction moves the rendering module to app/business-process-outsourcing-bpo.ts and registers the article with one inline blogPosts record in app/data.ts on the current origin/main template, whose article sidebar already keeps the mobile table of contents expanded. Article Markdown hash remains e7e996b880084648c547b23fee7cbdb877e9b2de96af70df177dada033a8a716; humanizer_gate.review_errors returns no errors.
