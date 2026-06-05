# 🚀 Portfolio Setup & Deployment Guide

## Step 1 — Install & Run Locally

```bash
# Clone or download this folder
cd portfolio

# Install all dependencies
npm install

# Start dev server (opens at http://localhost:5173)
npm run dev
```

---

## Step 2 — Customize Your Info (takes 10 minutes)

**Open `src/data/config.js` and edit:**

```js
name:           'Your Full Name',
initials:       'YN',           // shown in nav + avatar
email:          'you@email.com',
location:       'Your City, Country',
github:         'https://github.com/yourusername',
linkedin:       'https://linkedin.com/in/yourprofile',
githubUsername: 'yourusername',  // for live GitHub API
```

Then update:
- `roles[]`       → your typewriter titles
- `aboutText`     → 2-3 sentence bio
- `aboutStats[]`  → your real numbers
- `skills{}`      → your actual skill levels
- `experience[]`  → your real work history
- `manualProjects[]` → your professional/private projects

---

## Step 3 — Add Your Resume PDF

Place your resume at:
```
public/resume.pdf
```

It will be served at `/resume.pdf` and the "Download Resume" button will work automatically.

---

## Step 4 — Setup EmailJS (Free Contact Form)

1. Go to [emailjs.com](https://www.emailjs.com) → Sign up free
2. Add an **Email Service** (Gmail works great)
3. Create an **Email Template** with variables:
   - `{{name}}`, `{{email}}`, `{{subject}}`, `{{message}}`
4. Copy your keys into `config.js`:
```js
emailJS: {
  serviceId:  'service_xxxxxxx',
  templateId: 'template_xxxxxxx',
  publicKey:  'xxxxxxxxxxxxxxxx',
}
```

Free tier = **200 emails/month** — more than enough!

---

## Step 5 — Deploy to Vercel (Free, forever)

### Option A: Drag & Drop (easiest)
```bash
npm run build
# Drag the /dist folder to vercel.com/new
```

### Option B: GitHub Auto-Deploy (recommended)
```bash
# 1. Push code to GitHub
git init
git add .
git commit -m "Initial portfolio"
git remote add origin https://github.com/yourusername/portfolio
git push -u origin main

# 2. Go to vercel.com → Import Repository → Select your repo
# 3. Vercel auto-detects Vite → Click Deploy
# 4. Done! Auto-deploys on every git push
```

Your URL: `https://yourname.vercel.app` — **free forever** ✅

---

## Step 6 — Add to LinkedIn & Resume

### LinkedIn
1. **Featured section** → Add link → paste your portfolio URL
2. **About section** → mention "Portfolio: yourname.vercel.app"
3. **Contact info** → Website → add your URL

### Resume PDF
- Add to header: `🌐 yourname.vercel.app`
- Generate a QR code at [qr-code-generator.com](https://www.qr-code-generator.com)
- Embed QR code in sidebar of resume → recruiters can scan to open portfolio

### Other Platforms
- **GitHub Profile**: Use `GITHUB_PROFILE_README.md` (rename to README.md in a repo named `yourusername/yourusername`)
- **Twitter/X bio**: Drop the URL in bio
- **Stack Overflow**: Add to profile
- **Dev.to**: Add to profile links

---

## Step 7 — Custom Domain (Optional, Free)

### Free options:
1. **Freenom**: `.tk`, `.ml`, `.ga` domains — free forever
2. **GitHub Student Pack**: Free `.me` domain if you're a student
3. **`yourname.vercel.app`**: Already looks great, no domain needed!

### Connect to Vercel:
1. Vercel Dashboard → Your Project → Settings → Domains
2. Add your domain → Follow DNS instructions

---

## 🔧 Customizing Colors

Edit `tailwind.config.js` → `theme.extend.colors.brand`:

```js
brand: {
  violet:  '#7C3AED',  // primary accent
  emerald: '#10B981',  // secondary accent
  pink:    '#EC4899',  // tertiary
  orange:  '#F97316',  // quaternary
  cyan:    '#06B6D4',  // extra
}
```

---

## 📁 Full Folder Structure

```
portfolio/
├── public/
│   ├── favicon.svg          ← Edit initials here
│   └── resume.pdf           ← DROP YOUR RESUME HERE
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx   ← Navigation
│   │   │   └── Footer.jsx   ← Footer
│   │   ├── sections/
│   │   │   ├── Hero.jsx         ← Landing + particles + typewriter
│   │   │   ├── About.jsx        ← Bio + count-up stats
│   │   │   ├── Skills.jsx       ← Skill bars + tech grid
│   │   │   ├── Projects.jsx     ← GitHub API + manual projects
│   │   │   ├── Experience.jsx   ← Timeline + certifications
│   │   │   ├── GitHubStats.jsx  ← Live GitHub dashboard
│   │   │   └── Contact.jsx      ← EmailJS form
│   │   └── ui/
│   │       └── CustomCursor.jsx ← Custom mouse cursor
│   │
│   ├── hooks/
│   │   └── index.js         ← useScrollReveal, useTypewriter, useGitHub, etc.
│   │
│   ├── data/
│   │   └── config.js        ← ⭐ ALL YOUR INFO GOES HERE
│   │
│   ├── App.jsx              ← Root component
│   ├── main.jsx             ← Entry point
│   └── index.css            ← Global styles + custom cursor
│
├── .github/workflows/
│   └── deploy.yml           ← CI/CD auto-deploy
│
├── GITHUB_PROFILE_README.md ← Copy to GitHub profile repo
├── index.html               ← SEO meta tags — EDIT THESE
├── tailwind.config.js       ← Design tokens
├── vite.config.js           ← Build config
└── vercel.json              ← Deployment config
```

---

## ⚡ Performance Tips

- Run `npm run build` then check `dist/` folder size
- Target: Lighthouse score **90+** on all metrics
- Images: Use Cloudinary free tier for optimized images
- Fonts: Already preloaded in index.html

## 🐛 Common Issues

| Issue | Fix |
|-------|-----|
| GitHub repos not loading | Check `githubUsername` in config.js |
| Contact form not sending | Verify EmailJS keys (all 3 required) |
| Custom cursor not showing | Normal on mobile — disabled intentionally |
| Build fails | Run `npm install` first |
