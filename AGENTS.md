# Project rules

## What this is

Personal site for Matt Simons — MBA candidate at Wharton, corporate strategy at

ServiceNow, previously BCG. Domain: [matt-simons.com](http://matt-simons.com). Audience is recruiters for

product management, product marketing, and GTM roles. The site exists to prove

one claim: this person does strategy work AND ships real products. Every

decision serves that.

## Structure

Three pages, flat, no nesting: / (home), /cv, /work.

/work is a long-form case study page, NOT an index of projects.

## Non-negotiable design constraints

- Single centered column, 880px max, identical on every page. Prose is

  constrained to a ~620px measure inside it so line length stays readable.

- Shell alignment: wordmark and nav are centered. Everything below the header

  hairline stays left-aligned. Same on every route.

- Background #F8F7F3. Text #1C1B19. Secondary text #6B6862. Hairlines #E3E0D9

  at 0.5px.

- Accent: #2A6B41 (deep green), set in semibold, used ONLY for inline links. Do not add a

  second accent. DO NOT use terracotta, clay, rust, coral, or warm orange

  anywhere — that palette is an AI-design cliché and defeats the site's purpose.

- Type: Instrument Serif (display only — wordmark, page titles, card titles),

  Newsreader (body prose), Inter (labels). Load via next/font. No other faces.

  No monospace face — numerals take the face of whatever text they sit in.

- Labels are 10-11px, uppercase, 0.14em letter-spacing, Inter. Display speaks

  in Instrument; body speaks in Newsreader; anything that labels is spaced

  sans. This contrast carries the design.

- SIGNATURE ELEMENT: oversized accent-green figures. The engagement stats on

  /cv are set at 32px in Instrument Serif and coloured #2A6B41. In an otherwise

  monochrome page, the figures are the one place that carries colour and scale.

  Spend the design boldness here and nowhere else. Numerals are never set in a

  contrasting face — that was the earlier rule and it has been retired.

- No dark mode. No gradients. No shadows. No border-radius above 8px (exception:

  the hero portrait is a circle). No hero background image. No icon set beyond

  social links.

- Motion: exactly two effects. (1) Sections fade and rise 12px on scroll enter.

  (2) Inline link underlines draw in on hover. Nothing else. Respect

  prefers-reduced-motion.

## Content rules

- ALL user-facing copy lives in /content/*.ts as typed exports. Components

  import from there. Never hardcode a user-facing string in a component.

- Never invent biographical facts, metrics, dates, or job details. If copy is

  needed and not supplied, insert the literal string

  `[COPY PENDING: description]` and continue.

- Never invent an asset. If an image is needed and not supplied, render a

  dashed-border placeholder labeled `MISSING: <name>`, add it to [ASSETS.md](http://ASSETS.md),

  and continue.

- Never use the phrase "vibe-coded" or "vibe coding".

## Stop rules

- Do not proceed to the next phase until I say so.

- When asked for copy variants, produce them in chat and stop. Do not write

  them to files until I pick one.