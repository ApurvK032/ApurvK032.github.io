# Apurv Kushwaha — Portfolio

Source for [apurvkushwaha.com](https://apurvkushwaha.com), a concise portfolio focused on robotics, perception, embedded systems, and end-to-end product development.

## Stack

- Next.js App Router with TypeScript
- Static export for GitHub Pages
- Content-driven profile data in `content/details.md`
- Automated deployment from `main`

## Run locally

Use Node.js 20.9 or newer.

```bash
npm ci
npm run dev
```

Before publishing, run:

```bash
npm run verify
```

The production export is written to `out/`.

## Updating content

- Edit biographical details, contact information, and skills in `content/details.md`.
- Edit featured projects in `components/projects-showcase.tsx`.
- Edit experience and education in `components/experience-timeline.tsx`.
- Edit hobbies and page order in `app/page.tsx`.
- Replace the downloadable résumé at `public/resume/Apurv_Kushwaha_Resume.pdf`.
- Replace the link-preview image at `public/og-image.jpg` (1200×630; set by `ogImage` in `content/details.md`).
- Add new pages to `public/sitemap.xml`.

## Asset structure

- `public/images/` contains static WebP images, video posters, and local skill icons.
- `public/media/projects/previews/` contains lightweight muted MP4 loops used on the page.
- `public/media/projects/` contains full project demos opened only on request.
- `public/media/hobbies/` contains the deferred bike-rides cover video.

Animated previews are loaded only when they approach the viewport. Keep new
preview videos muted, H.264 encoded, and optimized for streaming with a WebP
poster. Full demos should remain linked rather than embedded in the initial page.

## Publishing

1. Run `npm run verify`.
2. Review the intended files with `git status`.
3. Commit and push the branch.
4. Merge or push to `main` to trigger the GitHub Pages workflow.

Pushes to `main` deploy through `.github/workflows/deploy-pages.yml`.
