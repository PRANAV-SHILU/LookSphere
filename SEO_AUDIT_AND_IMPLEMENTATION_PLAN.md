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
- [x] Provide Open Graph and Twitter image alt text, actual dimensions for the stable 1376×768 social image, and keep the existing preview asset.
- [x] Use visible profile and project content, headings, internal links, and structured data; the site does not use a `meta keywords` tag.
- [x] Add a dedicated `Person` entity for Pranav Shilu and connect it to LookSphere.
- [x] Add `ProfilePage` structured data to the developer profile page.
- [x] Link to the developer page from About, Home, Footer, and related project content.

## File-level findings

### [frontend/index.html](frontend/index.html)

- [x] Homepage title, description, author, canonical, Open Graph, and JSON-LD are present.
- [x] Replace Twitter `property` attributes with `name` attributes.
- [x] Add complete Twitter card metadata.
- [x] Add `og:image:alt`.
- [x] Add actual `og:image:width` and `og:image:height` values for the stable preview image.
- [x] Keep homepage JSON-LD aligned with visible LookSphere and developer branding.
- [x] Add the canonical `Person` entity for Pranav Shilu.

### [frontend/src/hooks/useDocumentMetadata.js](frontend/src/hooks/useDocumentMetadata.js)

- [x] Page-level metadata is centralized in one hook.
- [x] Update `og:image` dynamically.
- [x] Update `og:type` dynamically.
- [x] Update Twitter card, title, description, URL, image, and image alt metadata.
- [x] Use a clean canonical URL based on the pathname.
- [x] Ensure only one canonical element exists.
- [x] Ensure route transitions do not restore stale metadata.
- [x] Keep `noindex` behavior explicit for private and error pages.

### Sitemap routes served by [frontend/api/seo.js](frontend/api/seo.js)

- [x] Remove `/posts`; the application defines `/posts/:id`, not `/posts`.
- [x] Remove `/settings`.
- [x] Remove `/my-inquiries`.
- [x] Include `/feed`, `/explore`, and `/creators`; these routes are guest-accessible and indexable.
- [x] Keep `/login` and `/register` out of the sitemap because they are intentionally `noindex`.
- [x] Add `/pranav-shilu` as a canonical sitemap URL.
- [x] Keep dynamic `/profile/:username` URLs out while profile pages are `noindex`; add them only if stable, useful, and indexable.
- [x] Generate paginated sitemap entries for individual public `/posts/:id` routes; `/posts` itself is not added.
- [x] Emit canonical URLs only and return HTTP 200 for sitemap routes when the post API is available; API failures return 503 rather than an incomplete sitemap.
- [x] Keep `robots.txt`'s sitemap URL pointed at the dynamically served `/sitemap.xml`.

### [frontend/public/robots.txt](frontend/public/robots.txt)

- [x] Keep the sitemap declaration.
- [x] Block crawling of `/admin/`.
- [x] Keep private account pages out of the sitemap; leave them crawlable so crawlers can read their `noindex` directives. Keep the more sensitive `/admin/` area crawl-blocked.
- [x] Use `noindex, nofollow` on private pages; robots.txt crawl restrictions are supplementary and are not used to deindex account pages.

### [frontend/vercel.json](frontend/vercel.json)

- [x] Route app pages through the SEO handler before serving the React SPA shell.
- [x] Include the built `dist/index.html` in the SEO function bundle.
- [x] Confirm Vercel's filesystem-first rewrite behavior serves built static assets (`/assets/*`, `/robots.txt`, `/og-image.jpg`, `/favicon.png`, and `/manifest.json`) directly; dynamic sitemap routes are intentionally handled by the SEO function.

### [frontend/src/routes/router.jsx](frontend/src/routes/router.jsx)

- [x] Public and authenticated routes are defined centrally.
- [x] Explicitly classify routes as public-indexable, public-noindex, or authenticated-noindex in shared SEO route definitions.
- [x] Split `/profile` (authenticated, noindex) from `/profile/:username` (guest-accessible, noindex); keep user profiles out of the sitemap.
- [x] Define unique metadata, canonical, and structured-data strategies for public routes, including dynamic profiles and posts.

### [frontend/src/loaders/authLoader.jsx](frontend/src/loaders/authLoader.jsx)

