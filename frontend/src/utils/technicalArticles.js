export const TECHNICAL_ARTICLES = Object.freeze([
  {
    id: "looksphere-release-notes-2026",
    title: "LookSphere Release Notes: October–December 2026",
    description:
      "A dated summary of documented LookSphere releases covering post interactions, security maintenance, network resilience, and a more reliable upload workflow.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 4,
    intro:
      "These release notes summarize selected entries from LookSphere's published What's New timeline. They preserve the original dates and describe completed updates rather than presenting future roadmap proposals as shipped changes.",
    sections: [
      {
        heading: "October: post sharing and maintenance",
        paragraphs: [
          "The October 22 release introduced Sparks, Reshares, private Archives, interaction lists, cross-tab state synchronization, and direct profile and post sharing.",
          "The October 24 entry documents backend runtime and dependency maintenance, including updates related to Brotli decompression and TLS certificate validation. See the original What's New timeline for the release's detailed notes.",
        ],
      },
      {
        heading: "November: resilience during interruptions",
        paragraphs: [
          "The November 1 release focused on upload optimization and clearer recovery when the network or a service is unavailable. The notes describe browser-side image compression, connection status alerts, cached profile fallback, sanitized error messages, and retry controls on content pages.",
          "These changes aim to make failures more understandable rather than implying that outages cannot occur.",
        ],
      },
      {
        heading: "December: upload control and recovery",
        paragraphs: [
          "The December 1 release added an upload manager with separate status cards for concurrent posts, retry and remove actions for failed uploads, and a browser warning before leaving while uploads remain active or retryable.",
          "For the full feature history and future proposals, use the release notes page and roadmap. Pranav Shilu continues to document the project's origin and development.",
        ],
      },
      {
        heading: "Profile image management and camera capture",
        paragraphs: [
          "Profile image management was enhanced with camera capture functionality, allowing users to take photos directly from their device. The system includes image compression before upload (max 1080x1080, quality 0.90), remove/restore image options with visual feedback, and multiple input methods (gallery, camera).",
          "Account security links for changing email and password were also integrated into the profile editing experience.",
        ],
      },
      {
        heading: "Technical articles and SEO infrastructure",
        paragraphs: [
          "A comprehensive technical articles feature was introduced with dedicated listing and individual article pages. Each article includes SEO-optimized structured data (TechArticle schema) and is integrated with the site's route-specific SEO infrastructure.",
          "The SEO system includes route-specific metadata, WebSite/WebApplication/Person structured data, a Vercel SEO handler for dynamic metadata injection, sitemap generation, and robots.txt configuration. This infrastructure supports technical articles, profile pages, and other content with proper search engine optimization.",
        ],
      },
      {
        heading: "Backend enhancements and media optimization",
        paragraphs: [
          "Backend enhancements included Node.js version enforcement (>=22.23.4), interaction model and controllers, post controller improvements, Cloudinary upload utilities, and enhanced error handling. Dependency updates removed nodemailer and added esbuild for improved build performance.",
          "Media optimization features include optimized video URLs, image transformation functions, media loading strategies, and improved Cloudinary integration. These optimizations improve loading performance and reduce bandwidth usage across the platform.",
        ],
      },
      {
        heading: "Shared components and layout improvements",
        paragraphs: [
          "Shared components were refactored into consolidated files, including a new DataErrorState component for consistent error handling and an ImageModal component. This refactoring improved code organization and reduced duplication.",
          "Layout and styling improvements ensured consistency across About components, simplified padding styles, enhanced the header component, and refined responsive design. Profile page layout was also improved for better user experience.",
        ],
      },
      {
        heading: "Content management and user experience",
        paragraphs: [
          "Content management improvements included technical articles content, enhanced FAQ data, improved home page static content, and better legal document handling. Static page data was consolidated into a single file for better maintainability.",
          "User experience improvements included scroll to top on route change, improved network error handling, better loading states, enhanced mobile responsiveness, and improved accessibility across the platform.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Full release history", href: "/whats-new" },
      { label: "LookSphere roadmap", href: "/roadmap" },
    ],
  },
  {
    id: "looksphere-features-and-roadmap",
    title: "LookSphere Features and Roadmap: Shipped Work and What Comes Next",
    description:
      "A grounded tour of LookSphere's released social features and its separately documented roadmap for future community, security, and performance work.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 3,
    intro:
      "LookSphere is an evolving social platform, so it helps to distinguish capabilities that are already documented as completed from ideas that remain on the roadmap. This overview uses the project's release notes and roadmap to make that distinction clear.",
    sections: [
      {
        heading: "Features already in the project",
        paragraphs: [
          "The completed milestones include post interactions such as Sparks, Reshares, and private Archives, along with lists for inspecting Sparks and Reshares. The profile experience synchronizes interaction state across its media tabs, and individual posts have shareable detail pages.",
          "The project also documents account self-service for changing email and password, categorized support inquiries and background post uploads. The release history describes these capabilities and their incremental improvements.",
        ],
      },
      {
        heading: "Planned work is not shipped work",
        paragraphs: [
          "The roadmap lists password recovery, Google sign-in, and two-step verification under future security work. It also proposes real-time messaging, notifications, following, comments, short-video discovery, and unique-view analytics.",
          "These are proposals, not current features. The roadmap can change as the project develops, consult the current LookSphere roadmap and release history for the latest status.",
        ],
      },
      {
        heading: "Build in connected increments",
        paragraphs: [
          "A roadmap is most useful when it connects user-facing goals to the platform's underlying work. LookSphere's completed interaction, support, and upload features provide a foundation for future improvements, while each proposed item still needs implementation and validation.",
          "For the project background and its creator's work, visit the About LookSphere page or contact Pranav Shilu.",
        ],
      },
    ],
    relatedLinks: [
      { label: "LookSphere roadmap", href: "/roadmap" },
      { label: "LookSphere release history", href: "/whats-new" },
    ],
  },
  {
    id: "route-specific-seo-for-react",
    title: "Route-Specific SEO for a React Application",
    description:
      "How LookSphere serves route-specific titles, descriptions, canonicals, and social previews before its React application runs.",
    publishedAt: "2027-01-01",
     readingTimeMinutes: 3,
    intro:
      "A client-rendered application can update its document metadata after JavaScript loads, but crawlers and link-preview services also need useful information in the initial response. LookSphere addresses that gap with a request-time SEO handler alongside its React application.",
    sections: [
      {
        heading: "Make the first response describe the route",
        paragraphs: [
          "The Vercel rewrite sends app-page requests through an SEO handler. The handler starts with the built HTML shell, selects metadata for the requested route, and returns a crawlable content shell before the React bundle takes over.",
          "That means a request for a public page or article can receive its own title, description, canonical URL, Open Graph values, and visible heading instead of inheriting the homepage metadata.",
        ],
      },
      {
        heading: "Keep canonical and social metadata aligned",
        paragraphs: [
          "A canonical URL should represent the page itself, without query strings or fragments. The same URL is used for the page's canonical link and Open Graph URL, while the title and description are shared with the corresponding social fields.",
          "Route definitions centralize the static page metadata. Dynamic article data supplies the title and summary for each article slug, and the handler escapes values before placing them into HTML.",
        ],
      },
      {
        heading: "Test the rendered response, not just the React page",
        paragraphs: [
          "Metadata correctness depends on what the server actually returns. Tests should exercise the handler output and confirm one canonical link, a useful description, route-specific Open Graph metadata, and crawlable content.",
          "LookSphere also includes article URLs in its static sitemap so crawlers can discover the content. Pranav Shilu documents this route-specific approach as part of the project's technical articles.",
        ],
      },
    ],
  },
  {
    id: "pranav-shilu-developer-portfolio",
    title: "Pranav Shilu's Developer Portfolio: Building LookSphere",
    description:
      "How LookSphere demonstrates Pranav Shilu's full-stack work across frontend engineering, backend APIs, data persistence, and product-focused features.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    intro:
      "A portfolio project is most useful when it shows how technical choices support a working product. SecureAuth began as Pranav Shilu's React learning exercise and was later upgraded into LookSphere as he learned full-stack technologies.",
    sections: [
      {
        heading: "A project with a visible progression",
        paragraphs: [
          "SecureAuth began as a focused React authentication exercise backed by JSON-server. After learning Node.js, Express, MongoDB, and related full-stack tools, Pranav Shilu upgraded it into LookSphere to apply those skills and continue learning.",
          "The project shows distinct learning stages: SecureAuth focused on React, then its evolution into LookSphere provided a full-stack social platform and working demonstration.",
        ],
      },
      {
        heading: "Evidence across the stack",
        paragraphs: [
          "The frontend uses React, Vite, and React Router for the application experience. A Node.js and Express API connects the client to MongoDB data, while features such as creator discovery, media posts, interactions, account tools, and support workflows exercise those layers together.",
          "The project also includes dedicated post pages, route-level metadata, and this technical article collection. These are examples of product and delivery concerns that extend beyond rendering a component.",
        ],
      },
      {
        heading: "Explore the portfolio and source",
        paragraphs: [
          "The About page introduces Pranav Shilu, his professional focus, social links, and project story. The GitHub repository contains the source code and implementation details.",
          "Visit About LookSphere for project information, or browse the technical article collection for deeper project notes.",
        ],
      },
    ],
    relatedLinks: [{ label: "About LookSphere", href: "/about-us" }],
  },
  {
    id: "looksphere-security-and-privacy",
    title: "Security and Privacy Considerations in LookSphere",
    description:
      "A practical overview of how LookSphere handles passwords, authentication, browser storage, media, and third-party services, including current limitations.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    intro:
      "Security and privacy are ongoing responsibilities, not guarantees that a feature list can establish. We explain the choices LookSphere currently makes and the trade-offs that come with them.",
    sections: [
      {
        heading: "Authentication and account data",
        paragraphs: [
          "We hash account passwords with bcrypt before storage and do not keep raw passwords as database values. We use JWT-based authentication and store tokens in browser localStorage rather than cookies.",
          "Browser storage is a design trade-off because scripts running in the page can access localStorage. Use a unique password and keep your browser secure. Our Privacy Policy describes the data practices and storage details.",
        ],
      },
      {
        heading: "Media and external services",
        paragraphs: [
          "We use Cloudinary to host media, Vercel to host the frontend, and Render to host the backend. LookSphere also loads Google Fonts and uses Vercel Analytics and Speed Insights.",
          "These providers have their own data handling terms. We operate LookSphere as an educational and demonstration portfolio project, not a commercial service. Hosted environments or data may be reset or taken offline.",
        ],
      },
      {
        heading: "Treat security as continuing work",
        paragraphs: [
          "We continue maintaining runtimes and dependencies. Password recovery and two-step verification are planned.",
          "This article is informational, not a security certification or legal advice. Check our current Privacy Policy and Terms and Conditions before relying on any particular behavior. We maintain LookSphere as an educational and demonstration application.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms-and-conditions" },
    ],
  },
  {
    id: "looksphere-mern-architecture",
    title: "LookSphere Architecture: React, Express, and MongoDB",
    description:
      "A practical overview of LookSphere's React and Vite client, Express API, and MongoDB data layer, with notes on how the pieces divide application work.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    intro:
      "LookSphere uses a familiar full-stack shape: a React and Vite frontend communicates with a Node.js and Express API, while MongoDB stores application data through Mongoose. This article describes the responsibilities of those layers without hiding the application behind a diagram.",
    sections: [
      {
        heading: "The client owns the interactive experience",
        paragraphs: [
          "React renders the interface and React Router maps URLs to experiences such as the feed, creator discovery, profiles, and individual post pages. Vite provides the development and production build workflow for the frontend.",
          "Route loaders and actions keep route-specific data and form operations close to the route definitions. Shared components and hooks handle concerns that appear across pages, while page components compose the user-facing experience.",
        ],
      },
      {
        heading: "The API and database own persisted state",
        paragraphs: [
          "The Node.js and Express backend provides the API used by the browser. MongoDB stores the application's persistent records, and Mongoose provides the models and database-facing operations used by backend code.",
          "This boundary keeps the browser focused on presentation and interaction while the API mediates access to stored data. It also gives the frontend a clear interface to use when loading feeds, creators, profiles, and posts.",
        ],
      },
      {
        heading: "Keep responsibilities explicit",
        paragraphs: [
          "A useful full-stack architecture is not defined only by its technology list. It depends on clear responsibilities: routes describe user journeys, API endpoints serve application data, and database models represent persisted information.",
          "LookSphere is an evolving project, so its architecture is best understood as a working system rather than a finished blueprint. Pranav Shilu's About section explains the project background, and the repository contains its implementation.",
        ],
      },
    ],
    relatedLinks: [{ label: "About LookSphere", href: "/about-us" }],
  },
  {
    id: "from-secureauth-to-looksphere",
    title: "From SecureAuth to LookSphere: Growing a Learning Project",
    description:
      "How Pranav Shilu built SecureAuth to learn React, then upgraded it into LookSphere after learning full-stack technologies.",
    publishedAt: "2027-01-01",
    readingTimeMinutes: 2,
    intro:
      "SecureAuth started as a standalone React authentication app backed by a JSON-server API, built by Pranav Shilu to learn React. After learning full-stack technologies, he upgraded that project into LookSphere to put those skills into practice and keep learning.",
    sections: [
      {
        heading: "SecureAuth: a standalone React learning project",
        paragraphs: [
          "SecureAuth was first built as its own React authentication project, with a JSON-server API, to practice React fundamentals. At that stage it was a standalone learning app, not yet LookSphere.",
          "The project provided practice with components, forms, and API requests. After learning more of the full-stack tools, Pranav continued from that foundation and upgraded it into a larger application.",
        ],
      },
      {
        heading: "Upgrade the project to learn full-stack development",
        paragraphs: [
          "After learning full-stack technologies including Node.js, Express, MongoDB, and Mongoose, Pranav upgraded SecureAuth into LookSphere to apply those skills and continue learning by building a social platform.",
          "The upgrade grew the app into a React and Vite frontend backed by a Node.js and Express API and MongoDB data storage. LookSphere is the full-stack evolution of the original SecureAuth learning project.",
        ],
      },
      {
        heading: "Learn by connecting real features",
        paragraphs: [
          "LookSphere now brings media sharing, creator discovery, post interactions, and account support into one application. These features are connected: a post belongs to a creator, discovery leads to profiles, and account tools support the people using the platform.",
          "The broader lesson is how one learning project can grow with its creator: SecureAuth offered focused React practice, and its upgrade into LookSphere provided a way to learn and apply full-stack development through connected product features.",
        ],
      },
    ],
    relatedLinks: [{ label: "LookSphere roadmap", href: "/roadmap" }],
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
