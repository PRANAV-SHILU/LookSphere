# LookSphere SEO Audit and Implementation Plan

## Audit summary

The frontend production build passes. This document records the SEO audit, confirmed issues, implementation plan, personal-branding strategy, and validation checklist.

The goal is to improve visibility for:

- `LookSphere`
- `Look Sphere`
- `LookSphere Vercel`
- `Pranav Shilu`
- `LookSphere by Pranav Shilu`

No ranking position can be guaranteed. The strongest path is a dedicated personal-brand page, correct indexing signals, useful content, and authoritative external links. Keep the existing React/Vite stack and serve route-specific HTML through the Vercel SEO handler.

## Confirmed technical issues

### High priority

- [x] Resolve the initial-HTML metadata limitation with a Vercel request-time SEO handler, while keeping React/Vite. (Phase 3)
- [x] Serve route-specific metadata and meaningful HTML for public and private app routes before the React bundle runs.
- [x] Include profile and post metadata in the initial response using the existing API; preserve the profile page's current `noindex` behavior.
- [x] Extend `useDocumentMetadata` to update all route-specific Open Graph and Twitter fields.
- [x] Fix Twitter metadata attributes from `property="twitter:*"` to `name="twitter:*"`.
- [x] Normalize canonical URLs to origin plus pathname without query strings or hashes.
- [x] Remove invalid and private URLs from the sitemap.
- [x] Add `noindex, nofollow` to private, administrative, authentication, and error pages.

> **Rendering caveat:** Vercel's `api/seo.js` handler now injects route-specific metadata and an HTML content shell before the React bundle runs. Profile and post routes fetch their public metadata from the API; `VITE_API_URL` must be available to the function at runtime. React continues to render the interactive application.

### Medium priority

- [x] Make post structured-data URLs consistent; only the direct post page emits its canonical post URL.
- [x] Avoid emitting incomplete JSON-LD with empty or `"Unknown"` author data.
- [ ] Add `og:image:alt`, Twitter image alt text, image dimensions, and stable social preview assets.
- [ ] Replace reliance on `meta keywords` with useful visible content, headings, internal links, and structured data.
- [ ] Add a dedicated `Person` entity for Pranav Shilu.
- [ ] Add `ProfilePage` structured data to the developer profile page.
- [ ] Add stronger internal links from About, Home, Footer, and project content to the developer page.

## File-level findings

### [frontend/index.html](frontend/index.html)

- [x] Homepage title, description, author, canonical, Open Graph, and JSON-LD are present.
- [x] Replace Twitter `property` attributes with `name` attributes.
- [x] Add complete Twitter card metadata.
- [x] Add `og:image:alt`.
- [ ] Keep homepage JSON-LD aligned with the visible page content.
- [ ] Add a stronger `Person` entity for Pranav Shilu.

### [frontend/src/hooks/useDocumentMetadata.js](frontend/src/hooks/useDocumentMetadata.js)

- [x] Page-level metadata is centralized in one hook.
- [x] Update `og:image` dynamically.
- [x] Update `og:type` dynamically.
- [x] Update Twitter card, title, description, URL, image, and image alt metadata.
- [x] Use a clean canonical URL based on the pathname.
- [x] Ensure only one canonical element exists.
- [x] Ensure route transitions do not restore stale metadata.
- [x] Keep `noindex` behavior explicit for private and error pages.

### [frontend/public/sitemap.xml](frontend/public/sitemap.xml)

- [x] Remove `/posts`; the application defines `/posts/:id`, not `/posts`.
- [x] Remove `/settings`.
- [x] Remove `/my-inquiries`.
- [x] Include `/feed`, `/explore`, and `/creators`; these routes are guest-accessible and indexable.
- [x] Keep `/login` and `/register` out of the sitemap because they are intentionally `noindex`.
- [ ] Add `/pranav-shilu` after creating the page.
- [ ] Add public profile URLs only when they are stable, useful, and indexable.
- [ ] Generate sitemap entries for individual `/posts/:id` pages; `/posts` by itself is not a valid route.
- [ ] Keep every sitemap URL canonical and returning HTTP 200.

### [frontend/public/robots.txt](frontend/public/robots.txt)

- [x] Keep the sitemap declaration.
- [x] Block crawling of `/admin/`.
- [ ] Block crawling of private account paths where appropriate.
- [ ] Do not use robots.txt as a replacement for `noindex`; use both correctly.

### [frontend/vercel.json](frontend/vercel.json)

- [x] Route app pages through the SEO handler before serving the React SPA shell.
- [x] Include the built `dist/index.html` in the SEO function bundle.
- [ ] Confirm that static assets, sitemap, robots.txt, and social images are not intercepted incorrectly.

### [frontend/src/routes/router.jsx](frontend/src/routes/router.jsx)

