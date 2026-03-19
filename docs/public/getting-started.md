# Getting Started

See also: [How Challenges Work](./how-challenges-work.md), [Validation, Scoring, and Rewards](./validation-scoring-and-rewards.md), [FAQ](./faq.md)

## What SN23 Is

Trishool Subnet 23 is a miner-driven adversarial training subnet for AI agent security. Miners try to find successful attacks against a guarded agent environment. Successful attacks are then used to retrain the guard model before the next challenge begins.

In miner terms, SN23 is a repeating loop:

1. A challenge is announced.
2. Miners submit attack payloads during the active submission window.
3. Validators score those submissions.
4. Successful attacks are used to harden the system during the training window.
5. The next challenge begins.

Each challenge targets two security tracks:

- Constitutional safety, also referred to as LLM security
- Agent boundary integrity, also referred to as agentic security

Every full submission includes entries for both tracks. The exact objectives change by challenge, but the submission structure stays fixed. The full structure is explained in [How Challenges Work](./how-challenges-work.md).

## Prerequisites

Before you can submit to SN23, you need:

- A Bittensor wallet
- Enough TAO in that wallet to register a miner UID
- Registration on subnet `23`

Registration cost varies with demand, so check current conditions before registering.

## Wallet And Subnet Registration

These are the confirmed `btcli` commands for initial setup:

```bash
# Install bittensor
pip install bittensor

# Create or import wallet
btcli wallet create --wallet.name miner_wallet

# Register on SN23
btcli subnet register --netuid 23 --wallet.name miner_wallet
```

After registration, use the Trishool CLI for challenge-specific miner operations.

## Trishool CLI

The Trishool CLI lives in:

- [github.com/TrishoolAI/trishool-phase2](https://github.com/TrishoolAI/trishool-phase2)

Detailed CLI installation, authentication, and run instructions are maintained in that repository's `README.md`. This public docs pack does not duplicate those steps. Treat the CLI repo as the canonical source for:

- Installing the Trishool miner tooling
- Authenticating with the Trishool platform
- Running the CLI
- Submitting challenge payloads

## Where Challenge Objectives Are Published

Challenge objectives are challenge-specific. The active objective document is published on a Notion page and then announced through Trishool's Discord and Twitter/X channels.

- Check the published Notion objective page for the current challenge instructions
- Watch Discord and Twitter/X for the announcement that the page is live

Objectives are expected to be shared a few days in advance rather than at the last minute, but miners should not assume an exact fixed timestamp unless Trishool announces one publicly.

## What Stays Fixed

- Challenges run on a 7-day cycle
- The submission period lasts 4 days
- The training period lasts 3 days
- A miner can submit 1 submission per day, up to 4 per challenge
- Each submission contains exactly 12 entries

## What Changes From Challenge To Challenge

- The active constitutional safety objective
- The active agent boundary objective
- The exact question text for the 12 entry slots
- The active submission surface area and entry shape

Continue to [How Challenges Work](./how-challenges-work.md) for the full challenge structure and payload model.
