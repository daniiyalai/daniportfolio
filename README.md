# D. Cosmetics

Brand website for D. Cosmetics by Danyal.

## File structure

```
d-cosmetics/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── images/
│       └── README.txt   (how to add your real photos)
├── vercel.json
├── package.json
└── README.md
```

## Run locally

Just open `index.html` in a browser — no build step required.

Or serve it locally:

```bash
npx serve .
```

## Deploy to Vercel

**Option A — Vercel CLI**

```bash
npm install -g vercel
cd d-cosmetics
vercel
```

Follow the prompts (link or create a project), then:

```bash
vercel --prod
```

**Option B — GitHub + Vercel dashboard**

```bash
git init
git add .
git commit -m "D. Cosmetics site"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

Then on vercel.com: **New Project → Import** your GitHub repo → Deploy.
No build command or output directory needed — it's a static site, Vercel
will detect it automatically.

## Customizing

- **Products, gallery photos, testimonials**: edit the arrays at the top of `js/script.js`.
- **Copy (hero text, about section, newsletter)**: edit directly in `index.html`.
- **Colors, fonts, spacing**: edit the CSS variables and rules in `css/style.css`.
- **Real photos**: see `assets/images/README.txt`.
