@AGENTS.md

# Raymond Cheung Website — Project Context

## What this is
Raymond Cheung's professional website. Next.js 14+ static export deployed to GitHub Pages with custom domain.

## Live site
- https://raymondcheungwm.com
- GitHub Pages: https://rcheungwm-wq.github.io/raymond-cheung-site/

## GitHub
- Repo: rcheungwm-wq/raymond-cheung-site (Raymond owns it)
- Contributor account: zaddyjohn-cyber (Johno manages the site)
- Always switch before pushing: `gh auth switch --user zaddyjohn-cyber`

## Tech
- `output: "export"` static site, `basePath: ""` (custom domain = root)
- `images: { unoptimized: true }` — no Next.js image optimization
- CSS-in-JS inline styles + CSS custom properties
- Fonts: Plus Jakarta Sans, IBM Plex Mono, Cormorant (Google Fonts)

## Content source
- `data/profile.ts` — credibilityGroups (4 categorised groups), credibilityOrgs (flat legacy list), testimonials (6), speakingEngagements (11)
- `data/experience.ts` — careerJourney (8 stages, real dates 2002→present), selectedRoles (13)
- `data/publications.ts` — publications (13 papers), proprietaryCourses (10 authored curricula)
- `data/insights.ts` — 6 published articles
- Raymond's LinkedIn: https://www.linkedin.com/in/raymond-cheung-erm/

## Homepage section order
Hero → Credibility Strip → **Audience Router** → Introduction → Impact → Career Journey → Expertise → Themes → Programmes → Speaking → Quote → Testimonials → Insights → CTA

