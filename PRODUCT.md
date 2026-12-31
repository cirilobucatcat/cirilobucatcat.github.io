# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: freelance clients.** People or businesses with a project, deciding whether to hire Cirilo Bucatcat Jr. to build it.
- **Secondary: employers and recruiters.** People filling a role, checking experience, projects and the resume. They should still find what they need easily.

## Product Purpose

The portfolio of Cirilo Bucatcat Jr., a full-stack web developer. It presents projects, skills, services and work history so a visitor can judge the work and get in touch. The site states that Cirilo is available for new projects. Contact is by email, with GitHub, LinkedIn and a downloadable resume also linked.

## Positioning

Faster with AI, fully owned: AI is used at every step (plan, build, review, ship) to move faster, and Cirilo reviews and owns everything that ships.

## Capabilities and Constraints

- Static Next.js export hosted on GitHub Pages. Nothing can depend on a server at runtime.
- Home page sections, all of which must stay: Projects, Tech Stack, Services, AI-Powered Development, Experience, Certificates, Contact.
- Each project has its own case-study page, with its body in `content/projects/<slug>.md` and its details in `lib/projects.ts`.
- The Experience section hides itself when `lib/experience.ts` has no entries.
- Services offered: Web Development, Software Development, Software Engineering.

## Brand Commitments

- CJ Lab identity (neon flask, tropical island), chosen by Cirilo on 2026-12-31. It replaced the terminal/blueprint theme. DESIGN.md records it.
- Keep the current wording. Copy changes need Cirilo's approval.
- Name as shown: Cirilo Bucatcat Jr. Role as shown: Full-stack Web Developer.

## Evidence on Hand

- **HIC Digital Archives:** live thesis repository for Holy Infant College of Tacloban City. Images in `public/hic-digital-archives/`.
- **WeakChat:** offline-first, end-to-end encrypted chat app with a live demo and public code. Image in `public/weakchat/`.
- **Charlotte:** cake shop storefront, described on the site as a concept project, with a live demo and public code. Its Key features are still "Coming soon". Image in `public/charlotte/`.
- **Eskor:** offline basketball and volleyball scoring app, still in development. No performance results are claimed yet. Images in `public/eskor/`.
- **Certificates:** Google Cybersecurity and Google Digital Marketing & E-commerce, both verifiable on Credly.
- **Work history:** `lib/experience.ts`. Open: a comment in that file still calls every entry placeholder data, although the entries look real. Confirm them before relying on their figures (50% faster, 10% lower cost, 2 days to 4 hours, 99.9% uptime).
- **Absent, do not fabricate:** client testimonials, client logos, pricing.

## Product Principles

1. Help a client decide first; keep the employer's path clear.
2. Pair every claim about AI speed with ownership and review.
3. Let real, working projects carry the proof.
4. State honestly what is a concept, in development or live.

## Accessibility & Inclusion

No formal standard has been set. The site already has a skip link, labelled sections, screen-reader text and reduced-motion support; preserve them.
