# Project memory

## Product intent & audience

- Site for **Faranang Business and Training Solutions**, a South African SETA-accredited training provider.
- Two distinct audiences: (1) mines/organizations seeking workforce training, (2) individuals pursuing Facilitator, Assessor, and Moderator careers.
- Core offerings: Facilitator/Assessor/Moderator courses (with NQF levels), Mining Skills & Safety training, employee business skills, learnerships.
- Emphasis on SETA accreditation credibility: SETA strip includes MQA, CETA, TETA, SSETA, ETDP SETA, and others.

## Brand personality & voice

- Name meaning conveyed on About page: "Faranang" = "take it" — take the opportunity.
- Professional, credible, South African-rooted; accreditations and NQF levels foregrounded for trust.

## Visual design & UX direction

- Pages restructured: Home (hero with SETA Accredited badge, SETA scrolling strip, "Two ways to grow" audience split, program cards with NQF levels), About (story, mission, SA milestone timeline, facilitator team), Gallery (filterable: Training / Mining / Events — mine-site safety inductions, assessor cohorts, learnership graduations), Contact.
- Contact form uses an "I am enquiring as" selector (organization/mine vs. individual) with branching questions per audience.
- Site data centralized in a data file (program/enquiry options, site content); App passes a navigation handler to pages.
- Stack: Vite + React, JSX, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt` instructions).

## Decisions, constraints & rationale

- Full rebrand completed across Header, Footer, Home, About, Gallery, Contact, and `index.html` title; do not redo this work.
- Gallery recategorized to match the new mining/training focus.
- Placeholder contact details intentionally used pending real data.

## Open questions & assumptions

- Need real contact details: phone, email, street address (currently Randburg, Gauteng placeholders).
- Need actual SETA accreditation numbers — planned to display in the footer for credibility.
- Timeline milestones and facilitator team profiles on About page may need factual verification/replacement with real data.