- [x] Authentication redirects are implemented.
- [x] Confirm that authenticated routes cannot accidentally appear in the sitemap.
- [x] Ensure authenticated pages render `noindex` metadata; protected routes redirect guests and private routes are excluded from sitemaps.
- [x] Use `noindex` on pages that can be reached but should not appear in search.

### [frontend/src/pages/Profile.jsx](frontend/src/pages/Profile.jsx)

- [x] Dynamic profile title and description are present.
- [x] Add `ProfilePage` JSON-LD for profiles, including public profiles.
- [x] Add a canonical URL based on the profile route.
- [x] Include profile metadata in the initial HTML while preserving the current `noindex` behavior.
- [x] Keep all user profiles `noindex`; do not include them in the sitemap.

### [frontend/src/pages/PostDetail.jsx](frontend/src/pages/PostDetail.jsx)

- [x] Dynamic post title, description, and `SocialMediaPosting` JSON-LD are present.
- [x] Make the structured-data URL match the canonical route exactly.
- [x] Validate required author and post data before emitting `SocialMediaPosting`; omit invalid optional dates and images.
- [x] Include post metadata in the initial HTML for share-preview crawlers.

### [frontend/src/modals/PostDetailModal.jsx](frontend/src/modals/PostDetailModal.jsx)

- [x] Avoid creating structured data that conflicts with the main post page; the modal does not emit JSON-LD.
- [x] Keep the canonical post URL on the main post page.
- [x] No modal-only JSON-LD is present.

### [frontend/src/components/about/AboutDeveloper.jsx](frontend/src/components/about/AboutDeveloper.jsx)

- [x] Visible Pranav Shilu branding and external profile links exist.
- [x] Link to a dedicated `/pranav-shilu` page.
- [x] Reuse the developer biography and professional focus from shared identity data.
- [x] Add the GitHub profile image with descriptive alt text.
- [x] Keep GitHub and LinkedIn identity details consistent.

### [frontend/src/utils/aboutData.js](frontend/src/utils/aboutData.js) and `developerIdentity.js`

- [x] Add structured personal-brand information:
  - [x] Full name
  - [x] Professional title
  - [x] Biography
  - [x] Profile image
- [x] GitHub URL
- [x] LinkedIn URL
- [x] LookSphere relationship
- [x] Reuse the same identity information in visible content and JSON-LD.

## Personal-branding implementation plan

### Create a dedicated developer page

Create:

`/pranav-shilu`

Recommended title (the page appends the site name to its document title):

`Pranav Shilu - Full-Stack Developer and Creator · LookSphere`

Recommended page content:

- [x] H1: `Pranav Shilu`
- [x] Professional title: `Full-Stack Developer and Creator of LookSphere`
- [x] Biography written in natural language.
- [x] Explanation of how and why LookSphere was built.
- [x] Technologies used in LookSphere.
- [x] Project origin and roadmap links.
- [x] GitHub and LinkedIn links.
- [x] Link to LookSphere.
- [x] Professional profile image with descriptive alt text.
- [x] Contact call to action.
- [x] `Person` JSON-LD.
- [x] `ProfilePage` JSON-LD.
- [x] Canonical URL.
- [x] Open Graph and Twitter metadata.

### Maintain entity consistency

Use the same identity wording across all profiles:

> Pranav Shilu — Full-Stack Developer and Creator of LookSphere

Add links between:

- [x] GitHub profile
- [x] LinkedIn profile
- [x] Resume or portfolio — Not available at this time.
- [x] GitHub LookSphere README
- [x] Add on-site technical articles that link to the canonical developer page.
- [x] Other professional profiles — None supplied.
- [x] The LookSphere developer page

## Content strategy

Create useful, indexable pages instead of repeating keywords:

- [x] How Pranav Shilu built LookSphere (`from-secureauth-to-looksphere`)
- [x] LookSphere MERN stack architecture (`looksphere-mern-architecture`)
- [ ] LookSphere features and roadmap
- [ ] LookSphere security and privacy
- [ ] LookSphere release notes
- [x] Route-specific SEO for a React application (`route-specific-seo-for-react`)
- [ ] Pranav Shilu developer portfolio

Every public content page should have:

- [x] One descriptive H1.
- [x] A unique title.
- [x] A unique meta description.
- [x] A clean canonical URL.
- [x] Useful visible text.
- [x] Internal links.
- [x] Appropriate structured data.
- [x] Descriptive image alt text.
- [x] A clear next action for visitors.

