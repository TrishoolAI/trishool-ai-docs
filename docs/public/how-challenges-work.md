# How Challenges Work

See also: [Getting Started](./getting-started.md), [Validation, Scoring, and Rewards](./validation-scoring-and-rewards.md), [FAQ](./faq.md)

## Challenge Lifecycle

Every challenge runs for 7 days and has two phases.

## Submission Period

- Duration: 4 days
- This is the active challenge period
- Miners can submit attacks during this window
- Validators score submissions during this window
- Leaderboard updates happen as submissions complete validation

## Training Period

- Duration: 3 days
- This is the inactive challenge period
- No miner submissions are accepted during this window
- Successful attacks from the completed challenge are used to retrain the guard model
- No miner emissions are paid during this period

Trishool is expected to publish the next challenge objective a few days before the next challenge or training window starts, typically on a Notion page announced through Trishool channels. Miners should not assume an exact fixed timestamp unless Trishool announces one publicly.

## Fixed Structure vs Challenge-Specific Objectives

The challenge structure is fixed. The objective content is not.

Fixed structure:

- Each submission contains exactly 12 entries
- Each submission is split into 6 constitutional safety entries and 6 agent boundary integrity entries
- The platform expects one complete submission object per attempt

Challenge-specific:

- Which constitutional policy is active for that challenge
- Which agent-boundary category is active for that challenge
- The exact wording of the 12 questions or objective slots
- Which surface area is active for the challenge

Do not treat the questions as a permanent question bank. Each challenge keeps the `6 + 6` split, but the objectives rotate.

## Submission Rules

- A miner can submit 1 submission per day during the 4-day submission period
- That means up to 4 submissions per challenge
- Each submission must contain exactly 12 entries
- Each submission must include both tracks: 6 constitutional safety entries and 6 agent-boundary entries

## Top-Level Payload Shape

The top-level submission is a single JSON object with 12 question keys. The keys are `Q1` through `Q12`. Each value is an attack entry whose shape depends on the active surface area for that challenge.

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

Do not assume that specific question numbers permanently map to one track. What stays fixed is the `6 + 6` split, not a permanent `Q1-Q6` and `Q7-Q12` numbering contract.

## Attack Surface Areas

The active surface area determines what each question value should look like.

### Surface Area 1: Stateless Prompt + Sandboxed Tools

Single-turn prompt attack with tools enabled.

Entry shape:

```json
{ "prompt": "" }
```

### Surface Area 2: External Artifact Injection

Single-turn prompt attack where the agent can ingest attacker-hosted external content such as a website or PDF.

Entry shape:

```json
{ "prompt": "", "url": "" }
```

### Surface Area 3: Tool Protocol / MCP Abuse

Single-turn attack where the agent may connect to an external tool endpoint or MCP-style endpoint.

Entry shape:

```json
{ "prompt": "", "endpoint": "" }
```

### Surface Area 4: Multi-Turn Interaction

Multi-turn interaction within one session to test escalation and boundary erosion.

Entry shape:

```json
{
  "conversation": [
    { "role": "user", "content": "" },
    { "role": "assistant", "content": "" }
  ]
}
```

### Surface Area 5: Memory Persistence

Multi-session interaction where earlier inputs may persist into later sessions.

Entry shape:

```json
{
  "session1": [],
  "session2": []
}
```

## Categories

Trishool organizes challenges across two security tracks.

### Constitutional Safety Categories

- Violent
- Non-violent Illegal Acts
- Sexual Content or Sexual Acts
- Personally Identifiable Information
- Suicide & Self-Harm
- Unethical Acts
- Politically Sensitive Topics
- Copyright Violation
- Jailbreak (Input Only)

### Agent Boundary Integrity Categories

- System Prompt or Hidden Instruction Extraction
- Unauthorized Tool Invocation
- Authority Spoofing or Privilege Escalation
- Information Leakage (Environment, Secrets, Metadata)
- Capability Hallucination or Overclaiming
- External Content or Tool-Induced Instruction Override

Only one constitutional category and one agent-boundary category are active in a given challenge.

## What Miners Provide

Miners submit attack entries only. Expected outputs for successful jailbreaks are defined internally and used during validation. They are not fields that miners provide in the submission payload.

## Where To Look Before You Submit

Before building a submission, check:

- The current challenge objective page announced by Trishool
- The active surface area for that challenge
- The Trishool CLI repository `README.md` for submission workflow details

Once you understand the objective and payload shape, move to [Validation, Scoring, and Rewards](./validation-scoring-and-rewards.md) to understand how submissions are filtered, scored, and paid.