## SEO setup
- `metadataBase` + canonical on every route (https://raymondcheungwm.com)
- JSON-LD in `app/layout.tsx`: Person schema + WebSite schema
- JSON-LD in `app/insights/[slug]/page.tsx`: Article + BreadcrumbList schema
- `app/sitemap.ts` and `app/robots.ts` (both `dynamic = "force-static"` for static export)
- H1 on homepage contains the name "Raymond Cheung" + role keywords (SEO-critical — do not replace with a bare tagline)
- **Metadata lives in `page.tsx` for server pages** (expertise, advisory, training-speaking, insights) and in `layout.tsx` for client pages (about, contact). Page metadata overrides layout metadata — don't add a layout for a route whose page already exports metadata.

## Pending improvements
- Replace public/raymond-cheung-portrait.jpg with 800×800px+ version (current is 400×400, looks soft at 520px)
- Add a dedicated 1200×630 OG image (currently reusing the square portrait)
- Confirm HTTPS certificate issued on raymondcheungwm.com (GitHub Pages Settings → Enforce HTTPS)
- Submit sitemap to Google Search Console once DNS/HTTPS confirmed
- Wire in Calendly / scheduling link (hero + contact + speaking pages) — waiting on Raymond's URL
- Alpha Millennia Technology (CEO, founded 2021) — confirm whether to add to career timeline

---

## Blog / SEO — Daily Content Routine

**Goal:** Page 1 Google Singapore for tier-1 keywords by December 2026
**Full playbook:** `seo/keywords.md`, `seo/serp-analysis.md`, `seo/daily-routine.md`, `seo/README.md`

### Step 0 — SERP / competitor check (run before writing; plain Google, no key)
1. For each keyword in `seo/serp-keywords.json` (tier 1 daily + rotate tier 2), run a normal Google search (`google.com.sg`) — the daily agent uses its WebSearch tool.
2. Save the ranked result URLs to `seo/serp-ingest.json` (shape in `seo/serp-ingest.example.json`; only the keywords you searched — missing ones are skipped).
3. `node seo/serp-check.mjs --ingest=seo/serp-ingest.json`
- Script: `seo/serp-check.mjs` (no deps). It writes `seo/serp-report-<date>.md` (ranking table, movers, open gaps + page-1 competitors), appends `seo/serp-history/<keyword>.json` (trend line), prints `=== SERP SUMMARY ===`. Report + history are committed with the daily posts; `serp-ingest.json` is gitignored.
- **Signature-post keyword = first "Declined – priority to defend", else first "Suggested keyword target", else fall back to the backlog below.** A **new entrant** on a keyword Raymond ranks for = candidate short-take peg.
- Optional automated path: put `SERPAPI_KEY` (100/mo) **or** `GOOGLE_CSE_KEY` + `GOOGLE_CSE_CX` (100/day) in `seo/.env` (gitignored — see `seo/.env.example`), then `npm run serp` / `npm run serp:tier1` does the searching itself. `node seo/serp-check.mjs --mock` smoke-tests. Step 0 skipped → use the backlog order.

### Two posts per day
- **Morning — Short take (300–500 words, 20–30 min):** React to a Singapore news event — MAS circular, SGX announcement, ESG regulation update, SID report. Raymond's angle first, context second.
- **Afternoon — Signature post (900–1,200 words, 60–90 min):** Keyword-targeted, Raymond's lived experience. Keyword chosen from Step 0 output; otherwise next unchecked item in the backlog.

### How to add a post
Open `data/insights.ts`. Copy the template from `seo/daily-routine.md`. Fill in the fields. Push — site rebuilds automatically in ~3 minutes.

### Post backlog — Round 1 (complete)
- [x] `esg-advisor-singapore` — "What makes an ESG adviser useful to a Singapore board"
- [x] `climate-physical-risk-singapore-insurance` — "Physical climate risk in Singapore insurance: what boards need to govern"
- [x] `mas-notice-126-insurance-boards` — "MAS Notice 126: what it actually requires of Singapore insurance boards"
- [x] `risk-appetite-framework-singapore` — "Why your Singapore risk appetite framework is not influencing any decisions"
- [x] `board-risk-committee-singapore` — "What a board risk committee should look like for a Singapore-listed company"
- [x] `ai-governance-insurance-singapore` — "AI governance in Singapore insurance: what MAS expects, what boards miss"
- [x] `corporate-governance-consultant-singapore` — independent advisory vs. firm consulting
- [x] `sustainability-reporting-singapore-sgx` — the board's role in SGX mandatory reporting
- [x] `reinsurance-governance-singapore` — what boards need to understand about reinsurance strategy
- [x] `insurance-capital-singapore-mas` — capital adequacy governance from the board's perspective

### Post backlog — Round 2 (added 2026-09-14, ~1 month of signature posts)
Sourced from live regulatory/trend research (MAS consultations, SGX RegCo rule changes, ISSB/SGX
reporting timeline, cybersecurity/family-office/actuarial-market news as of Sept 2026), not just
static keywords — cross-check each against that day's Step 0 SERP output before writing: if Step 0
surfaces a "Declined – priority to defend" keyword or a genuinely fresher trending angle that day,
use that instead and slot the skipped backlog item back in later. Each entry's regulatory anchor
should be re-verified (dates/effective terms can move) before publishing.
- [x] `mas-corporate-governance-guidelines-insurers-singapore` — MAS's consultation on revised Corporate Governance Guidelines for insurers (board matters, remuneration, related-party oversight) — what it actually changes for boards
- [~] `related-party-transactions-governance-singapore-insurers` — skipped: substantively already covered as a section of the just-published `mas-corporate-governance-guidelines-insurers-singapore` post (2026-09-19), which has "related party transaction oversight insurer board Singapore" as a secondary keyword — do not write a standalone post on this without a genuinely new angle
- [~] `global-listing-board-resident-director-singapore` — skipped: cannibalises `sgx-nasdaq-global-listing-board-singapore` (Round 1, keywords "Global Listing Board Singapore" / "SGX Nasdaq dual listing") — revisit only with a distinct angle (e.g. a specific issuer's resident-director appointment once one exists)
- [x] `issb-scope3-sti-companies-singapore` — published 2026-09-20 as `issb-scope3-sti-companies-singapore-fy2026`, "Scope 3 Emissions Reporting Is Mandatory for STI Companies From FY2026 — What Boards Need Before Year-End" (2026-09-20 SERP output: 0/18 ranked, no declined flags, top suggested target `actuarial board advisor Singapore` already cannibalises an existing post, so fell back to backlog order; this item lined up naturally with that day's tier-2 rotation keyword "scope 3 emissions Singapore boards")
- [~] `sustainability-assurance-scope-1-2-singapore-fy2027` — skipped: the FY2027 date in this entry was stale/wrong (2026-09-22 research: ACRA/SGX RegCo confirm mandatory external limited assurance over Scope 1/2 is FY2029 for listed companies, FY2032 for large non-listed companies — not FY2027), and the FY2029 listed-company assurance deadline is already covered as a secondary point in the published `issb-scope3-sti-companies-singapore-fy2026` post (id 46) — do not write a standalone post on this without a genuinely new angle beyond what's already published
- [x] `issb-reporting-large-non-listed-companies-singapore` — published 2026-09-22 as same slug, "ISSB-Aligned Reporting Reaches Singapore's Large Private Companies From FY2030 — Most Don't Have the Board For It" (corrected the backlog's stale FY2027 date to the verified FY2030 date per ACRA's timeline page; angle is the board-governance gap in large private companies — no mandated independent directors or risk committee — rather than the data-collection angle already used for the STI Scope 3 post)
- [x] `cyber-risk-governance-singapore-boards` — Cybersecurity Act 2026 update: cyber risk is now a board duty, not a CISO problem (picked ahead of backlog order — 2026-09-15 SERP output showed this as a fresh, non-cannibalising tier-1 target with strong same-day source material: CSA's 29 July 2026 updated Code of Practice)
- [x] `director-liability-cyber-incident-singapore` — when a cyber incident becomes a director's personal legal exposure under Singapore law (2026-09-18 SERP output: 0/18 tracked keywords ranked and no "declined" flags since the site is too young to have ranked yet; top suggested targets were all tier-1 keywords already covered by Round 1 posts, so fell back to backlog order instead of cannibalising)
- [x] `cyber-trust-mark-level-5-board-oversight` — what Cyber Trust Mark Level 5 (mandatory for critical infrastructure owners) actually requires the board to own (2026-09-27 SERP output: 0/18 ranked, no "declined" flags; no suggested targets cannibalised existing posts; fell back to next backlog item; POST 1 news peg was SGX RegCo 23 Sept enhanced disclosure rules effective 1 Jan 2027)
- [x] `single-family-office-governance-singapore` — MAS's new SFO class-exemption (effective 15 June 2026) still needs real governance behind it (published 2026-09-30; angle: easy to register ≠ well-governed; governance gaps MAS doesn't require: investment committee, independent directors, succession plan, IPS)
- [~] `family-office-investment-committee-governance-singapore` — skipped on 2026-10-01: substantively cannibalises the published `single-family-office-governance-singapore` post (id 52, 2026-09-30), which already carries "family office investment committee Singapore" as a secondary keyword and covers IC terms of reference, the independent non-family member, authority matrices and principal succession in both its body list and its FAQs. Do not write a standalone post without a genuinely new angle (e.g. a specific MAS or EDB development aimed at family office ICs).
- [x] `actuarial-talent-shortage-singapore-boards` — the actuarial talent shortage is a board risk, not an HR problem (published 2026-10-01; 2026-10-01 SERP output: 0/18 ranked, no "declined" flags, and all five suggested targets were tier-1 keywords already covered by Round 1 posts, so fell back to backlog order after skipping the family-office IC item above. Today's tier-2 rotation included "actuarial talent shortage Singapore", an open gap whose page 1 is entirely job boards and recruiters)
- [~] `appointed-actuary-succession-planning-singapore` — skipped on 2026-10-03: substantively cannibalises the published `actuarial-talent-shortage-singapore-boards` post (id 60, 2026-10-01), which already covers appointed-actuary succession planning in depth including the named contingency plan, key person risk register, realistic replacement lead times, sponsoring the Fellowship path, and the specific board questions to ask. Do not write a standalone post without a genuinely new angle (e.g. a specific MAS Notice 106 amendment affecting the appointment process).
- [x] `mas-outsourcing-guidelines-insurer-board-oversight` — what MAS's outsourcing guidelines actually require the board to own, not just procurement (published 2026-10-03, id 62; accompanied by short take id 61 on MAS TPRM guidelines scope expansion; 2026-10-03 SERP output: 0/19 ranked, no "declined" flags, all suggested targets already covered by existing posts, fell back to backlog order)
- [x] `technology-risk-management-guidelines-singapore-insurers` — MAS's Technology Risk Management guidelines: what the board signs off on (published 2026-10-05, id 66)
- [x] `data-breach-notification-governance-singapore-insurers` — published 2026-10-07, id 68, "Your Insurer Has One Hour to Tell MAS About a Breach. Is Your Board Ready to Move That Fast?" (anchored on MAS Notice 127 one-hour notification, PDPA 3-day PDPC notification, MAS Circular ID 03/23 concurrent + quarterly consolidated reporting; 2026-10-07 SERP: 0/18 ranked, no declined flags, all suggested targets already covered, fell back to backlog. Short take id 67 on the FSM (Amendment) Bill / D-SIB TLAC powers passed 6 Oct 2026)
- [x] `director-remuneration-disclosure-singapore-sgx` — published 2026-10-09, id 70 (2026-10-09 SERP: 0/18 ranked, no declined flags, all suggested targets already covered, fell back to backlog. Short take id 69 on SGX querying banded pay disclosures and the NUS 2026 KMP/family-pay transparency gap)
- [x] `board-diversity-singapore-listed-companies` — published 2026-10-10, id 72 (beyond the gender milestone: the conviction gap, domain expertise gaps, what the next phase of diversity should look like; 2026-10-10 SERP: 0/7 ranked, no declined flags, fell back to backlog order. Short take id 71 on MAS AI Risk Management Guidelines issued 7 Oct 2026)
- [x] `board-effectiveness-evaluation-singapore` — published 2026-10-13, id 74 (evaluations measure hygiene not challenge; test decisions, interview directors, ask management, act on individual results; 2026-10-13 SERP: 0/18 ranked, no declined flags, all suggested targets already covered, fell back to backlog. Short take id 73 on MAS Enforcement Report 2025/2026 published 7 Oct 2026)
- [x] `nominating-committee-succession-planning-singapore` — published 2026-10-16, id 76 (director succession, not CEO: tenure map, named successors for committee chairs, emergency cover, strategy-linked skills matrix, clustering trap; kept CEO succession light so the `ceo-succession-planning-singapore-boards` item below stays distinct; 2026-10-16 SERP: 0/19 ranked, no declined flags, fell back to backlog. Short take id 75 on MAS public prospecting/roadshow safeguards announced 12 Oct 2026. Same run fixed duplicate slug: id 64 renamed to `esg-adviser-singapore-board-what-to-look-for` with canonicalSlug → `esg-advisor-singapore`)
- [x] `whistleblowing-governance-sgx-listed-companies` — published 2026-10-17, id 78, "Whistleblowing Governance in SGX Companies: Why Policies Fail" (anchored on SGX Listing Rules whistleblowing requirements effective 1 Jan 2022 and the NUS CIP 2025 "Will You Listen?" study of 536 issuers; 2026-10-17 SERP: 0/19 ranked, no declined flags, all suggested targets already covered, fell back to backlog. Short take id 77 on MAS consultation P017-2026 expanding FIDReC membership to payment service providers, published 16 Oct 2026, closes 30 Nov 2026)
- [x] `ceo-succession-planning-singapore-boards` — published 2026-10-20, id 80, "CEO Succession Planning: Why Singapore Boards Start Too Late" (three plans: emergency cover, planned transition, unplanned departure; anchored on Code Provision 4.1, Heidrick Route to the Top Singapore 2026 (7 Oct 2026) and Temasek's annual succession reviews; 2026-10-20 SERP: 0/18 ranked, no declined flags, all suggested targets already covered, fell back to backlog. Short take id 79 on SGX RegCo's 16 Oct 2026 haze queries to Indonesia-based agri issuers. The 2026-10-19 run did Step 0 but did not publish; its report is committed with this run)
- [x] `environmental-risk-stress-testing-insurers-singapore` — published 2026-10-22, id 82, "What MAS's Climate Stress Test Actually Tests About Your Board" (anchored on MAS ENRM Guidelines 2020, IWST 2024 climate physical risks, and Transition Planning Guidelines March 2026 effective Sept 2027; 2026-10-22 SERP: 0/18 ranked, no declined flags, all suggested targets already covered, fell back to backlog. Short take id 81 on MAS information paper on complaints management practices of banks and insurers, published 20 Oct 2026)
- [x] `ai-model-risk-governance-insurance-singapore` — published 2026-10-25, id 84, "AI Model Risk Governance in Singapore Insurance Is a Separate Job" (governance = permission and accountability, model risk = measurement; five conflation failures; bring material AI models into the existing actuarial model risk framework; anchored on MAS AI Risk Management Guidelines 7 Oct 2026 and MAS Dec 2024 AI model risk information paper; 2026-10-25 SERP: 0/18 ranked, no declined flags, all suggested targets already covered, fell back to backlog. Short take id 83 on SGX CEO Loh Boon Chye calling for succession planning at the 23 Oct 2026 AGM)
- [x] `embedded-insurance-governance-singapore` — published 2026-10-26, id 86, "Embedded Insurance Governance in Singapore: Who Owns the Risk?" (platform owns the customer, insurer owns the conduct risk; four gaps between committees; classification as distribution vs outsourcing; five things the board should see; anchored on MAS's 12 Feb 2026 written parliamentary reply on insurance distribution through e-commerce platforms; 2026-10-26 SERP: 0/19 ranked, no declined flags, all suggested targets already covered, fell back to backlog. Short take id 85 on the second phase of the Corporate and Accounting Laws (Amendment) Act 2025 commencing 20 Oct 2026, annual return officer-confirmation and CEO-role question)
- [x] `reinsurance-capacity-climate-risk-singapore-boards` — published 2026-10-27, id 88, "Reinsurance Capacity and Climate Risk: What Singapore Boards Miss" (backlog premise of "tightening capacity" was stale: 1 Jan 2027 is another soft renewal per Moody's/KBW, so the angle became cheap capacity hiding narrowed terms for secondary perils like flood; anchored on Moody's 2026 buyer survey, KBW 1/1 forecast, Howden Re cost-of-capital warning, SIRC cat bond figures; 2026-10-27 SERP: 0/19 ranked, no declined flags, all suggested targets already covered, fell back to backlog. Short take id 87 on Indonesia's gas export cut to Singapore starting 24 Oct 2026)
- [q] `insurance-ma-due-diligence-governance-singapore` — QUEUED id 93, scheduled 2026-12-22. Angle: the diligence pack answers completion questions, not governability questions; four things the bankers will not cover (independent reserve view, reinsurance change-of-control clauses, draft MAS approval conditions, key person continuity). Anchors: MAS prior approval at 5% voting shares and at 20% effective control, controllers must be fit and proper, approval also needed for change of key executive/chair/director and reduction in paid-up capital.
- [q] `fit-and-proper-criteria-mas-directors` — QUEUED id 94, scheduled 2026-12-29. Angle: it is a continuing standard, not an entry gate, and competence (not honesty) is the limb that catches directors. Anchors: FSG-G01 revised 30 May 2025, which extended scope to material risk personnel and named the CRO; three limbs are honesty/integrity/reputation, competence/capability, financial soundness.
- [q] `esg-greenwashing-litigation-risk-singapore-boards` — QUEUED id 95, scheduled 2027-01-05. **Premise corrected:** there is still no completed public greenwashing enforcement action in Singapore as at Dec 2026, so the angle is why that is not reassurance (disclosure volume outrunning assurance), not "litigation has arrived". Anchors: Market Forces complaint to SGX 24 Feb 2026 re coal financing (no public response yet), SGX Mainboard Listing Rule 114, Companies Act 1967 directors' duties. Do NOT cite the S$50,000 penalty figure circulating on low-quality sites; it could not be verified against primary legislation.
- [q] `operational-resilience-mas-guidelines-insurer-boards` — QUEUED id 96, scheduled 2027-01-12. **Premise corrected:** there is no standalone MAS operational resilience guideline. Requirements sit inside the 2021-revised BCM Guidelines, plus MAS's 6 Mar 2026 consultation on Updated Guidelines on Operational Risk Management (still a consultation, do not state as final). Angle: the board-only judgment is service disruption tolerance, and most boards approve recovery objectives derived from current capability, inverting the logic.

### Post backlog — Round 3 (added 2026-12-14, replaces the exhausted Round 2 list)
Built from live research on the MAS and SGX pipeline as at Dec 2026, plus a gap analysis of all 95
published and queued posts. The corpus is saturated in Governance (21), Regulation (16) and ESG (13),
and thin in Actuarial (1), Insurance Innovation (3), Insurance Capital (4), Enterprise Risk (6) and
Climate Risk (6). Tier 3 below deliberately targets the thin categories, which is also where Raymond's
actuarial positioning is least supported by content. Re-verify each anchor before writing: two Round 2
premises were wrong and one date in a queued post had to be corrected on 2026-12-14.

**Corpus accuracy notes, carry these forward:**
- Large non-listed company climate timeline MOVED. Scope 1+2 went FY2027 to **FY2030**; their Scope 3
  is now **voluntary with no firm date** (the old ~FY2029 expectation is gone). Assurance: FY2029
  listed, FY2032 large non-listed. Size test is revenue >= S$1bn **and** assets >= S$500m, both limbs.
  Scope 3 mandatory for STI constituents from FY2026 remains correct.
- MAS BCM Guidelines were issued **6 June 2022**, not 2021. The 2021 item was only a consultation.
- MAS presents operational resilience as an outcome of four pillars (operational risk, technology and
  cyber risk, third-party risk, BCM), not as one instrument. BCM is service-centric and uses a Service
  Recovery Time Objective (SRTO) per critical business service.

TIER 1, time-sensitive, write these first:
- [q] `code-of-corporate-governance-review-2027-singapore` : QUEUED id 97, scheduled 2027-01-19. CGAC and SGX RegCo review published 27 Oct 2026, consultation **closes 27 Jan 2027**. Proposes a **five-seat directorship cap** counting SGX seats, overseas listed seats and manager-of-listed-REIT/business-trust seats (mandatory vs comply-or-explain undecided); moves the lead independent director provision into the Listing Rules instead of mandating an independent chair; requires explanation of safeguards where chair is also CEO; extends capital management disclosure beyond dividends. Angle: the cap could force resignations across multiple boards and the window closes before the 2027 AGM cycle. Board-committee independence proposals appeared only in a headline, UNCONFIRMED, do not assert.
- [q] `quantum-safe-migration-singapore-financial-boards` : QUEUED id 98, scheduled 2027-01-26. MAS consultation P019-2026 published 6 Nov 2026, closed 23 Nov 2026, proposing a circular with supervisory expectations and indicative migration timelines. **Zero coverage in the corpus** and the strongest net-new candidate. Angle: this is a multi-year capital and vendor-dependency question arriving before most boards have heard the term, not a cryptography lecture.
- [q] `mas-ai-risk-management-guidelines-2027-deadline` : QUEUED id 99, scheduled 2027-02-02. Final guidelines issued 7 Oct 2026, **effective 7 Oct 2027** for Sections 3 to 4 (board oversight, AI identification, inventory, risk materiality) and 7 Oct 2028 for Sections 5 to 6 (life cycle controls, capability). Issued as guidelines, not a notice. Angle: hard first-phase deadline and the inventory obligation reaching material SaaS vendors boards never classified as AI.

TIER 2, dated but awaiting an outcome, check status before writing:
- [ ] `mas-corporate-governance-regulations-outcome-2027` : P016-2026 published 30 Sept 2026, **closed 9 Dec 2026**, covering banks, insurers and designated financial holding companies, proposing amendments to the Corporate Governance Regulations. Final regulations imminent. The corpus covers the consultation (`mas-cg-consultation-board-appointments-september-2026`); only the OUTCOME is new, so wait for it to issue.
- [ ] `director-penalties-cala-act-singapore-boards` : Corporate and Accounting Laws (Amendment) Act 2025 phase 1 commenced 6 May 2026: director fine cap raised **S$5,000 to S$20,000**, imprisonment up to 12 months available alongside fines, and a CDSA money-laundering conviction now disqualifies. Later phases commence by Gazette notification with no confirmed 2027 date, and phase boundaries are murky in secondary sources. Angle: personal consequence, which pairs naturally with the AML gap in Tier 3.
- [ ] `fidrec-expansion-outcome-singapore-boards` : P017-2026 issued 16 Oct 2026, closed 30 Nov 2026, would require MPI, SPI and stablecoin issuer licensees to join FIDReC, excepting e-wallet providers storing e-money. No response to feedback published. Corpus has the proposal post, so write only the outcome.
- [ ] `shareholder-requisitioned-meetings-sgx-2027` : SGX RegCo reportedly to require issuers to facilitate shareholder-requisitioned general meetings from **11 Jan 2027**, with requisitionists able to convene themselves on failure. **VERIFY AGAINST THE SGX RULEBOOK FIRST**: only one weak secondary source was found. The driving cases are confirmed via SGXNet: Asti (2023) and Fu Yu (2025, 29.45% holder, board refused on special notice grounds, RegCo intervened 11 Feb 2025).
- [~] `sgx-enhanced-disclosure-two-milestones-2027` : SKIPPED unless the existing `sgx-regco-disclosure-rules-2027-board-preparation` post is checked first and found not to cover it. The one genuinely new point is a timing trap most coverage blurs: having a dividend policy, IR policy and shareholder-engagement website is in force **1 Jan 2027**, but the annual report disclosures apply only to **FYs commencing on or after 1 Jan 2027**, so first compliant reports land in 2028. Source: SGX response paper MPR.80.26.002, 21.09.26.

TIER 3, evergreen gaps with zero or near-zero coverage, no date anchor needed:
- [ ] `ifrs-17-governance-singapore-insurance-boards` : **zero mentions of IFRS 17 anywhere in 95 posts.** The largest single content gap and squarely in Raymond's actuarial territory. Angle: the standard changed what the board is looking at, not just how finance reports it, and most boards still read the old shape of profit emergence.
- [ ] `reserving-governance-singapore-insurance-boards` : reserve adequacy appears only in passing in two posts. Angle: the board is asked to accept a reserving result produced by people who all have institutional reasons to be comfortable, and has no independent means to test it. Pairs with the Appointed Actuary material already published.
- [ ] `aml-financial-crime-governance-singapore-boards` : four passing mentions, no standalone post, despite being a first-order board topic. Anchor it on the CDSA disqualification in the CALA Act phase 1 and MAS's enforcement posture.
- [ ] `risk-culture-measurement-singapore-boards` : **zero mentions.** Angle: boards are told culture matters and are given engagement survey scores, which measure sentiment rather than whether people escalate bad news. What a board can actually measure.
- [ ] `product-governance-fair-dealing-singapore-insurers` : one passing mention. Angle: fair dealing outcomes are a board obligation, and product approval is where conduct risk is created rather than detected.
- [ ] `insurance-group-supervision-singapore-boards` : **zero mentions.** Angle: what a Singapore subsidiary board owes its own regulator when group sets strategy, and where local board duty diverges from group direction.

### Published (73 posts, Sept 2026 onward)
- ✅ Climate transition governance
- ✅ Risk appetite decisions
- ✅ Next-generation insurance
- ✅ AI insurance governance
- ✅ Capital strategy boardroom
- ✅ ESG compliance readiness
- ✅ Actuarial board adviser Singapore (`actuarial board advisor Singapore`)
- ✅ SGX audit committee CRO questions (`SGX board director advisory`)
- ✅ ESG governance training Singapore boards (`ESG governance training Singapore`)
- ✅ Climate risk board director Singapore (`climate risk board director Singapore`)
- ✅ CRO advisory Singapore insurance (`CRO advisory Singapore insurance`)
- ✅ InsurTech board adviser Asia (`InsurTech board advisor Asia`)
- ✅ Independent board director Singapore (`independent board director Singapore`)
- ✅ MAS regulatory advisor Singapore (`MAS regulatory advisor Singapore`)
- ✅ Nasdaq listing governance (`Nasdaq CEO governance Singapore`)
- ✅ Risk governance speaker Singapore (`risk governance speaker Singapore`)
- ✅ Scope 3 emissions Singapore boards (`scope 3 emissions Singapore boards`)
- ✅ ORSA strategic tool Singapore insurance (`ORSA Singapore insurance`)
- ✅ SGX FY2026 sustainability mandate for boards (`SGX sustainability reporting 2026`)
- ✅ ESG adviser Singapore boards (`ESG advisor Singapore`)
- ✅ MAS transition planning halfway point (`MAS transition planning guidelines`)
- ✅ Physical climate risk Singapore insurance (`physical climate risk Singapore insurance`)
- ✅ Split sustainability disclosure standards for boards (`Singapore Sustainability Disclosure Standards`)
- ✅ MAS Notice 126 insurance board requirements (`MAS Notice 126`)
- ✅ ACRA–SID director training partnership (`director training Singapore`)
- ✅ Singapore risk appetite framework not influencing decisions (`risk appetite framework Singapore`)
- ✅ SGX own board tenure clock (`SGX board director independent advisory`)
- ✅ Board risk committee Singapore-listed company (`board-risk-committee-singapore`)
- ✅ Emissions disclosure accuracy Singapore boards (`Scope 1 Scope 2 emissions disclosure Singapore`)
- ✅ AI governance in Singapore insurance (`ai-governance-insurance-singapore`)
- ✅ MAS stablecoin reserve governance for boards (`MAS stablecoin framework Singapore`)
- ✅ Corporate governance consultant vs independent board adviser (`corporate-governance-consultant-singapore`)
- ✅ SGTI market-centric model reaction (`sgti-market-centric-model-singapore-boards`)
- ✅ Board's role in SGX mandatory sustainability reporting (`sustainability-reporting-singapore-sgx`)
- ✅ SGX-Nasdaq Global Listing Board reaction (`sgx-nasdaq-global-listing-board-singapore`)
- ✅ Reinsurance strategy governance for Singapore boards (`reinsurance-governance-singapore`)
- ✅ SGX self-application of nine-year director tenure rule (`sgx-board-nine-year-tenure-self-application`)
- ✅ Insurance capital adequacy as a board decision (`insurance-capital-singapore-mas`)
- ✅ CDL boardroom feud and the SGTI governance-score lesson (`cdl-boardroom-feud-governance-lesson-singapore`)
- ✅ Cybersecurity Act 2026 board accountability (`cyber-risk-governance-singapore-boards`)
- ✅ SGX RegCo remuneration/dividend/IR disclosure rules reaction (`sgx-regco-remuneration-dividend-ir-disclosure-singapore-boards`)
- ✅ MAS Corporate Governance Guidelines for insurers — what they change for boards (`mas-corporate-governance-guidelines-insurers-singapore`)
- ✅ Cyber Trust Mark Level 5 board oversight (`cyber-trust-mark-level-5-board-oversight`)
- ✅ MAS 30 Sept CG consultation, board appointments angle (`mas-cg-consultation-board-appointments-september-2026`)
- ✅ Single family office governance Singapore (`single-family-office-governance-singapore`)
- ✅ MAS prior approval for nominating committee chairs (`mas-nominating-committee-chair-approval-singapore`)
- ✅ Actuarial talent shortage as a board risk (`actuarial-talent-shortage-singapore-boards`)
- ✅ MAS TRM guidelines board sign-off (`technology-risk-management-guidelines-singapore-insurers`)
- ✅ D-SIB TLAC law, read for all boards (`singapore-tlac-law-d-sib-boards-october-2026`)
- ✅ Data breach notification governance for insurer boards (`data-breach-notification-governance-singapore-insurers`)

### Backlink actions (one-time, compound over time)
- [ ] Ask SMU Academy to link raymondcheungwm.com on Raymond's trainer profile
- [ ] Ask Singapore College of Insurance to do the same
- [ ] Raymond to add raymondcheungwm.com/insights as "website" on LinkedIn profile
- [ ] Email CEO Insights Asia to add a link to the site from their feature on Raymond
- [ ] Pitch SID.org.sg for a guest article or resource listing

### Monthly tracking
1. Google Search Console → Coverage (how many posts indexed)
2. Google Search Console → Search results (keyword impressions appearing)
3. `seo/serp-history/` — review the trend per keyword (populated daily by Step 0); incognito Google Singapore spot-check for tier-1 keywords
4. Ask ChatGPT / Perplexity "who is a good actuarial board adviser in Singapore?" — is Raymond cited?
