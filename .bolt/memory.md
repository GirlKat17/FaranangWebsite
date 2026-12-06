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

- Pages: Home (hero with SETA Accredited badge, SETA scrolling strip, "Two ways to grow" audience split, program cards with NQF levels), About (story, mission, SA milestone timeline, team), Gallery (filterable: Training / Mining / Events), Contact.
- Home page flow: SETA accreditation area → prominent scroll-through feature band → audience pathways.
- New Home feature section (between SETA grid and audience split): full-width dark-and-colorful split layout featuring the training graphic highly visibly, headline "Training that connects knowledge to real skills", supporting tags (Knowledge, Experience, Skills, Development), and a "Find the right program" CTA button. Intentional visual moment as the user scrolls, not a subtle backdrop.
- A less-visible duplicate use of that image as a background on a lower metrics card was removed — avoid duplicating the image in low-visibility backdrop roles.
- SETA branding: badge-style marquee cards with colored monograms plus an "Accredited with all the SETAs" grid (MQA, CETA, TETA, SSETA, ETDP SETA, MERSETA, LGSETA, AgriSETA) with full names — styled monogram badges, not official SETA logo images (real logos pending files).
- About team: real office team, 3-column grid of 6 cards — Evelyn Ramoroa (Founder & Director), Theriso Letule (Admin & QA), Boitumelo Moganatse (Facilitator & Assessor, ETDP SETA), Emmaula Maphalla (Facilitator & Assessor, EWSETA), Comfort Mqwati (Admin), Katlego Ramoroa (Software Developer).
- Contact form uses an "I am enquiring as" selector (organization/mine vs. individual) with branching questions per audience.
- Site data centralized in a data file; App passes a navigation handler to pages.
- Stack: Vite + React, JSX, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt` instructions).

## Decisions, constraints & rationale

- Full rebrand completed across Header, Footer, Home, About, Gallery, Contact, and `index.html` title; do not redo this work.
- Gallery recategorized to match the mining/training focus.
- Placeholder contact details intentionally used pending real data.
- Team grid sized 3-across to fit six cards.
- Feature image promoted to a dedicated high-visibility section for a fresh scroll experience; duplicate backdrop removed to avoid redundancy.

## Open questions & assumptions

- Need real contact details: phone, email, street address (currently Randburg, Gauteng placeholders).
- Need actual SETA accreditation numbers — planned for the footer; also need official SETA logo image files to replace the styled monogram badges.
- Timeline milestones on About may need factual verification.