# NurulQuran — Complete Islamic Website

## Features
- 📖 **114 Surahs** — Full Quran, filter Makki/Madani, search, links to Quran.com
- 📜 **18 Hadiths** — From 6 Hadith books, filter by topic, expandable Arabic cards
- 🤲 **18 Daily Duas** — 12 categories, copy button, transliteration & translation
- 📿 **13 Azkar** — Live counter with progress bar, total tracker, reset
- 📚 **12 Lessons** — Full modal with key points, Quran verse, hadith per lesson
- 🤖 **AI Guide** — Claude AI chat (needs ANTHROPIC_API_KEY)
- 💛 **Donations** — Razorpay integration (needs Razorpay keys)

## Deploy to Vercel (3 steps)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "NurulQuran v1.0"
git remote add origin https://github.com/YOUR_USERNAME/nurulquran.git
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your nurulquran repo
4. Click "Deploy" — Vercel auto-detects Next.js

### Step 3: Add Environment Variables (optional)
In Vercel Dashboard → Project → Settings → Environment Variables:

| Variable | Value | Required For |
|----------|-------|-------------|
| `ANTHROPIC_API_KEY` | `sk-ant-...` | AI Chat |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | `rzp_test_...` | Donations |
| `RAZORPAY_KEY_SECRET` | `...` | Donations |

> The website works 100% without any keys. AI shows a setup message, donations show config error.

## Local Development
```bash
npm install
cp .env.example .env.local  # Add your keys
npm run dev
# Open http://localhost:3000
```

## Tech Stack
- Next.js 15.3.6 (patched, no security warnings)
- React 19.1.2
- TypeScript
- Tailwind CSS
- No external UI libraries (zero dependency issues)
