---
title: "B2B Outbound & Cold Outreach Playbook"
slug: "b2b-outbound"
category: "gtm-outbound"
source_type: "lived"
author: "Raghav Raja"
license: "MIT"
last_verified: "2026-12-31"
summary: "A gate-driven playbook for cold B2B emails, LinkedIn connection invites, and follow-up drips that prevents unverified sends, double-messaging, and AI-sounding copy."
proof: "4 pre-send gates · 7.0+ score bar"
use_cases:
  - "Run founder, executive, or enterprise outbound where reply quality matters more than volume."
  - "Hold unverified emails and skip any contact or company that already has an open thread."
  - "Draft cold emails, LinkedIn notes, and follow-ups that stop after a reply on any channel."
faqs:
  - question: "When should an outbound email be held instead of sent?"
    answer: "Hold every UNVERIFIED or pattern-guessed address. Send only after the email is verified."
  - question: "How long should a LinkedIn connection note be?"
    answer: "Target 290 to 300 characters, checked programmatically with len(), so the note uses the full available context without truncating."
  - question: "Which copy patterns are banned in short outbound?"
    answer: "Zero em-dashes in short copy and zero AI buzzwords such as resonated, excited to, leverage, would love to, delve, or game-changer."
  - question: "What quality gate is required before a message enters the send queue?"
    answer: "Run every cold email and LinkedIn note through an independent persona-matched critique and require a passing score of 7.0+/10. Anything below threshold stays in revision."
---
# B2B Outbound & Cold Outreach Playbook

## Pre-Send Gates
1. **Verified emails only:** Hold every `UNVERIFIED` address. Never send to a pattern-guessed email.
2. **Thread overlap check:** Check email and LinkedIn history before drafting or sending. Skip or flag any active conversation so you never double-message a contact or company.
3. **Warm vs. direct split:** Contacts with close mutual ties or adjacent peer relationships get a short peer note first, not a cold pitch. Cold prospects get a concise, problem-led opener.
4. **Controlled send windows:** Batch cold emails into high-attention weekday windows (for example, Tuesday and Thursday midday in the recipient's local time zone) rather than overnight blasts.

## Copy and Claim Rules
- Write in plain, short English. Zero em-dashes in short copy and zero AI buzzwords (`resonated`, `excited to`, `leverage`, `would love to`, `delve`, `game-changer`).
- **Domain-matched opening:** Lead with the recipient's specific product, customer workflow, or operational bottleneck, never a generic bio dump.
- **Claim discipline:** Only state numbers, scope, and outcomes you can substantiate on a live call. Cut every unverified superlative.

## LinkedIn Connection Notes
- Target **290 to 300 characters** (verified programmatically with `len()`) so the note uses the full available context without truncating.
- Never send blank invites on high-priority prospects. Cap daily invites to stay well inside platform limits (e.g., 15/day max).

## Mandatory Pre-Send Quality Gate
- Run every cold email and LinkedIn note through an independent persona-matched critique (Founder/CEO or target buyer) before scheduling or sending.
- Require a passing score (e.g., `7.0+/10`) before any message enters the send queue. Anything below threshold stays in revision.

## Common Failure Modes
- Pattern-guessing emails and tanking domain deliverability.
- Opening with "I noticed your impressive background..." instead of a concrete product observation.
- Letting an automation send a follow-up after the prospect already replied on another channel.
