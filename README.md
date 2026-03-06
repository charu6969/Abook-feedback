# Abook Landing Page — Deployment Guide

## What You're Deploying

- **Landing page** → `yoursite.vercel.app`
- **Admin panel** → `yoursite.vercel.app/#/admin` (password protected)
- **Database** → Supabase (free PostgreSQL)
- **Email alerts** → Web3Forms (free, optional)

---

## Step-by-Step Setup (30 minutes)

### STEP 1: Create Supabase Database (5 min)

1. Go to [supabase.com](https://supabase.com) and sign up (free)
2. Click **New Project** → Name it `abook` → Set a database password → Choose region `South Asia (Mumbai)`
3. Wait for project to finish setting up (~2 min)
4. Go to **SQL Editor** (left sidebar) → Click **New Query**
5. Open the file `supabase-setup.sql` from this project, copy ALL of it, paste into the SQL editor
6. Click **Run** → You should see "Success"
7. Now go to **Settings** → **API** (left sidebar)
   - Copy the **Project URL** (looks like `https://abc123.supabase.co`)
   - Copy the **anon public** key (long string starting with `eyJ...`)
   - Save both somewhere — you'll need them in Step 3

### STEP 2: Push Code to GitHub (5 min)

1. Go to [github.com](https://github.com) → Sign in → Click **New Repository**
2. Name it `abook-landing` → Keep it **Private** → Click **Create**
3. On your computer, open terminal and run:

```bash
cd abook-landing
git init
git add .
git commit -m "Abook landing page"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/abook-landing.git
git push -u origin main
```

### STEP 3: Deploy on Vercel (5 min)

1. Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. Click **Add New** → **Project** → Select your `abook-landing` repo
3. Before clicking Deploy, click **Environment Variables** and add:

| Key | Value |
|-----|-------|
| `VITE_SUPABASE_URL` | Your Supabase Project URL from Step 1 |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon key from Step 1 |
| `VITE_ADMIN_PASSWORD` | Any password you want (e.g., `abook2026`) |
| `VITE_WEB3FORMS_KEY` | Your Web3Forms key (see Step 4, or skip) |

4. Click **Deploy** → Wait ~1 minute → Done!
5. You'll get a URL like `abook-landing.vercel.app` — this is your live site

### STEP 4: Email Notifications — Optional (2 min)

1. Go to [web3forms.com](https://web3forms.com)
2. Enter your email: `dhananjay70123@gmail.com`
3. Check your inbox → Click verify
4. You'll get an **Access Key** → Copy it
5. Go to Vercel → Your project → **Settings** → **Environment Variables**
6. Add: `VITE_WEB3FORMS_KEY` = your key
7. Go to **Deployments** → Click **Redeploy** (three dots menu)
8. Now every waitlist signup and feedback will email you instantly

### STEP 5: Custom Domain — Optional (₹800/year)

1. Buy a domain from [namecheap.com](https://namecheap.com) or [hostinger.in](https://hostinger.in) (e.g., `abook.in`)
2. In Vercel → Your project → **Settings** → **Domains** → Add your domain
3. Vercel will show DNS records → Add them in your domain registrar
4. HTTPS is automatic — no extra setup

---

## How to Use

### Your Landing Page
- URL: `https://your-site.vercel.app`
- Share this URL on WhatsApp, LinkedIn, Instagram

### Your Admin Panel
- URL: `https://your-site.vercel.app/#/admin`
- Enter your password (the one you set in VITE_ADMIN_PASSWORD)
- View all waitlist signups and feedback
- Export to CSV anytime
- See breakdown by role (students, teachers, investors, etc.)

### Your Database
- Login to [supabase.com](https://supabase.com) → Open your project
- Click **Table Editor** → See `waitlist` and `feedback` tables
- You can also query, filter, and export directly from here

---

## Project Structure

```
abook-landing/
├── index.html              # HTML entry point
├── package.json            # Dependencies
├── vite.config.js          # Build config
├── supabase-setup.sql      # Run this in Supabase SQL Editor
├── .env.example            # Copy to .env.local for local dev
├── .gitignore
└── src/
    ├── main.jsx            # React entry
    ├── App.jsx             # Router (landing vs admin)
    ├── supabase.js         # Supabase client
    ├── Landing.jsx         # Landing page
    └── Admin.jsx           # Admin dashboard
```

## Local Development (optional)

```bash
cp .env.example .env.local
# Fill in your Supabase credentials in .env.local
npm install
npm run dev
# Opens at http://localhost:5173
```

---

## Contact

- Email: dhananjay70123@gmail.com
- Phone: +91 70221 68549
