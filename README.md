# rigby.id — the Astro version

This is the real website for **rigby.id**, built with Astro. It is a static site: a set of files that turn into fast, plain web pages. There is no database and nothing to log into to publish. You change files on your laptop, push them to GitHub, and the live site updates by itself.

Costs outside the hosting you already pay for: **$0**. GitHub (public repo), Astro, and Cloudflare Pages are all free for this site. The only other bill is the rigby.id domain renewal, which you already pay to your registrar — this project does not change that, and no price is assumed here.

Contact email for this website is **admin@rigby.id**. Never use a private email for the site — always a @rigby.id address.

---

## What is in each folder

```
rigby-id/
├── astro.config.mjs        The site address: https://rigby.id (used for the sitemap)
├── package.json            What the site is built with, and the commands (dev, build, preview)
├── public/
│   └── robots.txt          Tells search engines where the sitemap is
├── src/
│   ├── content/
│   │   └── news/           ONE FILE PER NEWS STORY — see "Adding news" below
│   ├── content.config.ts   The rules for a news story: title, date, and source are required
│   ├── layouts/
│   │   └── Layout.astro    The header, navigation, and footer shared by every page
│   ├── pages/
│   │   ├── index.astro     Homepage
│   │   ├── history.astro   History page
│   │   ├── schools.astro   Schools page
│   │   ├── eat-drink.astro Eat & Drink page
│   │   ├── things-to-do.astro
│   │   ├── live-here.astro
│   │   ├── news.astro      The news list page (built automatically from the news files)
│   │   └── news/
│   │       └── [...slug].astro  The template for one news story's own page
│   └── styles/
│       └── global.css      THE WHOLE LOOK: colors, fonts, spacing — see "Changing the look"
└── README.md               This file
```

After a build, Astro creates a `dist/` folder. That folder is the finished website — plain HTML files. You never edit `dist/` by hand; it is rebuilt every time.

---

## Preview it on your own computer

You need Node.js version 20 or newer on your Mac. (Check with `node --version` in Terminal.)

```bash
cd rigby-id
npm install     # first time only — downloads Astro and the sitemap tool
npm run dev     # starts a preview, usually at http://localhost:4321
```

Open that address in your browser. Edit a file, save it, and the preview updates. Press `Ctrl+C` in Terminal to stop it.

To check the finished site before deploying:

```bash
npm run build    # creates dist/
npm run preview  # serves dist/ so you can click through it
```

---

## Adding a news story (the important part)

**Each news story is its own separate file. Never add stories to one big file.**

1. In Finder (or in your editor), go to `src/content/news/`.
2. Copy an existing story file and rename the copy. Name it by date, then a short slug, like this:
   `2026-12-10-new-library-hours.md`
3. Open the copy and change the top part (the frontmatter) and the text below it:

```markdown
---
title: "Your story headline"
date: 2026-12-10
source: "City of Rigby"
description: "One sentence that sums it up. This shows on the homepage and news list."
---

Write the story in your own words, short, with attribution to the source.
Link to the source instead of copying their article.
```

4. Save the file. That is all the writing. The homepage and the `/news` page pick the story up automatically, newest first, and the story gets its own page at `https://rigby.id/news/your-story-headline/` — you never have to edit the homepage or the news list.
5. Push to GitHub (see Deploying below) and the live site rebuilds with your story on it.

To fix a story, edit its one file. To remove a story, delete its one file. Git keeps the history, so a mistake is easy to undo.

---

## Changing the look

The look lives in **two files only**. Change one of these and the whole site changes — you never have to touch the news stories or the page content to restyle the site.

- **`src/styles/global.css`** — all colors, fonts, and spacing. The colors are named at the top (`--cream`, `--green`, `--navy`, `--gold`). Change a color there and every page uses it.
- **`src/layouts/Layout.astro`** — the header, the navigation menu, and the footer shared by every page. The footer says “Rigby.id is an independent town guide, not the City of Rigby.”

If you want a different hero photo, the photo address is at the top of `src/pages/index.astro`.

---

## Deploying — option 1 (recommended): GitHub + Cloudflare Pages — $0

Cloudflare Pages free gives you 500 builds a month and unlimited static bandwidth, which is far more than this site will use.