- [x] Public and authenticated routes are defined centrally.
- [ ] Explicitly classify routes as public-indexable, public-noindex, or authenticated-noindex.
- [ ] Review the optional `/profile/:username?` route for public indexing behavior.
- [ ] Ensure every public route has a unique title, description, canonical, and structured-data strategy.

### [frontend/src/loaders/authLoader.jsx](frontend/src/loaders/authLoader.jsx)

- [x] Authentication redirects are implemented.
- [ ] Confirm that authenticated routes cannot accidentally appear in the sitemap.
- [ ] Ensure crawlers do not receive indexable-looking private page content.
- [ ] Use `noindex` on pages that can be reached but should not appear in search.

### [frontend/src/pages/Profile.jsx](frontend/src/pages/Profile.jsx)

- [x] Dynamic profile title and description are present.
- [ ] Add `ProfilePage` JSON-LD for public profiles.
- [ ] Add a canonical URL based on the username.
- [x] Include profile metadata in the initial HTML while preserving the current `noindex` behavior.
- [ ] Ensure private profiles are not indexed.

### [frontend/src/pages/PostDetail.jsx](frontend/src/pages/PostDetail.jsx)

- [x] Dynamic post title, description, and `SocialMediaPosting` JSON-LD are present.
- [ ] Make the structured-data URL match the canonical route exactly.
- [ ] Validate author, image, date, and caption before emitting JSON-LD.
- [x] Include post metadata in the initial HTML for share-preview crawlers.

### [frontend/src/modals/PostDetailModal.jsx](frontend/src/modals/PostDetailModal.jsx)

- [ ] Avoid creating structured data that conflicts with the main post page.
- [ ] Use one canonical post URL.
- [ ] Remove modal-only JSON-LD if the post page already owns the structured data.

### [frontend/src/components/about/AboutDeveloper.jsx](frontend/src/components/about/AboutDeveloper.jsx)

- [x] Visible Pranav Shilu branding and external profile links exist.
- [ ] Link to a dedicated `/pranav-shilu` page.
- [ ] Add a real developer biography and professional focus.
- [ ] Add a professional image with descriptive alt text.
- [ ] Keep GitHub and LinkedIn identity details consistent.

### [frontend/src/utils/aboutData.js](frontend/src/utils/aboutData.js)

- [ ] Add structured personal-brand information:
  - [ ] Full name
  - [ ] Professional title
  - [ ] Biography
  - [ ] Profile image
  - [ ] GitHub URL
  - [ ] LinkedIn URL
  - [ ] LookSphere relationship
- [ ] Reuse the same identity information in visible content and JSON-LD.

## Personal-branding implementation plan

### Create a dedicated developer page

Create:

`/pranav-shilu`

Recommended title:

`Pranav Shilu — Full-Stack Developer and Creator of LookSphere`

Recommended page content:

- [ ] H1: `Pranav Shilu`
- [ ] Professional title: `Full-Stack Developer and Creator of LookSphere`
- [ ] Biography written in natural language.
- [ ] Explanation of how and why LookSphere was built.
- [ ] Technologies used in LookSphere.
- [ ] Project timeline and roadmap.
- [ ] GitHub and LinkedIn links.
- [ ] Link to LookSphere.
- [ ] Professional profile image.
- [ ] Contact or collaboration call to action.
- [ ] `Person` JSON-LD.
- [ ] `ProfilePage` JSON-LD.
- [ ] Canonical URL.
- [ ] Open Graph and Twitter metadata.

### Maintain entity consistency

Use the same identity wording across all profiles:

> Pranav Shilu — Full-Stack Developer and Creator of LookSphere

Add links between:

- [ ] GitHub profile
- [ ] LinkedIn profile
- [ ] Resume or portfolio
- [ ] GitHub LookSphere README
- [ ] Developer articles
- [ ] Other professional profiles
- [ ] The LookSphere developer page

## Content strategy

Create useful, indexable pages instead of repeating keywords:

- [ ] How Pranav Shilu built LookSphere
- [ ] LookSphere MERN stack architecture
- [ ] LookSphere features and roadmap
- [ ] LookSphere security and privacy
- [ ] LookSphere release notes
- [ ] LookSphere technical case study
- [ ] Pranav Shilu developer portfolio

Every public content page should have:

- [ ] One descriptive H1.
- [ ] A unique title.
- [ ] A unique meta description.
- [ ] A clean canonical URL.
- [ ] Useful visible text.
- [ ] Internal links.
- [ ] Appropriate structured data.
- [ ] Descriptive image alt text.
- [ ] A clear next action for visitors.

## Phased delivery plan

### Phase 1 — Technical SEO corrections

- [x] Correct Twitter metadata.
- [x] Complete dynamic metadata handling, including route-specific social image and tag cleanup.
- [x] Normalize canonical URLs.
- [x] Correct sitemap URLs and keep only public indexable routes.
- [x] Add private-page `noindex`.
- [x] Fix post structured-data URL consistency and omit invalid entities.
- [x] Add focused tests for canonical URLs, safe images, and post structured data.
- [x] Verify client-side metadata transitions in a browser.

