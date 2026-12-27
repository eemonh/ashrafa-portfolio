# Ashrafa Jaman — Graphic & Motion Designer Portfolio

Minimalist, responsive, cinema-inspired portfolio built with **Astro 5**, modern CSS (`color-scheme: light dark`, `light-dark()`, View Transitions, Scroll-Driven Animations), and native HTML `<dialog>` screening modal. Zero video bytes download until a visitor hovers or plays a project.

## Local Commands

```powershell
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static site to dist/
npm run preview  # preview built dist/
```

## Updating Content

- **Profile, bio, skills, tools & contact:** [src/data/profile.ts](src/data/profile.ts)
- **All 19 video/motion projects (and adding static Graphic & Branding works):** [src/data/projects.ts](src/data/projects.ts)
- **Resume PDF:** Drop `ashrafa-jaman-cv.pdf` into `public/cv/` and set `cvUrl: '/cv/ashrafa-jaman-cv.pdf'` in `src/data/profile.ts`.
- **Theme & typography tokens:** [src/styles/tokens.css](src/styles/tokens.css)

## Hosting ($0/mo on Cloudflare Pages + R2)

1. **Deploy site:** Connect this repo to **Cloudflare Pages** (build command: `npm run build`, output directory: `dist`).
2. **Move videos & hover previews to Cloudflare R2** *(recommended for global speed & $0 egress)*:
   - Upload `public/videos/*.mp4` under `videos/` and `public/previews/*.webm` under `previews/` in an R2 bucket.
   - Enable public access (custom domain `media.yourdomain.com` or `r2.dev`).
   - Set `PUBLIC_MEDIA_BASE_URL=https://media.yourdomain.com` in Cloudflare Pages environment variables and redeploy.
   - Once verified, you can remove `public/videos/` and `public/previews/` from the repo.
