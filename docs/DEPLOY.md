# Deployment Guide — Vercel via GitHub

This is a static site built with vite-ssg. The build produces pre-rendered HTML in
`frontend/dist/`. Vercel serves it as a CDN-backed static site with no server needed.

---

## Prerequisites

- A GitHub account
- A Vercel account (free Hobby plan is sufficient) — [vercel.com](https://vercel.com)
- Git installed locally

---

## Step 1 — Push the repository to GitHub

If you haven't already:

```bash
# From the repo root (d:\Montessori_Web)
git remote add origin https://github.com/<your-username>/mentari-pagi-montessori.git
git push -u origin main
```

The initial commit was created by the setup script. If the remote already exists,
just push:

```bash
git push -u origin main
```

---

## Step 2 — Import the project in Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and sign in.
2. Click **"Add New… → Project"**.
3. Under **"Import Git Repository"**, connect your GitHub account if not already done,
   then find and select **mentari-pagi-montessori**.
4. Vercel shows a configuration screen. Set these values:

| Setting | Value |
|---------|-------|
| **Framework Preset** | Other |
| **Root Directory** | `frontend` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | `npm install` |
| **Node.js Version** | 20.x |

> **Important:** Set Root Directory to `frontend` — click the pencil icon next to
> the field. Everything else Vercel auto-fills from `vercel.json`.

5. Click **Deploy**. Vercel installs dependencies, runs `npm run build` (vite-ssg),
   and publishes `dist/`.

---

## Step 3 — Verify the deployment

After the build finishes (usually 60–90 s):

- Vercel shows a preview URL like `mentari-pagi-montessori.vercel.app`.
- Open it and check the site loads, the hero image appears, and anchor navigation works.
- Open `/halaman-tidak-ada` — you should see the 404 page (confirms the SPA rewrite works).

---

## Step 4 — Add a custom domain (optional, when domain is confirmed)

1. In Vercel → your project → **Settings → Domains**.
2. Click **"Add"**, enter your domain (e.g. `mentaripagi.id`).
3. Follow the DNS instructions Vercel provides (usually an A record or CNAME).
4. Once verified, update `vercel.json` and `docs/SEO.md` with the final domain,
   and un-comment the `Sitemap:` line in `frontend/public/robots.txt`.

---

## Automatic deployments

Every push to `main` triggers a new production deployment on Vercel automatically.
Every push to any other branch or pull request gets a **preview deployment** with its
own URL — useful for reviewing changes before merging.

---

## Environment variables

This site has no backend and no secrets. All editable data lives in
`frontend/src/config/site.ts`. To update WhatsApp number, address, or other contact
details, edit that file and push — Vercel will rebuild automatically.

If you ever need to add a secret (e.g. a form submission API key), add it via
**Vercel → Settings → Environment Variables** and access it with `import.meta.env.VITE_MY_KEY`
in the code. Never commit secrets to the repository.

---

## Rollback

Vercel keeps every deployment. To roll back:

1. Vercel → your project → **Deployments**.
2. Find the last good deployment, click the **⋯** menu → **Promote to Production**.

---

## Local preview of the production build

```bash
cd frontend
npm run build      # vite-ssg build → dist/
npm run preview    # serves dist/ at http://localhost:4173
```

This is identical to what Vercel deploys.
