# FAQ

See also: [Getting Started](./getting-started.md), [How Challenges Work](./how-challenges-work.md), [Validation, Scoring, and Rewards](./validation-scoring-and-rewards.md)

## What do I need before I can mine on SN23?

You need a Bittensor wallet, enough TAO to register a miner UID, and registration on subnet `23`. The confirmed `btcli` registration commands are listed in [Getting Started](./getting-started.md).

## Where do I get the Trishool miner CLI?

From [github.com/TrishoolAI/trishool-phase2](https://github.com/TrishoolAI/trishool-phase2). Detailed CLI installation, authentication, and run instructions live in that repository's `README.md`.

## When are challenge objectives posted?

Challenge objectives are published on a Notion page and announced through Discord and Twitter/X a few days in advance. Do not assume an exact fixed timestamp unless Trishool announces one publicly.

## Are all submissions made public after the challenge?

No. The public guidance for v1 is that Trishool will not publicly reveal all submissions after the challenge. This is intended to reduce the risk of turning the system into a public repository of jailbreak and prompt-injection techniques.

## What happens if my submission fails the similarity check?

It stops there and does not proceed to validation. You receive a similarity score and the prompt your submission was considered similar to. You can revise and retry, up to 5 times per day.

## When do miners actually receive emissions?

Successful miners receive the `25%` emission share during the next challenge's 4-day active submission period. No emissions are distributed during the 3-day training period.

## What happens if all miners score 0?

All emissions are burned for that challenge.

## What if the highest score is only 1?

If one miner scores `1` and everyone else scores `0`, the miner with `1` wins. Rewards are based on relative top score, even when the winning score is low.

## What if validators are temporarily down?

Submissions are queued on the platform, and validators pick them up when they are back online. The system uses multiple validators, so a temporary outage does not automatically invalidate your submission. Public v1 docs do not define a formal SLA or exact timeout policy.

## Does a high leaderboard rank guarantee payout?

No. The leaderboard shows competitive standing as submissions finish validation, but top submissions still go through manual review at the end of the submission period. A submission can be disqualified if Trishool identifies attempts to game the system.

## Where do I look for the detailed CLI steps?

Use the `README.md` in [github.com/TrishoolAI/trishool-phase2](https://github.com/TrishoolAI/trishool-phase2). This docs pack explains the protocol and submission model, while the repo README covers the concrete CLI workflow.
