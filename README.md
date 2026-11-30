# HEMANG DEVELOPMENT STUDIO (HDS) — Corporate Website

Official corporate web platform for **HEMANG DEVELOPMENT STUDIO (HDS)** — *"Your Vision. Our Technology. Limitless Possibilities."*

## Tech Stack

- **Framework:** Next.js App Router (TypeScript)
- **Styling:** Tailwind CSS
- **Smooth Scrolling & Animations:** Lenis, Framer Motion, GSAP & ScrollTrigger
- **Icons:** Lucide React & Brand SVGs
- **Forms & Validation:** React Hook Form + Zod
- **Email Delivery:** Resend (`/api/contact`) with IP rate limiting & honeypot protection
- **Deployment Target:** Vercel

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Set your `RESEND_API_KEY` and email settings.

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Run production verification:**
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

---

## Email Integration Instructions (Resend)

The inquiry form on `/` and `/contact` validates submissions with Zod on both client and server (`src/lib/contact-schema.ts`) and sends transactional emails via `src/app/api/contact/route.ts`.

1. Create an account at [resend.com](https://resend.com) and generate an API key.
2. Add `RESEND_API_KEY=re_...` to `.env.local` (locally) and to your Vercel Project Environment Variables (production).
3. **Domain Verification in Resend:**
   - In the Resend dashboard, go to **Domains -> Add Domain**.
   - Add the provided **DKIM (TXT)** and **SPF (TXT/MX)** DNS records at your domain registrar.
   - Once verified, set `RESEND_FROM_EMAIL="HEMANG DEVELOPMENT STUDIO <inquiries@yourdomain.com>"`.
4. Set `CONTACT_TO_EMAIL=lakhadiyehemang@gmail.com`.

---

## SEO, Search Console & Analytics Setup

- **Google Search Console:** Set `NEXT_PUBLIC_GSC_VERIFICATION` in `.env.local` / Vercel to inject the `<meta name="google-site-verification" />` tag automatically via `src/app/layout.tsx`, then submit `/sitemap.xml` inside Google Search Console.
- **Google Analytics 4 / Tag Manager:** Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` or `NEXT_PUBLIC_GTM_ID` when ready. `ContactForm.tsx` emits `hds_inquiry_submitted` only after verified HTTP `200` delivery from `/api/contact`.

---

## Deploying to Vercel & Custom Domain Configuration

1. Push this repository to GitHub.
2. Import the repository in **Vercel -> Add New Project**.
3. Add all variables from `.env.example` under **Project Settings -> Environment Variables**.
4. Deploy.
5. **Custom Domain Setup:**
   - Add your apex (`yourdomain.com`) and `www` domains under **Project Settings -> Domains**.
   - Configure the DNS `A` record (`76.76.21.21`) and `CNAME` (`cname.vercel-dns.com`) at your registrar.
   - Update `NEXT_PUBLIC_SITE_URL` in Vercel so `sitemap.xml`, `robots.txt`, canonical tags, and JSON-LD URLs match your live domain.
