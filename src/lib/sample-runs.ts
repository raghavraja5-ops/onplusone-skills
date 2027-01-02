export type SampleRun = {
  before: string;
  after: string;
  afterHtml?: string;
  note: string;
};

export const SAMPLE_RUNS: Record<string, SampleRun> = {
  "b2b-outbound": {
    before: `Cold email
Subject: Quick synergy??
Hi Priya — I resonated with your impressive journey and would love to leverage our seamless platform to unlock game-changer outcomes. Excited to delve into how we can help. Let's connect!

LinkedIn note (210 chars)
Hi Priya, I came across your profile and was impressed by the work your team is doing. I would love to connect and share a few ideas that could be a game-changer for your growth this quarter. Thanks in advance.`,
    after: `Gate result: HOLD the email. Address is UNVERIFIED, and the draft fails the 7.0 score bar.

Rewritten LinkedIn note (296 chars)
Priya, your invoice-matching queue still looks manual after the Series A. I work with finance ops leads who cut exception handling from days to hours without ripping out the ERP. Open to 15 minutes to compare what you run today versus a lighter workflow? I can send a short outline if that helps.

Checks: 0 em-dashes, 0 banned buzzwords, length inside the 290–300 window.`,
    note: "Synthetic outbound draft. Gates catch the unverified send and rewrite the short note into plain English.",
  },
  "copy-editing": {
    before:
      "In today's fast-paced world, our robust platform is a game-changer that will unlock seamless collaboration. The result? Teams can leverage AI to delve into insights. It's not just software, it's a new way of working — and we're excited to redefine the category.",
    after:
      "The product cuts weekly reporting from 6 hours to 40 minutes for a 12-person finance team. It pulls ledger exports, flags exceptions, and leaves the approval step with the controller.",
    afterHtml:
      "<p><del>In today's fast-paced world</del>, our <del>robust</del> platform is a <del>game-changer</del> that will <del>unlock seamless</del> collaboration. <del>The result?</del> Teams can <del>leverage</del> AI to <del>delve</del> into insights. <del>It's not just software, it's a new way of working</del> <del>—</del> and we're <del>excited to</del> redefine the category.</p><p>The product cuts weekly reporting from 6 hours to 40 minutes for a 12-person finance team. It pulls ledger exports, flags exceptions, and leaves the approval step with the controller.</p>",
    note: "Synthetic exec paragraph. AI tells are struck through, then rewritten from the verified operating detail.",
  },
  "competitive-win-loss-analysis": {
    before: `CRM export, last quarter, Competitor N
- Deal 1842: Closed lost. Loss reason: Lost on price.
- Deal 1901: Closed lost. Loss reason: Lost on price.
- Deal 1914: Closed won. Win reason: Relationship.
Rep note: "We always lose on price to N."`,
    after: `Cohort: 3 closed deals against Competitor N. Buyer evidence on 2 of 3.

Buyer vs rep
- Deal 1842: Buyer said the security review would slip the launch by 6 weeks. Rep entered "Lost on price." Reason unknown until the buyer column is used.
- Deal 1901: Buyer said price was 18% higher and procurement froze new vendors. Buyer-stated price concern.
- Deal 1914: Buyer said the existing admin team already knew the workflow. Rep entered "Relationship."

Pattern: "price" repeats in the CRM, but buyer evidence supports it in 1 of 2 interviewed deals. Hypothesis to test: security-review delay, not list price, is the more common loss mechanism.`,
    note: "Synthetic CRM tags. The skill splits buyer-stated reasons from rep folklore before calling a pattern.",
  },
  "pricing-strategy": {
    before:
      "Board note: Competitor A lists $29/seat. Let's match $29, add a $9 starter so nobody bounces, and raise everyone 20% next month if conversion holds. Grandfather current accounts forever.",
    after: `Axis split
- Packaging: Starter / Team / Business, with SSO only on Business.
- Value metric: per active finance seat, not a flat company fee.
- Price point: Team at $100/mo as the first-price learning bet for an SMB buyer.

Do not match $29. That copies Competitor A's strategy, not its economics. Do not launch a $9 tier.

Price-increase rollout: test on new customers first, move 5–10% of existing accounts, watch churn for a cycle, then expand in waves. Grandfathering is a temporary transition, not a permanent subsidy.`,
    note: "Synthetic pricing memo. The skill separates the three axes and replaces a one-shot increase with a staged rollout.",
  },
  "b2b-research": {
    before:
      "Need a contact at Northline Freight before Thursday. Guess first.last@northlinefreight.example. Title from a 2023 podcast: VP Sales. Skip inbox check to save time. If the email looks plausible, mark VERIFIED.",
    after: `Overlap check: one open thread with Northline Freight from March. Do not start a second sequence.

Decision-maker: current Head of Finance Ops, confirmed on the company site and a live profile dated this month. The 2023 VP Sales title is stale.

Email: first.last@ pattern is UNVERIFIED - HOLD. No second independent source and no verifier hit.

Verdict: CONDITIONAL. Research the finance-ops owner, verify the address across two sources, and only then draft. Do not send to the guessed inbox.`,
    note: "Synthetic account brief. Routing and verification stop a guessed email and a stale title.",
  },
  "competitor-profiling": {
    before:
      "Teardown draft: Competitor B doesn't have SSO, is losing mid-market, and is cheap because pricing is hidden. They pivoted to enterprise because growth stalled. Traffic is probably around 200k.",
    after: `Observed, 31 Dec 2026
- Pricing page lists Team and Business. No public Enterprise price. Source: /pricing, checked today.
- Security page lists SSO as a Business feature. Source: /security, checked today.

Inferred, medium confidence
- Hidden Enterprise price suggests a sales-led motion for larger accounts. This is a reading, not a fact.

Not observed
- Traffic, win rate, and motive for any packaging change. Write "not observed on the pages checked as of 31 Dec 2026."

Implication, framed as a question
- If SSO is gated to Business, does that create an opening with mid-market security reviews?`,
    note: "Synthetic teardown. Observed facts stay dated and sourced; inference and gaps stay labeled.",
  },
  grilling: {
    before:
      "Memo: We should expand to enterprise next quarter. The team is aligned. Let's discuss hiring, pricing, security, and the brand campaign in one meeting and leave with a plan.",
    after: `Frontier round 1, 4 questions. Prerequisites first.

1. Who is the first enterprise buyer, and what job must be true before any hire? Recommendation: name one segment with 5 target accounts before discussing headcount.
2. What security artifact must exist before the first enterprise review? Recommendation: a current security packet, or do not start outbound.
3. Is the current price metric compatible with enterprise procurement? Recommendation: decide the metric before rewriting the deck.
4. What evidence would kill the expansion this quarter? Recommendation: fewer than 3 discovery calls with the named buyer.

Parked: brand campaign. It depends on the buyer and the security packet.`,
    note: "Synthetic planning memo. The skill asks only frontier questions and attaches a recommended default.",
  },
  "linkedin-content-10x": {
    before: `Draft post
Have you ever wondered how top founders leverage LinkedIn? 🚀
I resonated with a founder's story — we closed 8/8 deals after one post. Excited to delve into the playbook. What do you think? #growth #b2b

Missing proof: no room quote, no before/after count, invented denominator.`,
    after: `Intake hold: ask for the turning-point quote and the real before/after count. Do not invent 8/8.

Rewritten post, first lines
I sat in a pipeline review where the founder said, "We are still chasing logos, not the buyer who owns the queue."
That sentence changed the next 8 outbound notes. Each one named the queue, not the company.

Checks: one idea, stealth roles only, 0 em-dashes, 0 buzzwords, 0 hashtags. 10/10 gate still requires the verified count and quote before publish.`,
    note: "Synthetic LinkedIn draft. The skill holds the post until lived proof exists, then rewrites it in plain English.",
  },
  "linkedin-media-and-visuals": {
    before: `Slide brief
- Title: Q4 learnings!!!
- 11 bullets, 18 px body type, neon gradient, 6 equal boxes
- Logo of the named account left in the screenshot
- Translucent blur over the buyer name
- Export a square Canva PNG and hope it reads on a phone`,
    after: `Format: one 1080×1350 editorial card. Max 4 blocks.
1. Header: "The queue, not the logo"
2. Before card: 8 notes named the company
3. After card: 8 notes named the buyer's queue
4. Dark anchor: "Name the job the buyer owns."

Audit: 28 px floor held, account pixels cropped not blurred, badge counts match the post, readable at 360 px without the caption.`,
    note: "Synthetic visual brief. The skill replaces slide clutter with a 4-block 4:5 card and a post-render PNG audit.",
  },
  "firecrawl-buying-signal-scraper": {
    before: `Target: Northline Freight (northlinefreight.example)
Plan: crawl the whole public site, copy the first careers snippet from a job aggregator, and mark every listed role live.
Budget: none. No check that /careers leaves the company domain.`,
    after: `Route: map -> scrape -> search. Credit cap: 8.
map northlinefreight.example for careers, jobs, newsroom: 4 internal URLs, no job posts.
ATS fallback: scrape /careers with markdown and links. Outbound board: jobs.example-ats.com/northline.
Redirect check: resolved host stayed northlinefreight.example. No REDIRECT_HOST_SHIFT.
Live check: opened the dispatcher posting. Applications are open. verified_live: true.
Dropped the aggregator snippet for a warehouse role the ATS already closed.
credits_used: 5
signal_type: hiring
source_url: https://jobs.example-ats.com/northline/dispatcher`,
    note: "Synthetic public-site run. The skill maps first, falls back to the ATS board, and marks a role live only after the posting URL is opened.",
  },
  "firecrawl-pricing-changelog-monitor": {
    before: `curl https://example-saas.test/pricing
Empty shell. No tier table.
Diff against last week's raw HTML: footer year changed and the cookie banner text changed.
Note: "They raised prices because growth stalled."
No prior dated Markdown snapshot.`,
    after: `Watchlist cached: /pricing and /changelog. 2 URLs. onlyMainContent: true.
Snapshots: 2026-12-01 vs 2026-12-31.

Observed
- Team price moved from $49 to $59 per seat. Source: pricing.md, 2026-12-31.
- SSO moved from Team to Business. Source: pricing.md, 2026-12-31.
- Changelog lists a new audit export. Source: changelog.md, 2026-12-31.

Ignored: footer year and cookie banner.
Inferred: none. The page did not state a motive.
Alert: packaging and price shift. Credits this cycle: 2.`,
    note: "Synthetic public pricing pages. The skill diffs dated Markdown snapshots and reports only observed changes.",
  },
  "board-deck-prep": {
    before: `Metrics dump: ARR up, pipeline "fine", burn up.
Founder notes: shipped onboarding, lost two deals, hiring behind.
Ask: "Need the board's support on growth."
28 slides of screenshots.`,
    after: `10-slide narrative for December.
Scoreboard: ARR $1.42M vs plan $1.50M. Pipeline coverage 2.2x vs 3.1x last month. Runway 11 months.
Narrative: onboarding shipped, coverage missed, board must decide whether to pause the second AE hire.
Asks:
- RED: Approve pausing the AE hire until coverage returns to 3.0x.
- YELLOW: Advice on whether to reopen pricing for mid-market.
- GREEN: FYI that the security packet is in review.`,
    note: "Synthetic board pack. The skill cuts the slide dump to a 10-slide narrative with tagged asks.",
  },
  "investor-update-writer": {
    before:
      "Huge month. The team crushed it. Pipeline is exploding. Would love intros to anyone in logistics. More soon!",
    after: `December update, 248 words.

Highlights: onboarding shipped; two expansions closed at $18k ARR.
Lowlights: two mid-market deals lost on security review; AE hire still open.
KPI table: ARR $1.42M vs plan $1.50M. Burn $92k. Runway 11 months.
Ask: intro to the VP Finance at Northline Freight, who owns the invoice queue we already mapped.
Last month ask: security packet. Status: in review, slipped one week.`,
    note: "Synthetic investor email. The skill replaces spin with a KPI table, lowlights, and a named ask.",
  },
  "competitor-battlecard": {
    before:
      "They are expensive and support is bad. We win on AI. Ask them why they have no customers.",
    after: `Competitor N battlecard, sources checked 31 Dec 2026.
Best fit: mid-market finance teams that want a suite.
Landmine: SSO gated to Business. Source: /pricing, 31 Dec 2026.
Review quote: "Export takes a support ticket." G2, Nov 2026.
Trap question: "Is SSO included on the tier we were quoted?"
Talk track: "If the security review needs SSO on day one, confirm the tier in writing."
Do not claim: we do not have their payroll module.`,
    note: "Synthetic battlecard. Landmines and trap questions stay sourced and dated.",
  },
  "hiring-scorecard-builder": {
    before:
      "Need a rockstar operator who can wear many hats and own GTM. Culture fit is everything.",
    after: `Mission: stand up founder-led outbound for mid-market finance teams.
90-day outcomes:
1. Ship the first sequence and book 12 qualified meetings.
2. Document the qualification rubric the founder can reuse.
3. Hold unverified sends at zero.
Rubric: research, copy quality, pipeline hygiene, founder communication. Each scored 1-4.
Take-home: 90-minute rewrite of a weak sequence against the gates.
Disqualifier: cannot show a verified-send workflow.`,
    note: "Synthetic hiring brief. Adjectives become 90-day outcomes, a rubric, and a take-home.",
  },
  "qbr-one-pager": {
    before:
      "QBR deck: 16 product slides. The team loves the platform. Let's talk expansion.",
    after: `Goal: cut invoice exception handling from 4 days to 1 day.
Usage: 18 of 22 seats active. Core action up 31% vs last quarter.
ROI proof: cycle time 4.0 days to 1.6 days, confirmed by the ops lead on 12 Dec.
Risk: 4 unused seats on the night shift. Champion unchanged.
Expansion trigger: night-shift team starts in January, needs 6 more seats.
Decision: confirm night-shift rollout date.`,
    note: "Synthetic QBR. Usage, confirmed ROI, risk, and one expansion trigger replace the product tour.",
  },
  "sales-call-debrief": {
    before:
      "Great call. They loved the demo. Follow up next week.",
    after: `MEDDPICC: Metrics partial. Buyer said exceptions take 4 days. Economic buyer missing. Decision process: security then finance.
Champion strength: coach. The ops lead will intro finance, not sell internally.
Hidden objection: "Security reviews usually slip a month."
Blocking gap: economic buyer.
Next-step email: recap the 4-day cycle time, ask for the finance intro, and propose Thursday for the security packet review.`,
    note: "Synthetic call debrief. Enthusiasm is not treated as a champion, and the email follows the buyer's words.",
  },
  "vendor-negotiation-playbook": {
    before:
      "Renewal quote is up 18%. Can you do better on price? Budget is tight.",
    after: `Notice window: 22 days left.
Usage: 40 seats paid, 27 active. Analytics module unused.
Increase: 18% vs 5% cap in the current term.
BATNA: switch to Vendor B in 6 weeks, switching cost about 30 hours.
Target: hold price and drop 13 unused seats. Walk-away: 8% increase with unused module removed.
Counter email: usage facts, cap citation, requested true-up, decision date Friday.`,
    note: "Synthetic renewal. The skill audits usage and the contract cap before writing the counter-offer.",
  },
  "customer-discovery-synthesis": {
    before:
      "Talked to a bunch of ops people. Everyone wants a dashboard. Pricing came up a few times.",
    after: `Sample: 14 interviews, mid-market finance ops.
1. Exception queue ownership is unclear. 11/14. Quote: "Nobody owns the queue after 6pm."
2. ERP export breaks weekly. 8/14. Workaround: two analysts rebuild the sheet.
Willingness to pay: 6/14 already pay a contractor for the rebuild. 5/14 said the idea "sounds useful" with no budget.
Contradiction: 3/14 have a stable queue and would not switch.
Implication: test queue ownership before building another dashboard.`,
    note: "Synthetic discovery set. Pains are ranked with quotes, and interest is split from willingness to pay.",
  },
  "weekly-exec-digest": {
    before:
      "Busy week, lots of progress. See Slack. Pipeline stuff happened. Need you to review everything.",
    after: `Friday brief, week of 28 Dec.
Shipped: onboarding checklist live. Owner: product.
Blocked: security packet. Owner: founder. Unblock: legal review by Tuesday.
Decisions needed:
1. Pause the AE hire until coverage recovers? Recommendation: yes.
2. Send the investor update Friday or Monday? Recommendation: Friday.
Carry-forward: last week's CRM cleanup is still open.`,
    note: "Synthetic Friday brief. Shipped artifacts, blockers, and decisions replace a Slack dump.",
  },
  "okr-cascade-planner": {
    before:
      "2027 goal: grow a lot. Q1 OKRs: improve product, hire great people, do marketing.",
    after: `12-month goal: reach $2.4M ARR by 31 Dec 2027.
Q1 OKR 1: raise mid-market coverage to 3.0x. Baseline 2.2x. Leading indicator: qualified meetings per week. Kill: fewer than 8 meetings for 4 straight weeks.
Q1 OKR 2: cut onboarding time to 7 days. Baseline 14. Leading indicator: day-3 activation.
Q1 OKR 3: close the security packet. Binary key result. Kill: legal review not started by 15 Jan.`,
    note: "Synthetic OKR cascade. Slogans become quarterly key results with leading indicators and kill criteria.",
  },
  "model-eval-sla-router": {
    before:
      "Switch the extraction agent to the top chat model. It is smarter. We can deal with rate limits later. Promo pricing is probably fine through next quarter.",
    after: `Workflow: invoice-field extraction. SLA: p95 <= 3.0s, RPM >= 60, paid cap $2.00 / 1k docs.
Benchmark: task-matched document index, checked 31 Dec 2026.

Primary: Model North. Score 81. p95 2.4s. RPM 60. $1.80. Pass.
Fallback: Model East. Score 76. p95 1.9s. RPM 120. $0.90. Pass.
Dropped: Model West. Score 84, but p95 4.8s and RPM 20.
Dropped: Model Free. Promo expires 2027-01-07 and RPD is too low.

Smoke test: 4 cases, including one multi-page scan. Primary 4/4 schema-valid. Fallback 4/4. Cut over after the fallback path is wired.`,
    note: "Synthetic model audit. A higher chat-style score loses to SLA gates, and cutover waits for the smoke test.",
  },
  "outbound-objection-analyzer": {
    before: `Inbox dump, last 6 weeks, founder sequence.
- "We already use Ledgerly."
- "Too expensive."
- "Where did you get my number?"
- "Maybe next quarter."
Rep note: "Price is the main objection. Discount the first reply."
No thread IDs, no reply-mix counts, recovery described as "pretty good."`,
    after: `Scope: founder sequence, last 6 weeks. Goal: meeting. Replies received: 48.

Reply mix (n = 48)
- objection 18, wrong_fit 9, not_interested 8, question 6, interested 4, auto_ooo 3.

Top objections (n = 18)
- price_budget 7/18. Recovery suppressed: n = 7 is below 10.
- competitor_in_place 5/18. Recovery suppressed: n = 5 is below 10.
- channel_trust 3/18. Recovery suppressed: n = 3 is below 10.

Wrong-fit verdict: 6/9 not-icp-junior. Raise the seniority floor.

Handling: price_budget replies discounted on first touch. Grade: fail. Dig with "Expensive compared to what?"

Upstream fix: price named too early. First-touch price_budget is 5/7. Remove the number from step 1 and lead with the job. Do not edit the live campaign from this analysis.`,
    note: "Synthetic reply set. The skill ranks objections with n, splits wrong-fit from objections, and proposes a sequence fix without editing a live campaign.",
  },
};

export const CHECKER_SLUGS = new Set([
  "b2b-outbound",
  "copy-editing",
  "linkedin-content-10x",
]);

export const CHECKER_SAMPLES: Record<string, string> = {
  "b2b-outbound": SAMPLE_RUNS["b2b-outbound"].before,
  "copy-editing": SAMPLE_RUNS["copy-editing"].before,
  "linkedin-content-10x": SAMPLE_RUNS["linkedin-content-10x"].before,
};
