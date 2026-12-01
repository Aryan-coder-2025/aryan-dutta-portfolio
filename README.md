# Aryan Dutta — Portfolio

A futuristic, professional portfolio built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build for Production

```bash
npm run build
npm start
```

## ☁️ Deploy to Vercel (Recommended)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select your repo → Click **Deploy**
4. Done! You'll get a live URL instantly.

```bash
# Or deploy via CLI
npm i -g vercel
vercel
```

## 🗂️ Project Structure

```
aryan-portfolio/
├── app/
│   ├── components/
│   │   ├── Navbar.tsx          # Fixed top nav with mobile menu
│   │   ├── Hero.tsx            # Full-screen hero section
│   │   ├── About.tsx           # Bio, stats, education timeline
│   │   ├── Skills.tsx          # Tech stack grid
│   │   ├── Projects.tsx        # Project cards with links
│   │   ├── Contact.tsx         # Contact cards
│   │   ├── Footer.tsx          # Footer
│   │   ├── Divider.tsx         # Section divider
│   │   └── BackgroundEffects.tsx  # Grid, orbs, noise
│   ├── data/
│   │   └── portfolio.ts        # ← All your data lives here
│   ├── globals.css             # Design system CSS variables
│   ├── layout.tsx              # Root layout + fonts + metadata
│   └── page.tsx                # Main page assembly
├── public/                     # Static assets (add your photo here)
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

## ✏️ How to Update Content

**All your personal data is in one file:**

```
app/data/portfolio.ts
```

Edit that file to:
- Change your bio, email, links
- Add/remove projects
- Update skills
- Add new education entries

## 🎨 Design System

CSS variables in `globals.css`:

| Variable | Value | Usage |
|----------|-------|-------|
| `--accent` | `#3b82f6` | Blue accent |
| `--accent2` | `#06b6d4` | Cyan accent |
| `--accent3` | `#8b5cf6` | Purple accent |
| `--bg` | `#050810` | Page background |
| `--surface` | `#0c1120` | Card background |

## 📸 Adding Your Photo

1. Add your photo to `/public/avatar.jpg`
2. In `Hero.tsx`, add an `<Image>` component from `next/image`

## 🧰 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + CSS Variables
- **Fonts**: Syne (display) + Bricolage Grotesque (body) + DM Mono (code)
- **Deployment**: Vercel (recommended)

## 👨‍💻 Author

**Aryan Dutta** — [GitHub](https://github.com/Aryan-coder-2025) · [LinkedIn](https://www.linkedin.com/in/aryan-dutta-0232323a0/)
