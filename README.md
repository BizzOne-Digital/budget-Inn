# Budget Inn website

One page for Budget Inn, 2240 West Main Street, Waynesboro, Virginia. It fits on one screen with no scrolling.

**The client approved this exact page.** Do not add pages, sections, booking, reservations, rates, text or photos unless the client asks. The original is at https://budget-inn.netlify.app/.

Built with Next.js (App Router), TypeScript, plain CSS, Zod and Nodemailer. There is no database, admin area or login.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

The page works without any environment variables. Reviews need the SMTP settings; until they are added, a guest who sends a review is asked to try again or call.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm run build` then `npm start` | Production build, served locally |

## Where to change things

| Content | File |
| --- | --- |
| Phone, address, GPS, amenities | `src/data/motel.ts` |
| Pictures and captions | `src/data/pictures.ts`, files in `public/images` |
| Layout, colors, sizes | `src/app/globals.css` |
| Browser title, description, Google data | `src/app/layout.tsx` |
| Logo | `public/images/budget-inn-logo.svg` |
| Browser icons | `src/app/icon.svg`, `src/app/apple-icon.png` |

The picture grid is laid out for exactly 17 pictures. If that number changes, adjust `.shots` in `globals.css`.

## How the page fits every screen

Sizes are in `rem`, and `1rem` is calculated from the screen's width and height, so the page scales as one sheet. There are three layouts: computer, upright phone or tablet, and phone on its side. Use `rem` for anything added to the page, then check all three. Only very small windows scroll, because the text would otherwise be too small to read.

## How reviews work

Tapping a star opens a short form. `POST /api/review` checks it, filters out bots, allows 5 reviews per visitor every 15 minutes, and emails the review to `CONTACT_RECEIVER_EMAIL`.

Reviews are not shown on the page. The email is the only copy. If it cannot be sent, the guest is told so, and the reason appears in the Vercel logs.

## Deploy to Vercel

1. Get SMTP details from the mail provider. Gmail needs an app password, not the account password.
2. Add every variable from `.env.example` under Settings > Environment Variables.
3. Deploy, then send a test review and confirm that it arrives (check spam too).
4. When the domain is ready, add it under Settings > Domains, set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