1. **Make a GitHub account** at github.com if you do not have one. The free account is enough. Do not pay for a Pro plan — a public repo is free.
2. **Create a new repository** on GitHub. Suggested name: `rigby-id`. Make it **Public** (GitHub Pages and free hosting work from public repos; a private repo is the one case that costs money). Do not add a README or license in GitHub — this project already has a README.
3. **Push this folder to that repo** from your Mac, in Terminal:

```bash
cd rigby-id
git init
git config user.name "Rusty Ellis"
git config user.email "admin@rigby.id"
git add .
git commit -m "Rigby.id Astro site, first version"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/rigby-id.git
git push -u origin main
```

   Those two `git config` lines set the name and email for this repo only, so every commit for rigby.id uses admin@rigby.id, never your private email. Replace `YOUR-USERNAME` with your actual GitHub username. GitHub will ask you to sign in the first time.
4. **Connect Cloudflare Pages.** Go to dash.cloudflare.com, sign up free, then Workers & Pages → Create → Pages → Connect to Git. Pick the `rigby-id` repo.
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Leave everything else as it is, then Save and Deploy.
5. **Point rigby.id at Cloudflare.** In Pages, go to your project → Custom domains → Set up a custom domain → enter `rigby.id` and follow the steps. Cloudflare will tell you what DNS records to set where your domain lives. SSL (the padlock) is included free.
6. **From now on:** edit files on your laptop, then run `git add .`, `git commit -m "what changed"`, `git push`. Cloudflare rebuilds and publishes automatically, usually in under a minute.

---

## Deploying — option 2: GitHub + your existing hosting.com cPanel

Use this if you would rather keep the site on the hosting.com Reseller account you already pay for, instead of Cloudflare. The site still lives in GitHub; cPanel just pulls it down.

1. Do steps 1–3 from option 1, so the code is in a public GitHub repo.
2. In your hosting.com cPanel, open **Git Version Control** for the rigby.id account and clone the repo (use the repo's HTTPS address). Note: this is only possible if Git Version Control is enabled on that cPanel account — if you do not see it, ask hosting.com support to enable it before going further.
3. In cPanel, set up deployment for the repo so the built site lands in the rigby.id site's document folder (`public_html` for that account). With a static Astro site this means the deploy step must run `npm install` and `npm run build` and copy the `dist/` output into place. The exact deploy script depends on what your cPanel account allows (some accounts allow a `.cpanel.yml` deploy file; some need a manual step). If cPanel cannot run the build, option 1 is the simpler choice.
4. **Automatic deploys:** in cPanel's Git Version Control, copy the repo's Pull URL and add it as a webhook in GitHub (repo → Settings → Webhooks → Add webhook). After that, every `git push` triggers cPanel to pull the new version.
5. Your existing WordPress install at rigby.id would be replaced by this static site, so keep a backup of WordPress first if you want the option to go back.

If option 2 gets fiddly, option 1 is the fallback — it needs no cPanel features at all.

---

## SEO — already baked in

- Every page has its own title and meta description.
- Every page has a canonical address at `https://rigby.id/...` and Open Graph tags for sharing.
- `sitemap.xml` is generated automatically on every build (see `astro.config.mjs`).
- `robots.txt` points search engines at the sitemap.
- URLs are clean (`/schools`, `/news/garbage-rate-update/`), pages are plain fast HTML, and the layout is mobile-friendly.

After the first deploy, go to Google Search Console (free), add `https://rigby.id` as a property, and submit the sitemap at `https://rigby.id/sitemap-index.xml`.

---

## What is on the site now

- Homepage with the “Rigby & the Greater Rigby Area” hero, stats (5,038 labeled *City of Rigby residents, city limits only* next to ~24,400 for the 83442 area), a Beyond City Limits section for Labelle, Annis, Garfield, Grant, and Clark, History/Farnsworth, Schools, a grouped directory, News, and Live Here.
- History, Schools, Eat & Drink, Things to Do, Live Here, and News pages, built only from verified facts. Anything not verified — restaurant hours and menus, museum hours — is marked **“Hours: verify”** and is never guessed.
- Three starter news stories, each its own file: the garbage rate update (Nov 1, 2026), the prescription drug drop-off box (Dec 2, 2026), and the SH-48 speed limit (Dec 3, 2026).
