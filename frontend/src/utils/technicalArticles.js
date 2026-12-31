export const TECHNICAL_ARTICLES = Object.freeze([
  {
    id: "looksphere-release-notes-2026",
    title: "LookSphere Platform Updates: October–December 2026",
    description:
      "A dated recap of completed LookSphere milestones covering post interactions, security upkeep, network resilience, upload controls, and SEO tooling.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 4,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "Changelog",
      "Upload Manager",
      "Network Resilience",
    ],
    intro:
      "This recap summarizes completed entries from LookSphere's published What's New timeline between October and December 2026. Original milestone dates are preserved carefully, keeping shipped engineering work strictly separate from future proposals on the LookSphere roadmap.",
    sections: [
      {
        heading: "October: post sharing and maintenance",
        paragraphs: [
          "The October 22 milestone introduced Sparks, Reshares, private Archives, interaction lists, cross-tab state synchronization, and direct sharing links for profiles and posts.",
          "The October 24 entry documents urgent backend runtime and dependency maintenance, including updates related to Brotli decompression and TLS certificate validation. Visit the What's New timeline for the complete advisory details.",
        ],
      },
      {
        heading: "November: resilience during interruptions",
        paragraphs: [
          "The November 1 update focused on upload optimization and honest recovery when connectivity or backend services drop. Changes included browser-side image compression, instant offline/online status alerts, cached profile fallback, sanitized error messages, and one-tap retry controls across content pages.",
          "These improvements make failure states understandable and recoverable rather than pretending outages never happen.",
        ],
      },
      {
        heading: "December: upload control and recovery",
        paragraphs: [
          "The December 1 update added a concurrent upload manager with separate draggable status cards, retry and remove actions for failed uploads, and a browser confirmation dialog before refreshing or closing while uploads remain active or retryable.",
          "For full milestone context and planned work, explore the LookSphere roadmap and What's New timeline maintained by Pranav Shilu.",
        ],
      },
      {
        heading: "Profile image management and camera capture",
        paragraphs: [
          "Edit Profile gained direct device camera capture supporting both desktop webcams and mobile browsers, alongside gallery selection, client-side compression before upload (max 1080×1080, quality 0.90), and remove/restore preview actions with clear visual feedback.",
          "Account security shortcuts for changing email and password also live cleanly within the profile editing workflow.",
        ],
      },
      {
        heading: "Technical articles and SEO infrastructure",
        paragraphs: [
          "LookSphere added a dedicated technical article collection with list and detail routes, route-specific metadata, TechArticle and CollectionPage JSON-LD, a Vercel request-time SEO handler, sitemap index generation, robots.txt configuration, and structured code/table rendering.",
          "Each article now includes topic-cluster internal links, previous/next navigation, author sameAs links, and SEO tags covering LookSphere and Pranav Shilu.",
        ],
      },
      {
        heading: "Backend hardening and media optimization",
        paragraphs: [
          "Backend updates organize interaction and post controllers around Express 5 and Mongoose 9, remove unused nodemailer dependencies, and integrate Cloudinary upload and transformation helpers to trim loading overhead and video/image bandwidth.",
        ],
      },
      {
        heading: "Shared components, content, and UX consistency",
        paragraphs: [
          "Shared UI modules consolidated into reusable components including DataErrorState and ImageModal, while static page data unified FAQ, legal, and What's New content in one maintainable module. Scroll-to-top navigation, responsive layouts, and consistent dark/light theme spacing rounded out the platform polish.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "LookSphere Features and Roadmap",
        href: "/articles/looksphere-features-and-roadmap",
      },
      {
        label: "Core Principles Pillar",
        href: "/articles/changelog-content-strategy-core-principles",
      },
      { label: "Full What's New timeline", href: "/whats-new" },
      { label: "LookSphere roadmap", href: "/roadmap" },
    ],
    sourceDocs: [
      {
        label: "Roadmap — Completed Milestones",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/Roadmap.md#-completed--achieved-milestones",
      },
    ],
  },
  {
    id: "looksphere-mern-architecture",
    title: "LookSphere Architecture: React, Express, and MongoDB",
    description:
      "Inside LookSphere's full-stack architecture: React 19 routes/loaders, modular Express 5 API routes, 4 Mongoose 9 models, and Cloudinary media storage.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "MERN Stack",
      "Express API",
      "MongoDB",
    ],
    intro:
      "A clear architecture matters more than a flashy diagram. LookSphere runs a decoupled MERN stack—pairing a React 19 and Vite frontend with an Express 5 REST API and MongoDB data persisted through Mongoose 9—with explicit boundaries so each layer owns one well-defined job.",
    sections: [
      {
        heading: "Layer responsibilities across client, API, and database",
        tables: [
          {
            caption: "LookSphere System Boundaries",
            headers: ["Layer", "Key Modules / Packages", "Primary Responsibility"],
            rows: [
              ["Client Shell", "React 19, Vite 7, React Router 7, Tailwind CSS 4", "Renders lazy and static core pages, theme state, skeletons, and ErrorBoundary"],
              ["Route Data Layer", "loaders/ and actions/ in router.jsx", "Colocates data fetching and form mutations with route definitions"],
              ["Edge SEO Layer", "frontend/api/seo.js + vercel.json", "Serves crawlable metadata, JSON-LD, and XML sitemaps before hydration"],
              ["REST API", "Express 5, compression, cors, express-validator", "Mediates auth, input validation, error sanitization, and response compression"],
              ["Persistence", "MongoDB + Mongoose 9", "Stores documents, indexes, and relational references cleanly"],
              ["Media Storage", "Multer + Cloudinary SDK", "Accepts multipart uploads and serves optimized CDN images and videos"],
            ],
          },
        ],
      },
      {
        heading: "Backend modules grounded in the repository",
        paragraphs: [
          "Separating routes from models keeps backend changes predictable as LookSphere grows. Requests flow through modular Express route modules backed by four Mongoose models.",
        ],
        lists: [
          {
            title: "Core Express route modules (Backend/src/routes)",
            items: [
              "auth.routes.js — registration, login, and authentication endpoints.",
              "user.routes.js — profiles, creator discovery, and account settings.",
              "post.routes.js — media post feeds, details, uploads, and sitemap feed endpoints.",
              "interaction.route.js — Sparks, Reshares, Archives, and engagement lists.",
              "contact.route.js — categorized support inquiries and user ticket tracking.",
            ],
          },
          {
            title: "Four Mongoose models (Backend/src/models)",
            items: [
              "users.model.js — account credentials (hashed) and profile metadata.",
              "posts.model.js — media URLs, captions, alt text, and author references.",
              "interaction.model.js — Spark, Reshare, and Archive relationships.",
              "contact.model.js — support categories, attachments, and inquiry responses.",
            ],
          },
        ],
      },
      {
        heading: "Performance choices inside the frontend router",
        paragraphs: [
          "Inside router.jsx, LookSphere balances initial bundle size with perceived stability: secondary pages (Home, Settings, Edit Profile, Technical Articles) load lazily via React.lazy and Suspense, while high-frequency core discovery views (Creators, Feed, Explore, My Inquiries) import statically to avoid layout shifts or missing headers during hard refreshes.",
          "Combined with HTTP compression and explicit API boundaries, these pragmatic choices let Pranav Shilu maintain LookSphere cleanly without introducing unnecessary microservice complexity.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Route-Specific SEO for React & Vite",
        href: "/articles/route-specific-seo-for-react",
      },
      {
        label: "Security and Privacy Trade-Offs",
        href: "/articles/looksphere-security-and-privacy",
      },
      { label: "About LookSphere", href: "/about-us" },
    ],
    sourceDocs: [
      {
        label: "Backend Architecture Decisions",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/Backend/Readme.md#-architecture--key-design-decisions",
      },
      {
        label: "Database Schema Design (4 Models)",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/Backend/Readme.md#-database-schema-design",
      },
      {
        label: "REST API Documentation",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/Backend/APIs.md#looksphere--api-documentation",
      },
      {
        label: "Project File Tree",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/File_Tree.md#file-tree-looksphere",
      },
    ],
  },
  {
    id: "from-secureauth-to-looksphere",
    title: "From SecureAuth to LookSphere: Growing a Learning Project",
    description:
      "How Pranav Shilu evolved SecureAuth—a React and JSON-server learning app—into LookSphere, a full-stack social platform built with React, Express, and MongoDB.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "SecureAuth",
      "React Learning Project",
      "Full-Stack Evolution",
    ],
    intro:
      "Real-world engineering growth rarely starts with a huge architecture diagram. Pranav Shilu first built SecureAuth as a standalone React authentication app backed by JSON-server to learn React fundamentals—and later upgraded that foundation into LookSphere after learning Node.js, Express, MongoDB, and Mongoose.",
    sections: [
      {
        heading: "Comparing the two stages side by side",
        tables: [
          {
            caption: "Evolution from SecureAuth to LookSphere",
            headers: ["Dimension", "Stage 1: SecureAuth", "Stage 2: LookSphere"],
            rows: [
              ["Primary Goal", "Practice React fundamentals and auth forms", "Apply end-to-end full-stack engineering in a daily-use app"],
              ["Frontend", "React standalone client", "React 19, Vite 7, React Router 7, Tailwind CSS 4"],
              ["Backend API", "JSON-server mock API hosted on Render", "Custom Node.js & Express 5 REST API"],
              ["Persistence", "Flat JSON file storage", "MongoDB database with 4 Mongoose 9 models"],
              ["Security", "Basic practice auth flow", "bcrypt (12 rounds), JWT bearer auth, dual-layer validation"],
              ["Product Scope", "Sign-up and login screens", "Media feeds, Sparks, Reshares, Archives, uploads, support desk, SEO"],
            ],
          },
        ],
      },
      {
        heading: "Why upgrading beat starting over from scratch",
        paragraphs: [
          "Turning a familiar learning app into a social platform created immediate feedback loops. Every new concept—file uploads through Multer and Cloudinary, cross-tab state synchronization, offline error resilience, and request-time SEO on Vercel—solved a concrete problem inside an app people actually click through.",
          "As Pranav Shilu likes to summarize it on the About page: building something used every day is one of the best ways to turn abstract documentation into lasting engineering judgment.",
        ],
      },
      {
        heading: "Connected features reinforce full-stack skills",
        paragraphs: [
          "On LookSphere, features connect across every layer: a post belongs to a creator, creator discovery leads to profile media tabs, interactions sync across views without reloads, and Contact Us tickets connect directly to My Inquiries for tracking responses. Growing SecureAuth into that connected system turned a beginner exercise into a portfolio centerpiece.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Building LookSphere (Full-Stack)",
        href: "/articles/pranav-shilu-developer-portfolio",
      },
      {
        label: "LookSphere Architecture (MERN)",
        href: "/articles/looksphere-mern-architecture",
      },
      { label: "About LookSphere", href: "/about-us" },
      { label: "LookSphere roadmap", href: "/roadmap" },
    ],
    sourceDocs: [
      {
        label: "Readme — The Journey",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/Readme.md#-the-journey",
      },
    ],
  },
  {
    id: "pranav-shilu-developer-portfolio",
    title: "Building LookSphere: Full-Stack Engineering by Pranav Shilu",
    description:
      "How LookSphere showcases Pranav Shilu's full-stack engineering across React 19, Vite, Express 5, MongoDB, media pipelines, security, and SEO.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "Full-Stack Engineering",
      "Full-Stack Developer",
      "MERN Stack",
    ],
    intro:
      "The strongest engineering projects demonstrate real trade-offs inside a working product rather than isolated tutorial demos. Built by Pranav Shilu as the full-stack evolution of SecureAuth, LookSphere exercises frontend state, backend APIs, media processing, security, resilience, and search discoverability together.",
    sections: [
      {
        heading: "Engineering evidence across every layer",
        tables: [
          {
            caption: "LookSphere Full-Stack Capabilities Built by Pranav Shilu",
            headers: ["Layer", "Technologies Used", "Concrete Engineering Work"],
            rows: [
              ["Frontend UI", "React 19, Vite 7, Tailwind CSS 4, Lucide", "Responsive dark-first UI with light theme support, lazy routes, error boundaries, camera capture, glass cards"],
              ["Routing & Forms", "React Router 7, React Hook Form, Yup", "Route loaders/actions, dual-layer validation, self-service account workflows"],
              ["Backend API", "Node.js, Express 5, CORS, Compression", "Modular route files, express-validator checks, Brotli/GZIP payload compression"],
              ["Database", "MongoDB, Mongoose 9", "4 structured models (users, posts, interactions, contacts) with query indexing"],
              ["Media & Resilience", "Cloudinary, Multer, localStorage cache", "Browser-side image compression, multi-post upload manager, offline fast-fail alerts"],
              ["SEO & Testing", "Vercel Serverless, JSON-LD, Node tests", "Request-time metadata injection, XML sitemaps, automated SEO tests"],
            ],
          },
        ],
      },
      {
        heading: "From focused exercise to end-to-end product thinking",
        paragraphs: [
          "SecureAuth gave Pranav Shilu hands-on React practice with forms, routing, and JSON-server requests. Upgrading it into LookSphere introduced realistic engineering challenges: keeping interaction counts synchronized across profile tabs, recovering gracefully when uploads drop mid-flight, preventing stale HTML metadata on client-routed pages, and documenting security trade-offs honestly instead of exaggerating them.",
        ],
      },
      {
        heading: "Explore the code and documentation",
        paragraphs: [
          "The About LookSphere page covers Pranav Shilu's developer profile, social links (GitHub and LinkedIn), and project story. The public repository and this 15-article engineering collection document both shipped implementation details and forward-looking strategy transparently.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "From SecureAuth to LookSphere",
        href: "/articles/from-secureauth-to-looksphere",
      },
      {
        label: "LookSphere Architecture (MERN)",
        href: "/articles/looksphere-mern-architecture",
      },
      { label: "About LookSphere", href: "/about-us" },
    ],
    sourceDocs: [
      {
        label: "Readme — Overview",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/Readme.md#-overview",
      },
    ],
  },
  {
    id: "looksphere-security-and-privacy",
    title: "Security and Privacy Trade-Offs Inside LookSphere",
    description:
      "A candid breakdown of LookSphere's password hashing, JWT localStorage trade-offs, validation, runtime upkeep, and third-party hosting providers.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "Web Security",
      "Privacy",
      "JWT Authentication",
    ],
    intro:
      "Security and privacy require honest engineering trade-offs, never marketing guarantees. Rather than hiding limitations behind vague slogans, this guide documents the exact protections LookSphere implements today, the trade-offs of browser-stored tokens, and the third-party services involved in operating Pranav Shilu's portfolio application.",
    sections: [
      {
        heading: "Current security controls and trade-offs",
        tables: [
          {
            caption: "LookSphere Security & Data-Handling Matrix",
            headers: ["Control / Area", "Current Implementation", "Trade-Off or Limitation"],
            rows: [
              ["Passwords", "Hashed via bcrypt (12 salt rounds), never stored in plain text", "Users should still choose unique passwords"],
              ["Session Auth", "Stateless JWT sent via Authorization: Bearer header, stored in localStorage", "No cookies needed, but XSS scripts can read localStorage if injected"],
              ["Input Validation", "Yup schemas on frontend + express-validator on backend", "Requires keeping both layers synchronized during schema changes"],
              ["API Security", "CORS controls, sanitized database driver errors, Node >=22.23.4 enforcement", "Not an audited commercial security certification"],
              ["Cookies & Tracking", "Zero session, tracking, or advertising cookies", "Lightweight Vercel Analytics & Speed Insights still process basic telemetry"],
              ["Location Privacy", "LookSphere does not request GPS access, store, or track your location", "Standard hosting providers still receive normal request metadata"],
              ["Account Recovery", "Self-service email and password change while signed in", "Password recovery, Google sign-in, and 2FA remain planned on roadmap"],
            ],
          },
        ],
      },
      {
        heading: "External hosting and media infrastructure",
        paragraphs: [
          "LookSphere relies on established external services to run as an educational full-stack demonstration: Cloudinary hosts uploaded images and videos, Vercel serves the React frontend and SEO serverless handler, Render hosts the Express API, Google Fonts provides the Inter typeface, and Vercel Analytics plus Speed Insights measure performance.",
          "Each provider operates under its own terms and privacy practices. Because LookSphere is a personal portfolio project rather than a commercial platform, hosted environments or sample data may occasionally reset or go offline for maintenance.",
        ],
      },
      {
        heading: "Ongoing maintenance mindset",
        paragraphs: [
          "Dependency hygiene matters just as much as initial design. LookSphere's October 24 security advisory documents runtime enforcement (Node.js >=22.23.4) and dependency updates covering Brotli decompression and TLS certificate validation—reflecting active upkeep rather than treating security as a one-time checkbox.",
          "This article is informational, not legal advice or a security certification. Always consult LookSphere's Privacy Policy and Terms and Conditions for the latest documented practices.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "LookSphere Platform Updates (Oct–Dec 2026)",
        href: "/articles/looksphere-release-notes-2026",
      },
      {
        label: "LookSphere Features and Roadmap",
        href: "/articles/looksphere-features-and-roadmap",
      },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms-and-conditions" },
    ],
    sourceDocs: [
      {
        label: "Security Policy — Best Practices",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/SECURITY.md#security-best-practices-we-follow",
      },
      {
        label: "Backend Security Measures",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/Backend/Readme.md#-security-measures",
      },
      {
        label: "Resolved Issues — Cross-Origin JWT Auth",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/Resolved_Issues.md#31-cross-origin-jwt-authentication-via-authorization-header",
      },
    ],
  },
  {
    id: "looksphere-features-and-roadmap",
    title: "LookSphere Features and Roadmap: Shipped Work vs. Next",
    description:
      "A transparent comparison of LookSphere's shipped social, media, and account features alongside planned roadmap work by developer Pranav Shilu.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "Product Roadmap",
      "Social Platform Features",
      "Full-Stack Development",
    ],
    intro:
      "Growing web platforms stay trustworthy when visitors can tell instantly what works today versus what is still only planned. This breakdown maps LookSphere's live capabilities side by side against the roadmap items Pranav Shilu has queued for future exploration.",
    sections: [
      {
        heading: "Shipped features versus roadmap proposals",
        tables: [
          {
            caption: "LookSphere Capability Status Overview",
            headers: ["Area", "Shipped Today", "Planned on Roadmap"],
            rows: [
              [
                "Post Interactions",
                "Sparks, Reshares, private Archives, interaction lists modal, cross-tab profile sync",
                "Comments, unique-view analytics",
              ],
              [
                "Discovery & Sharing",
                "Feed, Explore, Creators search, dedicated /posts/:id pages, link copying, alt text",
                "Following graph, short-video discovery",
              ],
              [
                "Media & Uploads",
                "Multi-post upload manager, draggable status cards, retry/remove controls, camera capture, browser compression",
                "Expanded multimedia tooling and richer previews",
              ],
              [
                "Account & Security",
                "bcrypt hashing (12 rounds), JWT bearer auth, self-service change email & password",
                "Password recovery, Google sign-in, two-step verification",
              ],
              [
                "Support & Communication",
                "Categorized Contact Us inquiries with attachments and My Inquiries tracking",
                "Real-time messaging, notification system",
              ],
              [
                "SEO & Docs",
                "Request-time Vercel SEO handler, XML sitemaps, 15 technical articles",
                "Per-article visual assets and extended update schema fields",
              ],
            ],
          },
        ],
      },
      {
        heading: "Building in connected, verifiable increments",
        paragraphs: [
          "Every shipped feature on LookSphere builds on the layer beneath it. Authentication powers profiles and private Archives, creator discovery connects to shareable post pages, resilient offline alerts support the multi-post upload manager, and categorized inquiries let users report issues directly inside the app.",
          "Treating roadmap ideas strictly as proposals—not promises or already-shipped features—gives reviewers, users, and Pranav Shilu an honest blueprint for what comes next. Each future item still requires design, implementation, and testing before moving onto the What's New timeline.",
        ],
      },
      {
        heading: "Where to verify current status",
        lists: [
          {
            title: "Authoritative public references",
            items: [
              "What's New — dated record of features, performance gains, and security maintenance already shipped.",
              "LookSphere roadmap — directional view of proposed security, social, and analytics capabilities.",
              "About LookSphere — creator background, stack overview, and links to source code.",
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "LookSphere Architecture (MERN)",
        href: "/articles/looksphere-mern-architecture",
      },
      {
        label: "Interactive Product Updates",
        href: "/articles/interactive-product-updates-advanced-ideas",
      },
      { label: "LookSphere roadmap", href: "/roadmap" },
      { label: "What's New timeline", href: "/whats-new" },
    ],
    sourceDocs: [
      {
        label: "Roadmap — Completed Milestones",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/Roadmap.md#-completed--achieved-milestones",
      },
      {
        label: "Roadmap — Upcoming Pipeline",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/Roadmap.md#-upcoming-feature-pipeline",
      },
      {
        label: "Readme — Key Features",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/Readme.md#-key-features",
      },
    ],
  },
  {
    id: "changelog-content-strategy-core-principles",
    title: "Release Notes Strategy: Five Core Principles on LookSphere",
    description:
      "Learn the five core principles guiding LookSphere's product update strategy by Pranav Shilu: user clarity, timelines, scannability, actions, and transparency.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 4,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "Content Strategy",
      "Product Updates",
      "Technical Writing",
    ],
    intro:
      "Effective product updates do more than summarize code commits—they help real people understand what improved, why it matters, and what to try next. Created by Pranav Shilu for LookSphere, this pillar guide outlines the five core principles behind our What's New communication framework, linking outward to dedicated deep dives on schema, writing, cadence, metrics, SEO, accessibility, and future interactivity.",
    sections: [
      {
        heading: "1. User-Centric Communication",
        paragraphs: [
          "Focus every update on what users can actually accomplish instead of dumping internal implementation jargon. Rather than announcing a refactored controller function or state hook, describe the outcome: faster photo uploads, clearer offline warnings, or one-tap retry controls when a connection drops.",
          "Technical depth belongs in engineering write-ups across the technical article collection, while the What's New timeline translates engineering effort into everyday value for users, reviewers, and fellow developers exploring Pranav Shilu's full-stack work.",
        ],
      },
      {
        heading: "2. Chronological Clarity",
        paragraphs: [
          "A trustworthy timeline removes ambiguity about what shipped and when. Pairing clear calendar dates with optional version identifiers lets visitors trace how LookSphere evolves across major milestones, urgent security maintenance, and smaller refinements without guessing.",
          "Consistent chronology also signals active maintenance to search engines and returning users. Anyone inspecting LookSphere's What's New page can step cleanly backward from the newest milestone through earlier interaction and resilience work.",
        ],
      },
      {
        heading: "3. Scannable Structure",
        paragraphs: [
          "Readers skim changelogs before deciding what deserves a closer look. Repeating the same visual structure—date badge, milestone heading, category tag, affected page label, concise title, and short explanation—helps people locate relevant changes in seconds on both desktop and phone screens.",
          "Predictable structure supports inclusivity and discoverability at the same time: screen readers, search crawlers, and busy human readers all benefit from uniform hierarchy across every entry.",
        ],
      },
      {
        heading: "4. Actionable Information",
        paragraphs: [
          "An announcement delivers more value when it connects directly to the next step. Linking straight to updated destinations—such as Feed, Explore, Edit Profile, the LookSphere roadmap, or documentation—turns passive reading into hands-on discovery.",
          "Clear guidance removes hesitation too. Whether pointing users to camera capture for profile photos or reminding them to verify their profile before retrying an interrupted upload, concrete next steps keep every entry practical.",
        ],
      },
      {
        heading: "5. Transparency",
        paragraphs: [
          "Long-term credibility comes from stating limitations plainly alongside improvements. On LookSphere, that means explaining browser storage trade-offs, temporary downtime possibilities, known constraints, and the difference between completed features and ideas still sitting on the roadmap.",
          "Honest communication prevents hype from overshadowing real engineering. Acknowledging what an update solves—and what remains unfinished—reflects the practical mindset Pranav Shilu brings to LookSphere.",
        ],
      },
      {
        heading: "Summary of the five core principles",
        tables: [
          {
            caption: "Core Principles Quick Reference",
            headers: ["Principle", "Primary Focus", "Practical Outcome"],
            rows: [
              [
                "User-Centric Communication",
                "Explain what users can do, not internal code",
                "Immediate understanding for technical and non-technical readers",
              ],
              [
                "Chronological Clarity",
                "Clear dates and optional version labels",
                "Predictable history and trustworthy maintenance timeline",
              ],
              [
                "Scannable Structure",
                "Consistent headers, badges, and card rhythm",
                "Fast reading on mobile and desktop viewports",
              ],
              [
                "Actionable Information",
                "Direct links to affected features and docs",
                "Higher feature discovery and smoother onboarding",
              ],
              [
                "Transparency",
                "Honest limitations and known issues",
                "Stronger user trust and clear shipped-vs-planned boundaries",
              ],
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Structured Update Schema",
        href: "/articles/looksphere-update-entry-schema",
      },
      {
        label: "Writing Guidelines & Tag Taxonomy",
        href: "/articles/product-update-writing-guidelines",
      },
      { label: "What's New timeline", href: "/whats-new" },
      { label: "LookSphere roadmap", href: "/roadmap" },
    ],
  },
  {
    id: "looksphere-update-entry-schema",
    title: "Structured Update Schema: JSON Framework for LookSphere",
    description:
      "Explore the JavaScript entry schema for LookSphere's What's New page by Pranav Shilu, including core fields, optional diff metadata, and live schema status.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 3,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "Data Schema",
      "Changelog Structure",
      "JavaScript",
    ],
    intro:
      "Consistent changelogs start with a predictable data shape. Designed by Pranav Shilu as part of LookSphere's product update strategy, this JavaScript object schema keeps every milestone straightforward to author, validate, render in React, and index accurately for search engines.",
    sections: [
      {
        heading: "Standard entry structure",
        paragraphs: [
          "Each object represents one dated milestone containing top-level context plus an ordered array of individual update cards. Keeping required metadata small while marking media and bugfix comparisons optional keeps authoring lightweight for routine changes and expressive when deeper explanation helps.",
        ],
        codeBlocks: [
          {
            label: "Proposed Update Entry Schema",
            language: "javascript",
            code: `{
  id: "unique-update-id",
  date: "DD Month YYYY",
  version: "v1.2.3", // Optional version number
  title: "Catchy, descriptive title",
  description: "Brief overview of the milestone",
  updates: [
    {
      tag: "Feature|Enhancement|Bugfix|Performance|Critical|Information|Legal",
      page: "Affected page/area",
      title: "Specific update title",
      description: "Detailed description of what changed",
      link: "/relevant-page", // Optional
      media: "image-url", // Optional
      before: "Old behavior", // For bugfixes
      after: "New behavior" // For bugfixes
    }
  ]
}`,
          },
        ],
      },
      {
        heading: "Field-by-field breakdown",
        tables: [
          {
            caption: "Entry & Update Field Reference",
            headers: ["Field", "Scope", "Status in LookSphere", "Purpose"],
            rows: [
              ["id", "Entry", "Live", "Unique, URL-safe key for timeline rendering and React keys"],
              ["date", "Entry", "Live", "Human-readable milestone date in DD Month YYYY format"],
              ["version", "Entry", "Strategy / Optional", "Optional semantic version tag such as v1.2.3"],
              ["isCritical", "Entry", "Live", "Triggers rose/red security advisory styling on What's New"],
              ["title & description", "Entry", "Live", "Milestone headline and brief scope overview"],
              ["tag", "Update", "Live", "Category badge driving icon, color, and priority"],
              ["page", "Update", "Live", "Exact route or product area affected"],
              ["link", "Update", "Live (Optional)", "Internal CTA path rendered as Explore Feature"],
              ["scrollToFooter", "Update", "Live (Optional)", "Scrolls smoothly to the footer for policy/footer updates"],
              ["media", "Update", "Strategy / Optional", "Screenshot or visual preview URL for richer cards"],
              ["before & after", "Update", "Strategy / Optional", "Side-by-side previous and fixed behavior for bugfixes"],
            ],
          },
        ],
      },
      {
        heading: "Why separating live fields from proposed fields matters",
        paragraphs: [
          "Transparency prevents drift between documentation and production code. Today, LookSphere's What's New component reads static entries from frontend data using id, date, isCritical, title, description, and updates items carrying tag, page, title, description, link, and scrollToFooter.",
          "Because version, media, before, and after are explicitly marked optional, Pranav Shilu can adopt them incrementally—without rewriting historical entries or breaking existing React components.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Core Principles Pillar",
        href: "/articles/changelog-content-strategy-core-principles",
      },
      {
        label: "Writing Guidelines & Tag Taxonomy",
        href: "/articles/product-update-writing-guidelines",
      },
      { label: "What's New timeline", href: "/whats-new" },
    ],
  },
  {
    id: "product-update-writing-guidelines",
    title: "Writing Guidelines: Titles, Tag Taxonomy, and Page Labels",
    description:
      "Clear writing rules for LookSphere updates by Pranav Shilu: 50–70 character titles, 2–3 sentence summaries, seven tag categories, and consistent page labels.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 3,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "Content Guidelines",
      "Tag Taxonomy",
      "UX Writing",
    ],
    intro:
      "Even strong UI components feel messy when headlines drift, summaries run long, or category labels change meaning every month. These guidelines codify the writing standards behind LookSphere's What's New entries so every update authored by Pranav Shilu stays sharp, consistent, and easy to scan.",
    sections: [
      {
        heading: "Title guidelines: 50–70 characters, benefit-focused",
        paragraphs: [
          "Target 50 to 70 characters for headline length. That window provides room for meaningful feature keywords and crisp context while staying readable in search snippets, social cards, and narrow mobile headers. Always favor action-oriented, benefit-focused wording over vague commit descriptions.",
        ],
        tables: [
          {
            caption: "Title Comparison Examples",
            headers: ["Avoid (Implementation-Focused)", "Prefer (Benefit-Focused)"],
            rows: [
              [
                "Added spark functionality to posts",
                "Spark Posts & Cross-Tab Synchronization",
              ],
              [
                "Profile image upload improvements",
                "Camera Capture for Profile Photos",
              ],
            ],
          },
        ],
      },
      {
        heading: "Description guidelines: three-sentence structure",
        paragraphs: [
          "Cap individual update descriptions at two to three concise sentences so readers never hit a wall of text.",
        ],
        lists: [
          {
            ordered: true,
            title: "Three-part description formula",
            items: [
              "Opening: Start immediately with the user benefit so readers know why the change matters.",
              "Middle: Explain clearly what changed inside the product.",
              "Closing: Mention practical impact, constraints, or the next step to try.",
            ],
          },
        ],
      },
      {
        heading: "Standardized seven-tag taxonomy",
        paragraphs: [
          "Every update card carries one of seven categories implemented consistently across LookSphere's What's New page, pairing a Lucide icon with a distinct color accent and priority tier.",
        ],
        tables: [
          {
            caption: "Update Tag Categories",
            headers: ["Tag", "Use Case", "Icon", "Color", "Priority"],
            rows: [
              ["Critical", "Security vulnerabilities, breaking changes", "ShieldAlert", "Rose / Red", "Highest"],
              ["Feature", "New functionality", "Star", "Yellow", "High"],
              ["Enhancement", "Improvements to existing features", "Sparkles", "Green", "Medium"],
              ["Bugfix", "Issue resolutions", "Wrench", "Red", "Medium"],
              ["Performance", "Speed and optimization improvements", "Zap", "Blue", "Medium"],
              ["Information", "Announcements, deprecations", "BookOpen", "Cyan", "Low"],
              ["Legal", "Policy updates", "Scale", "Purple", "Low"],
            ],
          },
        ],
      },
      {
        heading: "Consistent, specific page labels",
        paragraphs: [
          "Page labels show exactly where a change lives inside LookSphere. Name specific routes or areas rather than generic terms like \"UI\" or \"App,\" and stick to identical terminology across every entry—for example, always write \"Profile\" rather than mixing \"User Profile\" and \"Profile.\"",
        ],
        lists: [
          {
            title: "Canonical LookSphere page label examples",
            items: [
              "Feed — main chronological/global post discovery experience",
              "Profile — personal media tabs, Sparks, Reshares, and Archives",
              "Edit Profile — profile details, camera capture, and image removal/restoration",
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Core Principles Pillar",
        href: "/articles/changelog-content-strategy-core-principles",
      },
      {
        label: "Structured Update Schema",
        href: "/articles/looksphere-update-entry-schema",
      },
      { label: "What's New timeline", href: "/whats-new" },
    ],
  },
  {
    id: "shipping-cadence-and-update-categories",
    title: "Shipping Cadence & Update Categories for Web Platforms",
    description:
      "How LookSphere schedules major, minor, critical, and maintenance updates across four clear categories—balancing freshness with low noise.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "Shipping Cadence",
      "Software Maintenance",
      "Product Strategy",
    ],
    intro:
      "Posting updates too rarely makes an active project look stalled, while posting every trivial tweak creates noise people ignore. This cadence strategy defines clear publishing rhythms and four milestone categories so LookSphere updates from Pranav Shilu stay timely, predictable, and useful.",
    sections: [
      {
        heading: "Publishing frequency guidelines",
        paragraphs: [
          "Matching communication frequency to real user impact keeps the What's New timeline focused. Urgent security fixes always break out immediately rather than waiting inside a monthly bundle.",
        ],
        tables: [
          {
            caption: "Cadence Schedule by Update Type",
            headers: ["Update Tier", "Recommended Frequency", "Publishing Rule"],
            rows: [
              ["Major Milestones", "Monthly or quarterly", "Bundle connected features into one cohesive milestone"],
              ["Minor Updates", "Bi-weekly or as needed", "Publish focused improvements when ready for users"],
              ["Critical Fixes", "Immediate", "Always ship as a separate entry with Critical badge styling"],
              ["Routine Maintenance", "Monthly or quarterly", "Summarize runtime upkeep, dependency bumps, and stability work"],
            ],
          },
        ],
      },
      {
        heading: "Four update categories",
        lists: [
          {
            title: "Standard milestone classifications",
            items: [
              "Feature Updates — new capabilities expanding what users can accomplish on LookSphere.",
              "Maintenance Updates — bug fixes, dependency maintenance, and security hardening protecting reliability.",
              "Performance Updates — speed, caching, media compression, and loading optimizations.",
              "Legal & Policy Updates — revisions to the Terms and Conditions or Privacy Policy so data practices stay transparent.",
            ],
          },
        ],
      },
      {
        heading: "How LookSphere applies this cadence today",
        paragraphs: [
          "LookSphere's published history already separates urgent maintenance from feature launches. Feature entries document Sparks, Reshares, Archives, the upload manager, and camera capture, November highlights resilience and browser-side image compression, and the October 24 security advisory stands alone as an immediate Critical entry covering runtime and dependency hardening.",
          "Predictable cadence also sends genuine freshness signals to search engines and shows sustained craftsmanship across Pranav Shilu's portfolio.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "LookSphere Platform Updates (Oct–Dec 2026)",
        href: "/articles/looksphere-release-notes-2026",
      },
      {
        label: "Measuring Product Updates",
        href: "/articles/measuring-product-updates-and-ab-testing",
      },
      { label: "What's New timeline", href: "/whats-new" },
    ],
  },
  {
    id: "measuring-product-updates-and-ab-testing",
    title: "Measuring Product Updates: Key Metrics & A/B Testing Plan",
    description:
      "Evaluate changelog clarity with four key metrics—engagement, comprehension, adoption, support—plus practical A/B testing ideas for LookSphere.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "Product Metrics",
      "A/B Testing",
      "User Feedback",
    ],
    intro:
      "Writing clear updates is only half the cycle—knowing whether readers actually click, understand, and adopt what shipped completes the loop. This guide outlines the measurement framework and A/B test hypotheses Pranav Shilu proposes for refining LookSphere's What's New page responsibly.",
    sections: [
      {
        heading: "Four key metrics to evaluate clarity",
        tables: [
          {
            caption: "Product Update Metrics Framework",
            headers: ["Metric", "What It Measures", "Practical Signal"],
            rows: [
              ["Engagement", "Click-through rates on internal feature links", "Shows which updates genuinely capture reader interest"],
              ["Comprehension", "Qualitative user feedback on clarity", "Reveals confusing jargon or missing context"],
              ["Adoption", "Feature usage after an announcement goes live", "Measures whether updates drive real discovery"],
              ["Support", "Change in related inquiries or tickets", "Confirms clearer explanations reduce repeated questions"],
            ],
          },
        ],
      },
      {
        heading: "High-leverage A/B testing opportunities",
        lists: [
          {
            title: "Four experiments to compare once traffic justifies testing",
            items: [
              "Title formats — benefit-focused headlines versus straightforward feature-focused labels.",
              "Description lengths — brief two-sentence summaries versus fuller contextual explanations.",
              "Visual layouts — responsive card grids versus compact linear timelines.",
              "Call-to-action placement — footer links inside cards versus inline text links or header CTAs.",
            ],
          },
        ],
      },
      {
        heading: "Privacy-first reality check for LookSphere",
        highlight: true,
        highlightType: "privacy",
        highlightLabel: "Privacy Note",
        paragraphs: [
          "To stay honest with users, LookSphere does not run production A/B testing suites or tracking cookies today. As outlined in our Privacy Policy, authentication uses bearer tokens rather than cookies, and analytics remain lightweight.",
          "Even without heavy experimentation tooling, solo developers and growing teams can measure clarity directly by watching recurring questions inside My Inquiries, collecting peer feedback, and iterating on update wording after each milestone.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Shipping Cadence & Update Categories",
        href: "/articles/shipping-cadence-and-update-categories",
      },
      {
        label: "Core Principles Pillar",
        href: "/articles/changelog-content-strategy-core-principles",
      },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
  {
    id: "mobile-ux-and-accessibility-for-timelines",
    title: "Mobile UX & Accessibility Standards for Update Timelines",
    description:
      "Practical mobile optimization and accessibility standards for LookSphere update timelines: touch targets, readability, offline resilience, contrast, and ARIA.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "Mobile Optimization",
      "Web Accessibility",
      "Responsive Design",
    ],
    intro:
      "Product updates only succeed when everyone can read them comfortably—on a small phone over a flaky network, with keyboard navigation, or through a screen reader. This guide documents the mobile optimization and accessibility standards guiding LookSphere's timeline and article pages.",
    sections: [
      {
        heading: "Mobile and accessibility checklist",
        tables: [
          {
            caption: "Platform-Specific Standards",
            headers: ["Area", "Requirement", "LookSphere Approach"],
            rows: [
              ["Mobile", "Touch Targets", "Generously padded buttons, dropdowns, and CTA links for thumb-friendly tapping"],
              ["Mobile", "Readability", "Responsive typography, relaxed line height, and single-column stacking on phones"],
              ["Mobile", "Performance", "Compressed images, lean payloads, and restrained motion on cellular networks"],
              ["Mobile", "Offline Access", "Live offline alerts and cached profile fallback today, with cached timeline reading planned"],
              ["Accessibility", "Screen Readers", "Logical H1/H2/H3 outline, semantic nav/table/article tags, descriptive link labels"],
              ["Accessibility", "Color Contrast", "Legible badges, dates, and body text checked across dark and light surfaces"],
              ["Accessibility", "Keyboard Navigation", "Full Tab/Enter reachability with visible focus styling across controls and links"],
              ["Accessibility", "Alt Text", "Concise descriptive alt text on post images, avatars, and preview assets"],
            ],
          },
        ],
      },
      {
        heading: "Why inclusive design lifts overall product quality",
        paragraphs: [
          "Accessibility decisions rarely serve only one group. High contrast improves outdoor mobile legibility, clear keyboard focus helps power users move faster, and clean heading hierarchies give search crawlers the exact structural clarity screen readers depend on.",
          "Treating mobile polish and accessibility as baseline engineering—not late add-ons—helps Pranav Shilu build LookSphere into a more dependable platform for real-world readers.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Writing Guidelines & Tag Taxonomy",
        href: "/articles/product-update-writing-guidelines",
      },
      {
        label: "Interactive Product Updates",
        href: "/articles/interactive-product-updates-advanced-ideas",
      },
      { label: "What's New timeline", href: "/whats-new" },
    ],
  },
  {
    id: "interactive-product-updates-advanced-ideas",
    title: "Interactive Product Updates: Five Advanced UX Strategies",
    description:
      "Five forward-looking ideas for LookSphere updates by Pranav Shilu: progressive disclosure, personalization, community links, previews, and multimedia.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "Progressive Disclosure",
      "Multimedia UX",
      "Community Integration",
    ],
    intro:
      "Once writing standards, clear structure, and crawlable SEO are dependable, a changelog can evolve into an interactive product companion. These five concepts represent forward-looking ideas for LookSphere—clearly labeled as future strategy rather than currently shipped features.",
    sections: [
      {
        heading: "Five strategies for deeper engagement",
        tables: [
          {
            caption: "Advanced Product Update Concepts (Planned / Future)",
            headers: ["Strategy", "Core Tactics", "Key Guardrail"],
            rows: [
              [
                "Progressive Disclosure",
                "Show summary first, accordions for long notes, Learn More links to deep docs",
                "Keep the default view fast to scan without burying urgent warnings",
              ],
              [
                "Personalization",
                "Tailor by user role, highlight untried features, adapt to usage patterns",
                "Stay privacy-first with minimal state and zero invasive tracking cookies",
              ],
              [
                "Community Integration",
                "Link to discussions, credit user contributions, show aggregate adoption stats",
                "Verify attribution accurately and keep community stats meaningful",
              ],
              [
                "Predictive Content",
                "Preview upcoming work, show active build progress, gather feature requests",
                "Mark previews clearly so planned items never read like shipped features",
              ],
              [
                "Multimedia Integration",
                "Add screenshots, short videos, interactive demos, and before/after comparisons",
                "Compress media, lazy load embeds, respect reduced motion, and supply alt text",
              ],
            ],
          },
        ],
      },
      {
        heading: "Building advanced experiences incrementally",
        paragraphs: [
          "The smartest path from a static timeline to an interactive hub is adding one high-value layer at a time. Starting with clean documentation links and before/after comparisons delivers immediate comprehension gains with far less complexity than building a full personalization engine.",
          "As LookSphere continues evolving, Pranav Shilu documents completed work on What's New and keeps exploratory ideas transparently grouped on the LookSphere roadmap.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "LookSphere Features and Roadmap",
        href: "/articles/looksphere-features-and-roadmap",
      },
      {
        label: "Core Principles Pillar",
        href: "/articles/changelog-content-strategy-core-principles",
      },
      { label: "Discover creators", href: "/creators" },
    ],
  },
  {
    id: "route-specific-seo-for-react",
    title: "Route-Specific SEO for React & Vite Single-Page Apps",
    description:
      "Learn how LookSphere serves per-route titles, canonicals, Open Graph tags, JSON-LD, and XML sitemaps from Vercel before React hydrates.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "React SEO",
      "Vercel Serverless",
      "Canonical URLs",
    ],
    intro:
      "Single-page React applications update document titles and meta tags only after JavaScript runs—which leaves social link-preview bots and some crawlers seeing identical homepage metadata for every route. Built by Pranav Shilu, LookSphere closes that gap with a lightweight Vercel request-time SEO handler sitting in front of the built Vite shell.",
    sections: [
      {
        heading: "Routing app requests through the SEO handler",
        paragraphs: [
          "In production, Vercel bundles dist/index.html alongside a single serverless handler (api/seo.js) and rewrites page requests through it. That lets every public URL return route-specific HTML immediately on the first HTTP response before the React bundle even downloads.",
        ],
        codeBlocks: [
          {
            label: "frontend/vercel.json",
            language: "json",
            code: `{
  "functions": {
    "api/seo.js": {
      "includeFiles": "dist/index.html"
    }
  },
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/api/seo?path=/$1"
    }
  ]
}`,
          },
        ],
      },
      {
        heading: "Shared route classification and metadata policy",
        paragraphs: [
          "LookSphere centralizes every route's indexing rule inside seoRoutes.js using three classifications: public-indexable, public-noindex, and authenticated-noindex. Both the React hook (useDocumentMetadata) and the Vercel handler consume those same definitions so client navigation and server responses never drift apart.",
        ],
        tables: [
          {
            caption: "LookSphere Route SEO Architecture",
            headers: ["Route Pattern", "Classification", "Structured Data", "Key Behavior"],
            rows: [
              ["/", "public-indexable", "WebSite + WebApplication + Person", "Links LookSphere directly to creator Pranav Shilu"],
              ["/articles", "public-indexable", "CollectionPage + ItemList", "Lists every technical article URL for crawlers"],
              ["/articles/:id", "public-indexable", "TechArticle", "Injects full HTML, code blocks, tables, tags, and author sameAs"],
              ["/posts/:id", "public-indexable", "SocialMediaPosting", "Fetches caption, alt text, and image metadata from API"],
              ["/profile/:username", "public-noindex", "Profile schema (noindex)", "Rich social previews while keeping user pages out of search index"],
              ["/login, /register", "public-noindex", "WebPage", "Accessible to users without polluting search results"],
              ["/settings", "authenticated-noindex", "WebPage", "Signed-in account routes stay excluded from search indexes"],
            ],
          },
        ],
      },
      {
        heading: "Sitemaps, robots.txt, and canonical hygiene",
        paragraphs: [
          "Every canonical URL drops query parameters, fragments, and trailing slashes so duplicate URL variants consolidate cleanly. The same normalized address powers canonical links, og:url, and twitter:url.",
          "LookSphere splits discovery across a sitemap index (/sitemap.xml), a static XML sitemap (/sitemap-static.xml) requiring zero backend API calls, and paginated post sitemaps (/sitemap-posts-N.xml). Meanwhile, robots.txt allows public pages, keeps internal routes excluded, and advertises the sitemap index directly.",
        ],
      },
      {
        heading: "Verifying the initial HTTP response with Node tests",
        paragraphs: [
          "Client-side DOM checks never prove what a crawler actually receives. LookSphere runs automated Node.js tests directly against the SEO handler, asserting HTTP status codes (200/404/503), single canonical tags, HTML escaping for dollar-sign and angle-bracket payloads, valid JSON-LD, XML sitemap syntax, and unique titles and descriptions across every public route and article.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Changelog SEO & Discoverability",
        href: "/articles/seo-and-discoverability-for-changelogs",
      },
      {
        label: "LookSphere Architecture (MERN)",
        href: "/articles/looksphere-mern-architecture",
      },
      { label: "About LookSphere", href: "/about-us" },
    ],
    sourceDocs: [
      {
        label: "API Docs — GET /posts/sitemap",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/Backend/APIs.md#get-postssitemap",
      },
      {
        label: "robots.txt",
        href: "https://github.com/PRANAV-SHILU/LookSphere/blob/main/frontend/public/robots.txt",
      },
    ],
  },
  {
    id: "seo-and-discoverability-for-changelogs",
    title: "Changelog SEO & Discoverability for Modern React Apps",
    description:
      "Technical and content SEO practices for product update pages and engineering journals—covering schema, sitemaps, canonicals, and authority on LookSphere.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    tags: [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
      "Technical SEO",
      "Content SEO",
      "Structured Data",
    ],
    intro:
      "Product update logs and technical guides are natural organic search assets because they use real feature vocabulary and document genuine engineering progress. Here is how LookSphere combines technical SEO and content SEO so work by Pranav Shilu stays crawlable, linked, and easy to discover.",
    sections: [
      {
        heading: "Technical SEO versus content SEO",
        tables: [
          {
            caption: "Eight Pillars of Changelog SEO",
            headers: ["Track", "Pillar", "How It Applies on LookSphere"],
            rows: [
              ["Technical SEO", "Structured Data", "JSON-LD TechArticle, CollectionPage, WebSite, WebApplication, and Person schemas"],
              ["Technical SEO", "Internal Linking", "Auto-links in prose plus article-to-article topic cluster navigation"],
              ["Technical SEO", "Sitemap", "Dynamic sitemap index and static XML sitemap listing every article route"],
              ["Technical SEO", "Canonical URLs", "One clean origin+pathname URL stripping queries, hashes, and trailing slashes"],
              ["Content SEO", "Keywords", "Natural feature terms (Sparks, Reshares, React, Express, MongoDB) without stuffing"],
              ["Content SEO", "Long-tail", "Specific how-to queries such as route-specific SEO for React SPAs"],
              ["Content SEO", "Freshness", "Honest publication dates and steady incremental updates"],
              ["Content SEO", "Authority", "Cross-links to deep docs, real code examples, GitHub source, and policies"],
            ],
          },
        ],
      },
      {
        heading: "What actually moves rankings beyond meta tags",
        paragraphs: [
          {
            text: "One realistic note for developers: meta keywords tags do not drive Google rankings directly, and Open Graph article tags mostly inform social and reader platforms. What truly earns visibility is crawlable HTML containing original, helpful explanations, logical internal topic clusters, honest timestamps, real examples, and credible external mentions.",
            highlight: true,
            highlightType: "seo",
            label: "SEO Note",
          },
          "Combining LookSphere's request-time SEO handler with richer code blocks, comparison tables, and article-to-article links transforms a simple changelog into a durable technical resource representing Pranav Shilu's work.",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Route-Specific SEO for React & Vite",
        href: "/articles/route-specific-seo-for-react",
      },
      {
        label: "Core Principles Pillar",
        href: "/articles/changelog-content-strategy-core-principles",
      },
      { label: "What's New timeline", href: "/whats-new" },
    ],
  },
]);

const ARTICLE_PAGE_LINKS = [
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "What's New timeline", href: "/whats-new" },
  { label: "release notes page", href: "/whats-new" },
  { label: "release notes", href: "/whats-new" },
  { label: "release history", href: "/whats-new" },
  { label: "What's New", href: "/whats-new" },
  { label: "LookSphere roadmap", href: "/roadmap" },
  { label: "About LookSphere", href: "/about-us" },
  { label: "About section", href: "/about-us" },
  { label: "About page", href: "/about-us" },
  { label: "technical article collection", href: "/articles" },
  { label: "technical articles", href: "/articles" },
  { label: "article collection", href: "/articles" },
  { label: "roadmap", href: "/roadmap" },
];

const ARTICLE_PAGE_LINK_PATTERN = new RegExp(
  `(${ARTICLE_PAGE_LINKS.map(({ label }) =>
    label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
  )
    .sort((left, right) => right.length - left.length)
    .join("|")})`,
  "gi",
);

export function getTechnicalArticleTextParts(text) {
  return text.split(ARTICLE_PAGE_LINK_PATTERN).map((part) => {
    const pageLink = ARTICLE_PAGE_LINKS.find(
      ({ label }) => label.toLowerCase() === part.toLowerCase(),
    );
    return pageLink
      ? { text: part, href: pageLink.href }
      : { text: part };
  });
}

export function getTechnicalArticle(id) {
  return TECHNICAL_ARTICLES.find((article) => article.id === id) ?? null;
}