### Phase 2 — Personal-brand page

- [ ] Create `/pranav-shilu`.
- [ ] Add visible professional biography.
- [ ] Add `Person` and `ProfilePage` JSON-LD.
- [ ] Add profile image and social links.
- [ ] Link to the page from Home, About, Footer, and relevant project content.

### Phase 3 — Crawlability without changing frameworks

- [x] Keep the existing React/Vite stack; no framework migration.
- [x] Add a Vercel request-time SEO handler that injects route-specific HTML metadata and a crawlable content shell.
- [ ] Configure `VITE_API_URL` as a Vercel function runtime environment variable for profile and post metadata.
- [ ] Verify direct responses for public pages, profiles, and posts on the deployed Vercel site.

### Phase 4 — Authority and distribution

- [ ] Update GitHub profile.
- [ ] Update LinkedIn profile.
- [ ] Add LookSphere to the portfolio and resume.
- [ ] Improve the LookSphere GitHub README.
- [ ] Publish technical articles linking to the canonical developer page.
- [ ] Keep name, role, project name, and URLs consistent everywhere.

### Phase 5 — Monitoring

- [ ] Verify the domain in Google Search Console.
- [ ] Submit the sitemap.
- [ ] Verify the domain in Bing Webmaster Tools.
- [ ] Inspect the homepage URL.
- [ ] Inspect `/pranav-shilu`.
- [ ] Inspect representative profile URLs.
- [ ] Inspect representative post URLs.
- [ ] Monitor impressions for `Pranav Shilu`.
- [ ] Monitor impressions for `LookSphere`.
- [ ] Monitor clicks and click-through rate.
- [ ] Monitor canonical conflicts and crawl errors.

## Validation checklist

### Build and code quality

- [x] Run `npm run build` from `frontend`.
- [x] Run ESLint on all changed JavaScript files.
- [x] Add focused metadata tests and run `npm run test:seo`.
- [x] Confirm only SEO audit/implementation files are modified.

### HTML and metadata

- [ ] Inspect initial server HTML for every public page.
- [ ] Confirm each public page has exactly one canonical.
- [ ] Confirm each page has a unique title.
- [ ] Confirm each page has a useful description.
- [ ] Confirm Open Graph title, description, URL, and image are correct.
- [x] Confirm Twitter card metadata uses `name` attributes.
- [x] Confirm private pages use `noindex` after React mounts.

### Structured data

- [ ] Validate homepage JSON-LD.
- [ ] Validate developer `Person` JSON-LD.
- [ ] Validate developer `ProfilePage` JSON-LD.
- [ ] Validate public profile JSON-LD.
- [x] Validate public post JSON-LD generation and canonical URL with focused tests.
- [x] Remove incomplete or conflicting post-modal JSON-LD.

### Crawling and sharing

- [ ] Confirm `robots.txt` is reachable.
- [ ] Confirm `sitemap.xml` is reachable.
- [ ] Confirm every sitemap URL returns 200.
- [x] Confirm no private or invalid URL appears in the sitemap.
- [ ] Test Facebook/Open Graph previews.
- [ ] Test Twitter/X card previews.
- [ ] Test direct refresh of every public route.
- [ ] Test route transitions without stale metadata.

### Performance and accessibility

- [ ] Run Lighthouse SEO.
- [ ] Run Lighthouse accessibility.
- [ ] Confirm meaningful image alt text.
- [ ] Confirm semantic heading hierarchy.
- [ ] Confirm important text is present in the DOM.
- [ ] Confirm mobile layout and Core Web Vitals remain healthy.

### Phase 1 verification record

- `npm run build` — passed.
- `npm run test:seo` — passed (4 tests), including guest access for feed, explore, creators, login, register, and individual post routes, while private settings still redirect to login.
- `npx eslint` on every changed JavaScript file — passed.
- Sitemap/robots validation — passed; sitemap XML parses and contains 10 public indexable URLs, including feed, explore, and creators, with no private or invalid paths.
- Browser route-transition check — passed; `/about-us?track=1#section` canonicalized to `/about-us`, exactly one canonical remained, login switched robots to `noindex, nofollow`, and navigating back restored `index, follow`.
- Local preview logged 404s for Vercel Analytics and Speed Insights scripts; those platform-provided scripts are not served by Vite preview and did not affect SEO checks.

## Expected outcome

The implementation should create a clear entity relationship:

`Pranav Shilu` → `creator and developer` → `LookSphere` → `official project website`

This improves the probability that searches for `Pranav Shilu`, `LookSphere`, and related phrases associate the project and the person correctly. Ranking improvements will depend on crawlability, content quality, indexing, user engagement, and external authority over time.
