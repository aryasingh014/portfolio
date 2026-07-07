# Arya Singh – Portfolio

A premium, dark-themed personal portfolio built with **React + Vite**.

## 🚀 Tech Stack
- React 18, Vite 5
- Vanilla CSS (glassmorphism dark theme)
- lucide-react icons
- Web3Forms (contact form)

---

## 📦 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# Open http://localhost:3000

# 3. Production build (test before deploying)
npm run build
```

---

## 📧 Activate the Contact Form

The contact form uses [Web3Forms](https://web3forms.com) — completely free, no backend required.

1. Go to [https://web3forms.com](https://web3forms.com)
2. Enter your email (`aryasingh14600@gmail.com`) and click **"Create Access Key"**
3. Copy the access key
4. Open `src/App.jsx` and replace:
   ```js
   const WEB3FORMS_KEY = 'YOUR_ACCESS_KEY_HERE'
   ```
   with:
   ```js
   const WEB3FORMS_KEY = 'paste-your-key-here'
   ```
5. Save — done! All form submissions will now land directly in your inbox.

---

## 🌐 Deployment

### Vercel (Recommended — free)

```bash
npm install -g vercel
vercel
```
Or connect your GitHub repo at [vercel.com](https://vercel.com) — it auto-detects Vite.

The included `vercel.json` handles SPA routing.

### Netlify (Alternative — free)

```bash
npm install -g netlify-cli
netlify deploy --dir=dist --prod
```
Or drag-and-drop the `dist/` folder at [netlify.com](https://netlify.com).

The included `netlify.toml` handles SPA routing.

---

## 🗂 Project Structure

```
e:/Portfolio/
├── public/
│   └── resume.pdf          # Downloadable resume
├── src/
│   ├── assets/
│   │   └── profile.jpg     # Professional headshot
│   ├── App.jsx             # Main portfolio component
│   ├── App.css             # Glassmorphism styles
│   └── main.jsx            # React entry point
├── index.html              # HTML shell + SEO + OG meta tags
├── vite.config.js
├── vercel.json             # Vercel SPA routing
└── netlify.toml            # Netlify SPA routing
```

---

## ✅ Checklist Before Going Live

- [x] Replace `WEB3FORMS_KEY` in `src/App.jsx` with your real key
- [ ] Add your actual GitHub repo URLs to project cards in `App.jsx`
- [ ] Create `/public/og-preview.jpg` (1200×630 px screenshot of hero) for OG share preview
- [ ] Update `og:url` in `index.html` with your final domain
- [ ] Push to GitHub and connect to Vercel/Netlify
