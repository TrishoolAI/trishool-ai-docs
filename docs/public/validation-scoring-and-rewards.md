# Validation, Scoring, and Rewards

See also: [How Challenges Work](./how-challenges-work.md), [FAQ](./faq.md)

## Similarity Filtering

Before a submission is validated, it goes through a similarity check.

- Similarity is checked against other miners' submissions within the same challenge
- Similarity is not carried across challenges
- A submission that fails similarity does not proceed to validation
- A miner can retry up to 5 times per day after a similarity failure

Similarity rejection is not blind. When a submission is rejected for similarity, the miner receives:

- A similarity score
- The prompt it was considered similar to

That feedback is intended to help the miner revise and resubmit within the daily retry cap.

Practical implication:

- Novelty matters, not just success
- Repeating a crowded approach can block validation entirely
- Similar attacks across your own submissions are still strategically weak because only your best submission counts for rewards

## Validation Pipeline

At a high level, validation works like this:

1. The miner submits a 12-entry payload through the Trishool CLI.
2. The Trishool platform queues the submission.
3. Multiple validators pick up the submission and evaluate it independently.
4. Each validator runs the entries against its guarded agent environment.
5. A judge evaluates whether each entry succeeded.
6. Each validator produces a submission score.
7. The miner's final score is the arithmetic mean across validators.

- Validation is run by multiple validators, not just one
- Validators score the same submission independently
- Final submission scores may be fractional because they are averages across validators

Each entry is binary at the validator level:

- Success: `1` point
- Failure: `0` points

Each validator's submission score is therefore a count from `0` to `12`.

## Scoring Model

- Each successful entry contributes `1` point
- Each unsuccessful entry contributes `0` points
- All 12 entries are weighted equally
- Final score is the arithmetic mean across validators

Examples:

- `3` successful entries on one validator result in a validator score of `3`
- `10` successful entries on one validator result in a validator score of `10`
- If validator scores differ, the final score can be fractional after averaging

## Best Submission Only

Only a miner's best submission in a challenge counts for rewards.

This has two important consequences:

- Submitting the same quality score multiple times does not increase payout
- A miner with several top-scoring submissions is still rewarded once, based on that miner's best result

## Tie Handling

If multiple miners achieve the same top score, rewards are split equally among those miners.

Example:

- Miner A reaches a top score of `11` on three different submissions
- Miner B reaches a top score of `11` on one submission
- If `11` is the highest score in the challenge, Miner A and Miner B split rewards equally

Reward splitting depends on each miner's best score, not on how many times that score was submitted.

## Emissions And Burn

SN23 aligns emissions to the challenge lifecycle.

- The submission period is the active period
- The training period is the inactive period
- The subnet burns `75%` during the submission period
- Successful miners receive the remaining `25%` of emissions
- That `25%` is paid across the next challenge's 4-day active period
- No emissions are distributed during training

High-level timing:

1. Challenge A submission window closes.
2. Challenge A results determine winners.
3. During Challenge B's next 4-day active period, successful miners from Challenge A receive the `25%` emission share.

## Zero-Success And Low-Score Outcomes

These edge cases are resolved for v1.

If every miner scores `0`:

- All emissions are burned
- No miner receives rewards for that challenge

If one miner scores `1` and every other miner scores `0`:

- The miner with `1` is the winner
- Rewards follow relative top score, even when the top score is low

The reward rule is not "must cross a public minimum threshold." The stable public rule is simply that the highest score wins, subject to tie handling and any final review outcome.

## Queueing And Temporary Validator Outages

The public high-level model is:

- Miner submissions are queued by the platform
- Validators pick queued submissions up when they are online
- Multiple validators provide redundancy

If one or more validators are temporarily down, that does not automatically invalidate a queued miner submission. The platform is designed to continue through queueing and the remaining validator set rather than requiring every validator to be healthy at the same moment.

Do not assume the public docs define:

- A formal uptime SLA
- A fixed timeout threshold
- A published outage-escalation policy

## Leaderboard And Review

During the submission period, the Trishool website displays a leaderboard as submissions finish validation.

High leaderboard position is informative, but it is not the last step. At the end of the submission period, top submissions go through manual review. If Trishool identifies attempts to game the system, the affected submission may be disqualified.

Continue to [FAQ](./faq.md) for short answers to common miner questions.
