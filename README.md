# Aman Singh & Co - website

Website for Aman Singh & Co, Chartered Accountants & Management Consultants.

Built with Next.js (App Router), React and Tailwind CSS. Theme: "Big Four white" -
crisp white, deep navy (`#14213D`) and a restrained brass accent (`#B08D57`),
DM Serif Display headings with Inter body text. Theme tokens live in
`src/app/globals.css`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things are

| Path | What |
| --- | --- |
| `src/lib/content.ts` | Firm details, services, industry and CFO copy |
| `src/lib/tax.ts` | Income-tax rules (Tax Year 2026-27) |
| `src/lib/calendar.ts` | Statutory due-date rules |
| `src/lib/calculators.ts` | Calculator catalogue (36 calculators) |
| `src/components/calculators/` | Calculator components; `registry.ts` maps each slug to its component |
| `src/content/library.ts` | Knowledge Centre articles, Insights and Regulatory Updates |
| `src/lib/calendar.ts` | Compliance calendar rules; `REVISIONS` holds reviewed date extensions |

## Publishing articles and updates

The Knowledge Centre, Insights and Regulatory Updates pages read from
`src/content/library.ts`. To publish, add an entry to `knowledgeArticles`,
`insights` or `regulatoryUpdates` (the types in that file list every field),
commit and push - the site redeploys with the new entry. Add entries only after
they are verified against the official source and approved by a reviewer.

To mark a government extension of a due date, add it to `REVISIONS` in
`src/lib/calendar.ts`; the calendar shows it as "Revised".

## Before launch

- Replace the address, email and phone placeholders in `src/lib/content.ts`.
- The enquiry form currently opens the visitor's mail app; connect it to an email
  or form service for direct submissions.
- Set `whatsapp` in `src/lib/content.ts` to show the WhatsApp enquiry button.
- Review the calculator rules (rates, thresholds, caps) before launch.
