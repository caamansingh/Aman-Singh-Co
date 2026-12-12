# Aman Singh & Co - website

Website for Aman Singh & Co, Chartered Accountants & Management Consultants.

Built with Next.js (App Router), React and Tailwind CSS. Theme tokens (navy and brass on ivory and white) live in `src/app/globals.css`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm test         # calculator and calendar checks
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
| `src/lib/bot.ts` | Answers given by the website help bot (no AI) |
| `tests/` | Checks on tax figures and due dates |

## Publishing articles and updates

The Knowledge Centre, Insights and Regulatory Updates pages read from
`src/content/library.ts`. To publish, add an entry to `knowledgeArticles`,
`insights` or `regulatoryUpdates` (the types in that file list every field),
commit and push - the site redeploys with the new entry. A section appears in the
menu and sitemap once it has at least one entry. Add entries only after
they are verified against the official source and approved by a reviewer.

To mark a government extension of a due date, add it to `REVISIONS` in
`src/lib/calendar.ts`; the calendar shows it as "Revised".

## Enquiry form and contact

- The form posts to `/api/enquiry`, which emails through Resend (`RESEND_API_KEY`,
  optional `ENQUIRY_FROM`). Web3Forms is the backup.
- The route limits repeat submissions per server instance. For a firm limit, add a
  Vercel Firewall rate-limit rule on `/api/enquiry`.
- `whatsapp` in `src/lib/content.ts` sets the WhatsApp button's number; empty hides it.

## Keeping figures current

Review rates, thresholds and due dates after each Finance Act, GST Council meeting
or extension, update `RULES_VERIFIED` in `src/lib/tax.ts`, and run `npm test`.
