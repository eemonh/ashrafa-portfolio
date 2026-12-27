# Deployment Guide — Cloudflare Pages + R2

> All limits and pricing verified against official Cloudflare docs as of December 2026.
> Sources: [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) · [Pages build config](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Pages git integration](https://developers.cloudflare.com/pages/get-started/git-integration/) · [R2 public buckets](https://developers.cloudflare.com/r2/buckets/public-buckets/) · [R2 pricing](https://developers.cloudflare.com/r2/pricing/)

---

## Why this stack

| Concern | Solution |
|---|---|
| Site hosting | Cloudflare Pages (free tier) |
| Video & image files | Cloudflare R2 (free tier) |
| Egress fees | None — R2 egress is always free |
| Cost | $0/month for a portfolio-scale project |

---

## Free Tier Limits

### Cloudflare Pages (verified)

| Limit | Free tier |
|---|---|
| Projects per account | **100** (not routinely increased) |
| Builds per month | **500** (across all projects) |
| Concurrent builds | 1 at a time |
| Custom domains per project | **100** |
| Max files per site | 20,000 |
| Max file size per asset | **25 MiB** — use R2 for anything larger |
| Deployment retention | 30 days (100 most recent always kept) |
| Bandwidth | Unmetered on free tier |

> **Note:** The 25 MiB file size limit is why videos must go in R2, not the repo.

### Cloudflare R2 (verified)

| Limit | Free tier (monthly) |
|---|---|
| Storage | **10 GB-month** |
| Class A operations (writes, uploads) | **1 million requests** |
| Class B operations (reads, downloads) | **10 million requests** |
| Egress to internet | **Always free** (all plans) |

> Free tier applies to Standard storage only. Keep videos in Standard storage.

---

## Step 1 — Deploy the Site to Cloudflare Pages

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Create application**
2. At the bottom of the page select **Continue to Pages**, then **Import an existing Git repository**
3. Authenticate with GitHub and select your repo
4. Configure the build:

   | Field | Value |
   |---|---|
   | Framework preset | Astro |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Production branch | `main` (or `master`) |

5. Click **Save and Deploy**

Your site will be live at `yourproject.pages.dev` within a minute or two.

> Every future `git push` to the production branch triggers a new build automatically.
> Preview deployments are created for all other branches.

---

## Step 2 — Create an R2 Bucket for Media

1. In the Cloudflare dashboard → **R2 Object Storage → Create bucket**
2. Name it (e.g. `portfolio-media`), select **Standard** storage class
3. Upload your files:
   - Videos → `videos/` folder
   - Hover preview clips → `previews/` folder
4. Go to **Settings → Public Development URL → Enable**
5. Type `allow` to confirm
6. Copy the public URL — it looks like `https://pub-xxxxxxxxxxxx.r2.dev`

> The `r2.dev` URL is rate-limited and intended for non-production use.
> For a production portfolio, connect a custom domain instead (see below).

### Optional: Connect a custom domain to R2

A custom domain (e.g. `media.yourdomain.com`) enables Cloudflare Cache and WAF on your media bucket, and removes the rate limit.

1. Your domain must already be managed by Cloudflare (nameservers pointing to Cloudflare)
2. In R2 → your bucket → **Settings → Custom Domains → Add**
3. Enter `media.yourdomain.com` and click **Continue → Connect Domain**
4. Status changes from **Initializing** to **Active** within a few minutes

---

## Step 3 — Connect R2 to the Site

1. In Cloudflare Pages → your project → **Settings → Variables and Secrets**
2. Add an environment variable:

   ```
   Name:  PUBLIC_MEDIA_BASE_URL
   Value: https://pub-xxxxxxxxxxxx.r2.dev
   ```

   (or `https://media.yourdomain.com` if you set up a custom domain)

3. Redeploy: push any commit, or go to **Deployments → ⋯ → Retry deployment**

The site's `src/data/projects.ts` and related files will pick up this variable at build time and point all media URLs at R2.

---

## Step 4 — Remove Videos from the Repo

Once you've verified media loads correctly from R2:

```powershell
git rm -r public/videos/
git rm -r public/previews/
git commit -m "move media to R2"
git push
```

This keeps your repo small and your builds fast.

---

## Ongoing Workflow

| Action | What happens |
|---|---|
| `git push` to `main` | Cloudflare Pages rebuilds and deploys the site |
| Upload new video to R2 | Available immediately at the public URL — no redeploy needed |
| Update project data in `src/data/projects.ts` | Push the change; Pages rebuilds |

---

## Content Update Reference

Taken from `README.md` for quick access:

| What to update | File |
|---|---|
| Profile, bio, skills, tools, contact | `src/data/profile.ts` |
| Projects (add, edit, remove) | `src/data/projects.ts` |
| Resume PDF | Drop into `public/cv/`, set `cvUrl` in `src/data/profile.ts` |
| Theme & typography tokens | `src/styles/tokens.css` |

---

## Pricing Notes

- R2 Standard storage pricing increases to **$0.0185/GB-month** for new subscriptions from January 1, 2027. The free 10 GB-month allowance is unaffected.
- Egress from R2 is permanently free regardless of plan or traffic volume.
- For a portfolio with ~1–5 GB of video and a few thousand visitors/month, you will stay within the free tier indefinitely.
