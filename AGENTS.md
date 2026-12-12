<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Work Portfolio Image Strategy (`/work/[category]`)

**What was done:**
- `src/components/work/WorkCategoryGallery.tsx` uses native `<img>` with `srcSet` (`1140px` at `1x`, `2280px` at `2x`) instead of Next.js `<Image>` when `useDirectSizes` is enabled (default `true`).
- `toSizedWorkPath()` maps `/images/work/<category>/<file>.<ext>` from `src/data/portfolio.ts` to `/images/work/<category>/1140px/<file>.webp` and `/images/work/<category>/2280px/<file>.webp`.
- All 7 categories under `public/images/work/` (`brochures`, `collateral`, `exploits`, `identity`, `print`, `social`, `web`) are flattened into 3 subfolders only: `1140px/`, `2280px/`, and `freesize/` (originals).

**Scope:**
- **Applies only to:** `/work/[category]` portfolio gallery and intro images.
- **Unchanged:** Main pages (home, services, about, hero backgrounds, category icons) still use Next.js `<Image>`.

**Why:**
- Portfolio mockups contain sharp UI, text, and fine lines. Next.js `<Image>` re-encodes images at `quality={90}` and serves intermediate `sizes` breakpoints, causing double compression and browser resampling blur.
- Serving pre-exported `.webp` files at `1140px` (`1x`) and `2280px` (`2x`) matches the `1140px` container 1:1 on both standard and Retina/HiDPI displays, keeping file sizes small (~30–200 KB) with noticeably crisper rendering.

**Keep in mind for future changes:**
- Do **not** switch `WorkCategoryGallery` back to Next.js `<Image>` without testing visual sharpness on UI/mockup assets.
- When adding new work items to `src/data/portfolio.ts`, export `.webp` versions into both `1140px/` and `2280px/` (and keep originals in `freesize/`) using the exact same base filename.
- Do not add nested subfolders inside `public/images/work/<category>/`.
