# Trishool Docs Visual Redesign

## Goal

Restyle the deployed SN23 miner docs so they closely match the older Nextra-based docs at `https://docs.trishool.ai/`, while keeping the current Starlight content structure, routes, and authoring model intact.

## Constraints

- Keep the current SN23 information architecture and page set.
- Stay on `Astro Starlight`; do not migrate back to Nextra.
- Prefer global CSS and small shell overrides over deep framework replacement.
- Match the old docs' density and shell behavior, not pixel-perfect implementation details.
- Keep the site deployable to Cloudflare Workers with the current workflow.

## Non-Goals

- no route changes
- no sidebar re-architecture
- no framework migration
- no protocol copy rewrites outside the homepage intro/orientation copy
- no new page types or new information architecture
- no replacement of Starlight search, pagination, or routing behavior

## Reference Characteristics To Match

The old docs present a restrained documentation shell:

- clean light theme with soft neutral backgrounds
- thin borders and almost no decorative shadows
- compact top navigation with a small logo lockup
- dense left sidebar with subtle active states
- narrower, more editorial reading rhythm than the current Starlight starter feel
- homepage that reads like docs, not a marketing splash
- understated footer/meta utilities

## Proposed Approach

### 1. Global theme layer

Use Starlight `customCss` to override theme tokens and shell styling:

- reduce visual contrast between page surfaces
- tighten nav, sidebar, and content spacing
- shift content width to feel more like the reference docs
- reduce heading scale and line-height inflation
- simplify borders, code blocks, tables, and asides

### 2. Selective shell overrides

Override only the components that materially affect the site’s first impression:

- `SiteTitle` for a tighter Trishool brand lockup
- `Footer` for more docs-like metadata/actions

Keep core layout, search, routing, and content rendering from Starlight.

### 3. Explicit surfaces in scope

Allowed to change:

- top nav shell, including site title styling and search framing
- left sidebar density and active-item treatment
- main content container width and spacing
- footer/meta presentation
- homepage presentation
- code blocks, tables, asides, lists, and heading scale
- mobile menu visual treatment

Not allowed to change:

- route structure
- current sidebar content structure
- search provider
- page ordering logic
- markdown source structure outside the homepage rewrite

### 4. Homepage rewrite

Replace the current splash-card landing page with a documentation-style home page:

- short introduction
- quick orientation for miners
- direct links into setup, challenge design, scoring, and FAQ

## Files Expected To Change

- `astro.config.mjs`
- `src/content/docs/index.mdx`
- `src/styles/docs-theme.css`
- `src/components/SiteTitle.astro`
- `src/components/Footer.astro`

Possible supporting assets:

- `public/` logo assets only if the current favicon is not sufficient for the navbar lockup

## Visual Checklist

Use these targets to judge whether the redesign is close enough to `docs.trishool.ai`:

- header feels compact, around the current 64px Nextra-style band rather than a tall app bar
- content width is widened from the default Starlight reading column toward a docs-style max width closer to the reference shell
- sidebar remains compact and editorial, with smaller gaps and a subtle active state rather than a large pill/button feel
- page backgrounds stay light and neutral with thin gray borders and minimal shadow
- heading scale is reduced from the default Starlight starter look, especially on the homepage and page titles
- search input looks like a docs utility, not a prominent product UI
- footer/meta actions feel understated and documentation-oriented
- mobile nav remains compact and readable, without turning into a visually unrelated shell

## Reference Callouts

Take the following from `https://docs.trishool.ai/` as reference cues:

- small square logo and plain `Trishool` wordmark in the header
- translucent light header background with a thin bottom border
- restrained neutral palette with blue accenting
- dense sidebar and small utility text
- homepage with direct documentation copy instead of hero marketing treatment

## Visual Decisions

### Typography

- use a neutral sans stack close to the old docs experience
- reduce oversized heading scale
- tighten body copy leading slightly
- make sidebar and utility text smaller and denser

### Color and surfaces

- keep light mode as the primary polished experience
- use soft gray page surfaces and subtle dividers
- use restrained blue accents similar to the older docs
- remove the stronger Starlight starter contrast and glow

### Layout

- compact fixed header with blurred light backdrop
- denser sidebar with smaller gaps and subdued current-page highlight
- main content sized for documentation reading, not splash presentation
- quieter footer and pagination treatment

## Risks

- Starlight class names or internal structure may require targeted CSS that is somewhat framework-specific.
- Overriding too many components would create maintenance drag; avoid this unless CSS clearly cannot get close enough.
- Matching the old docs too literally could conflict with Starlight’s responsive behavior, so mobile should be validated separately.

## Acceptance Criteria

- The site no longer looks like a default Starlight starter.
- The overall shell is recognizably close to `docs.trishool.ai`.
- Current page structure and route structure remain unchanged.
- The homepage reads like a documentation home page, not a hero splash.
- Header, sidebar, main content width, typography scale, and footer all satisfy the visual checklist above.
- `pnpm build` still passes and the Worker deployment remains intact.
