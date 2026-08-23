# A/Bsolutely Labs

The marketing site for A/Bsolutely Labs — lifecycle, retention, email, SMS, automation, and conversion strategy.

Built with Next.js (App Router), React, and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `app/page.tsx` — the single-page site, assembled from the sections in the brief (hero, problem, journey, services, outcomes, case studies, method, offer, about, qualification, final CTA).
- `app/layout.tsx` — fonts (Instrument Serif, Manrope, Caveat) and SEO metadata.
- `components/` — reusable pieces: `LabNote`, `CaseFile`, `ResultCard`, `ServiceCard`, `Annotation`, `CTAButton`, `SectionLabel`, `JourneyDiagram`, `MethodStep`, `Stamp`, `Ticker`, `Nav`, `Footer`, `CountUp`.
- `lib/content.ts` — editable copy and data (nav links, services, case studies, method steps, qualification lists) plus the single `BOOKING_URL` constant used for every CTA.
- `lib/accent.ts` — shared pastel accent → Tailwind class mapping.

## Editing content

Most copy lives in `lib/content.ts` or directly in `app/page.tsx`. Update `BOOKING_URL` in `lib/content.ts` once to change the booking link everywhere.
