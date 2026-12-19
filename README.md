# Muzaffargarh Hackathon — Registration Site

A production-ready registration website for the **Muzaffargarh Hackathon** with a
manual payment flow (JazzCash / Easypaisa / Bank Transfer + payment-proof upload) and a
hidden admin panel to verify payments and manage participants.

Built with Next.js 14 (App Router) + Tailwind CSS + Postgres. Deploys to Vercel in one click.

---

## What's inside

| Area | Path | Notes |
| --- | --- | --- |
| Landing page | `/` | Hero, about, tracks, prizes, rules, FAQ, contact |
| Registration form | `/register` | 2-step form, image compression in the browser |
| Registration API | `POST /api/register` | Validates, blocks duplicate emails, stores the proof image |
| Hidden admin | `/admin` | Password login, stats, search, filters, approve/reject, CSV export |
| Admin APIs | `/api/admin/*` | Cookie session, all routes return 401 without it |
| Event content | `src/config/event.ts` | Edit name, dates, venue, prizes, fee, numbers, contact |

Nothing links to `/admin` and `robots.txt` disallows it, so it stays hidden from visitors
and search engines.

## Payment flow (manual, no merchant account)

The WordPress plugin *Clicks Manual Payment Gateways for Pakistan* only runs on
WooCommerce/WordPress, so this project implements the same flow natively:

1. Participant picks **JazzCash / Easypaisa / Bank Transfer** and sees your receiving
   number and the exact fee (Rs. 2,000).
2. They pay from their phone or bank app, then upload the payment screenshot and enter
   the transaction ID (TID).
3. Registration is stored as **pending**.
4. You open `/admin`, compare the screenshot and TID, and click **Approve payment**
   (or **Reject**). Stats and CSV export update instantly.

## Live deployment

- **Site:** https://muzaffargarh-hackathon.vercel.app
- **Hidden admin:** https://muzaffargarh-hackathon.vercel.app/admin (password set in `ADMIN_PASSWORD`)
- **Database:** Neon Postgres, connected through the Vercel Marketplace (`DATABASE_URL` is injected automatically)
- Pushes to `main` deploy automatically.

## Deploy to Vercel (5 minutes)

1. **Import the repo**: vercel.com → *Add New → Project* → pick
   `chatgpt484648-crypto/south-punjab-hackathon` (repo name kept from the first build, the site itself is branded Muzaffargarh Hackathon).
2. **Create the database**: in the project, go to *Storage → Create Database → Postgres*
   (Neon). Vercel injects `POSTGRES_URL` (or `DATABASE_URL`) automatically.
   The `registrations` table is created on the first request, no migration step needed.
3. **Set environment variables** (*Settings → Environment Variables*):

   | Name | Example | Purpose |
   | --- | --- | --- |
   | `ADMIN_PASSWORD` | `a-long-random-password` | Login for `/admin` (change this!) |
   | `NEXT_PUBLIC_JAZZCASH_NUMBER` | `0300-1234567` | JazzCash receiving number |
   | `NEXT_PUBLIC_JAZZCASH_NAME` | `Ghazi Aslam` | JazzCash account title |
   | `NEXT_PUBLIC_EASYPAISA_NUMBER` | `0300-1234567` | Easypaisa number |
   | `NEXT_PUBLIC_EASYPAISA_NAME` | `Ghazi Aslam` | Easypaisa account title |
   | `NEXT_PUBLIC_BANK_NAME` | `Meezan Bank` | Bank name |
   | `NEXT_PUBLIC_BANK_ACCOUNT` | `0123-0100000000` | Bank account / IBAN |
   | `NEXT_PUBLIC_BANK_TITLE` | `Ghazi Aslam` | Bank account title |

4. **Deploy**, then open `/admin` on the live domain and sign in with `ADMIN_PASSWORD`.

Any Postgres works (Neon, Supabase, Railway, RDS): just set `DATABASE_URL` to the
connection string with `?sslmode=require`.

## Editing event details

Everything visitors see comes from `src/config/event.ts`: name, edition, dates, venue,
deadline, fee, prize amounts, perks, tracks, timeline, rules, FAQs, organiser, contact
details and social links. Change the file, push, Vercel redeploys.

## Local development

```bash
npm install
cp .env.example .env.local   # set DATABASE_URL + ADMIN_PASSWORD
npm run dev
```

## Data & privacy

- Participant records live only in your Postgres database.
- Payment screenshots are stored in the database and served **only** through the
  password-protected `/api/admin/proof/[id]` endpoint (`Cache-Control: private, no-store`).
- Duplicate emails are blocked with a unique index, so one person cannot register twice
  with the same email.
- Export the participant list any time with **Export CSV** in the admin header.

## Security notes

- Admin session is an HMAC-signed, `httpOnly` cookie valid for 12 hours.
- Admin routes never trust the client: every API checks the cookie server-side.
- Set a strong `ADMIN_PASSWORD`; the built-in fallback is only for local development.