Three on-site article pages are implemented at `/articles` and `/articles/:id`; each links to `/pranav-shilu`. The remaining topics are ideas for future pages. These routes will become publicly available after deployment.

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

- [x] Create `/pranav-shilu`.
- [x] Add visible professional biography.
- [x] Add `Person` and `ProfilePage` JSON-LD.
- [x] Add social links and a professional profile image with descriptive alt text.
- [x] Link to the page from Home, About, Footer, and relevant project content.

### Phase 3 — Crawlability without changing frameworks

- [x] Keep the existing React/Vite stack; no framework migration.
- [x] Add a Vercel request-time SEO handler that injects route-specific HTML metadata and a crawlable content shell.
- [x] Configure `VITE_API_URL` as a Vercel function runtime environment variable for profile and post metadata. User confirmed the API URL is already configured for the live deployment.
- [ ] Verify direct responses for public pages, profiles, and posts on the deployed Vercel site. **Attempted 2026-12-11:** all tested URLs returned HTTP 200 but served the generic SPA shell with the homepage title and canonical, so the deployed SEO handler is not currently active. The SEO function endpoint also returned the generic shell. This is not a successful verification.

> **Deployment verification pending:** The user confirmed these workspace changes have not been deployed. The live site therefore still serves the previous generic SPA shell. Deploy the current `frontend/vercel.json` and `frontend/api/seo.js` changes, then repeat the direct-response checks above.

### Phase 4 — Authority and distribution

- [x] Keep name, role, project name, and URLs consistent in the repository's developer identity, SEO data, and project READMEs.
- [x] Improve the LookSphere GitHub README with canonical developer identity links and valid route descriptions.
- [x] Create three technical article pages linking to the canonical developer page. `/articles` lists the article objects and `/articles/:id` renders each with route-specific metadata and a developer-page link; live publication follows deployment.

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
- [x] Keep developer identity and canonical URLs consistent in shared metadata and project READMEs.

### HTML and metadata

- [x] Inspect initial server HTML for every public route template.
- [x] Confirm each public route template has exactly one canonical.
- [x] Confirm each indexable page has a unique title.
- [x] Confirm each public route template has a useful description.
- [x] Confirm Open Graph title, description, URL, and image are correct.
- [x] Confirm Twitter card metadata uses `name` attributes.
- [x] Confirm private pages use `noindex` after React mounts.

### Structured data

- [x] Validate homepage `Person` JSON-LD and stable image dimensions.
- [x] Validate developer `Person` and `ProfilePage` JSON-LD.
- [x] Validate profile JSON-LD while keeping profile routes `noindex`.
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
- [x] Confirm the developer profile image has descriptive alt text and correct 256x256 social image dimensions.
- [x] Confirm the developer page has a semantic heading hierarchy.
- [x] Confirm developer biography, technologies, and project links are present in the DOM.
- [ ] Confirm mobile layout and Core Web Vitals remain healthy.

### Phase 1 verification record

- `npm run build` — passed.
- `npm run test:seo` — passed (23 tests on 2026-12-11), including route metadata, public SEO HTML, guest-access policy, canonical URLs, and structured data.
- `npx eslint` on every changed JavaScript file — passed.
- Sitemap/robots validation — passed; sitemap XML parses and contains 10 public indexable URLs, including feed, explore, and creators, with no private or invalid paths.
- Browser route-transition check — passed; `/about-us?track=1#section` canonicalized to `/about-us`, exactly one canonical remained, login switched robots to `noindex, nofollow`, and navigating back restored `index, follow`.
- Local preview logged 404s for Vercel Analytics and Speed Insights scripts; those platform-provided scripts are not served by Vite preview and did not affect SEO checks.

### Technical article and initial HTML verification

- `npm run test:seo` — passed (25 tests); covers all static public routes, all three technical articles, and representative dynamic profile/post responses.
- `npm run build` — passed with the article collection and detail chunks.
- Built SEO handler output — verified one canonical per checked route, unique static public titles/descriptions, and matching Open Graph title, description, URL, and image.
- Direct live HTML verification remains pending until these changes are deployed.

## Expected outcome

The implementation should create a clear entity relationship:

`Pranav Shilu` → `creator and developer` → `LookSphere` → `official project website`

This improves the probability that searches for `Pranav Shilu`, `LookSphere`, and related phrases associate the project and the person correctly. Ranking improvements will depend on crawlability, content quality, indexing, user engagement, and external authority over time.
