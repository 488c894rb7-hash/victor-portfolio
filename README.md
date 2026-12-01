# Victor Aguda — Portfolio (React + Vite)

## Run it on your MacBook
1. Install Node.js (the LTS version) from https://nodejs.org
2. Unzip this folder. Open **Terminal**, then:
   ```
   cd ~/Downloads/victor-aguda-portfolio
   npm install
   npm run dev
   ```
3. Open http://localhost:5173

## Deploy to Vercel
1. Put the folder on GitHub (github.com → New repository → upload the files, without `node_modules`).
2. On https://vercel.com choose **Add New → Project** and import the repository.
3. Vercel detects Vite. Leave the defaults (Build: `npm run build`, Output: `dist`) and press **Deploy**.

## Where things are
- `src/data/portfolio.json` — your projects, showreel link and contact details (edit this for now)
- `src/lib/portfolio.js` — `getPortfolio()`; swap its body for a Supabase query later
- `src/components/` — one file per section
- `src/index.css` — the full cinematic design
