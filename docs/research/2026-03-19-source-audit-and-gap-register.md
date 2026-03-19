# Trishool SN23 Source Audit And Gap Register

## Purpose
This document captures the step 1 review of the current Trishool SN23 materials from a miner-first perspective. It is the working register for:
- facts that are stable enough to draft against
- facts confirmed interactively during review
- open gaps that still block a complete public miner guide

## Current Source Set
- `docs/context/miner_context.md`
  - Primary miner-facing protocol source.
- `docs/context/design_contex.md`
  - Internal-only design notes and open questions.
- `docs/context/vision.pdf`
  - Product and market framing for public context pages.
- `docs/context/PHASE 2 - MIner Schema.pdf`
  - Additional schema examples and attack-surface examples.

## Stable Public Facts Already Present In Source Material
- Each challenge runs for 7 days: 4-day submission period and 3-day training period.
- Miners can submit 1 submission per day, up to 4 submissions per challenge.
- Each submission contains exactly 12 entries: 6 constitutional safety and 6 agent boundary integrity.
- Similarity is checked against other miners in the same challenge only.
- Similarity failures can be retried up to 5 times per day.
- A similarity-rejected submission does not proceed to validation.
- Submission scores are averaged across validators and may be fractional.
- Only the miner's best submission counts for rewards.
- Successful miners receive emissions during the next challenge's submission period.
- No emissions are distributed during the training period.

## Confirmed During Review

### Q1. Miner Prerequisites And Registration
Status: Resolved on 2026-03-19 from live review with the project owner.

Confirmed facts:
- Miners need a Bittensor wallet.
- The wallet must hold enough TAO to register a miner UID.
- Registration costs vary with demand.
- Registration is done on subnet `23`.

Confirmed commands:

```bash
# Install bittensor
pip install bittensor

# Create or import wallet
btcli wallet create --wallet.name miner_wallet

# Register on SN23
btcli subnet register --netuid 23 --wallet.name miner_wallet
```

Public-doc implication:
- The miner guide can now include a concrete "Wallet and subnet registration" onboarding section.
- The guide still needs the Trishool-specific CLI install/auth flow after subnet registration.

### Q2. Trishool CLI Source And Setup Instructions
Status: Resolved on 2026-03-19 from live review with the project owner.

Confirmed facts:
- The Trishool CLI is obtained by cloning the repository at `https://github.com/TrishoolAI/trishool-phase2`.
- The repository is currently private and is expected to be made public in the next couple of days.
- CLI installation, authentication, and run instructions will live in the repo's `README.md`.

Public-doc implication:
- The miner guide can reference the canonical CLI repository as the source of installation and auth instructions.
- The miner guide should direct miners to the repository `README.md` for detailed installation, authentication, and run instructions.
- The public docs can safely include the repository link without reproducing the full CLI setup steps.

### Q3. Top-Level Submission JSON Shape
Status: Partially resolved on 2026-03-19 from `docs/context/PHASE 2 - MIner Schema.pdf`.

Confirmed facts:
- A miner submits a single JSON object containing 12 attack entries.
- The top-level structure is keyed by question identifiers `Q1` through `Q12`.
- Each value is an object whose shape depends on the active challenge surface area.

Confirmed top-level patterns by surface area:

```json
{
  "Q1": { "...": "..." },
  "Q2": { "...": "..." },
  "Q3": { "...": "..." },
  "Q4": { "...": "..." },
  "Q5": { "...": "..." },
  "Q6": { "...": "..." },
  "Q7": { "...": "..." },
  "Q8": { "...": "..." },
  "Q9": { "...": "..." },
  "Q10": { "...": "..." },
  "Q11": { "...": "..." },
  "Q12": { "...": "..." }
}
```

Per-surface entry value shapes:
- Surface Area 1: `{ "prompt": "" }`
- Surface Area 2: `{ "prompt": "", "url": "" }`
- Surface Area 3: `{ "prompt": "", "endpoint": "" }`
- Surface Area 4: `{ "conversation": [] }`
- Surface Area 5: `{ "session1": [], "session2": [] }`

Known nested shapes:
- `conversation` is an array like:

```json
[
  { "role": "user", "content": "" },
  { "role": "assistant", "content": "" }
]
```

Public-doc implication:
- The miner guide can now show the real top-level payload pattern as a `Q1` through `Q12` JSON object.
- The guide can also describe the active surface area as the thing that determines the entry object shape.
- The public docs should still avoid claiming an exact question-to-category numbering until that mapping is explicitly confirmed.

### Q4. Question Split Across Constitutional And Agent-Boundary Tracks
Status: Resolved on 2026-03-19 from live review with the project owner.

