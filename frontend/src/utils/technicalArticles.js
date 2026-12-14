export const TECHNICAL_ARTICLES = Object.freeze([
  {
    id: "from-secureauth-to-looksphere",
    title: "From SecureAuth to LookSphere: Growing a Learning Project",
    description:
      "How LookSphere evolved from a React authentication exercise into a full-stack social platform, and what the project teaches about learning by building.",
    publishedAt: "2026-12-12",
    intro:
      "LookSphere began as SecureAuth, a small React authentication project backed by a JSON-server API. The project grew as its creator, Pranav Shilu, learned new tools and looked for a practical way to bring them together.",
    sections: [
      {
        heading: "Start with a problem you can finish",
        paragraphs: [
          "A focused authentication exercise is a useful starting point: it gives a developer room to learn components, forms, and API requests without having to design an entire product first. SecureAuth provided that starting point before LookSphere existed.",
          "The next step was not to discard the original learning. It was to use it as a base for a larger product question: what would it take to build a social platform where people can share media and discover creators?",
        ],
      },
      {
        heading: "Grow the stack alongside the product",
        paragraphs: [
          "As the project expanded, the API moved from JSON-server to Node.js and Express, with MongoDB and Mongoose for persistent data. The frontend continued with React and Vite, keeping the client and API responsibilities distinct.",
          "That transition makes the project useful as a learning case study. Each new requirement creates a reason to understand another part of a full-stack application, from routing and forms to data models and API boundaries.",
        ],
      },
      {
        heading: "Learn by connecting real features",
        paragraphs: [
          "LookSphere now brings media sharing, creator discovery, post interactions, and account support into one application. These features are connected: a post belongs to a creator, discovery leads to profiles, and account tools support the people using the platform.",
          "The broader lesson is to let a project grow through real product needs while keeping each step understandable. Read more about the developer and the project on the canonical Pranav Shilu developer page.",
        ],
      },
    ],
  },
  {
    id: "looksphere-mern-architecture",
    title: "LookSphere Architecture: React, Express, and MongoDB",
    description:
      "A practical overview of LookSphere's React and Vite client, Express API, and MongoDB data layer, with notes on how the pieces divide application work.",
    publishedAt: "2026-12-12",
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
          "The Node.js and Express backend exposes the API used by the browser. MongoDB stores the application's persistent records, and Mongoose provides the models and database-facing operations used by backend code.",
          "This boundary keeps the browser focused on presentation and interaction while the API mediates access to stored data. It also gives the frontend a clear interface to use when loading feeds, creators, profiles, and posts.",
        ],
      },
      {
        heading: "Keep responsibilities explicit",
        paragraphs: [
          "A useful full-stack architecture is not defined only by its technology list. It depends on clear responsibilities: routes describe user journeys, API endpoints serve application data, and database models represent persisted information.",
          "LookSphere is an evolving project, so its architecture is best understood as a working system rather than a finished blueprint. The canonical developer profile for Pranav Shilu explains the project background and links to its source repository.",
        ],
      },
    ],
  },
  {
    id: "route-specific-seo-for-react",
    title: "Route-Specific SEO for a React Application",
    description:
      "How LookSphere serves route-specific titles, descriptions, canonicals, and social previews before its React application runs.",
    publishedAt: "2026-12-12",
    intro:
      "A client-rendered application can update its document metadata after JavaScript loads, but crawlers and link-preview services also need useful information in the initial response. LookSphere addresses that gap with a request-time SEO handler alongside its React application.",
    sections: [
      {
        heading: "Make the first response describe the route",
        paragraphs: [
          "The Vercel rewrite sends app-page requests through an SEO handler. The handler starts with the built HTML shell, selects metadata for the requested route, and returns a crawlable content shell before the React bundle takes over.",
          "That means a request for the developer page or an article can receive its own title, description, canonical URL, Open Graph values, and visible heading instead of inheriting the homepage metadata.",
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
          "LookSphere also includes article URLs in its static sitemap so crawlers can discover the content. For more about the person building the project, visit the canonical Pranav Shilu developer page.",
        ],
      },
    ],
  },
]);

export function getTechnicalArticle(id) {
  return TECHNICAL_ARTICLES.find((article) => article.id === id) ?? null;
}
