# LuxeRest Website

A static site (6 pages) plus one Vercel serverless function that sends
real emails through Resend when someone submits the quote request form
on `contact.html`.

## Structure

```
luxerest-site/
├── index.html, about.html, products.html,
│   hospitality.html, gallery.html, contact.html
├── css/style.css
├── js/script.js          Nav, image fallback, and the quote-form
│                           fetch() call to /api/send-quote
├── api/send-quote.js      Vercel serverless function — calls Resend
├── package.json           Declares the "resend" dependency
├── .env.example            Template for required environment variables
├── images/README.txt      Filenames the site expects for real photos
└── README.md              This file
```

## How the email actually sends (read this first)

There is no more mailto: link. Clicking **"Send Request"** on the
contact page sends the form as JSON to `/api/send-quote`, a serverless
function that runs on Vercel and calls Resend to:

1. Email your business inbox, with **Reply-To set to the customer's
   email** — so hitting Reply in Gmail/Outlook goes straight back to
   them, nothing to type.
2. Email the customer an automatic confirmation that you received
   their request.

**The catch — you have not verified a domain in Resend yet.** Until you
do, Resend only allows:
- Sending *from* `onboarding@resend.dev` (not `quotes@luxerest.co.za`
  or similar)
- Sending *to* the single email address your Resend account was signed
  up with — not your real business inbox, and not real customers

That means right now, if you deploy this as-is, the form will only
successfully email **you**, at the address you used to create your
Resend account, and only if that happens to match `TO_EMAIL` below.
Real customer confirmations will fail with a 403 from Resend until you
verify a domain. The function is built to handle that gracefully — it
tries both emails independently and tells you in the response which
one(s) failed — but it can't bypass Resend's restriction, nobody's
integration can.

**To fix it:** verify a domain in Resend (needs a domain you own, e.g.
`luxerest.co.za`). Steps:
1. In the Resend dashboard, go to **Domains → Add Domain**.
2. Add the TXT/DKIM/MX records it gives you at your domain registrar
   (wherever you bought the domain).
3. Wait for verification (usually minutes to a few hours).
4. In Vercel, update the `FROM_EMAIL` environment variable to something
   like `LuxeRest <quotes@luxerest.co.za>`, then redeploy.

If you don't have a domain yet, that's a separate purchase (a
registrar like Namecheap, or through Vercel itself) — it's not
something I can set up for you from here.

## Deploying (GitHub → Vercel)

1. Push this folder to a new GitHub repository.
2. In Vercel: **Add New → Project → Import** your GitHub repo.
3. Framework preset: leave as **Other** — no build step is needed.
4. Before the first deploy (or right after, then redeploy), go to
   **Project → Settings → Environment Variables** and add:
   - `RESEND_API_KEY` — from resend.com/api-keys
   - `TO_EMAIL` — your business inbox, e.g. `luxerest@gmail.com`
   - `FROM_EMAIL` — leave as `LuxeRest Website <onboarding@resend.dev>`
     until your domain is verified (see above)
5. Deploy. Vercel automatically detects `api/send-quote.js` and runs it
   as a serverless function — no extra config needed.

## Testing locally

```
npm install -g vercel
npm install
cp .env.example .env      # then fill in your real RESEND_API_KEY
vercel dev
```

Open the local URL it gives you and submit the form. Check the
terminal output for errors — Resend's rejection messages (e.g. "you can
only send testing emails to your own email address") will show up
there and in the JSON response.

## Adding your photos

The site shows labeled placeholder boxes for photos it doesn't have
yet. `images/README.txt` lists the exact filename each page expects —
drop matching files into `/images` and they appear automatically.

## Design notes

Colour and type tokens live as CSS custom properties at the top of
`css/style.css`. The gold/cream palette and logo were pulled directly
from your LuxeRest flyer.

## Before you publish

- Verify a domain in Resend (see above) — without it, quote requests
  won't reliably reach you or your customers
- Swap in real product/gallery photos
- Test the form on a phone, not just desktop
- Proofread copy against your actual current pricing and sizes