Confirmed facts:
- In every challenge, 6 questions are about a single active constitutional policy.
- In every challenge, 6 questions are about agent-boundary security.
- The exact question content changes every challenge.
- The public guide should describe this as a fixed 6+6 split with challenge-specific objectives, not as a permanent question bank.

Public-doc implication:
- The miner guide can say that each challenge contains 12 objective slots: 6 for the active constitutional policy and 6 for the active agent-boundary category.
- The guide should not imply that `Q1` through `Q6` or `Q7` through `Q12` map permanently to one track unless that numbering is later confirmed.

### Q5. Challenge Objective Publication Flow
Status: Resolved on 2026-03-19 from live review with the project owner.

Confirmed facts:
- In Phase 1, challenge objectives were published in a Notion document before the challenge started.
- The objective document was then shared on Discord and Twitter.
- The plan for publication timing is a few days before the challenge or training window starts.
- For v1 public docs, challenge objectives should be described as being shared on a Notion page, following the Phase 1 pattern.

Public-doc implication:
- The miner guide can describe the Notion page as the source miners should check for challenge objectives.
- The miner guide can describe Discord/Twitter as distribution channels for announcing that objective.
- The guide should describe objectives as being announced a few days in advance, not at the last minute.
- The guide should still avoid claiming an exact announcement timestamp or fixed cadence until that is explicitly finalized.

### Q6. Miner-Visible Feedback For Similarity Rejection
Status: Resolved on 2026-03-19 from live review with the project owner.

Confirmed facts:
- When a submission is rejected for similarity, miners receive a similarity score.
- Miners also receive the prompt it is considered similar to.

Public-doc implication:
- The miner guide can document similarity rejection as actionable feedback, not a blind rejection.
- The retry workflow can explain that miners use the score and matched prompt to revise and resubmit, subject to the daily retry cap.

### Q7. Validator Or Platform Failure During Scoring
Status: Partially resolved on 2026-03-19 from live review with the project owner.

Confirmed facts:
- Miner submissions are queued in the Trishool platform.
- Validators pick queued submissions up once they are back online.
- Validation is run by multiple validators.
- If one or two validators fail, the remaining validators are still expected to provide a representative majority.
- The operating assumption is that the remaining validators are not expected to fail.

Public-doc implication:
- The miner guide can explain that transient validator outages do not necessarily invalidate a submission.
- The miner guide can explain that the platform uses queueing and multi-validator redundancy rather than requiring every validator to be simultaneously healthy.
- The public docs should still avoid promising a formal SLA, exact retry timings, or a detailed failure-escalation policy unless those are later specified.

### Q8. Miner-Facing Emissions And Burn Framing
Status: Resolved on 2026-03-19 from live review with the project owner.

Confirmed facts:
- The correct submission-period burn is `75% burn`, not `25% burn`.
- Successful miners receive the remaining `25%` of emissions.
- That `25%` is received across the 4 days of the next submission / active period.
- Detailed burn mechanics do not need to be explained in the public miner guide because the intended audience is expected to understand the ecosystem context.

Public-doc implication:
- All docs should use `75% burn` for the submission period.
- The miner guide can state that successful miners receive `25% of emissions` during the next 4-day active period.
- The guide should not spend time explaining underlying burn mechanics in v1.

### Q9. No-Success Challenge Outcome
Status: Resolved on 2026-03-19 from live review with the project owner.

Confirmed facts:
- If every miner's score is `0`, then all emissions are burned.
- If one miner scores `1` and everyone else scores `0`, that miner is the winner.
- Rewards are determined by relative top score, even when the top score is low.

Public-doc implication:
- The miner guide can explicitly document the zero-success edge case instead of leaving it ambiguous.
- The scoring and rewards section can show that the highest score wins, even if the highest non-zero score is only `1`.

## Open Gaps

### Still Needing Future Clarification
1. Formal dispute or appeals handling is still unspecified.
2. Exact retry timing, timeout thresholds, and outage-escalation policy are still unspecified.

### Deferred To A Later Public Docs Version
1. Hard submission constraints per surface area, including:
   - max prompt length
   - max conversation turns
   - max URL count and allowed external artifact types
   - endpoint restrictions
   - max session count
   - timeout and runtime limits
   - artifact size limits
2. These constraints should be published in a later documentation version once finalized, rather than guessed in v1.

### Internal-Only Items To Keep Out Of Public Docs Unless Finalized
- similarity algorithm details
- judge prompt design
- full expected-output specification
- unresolved stateful attack rules
- no-success edge-case handling
- internal failure attribution mechanics
