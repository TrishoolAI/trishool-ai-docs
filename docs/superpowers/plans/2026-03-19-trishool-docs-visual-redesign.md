# Trishool Docs Visual Redesign Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the current Starlight docs so they closely match the look and reading density of the old Nextra docs at `https://docs.trishool.ai/`, without changing the current SN23 content structure.

**Architecture:** Keep the Starlight app and content model intact, then apply a layered redesign: global theme CSS first, minimal shell component overrides second, and homepage rewrite third. Verify after each visible layer, then redeploy to Cloudflare Workers.

**Tech Stack:** Astro, Starlight, custom CSS, Astro component overrides, pnpm, Wrangler, Cloudflare Workers

---

### Task 1: Add Theme Layer

**Files:**
- Modify: `astro.config.mjs`
- Create: `src/styles/docs-theme.css`
- Test: `pnpm build`

- [ ] **Step 1: Wire custom CSS into Starlight**

Update `astro.config.mjs` to register `src/styles/docs-theme.css` via the Starlight `customCss` option.

- [ ] **Step 2: Define Nextra-like theme tokens**

Add CSS variables for:
- lighter background and nav surfaces
- subtler borders
- tighter content width
- smaller heading scale
- denser sidebar spacing
- calmer accent color

- [ ] **Step 3: Restyle shell and content primitives**

In `src/styles/docs-theme.css`, target:
- header chrome
- sidebar width and item density
- content panel spacing
- markdown heading, paragraph, list, table, and code styles
- search input framing
- pagination/meta styling

- [ ] **Step 4: Run build**

Run: `pnpm build`
Expected: successful static build with no styling-related errors

### Task 2: Override Minimal Shell Components

**Files:**
- Create: `src/components/SiteTitle.astro`
- Create: `src/components/Footer.astro`
- Modify: `astro.config.mjs`
- Test: `pnpm build`

- [ ] **Step 1: Override site title**

Create a smaller brand lockup that feels closer to the Nextra reference and keeps routing behavior intact, including the existing home-link behavior and Starlight header layout.

- [ ] **Step 2: Override footer**

Create a quieter footer that removes the default Starlight feel while preserving docs utilities:
- edit/meta area
- last-updated treatment if present
- pagination links

- [ ] **Step 3: Register overrides**

Update `astro.config.mjs` to register the custom components.

- [ ] **Step 4: Run build**

Run: `pnpm build`
Expected: successful build with the new components rendered

### Task 3: Rewrite The Landing Page

**Files:**
- Modify: `src/content/docs/index.mdx`
- Test: `pnpm build`

- [ ] **Step 1: Remove starter-style splash layout**

Replace the current card-heavy landing page with a docs-style home page.

- [ ] **Step 2: Keep the same information architecture**

Present:
- what this documentation is
- how miners should use it
- direct links into the existing core routes:
  - `/getting-started/`
  - `/how-challenges-work/`
  - `/validation-scoring-and-rewards/`
  - `/faq/`

- [ ] **Step 3: Use a compact docs-home structure**

Implement the homepage as:
- short title and intro
- one miner-orientation section
- one compact navigation section linking to the four core routes
- no splash hero, no large marketing card grid

- [ ] **Step 4: Run build**

Run: `pnpm build`
Expected: homepage renders cleanly and keeps current route structure

### Task 4: Visual Verification And Deployment

**Files:**
- Modify: any of the above only if review feedback requires
- Test: `pnpm build`
- Deploy: `pnpm run cf:deploy`

- [ ] **Step 1: Review against the old docs**

Check header, sidebar, homepage, body typography, and footer against `https://docs.trishool.ai/`.

- [ ] **Step 2: Fix any obvious visual mismatches**

Prefer CSS refinements before adding more component overrides.

- [ ] **Step 3: Run breakpoint QA**

Check the redesigned site at desktop and mobile widths to confirm:
- header remains compact and usable
- sidebar/mobile navigation remains readable
- homepage still reads like documentation
- content pages preserve good reading rhythm

- [ ] **Step 4: Compare against the reference**

Use screenshots or browser comparison to judge whether the redesign is close enough in:
- header feel
- sidebar density
- typography scale
- page surface treatment
- homepage tone

- [ ] **Step 5: Run final build**

Run: `pnpm build`
Expected: PASS

- [ ] **Step 6: Deploy**

Run: `pnpm run cf:deploy`
Expected: successful Worker deploy for `trishool.ai`
