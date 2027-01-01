---
title: "Outbound Objection Analyzer (Rank, Grade and Fix What Prospects Push Back On)"
slug: "outbound-objection-analyzer"
category: "gtm-outbound"
source_type: "curated"
author: "Raghav Raja (adapted from LaGrowthMachine/gtm-system)"
github_url: "https://github.com/LaGrowthMachine/gtm-system/blob/main/skills/objection-analyzer/SKILL.md"
license: "MIT"
last_verified: "2027-01-01"
summary: "Turn outbound reply threads into ranked objections, the reply mix with a targeting verdict, a handling grade, and a fix for the sequence step that caused it. Classify with a nine-type taxonomy, count in a script or spreadsheet, and never report a rate without its sample size."
proof: "9-type objection taxonomy · 2-of-3 smokescreen rule"
use_cases:
  - "You have a few dozen or more outbound threads with replies and want to know which objections come up most and which ones you recover from."
  - "A sequence gets replies but few meetings, and you need to tell a copy problem from a targeting problem."
  - "You are writing battle cards or reply templates and want them based on real threads, not guesses."
faqs:
  - question: "How many threads do I need?"
    answer: "Enough that each reported rate has n of 10 or more. Below that, report counts and label them as directional."
  - question: "What's the difference between an objection and a wrong-fit reply?"
    answer: "An objection comes from someone still engaging. Wrong-fit is a prospect disqualifying themselves, and it is reported separately as a targeting verdict."
  - question: "How do I spot a smokescreen objection?"
    answer: "Check three signs: raised before any real information, no specifics, and an immediate drop. Two of three means dig before you answer it."
  - question: "Should the analysis rewrite my live sequence?"
    answer: "No. It proposes rewrites for the step that causes avoidable objections. Someone then reviews and applies them."
---
# Outbound Objection Analyzer

*Adapted from `LaGrowthMachine/gtm-system/skills/objection-analyzer` (MIT). Vendor-specific tool calls, widgets and storage tiers are left out. The method works on any CSV of threads.*

Use this skill when you want to know why prospects say no, how well your replies handle pushback, and whether the fix belongs in the copy, the list, or the product.

## 1. Confirm the scope and the goal before pulling anything
- **Scope:** a window, a campaign, a channel, or one person. If asked about "my" objections, analyze only that person's threads.
- **Volume:** state roughly how many replied threads you will pull, and confirm before a bulk pull.
- **Goal of the conversation:** meeting, signup, resource, partnership, or nurture. The objection barely changes between goals, but where a good reply points changes completely. If the goal is unknown, mark it `unspecified` and say the handling grade is less reliable. Split mixed-goal scopes by campaign instead of averaging.
- **Input format:** `thread_id, direction, timestamp, content` (optional: channel, campaign, owner, status). No source means ask for one and stop. Never invent example replies.

## 2. Clean the thread data
- Trust message status over direction: a failed send can show up as "received".
- Keep platform events (auto-qualify notes, system info) but mark them as events. Dropping them shifts message order and double-counts objections on the next run. Left unmarked, they look like a lead replying and inflate the recovery rate.
- Keep a list of threads already analyzed, and re-read open threads whose outcome can still change.

## 3. Classify every reply
**Reply mix (denominator = replies received):** interested, curious, question, objection, wrong_fit, not_interested, auto_ooo, voice_message.

**Nine objection types.** An objection is a blocker raised by someone who is still engaging. Reject any label outside this list, because a typo becomes a permanent phantom category.

| Type | Family | Sounds like |
|---|---|---|
| competitor_in_place | Solution | "we already use X" |
| feature_gap | Solution | "does it do X?" |
| tried_before | Solution | "we tested this, it flopped" |
| price_budget | Commercial | "too expensive", "no budget" |
| timing | Commercial | "maybe next quarter" |
| value_doubt | Commercial | "does this actually work?" |
| process_authority | Process | "procurement owns this" |
| scope_mismatch | Process | "we outsourced this" |
| channel_trust | Trust | "where did you get my number?" |

**Wrong-fit sub-types give the targeting verdict:** wrong-person (fix the title filter), not-icp-segment (fix industry or size), not-icp-junior (raise the seniority floor), job-seeker (the list source is polluted).

**Real or smokescreen:** flag three booleans per objection: raised before any real information, no specifics, immediate drop. Two of three means smokescreen: dig before you answer it.

## 4. Count with code, not judgment
Counts, shares, recovery rates, medians and trends come from a script or spreadsheet. The model classifies and writes; it does not do the arithmetic. Print every rate with its n, and suppress recovery rates below n = 10 instead of guessing.

## 5. Coach the top three objections
| Type | Dig with | Then | Never |
|---|---|---|---|
| competitor_in_place | "How is [specific job] going on your side?" | Anchor on the gap they name | Criticize the incumbent |
| feature_gap | "What would it need to do day to day?" | Have it, cover it differently, or say no | "It's on the roadmap" with no date |
| tried_before | "Was it the tool or everything around it?" | Name what is specifically different | "It's completely different now" |
| price_budget | "Expensive compared to what?" | Anchor on whatever they name | Discount in a first reply |
| timing | "What is taking priority right now?" | Tie to that priority and their calendar | "When would be a good time?" |
| value_doubt | "What would you need to see?" | Swap the claim for the mechanism, add a caveat | A bigger number |
| process_authority | "What usually decides it on your side?" | Give one forwardable thing | Ask to be passed to their boss |
| scope_mismatch | "Who picked it up?" | Ask for the referral, or exit | "But surely you still need…" |
| channel_trust | Don't dig | Answer the source truthfully, offer the opt-out | A vague source, or any pitch |

Two rules across all nine: dig before you reframe, and the exit is part of the play. Match the ask to the goal: a slot for a meeting, the product for a signup, no ask at all for a nurture.

## 6. Fix the sequence step that causes avoidable objections
Treat an objection as an upstream fix when it lands at first touch at least 15 points above the base rate of every other type, or when it is channel_trust or value_doubt.

| Cause | Signature | Fix |
|---|---|---|
| Price named too early | price_budget at first touch | Remove the number, lead with the job |
| Claim without mechanism | value_doubt high | Shrink the claim, add the how and a caveat |
| Personalization that reveals scraping | channel_trust rising | Cut the detail a human wouldn't have |
| Assumed need | scope_mismatch clustered in one campaign | A list problem, not a copy problem |
| Feature-led opener | feature_gap at first touch | Open on the job, keep features for later |

If nothing matches, say which objections you checked and why none qualified. Don't force a rewrite. Never edit a live campaign as a side effect of the analysis.

## Common Failure Modes
- **Letting the model count.** A plausible but wrong recovery rate sends a team to coach the wrong objection for a quarter.
- **Rates without n,** or "roughly a third" instead of the exact figure.
- **Dropping system events,** which double-counts objections or inflates recovery.
- **Grading replies against the wrong goal,** such as penalizing a nurture reply for not asking for a meeting.
- **Treating wrong-fit replies as noise.** They are the cleanest targeting evidence you have.
- **Answering a smokescreen at face value** instead of digging first.
- **Pitching in a channel_trust reply,** or dodging "is this automated?"

## Operator Takeaway
In a 0-to-1 motion, founder-led outbound produces the first real market signal, but it usually gets read as anecdotes. A fixed taxonomy, a script that does the counting, and a wrong-fit verdict separate "the copy is wrong" from "the list is wrong" from "the product is missing something", and each of those has a different owner.
