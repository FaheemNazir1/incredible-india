# Incredible India — Cultural Showcase

Interactive state-wise web portal highlighting cultures, cuisines, and landmarks across 30 Indian states & UTs — with travel-cost estimators and best-season guides.

**Live demo:** [https://faheemnazir1.github.io/incredible-india/](https://faheemnazir1.github.io/incredible-india/) *(after push + enabling GitHub Pages — see Deploy below)*

## Run locally

Open `index.html` in your browser, or:

```bash
npx serve .
```

No build step required.

## Deploy to GitHub

From this folder (one-time login, then create repo and push):

```bash
gh auth login
gh repo create incredible-india --public --source=. --remote=origin --push
```

Then enable **Settings → Pages → Build and deployment → GitHub Actions** (workflow included).

Or create [a new repo](https://github.com/new?name=incredible-india) named `incredible-india` on [FaheemNazir1](https://github.com/FaheemNazir1), then:

```bash
git remote set-url origin https://github.com/FaheemNazir1/incredible-india.git
git push -u origin master
```

## Structure

- `index.html` — page layout and sections
- `css/styles.css` — responsive styling
- `js/data.js` — state data (30 destinations)
- `js/app.js` — search, modal, cost estimator, season table
