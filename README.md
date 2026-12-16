# Budget Inn website

Five-page marketing website for Budget Inn, a motel in Waynesboro, Virginia. Its job is to get visitors to call for rates and availability.

There is deliberately no database, admin area, login, online booking, payment or published room price.

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Zod and Nodemailer.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

The pages work without any environment variables. The contact form needs the SMTP settings; until they are added, visitors who submit it are asked to call instead.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm run build` then `npm start` | Production build, served locally |

## Where to change things

| Content | File |
| --- | --- |
| Phone, email, location, menus | `src/data/business.ts` |
| Gallery photos | `src/data/gallery.ts` |
| Guest reviews | `src/data/testimonials.ts` |
| Daily and weekly stay copy, FAQs | `src/data/services.ts` |
| Brand colors and fonts | `src/app/globals.css`, `src/app/layout.tsx` |

Page titles and descriptions are at the top of each `page.tsx`.

## Photos

**Confirm with the client that every photo shows the real property before launch.** Until then, each one keeps a "Placeholder photo" label in `npm run dev`. The label does not appear in production.

Once a photo is confirmed, delete its `placeholder: true`. For the homepage hero, delete the label in `src/components/home/Hero.tsx`.

To replace one, save the new photo as WebP over the old file, using the same name and size:

| Folder in `public/images` | Size (px) |
| --- | --- |
| `hero/hero-desktop.webp` | 2400 x 1200, building on the right, plain area on the left for text |
| `hero/hero-mobile.webp` | 1080 x 1600 |
| `banners/` | 1920 x 600 |
| `about/` | 1400 x 1100 |
| `services/` and `gallery/` | 1200 x 900 |
| `og-image.jpg` (social preview) | 1200 x 630 |

Then search the code for the file name, update its `alt` text to describe the new photo, and delete `placeholder: true`. The hero's description and label are in `src/components/home/Hero.tsx`. If the new desktop hero is not 2400 x 1200, update its `width` and `height` there too.

If a replaced image still looks old in development, delete the `.next` folder and restart.

**Logo:** `public/images/logo/budget-inn-logo.webp` is trimmed to its red border, with no margin around it. The browser icons are `src/app/favicon.ico`, `icon.png` and `apple-icon.png`.

## Add guest reviews

Add only genuine reviews the guest or client has approved:

```ts
export const testimonials: Testimonial[] = [
  { id: "guest-1", quote: "Review text", name: "Guest name", rating: 5, source: "Google" },
];
```

`name`, `rating` and `source` are optional. Review cards appear on the homepage and the Testimonials page as soon as the list has an entry.

## How inquiries work

`POST /api/contact` does the following:

1. Rejects requests from other websites, oversized requests and bots caught by a hidden field.
2. Validates and cleans the input.
3. Limits each visitor to 5 inquiries per 15 minutes and blocks identical repeats for 10 minutes.
4. Emails the inquiry to the business, then confirms to the visitor. Replying to that email goes to the guest.

The email is the only copy of an inquiry. If it cannot be sent, the visitor is told to try again or call, and the reason appears in the Vercel logs.

Limits are held in memory, so each Vercel instance counts separately. If spam becomes a problem, add a rate limit rule in the Vercel Firewall.

## Deploy to Vercel

1. **Email:** get SMTP details from the mail provider. Gmail needs an app password, not the account password.
2. **Vercel:** import the repository and add every variable from `.env.example` under Settings > Environment Variables.
3. **Deploy**, then send a test inquiry and confirm that it reaches the inbox (check spam too).
4. **Domain:** once `budgetinn-waynesboro.com` is purchased, add it under Settings > Domains, set `NEXT_PUBLIC_SITE_URL=https://budgetinn-waynesboro.com` and redeploy. Vercel provides HTTPS.

Without `NEXT_PUBLIC_SITE_URL`, canonical links use the project's Vercel address.

## Before launch

- [ ] Confirm all photos show the real property, or replace them
- [ ] Confirm the phone number and email with the client
- [ ] Set all environment variables and send a test inquiry
- [ ] Connect the domain and update `NEXT_PUBLIC_SITE_URL`
- [ ] Submit `/sitemap.xml` in Google Search Console
- [ ] Add a street address, hours or amenities only once the client confirms them
