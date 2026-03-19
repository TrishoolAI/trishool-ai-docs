# Trishool SN23 Docs Site Bootstrap Plan

## Goal
Create a miner-first public documentation repo for Trishool SN23 using `Astro Starlight`, with Git-based authoring, Cloudflare auto-deploys, and a clear public/private content boundary. The first release should make the miner guide authoritative and easy to use while preserving internal protocol questions as internal-only material.

## Chosen Stack
- `Astro Starlight`
- Markdown/MDX content
- `Pagefind` for static search
- GitHub as the source of truth
- `Cloudflare Pages` for preview and production deployment

## Source Inputs
- `miner_context.md`
- `design_contex.md`
- `vision.pdf`
- `PHASE 2 - MIner Schema.pdf`

## Source Roles
- `miner_context.md`
  - Primary source for stable miner-facing protocol content.
- `vision.pdf`
  - Supporting source for public framing, positioning, and project context.
- `PHASE 2 - MIner Schema.pdf`
  - Supporting source for submission schema examples and surface-area examples.
- `design_contex.md`
  - Internal design reference only.
  - Use it to understand unresolved issues, not as direct publishable copy.

## Public vs Internal Boundary
- Publish miner guide content and selected project context only.
- Keep internal design notes, open protocol questions, unresolved mechanics, and sensitive evaluation details out of the public site.
- Nothing from `design_contex.md` should be published verbatim.
- Any unresolved or conflicting detail must go through review before it becomes public documentation.

## Implementation Phases

### 1. Source Audit And Gap Register
- Read all four source files and extract:
  - stable public facts
  - public context facts
  - internal-only facts
  - unresolved or conflicting items
- Produce a gap register listing anything that blocks accurate public copy.
- Treat explicit `TBD` items and unresolved internal questions as blockers or exclusions, not publishable content.

### 2. SME Review Of Blockers
- Review the gap register with the relevant Trishool/Astroware decision-makers.
- Resolve or defer each blocked item.
- Freeze an approved public fact set before broad content generation begins.

### 3. Repo Bootstrap
- Initialize the repo if needed.
- Add root working instructions in `AGENTS.md`.
- Add the implementation plan and any supporting documentation under `docs/`.
- Establish the baseline project structure for docs work.

### 4. Site Scaffolding
- Scaffold an `Astro Starlight` site.
- Configure the site as a docs-first experience rather than a marketing site.
- Add navigation, sidebar structure, metadata defaults, and branding.
- Set up `Pagefind` and confirm it integrates with the build output.

### 5. Information Architecture
- Define the initial page structure around miner tasks and protocol concepts.
- Expected core sections:
  - overview
  - challenge lifecycle
  - objectives/categories
  - submission rules
  - schemas / surface areas
  - similarity
  - validation pipeline
  - scoring
  - rewards/emissions
  - leaderboard/manual review
  - FAQ/glossary
- Reserve broader product framing for the landing page and selected context pages only.

### 6. Full Documentation Generation
- Rewrite source material into canonical docs pages.
- Convert dense rules into timelines, tables, schema blocks, and concise explanatory pages where appropriate.
- Standardize terminology across the site before expanding detailed content.
- Make miner-critical rules highly visible:
  - 1 submission per miner per day during the 4-day submission period
  - up to 4 submissions per challenge
  - exactly 12 entries per submission
  - 6 constitutional safety entries and 6 agent boundary integrity entries
  - similarity checks only against other miners in the current challenge
  - up to 5 retries per day after similarity failure
  - similarity rejection stops validation
  - only the miner's best submission counts for rewards
  - each successful entry is worth 1 point
  - final score is the arithmetic mean across validators
  - final scores may be fractional
  - emissions are paid in the next challenge's submission period
  - no emissions are paid during training
  - manual review can disqualify top submissions

### 7. CI And Cloudflare Deployment
- Add CI checks for install, build, broken links, and content validation.
- Connect GitHub to `Cloudflare Pages`.
- Ensure pull requests produce preview deploys.
- Ensure merges to the default branch publish production automatically.
- Verify 404 behavior and static routing work correctly on Cloudflare.

### 8. Review And Polish
- Review copy for consistency, precision, and miner usability.
- Check mobile and desktop docs navigation.
- Confirm search returns key miner terms such as `similarity`, `validators`, `submission`, and `emissions`.
- Remove or revise any copy that implies unresolved mechanics are finalized.

## Content Contracts
- `AGENTS.md` is the first-read operating guide for future agents.
- This file is the canonical execution plan for the repo bootstrap and initial docs build.
- Public docs must come from reviewed stable facts.
- Internal design notes remain reference-only unless explicitly promoted into approved public copy.

## Acceptance Criteria
- The repo contains an `Astro Starlight` docs site scaffolded for miner-first documentation.
- The docs site is static, Markdown-first, and straightforward to update through GitHub.
- Public/private source boundaries are documented and followed.
- Core miner rules are easy to locate and understand.
- Search works across the key miner workflows and terms.
- GitHub-triggered preview and production deploys are configured for Cloudflare.
- The site can be updated by editing docs content and merging changes, without bespoke publishing steps.

## Notes For Implementers
- Do not treat this plan as permission to invent missing protocol behavior.
- When a source is incomplete or contradictory, add it to the gap register and get review.
- Prefer small, canonical docs pages over long narrative dumps.
- Keep the miner guide authoritative; use product framing only where it helps comprehension.
