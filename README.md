# LearnReady — AI UK Visa Document Checklist Generator

A production-ready AI-powered tool that generates personalised UK visa document checklists based on the user's nationality, visa type, and personal situation.

## ✨ Features

- 🤖 **AI-Generated Checklists** — Powered by Groq (Llama 3.3 70B), tailored to your exact situation
- 📋 **Categorised Documents** — Grouped by Identity, Financial, Employment, etc.
- ✅ **Status Tracking** — Toggle each document: Got it / In Progress / Missing
- 📊 **Progress Bar** — Real-time readiness score (e.g. "7 of 12 ready")
- 📄 **Download as PDF** — Save and print your personalised checklist
- 💡 **Expert Tips Panel** — AI-generated advice specific to your visa type and nationality
- 🔒 **Secure** — API key stays on the server, never exposed to users

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **AI**: Groq API (Llama 3.3 70B Versatile)
- **Animations**: Framer Motion
- **PDF Export**: jsPDF + html2canvas
- **Icons**: Lucide React
- **Fonts**: Syne + DM Sans (Google Fonts)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Mutalib3377/learnready-visa-checklist.git
cd learnready-visa-checklist
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Groq API key:

```
GROQ_API_KEY=gsk_your_key_here
```

Get a free API key at [console.groq.com](https://console.groq.com) — no credit card needed.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## ☁️ Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → Import your repo
3. In **Environment Variables**, add:
   - `GROQ_API_KEY` = your Groq API key
4. Click **Deploy** ✅

## 📁 Project Structure

```
src/
├── app/
│   ├── api/generate/route.ts   # Serverless AI endpoint (Groq)
│   ├── globals.css              # Global styles & Tailwind theme
│   ├── layout.tsx               # Root layout + SEO metadata
│   └── page.tsx                 # Main app UI
└── lib/
    └── types.ts                 # TypeScript interfaces
```

## ⚠️ Disclaimer

This tool is AI-generated guidance only. Document requirements may vary by individual circumstances. Always verify official requirements at [gov.uk](https://www.gov.uk/browse/visas-immigration).

---

Built with ❤️ by [LearnReady](https://learnready.co.uk)
