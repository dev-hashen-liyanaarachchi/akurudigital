# Akuru Digital Lanka — Official Agency Website

**Smart Solutions. Better Future.** | **Innovate • Develop • Grow**  
Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Supabase-ready data layer**, and configured for zero-config **Cloudflare Pages** global deployment.

---

## 1. Opening & Running in IntelliJ IDEA

1. Open **IntelliJ IDEA** → **File → Open** → select this folder (`akuru-digital-lanka`).
2. Open the built-in Terminal (`Alt + F12`) and run:
   ```bash
   npm install
   npm run dev
   ```
3. Visit **http://localhost:3000** in your browser.

---

## 2. Customizing Content (Hardcoded Mode — Active Now)

All site data (contact info, services, portfolio projects, pricing packages, testimonials, FAQs) lives in one clean file:
- `src/data/site-data.ts`

You can edit your real portfolio projects, phone numbers, packages, and social links right there.

---

## 3. Connecting Supabase Database (Whenever Ready)

The app runs cleanly right now with hardcoded data + localStorage fallback. To connect your live Supabase PostgreSQL database:

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in Supabase and run the entire script in `supabase/schema.sql`.
3. Copy `.env.example` to `.env.local` and fill in your credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
4. Restart `npm run dev` — the Contact Inquiry form and data layer (`src/lib/data-service.ts`) will automatically save leads to Supabase `inquiries` and read live records!

---

## 4. Deploying to Cloudflare Pages (Free Global Edge Hosting)

This project is pre-configured with `output: "export"` in `next.config.ts`, security headers in `public/_headers`, and `wrangler.toml`.

### Option A: GitHub → Cloudflare Pages (Recommended CI/CD)
1. Push this project to a GitHub repository.
2. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Select your repository and configure:
   - **Framework preset**: `Next.js (Static HTML Export)`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
4. (Optional) Under **Settings → Environment Variables**, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Click **Save and Deploy** — live globally in ~60 seconds!

### Option B: Direct CLI Deploy with Wrangler
```bash
npm run build
npx wrangler pages deploy out --project-name=akuru-digital-lanka
```
