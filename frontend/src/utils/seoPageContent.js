export const STATIC_SITEMAP_LASTMOD = "2027-01-01";

export const HOME_DESCRIPTION =
  "LookSphere by Pranav Shilu is a privacy-first MERN social platform to share photos and videos, Spark and Reshare posts, and discover global creators.";

export const SEO_FAQ_ITEMS = Object.freeze([
  {
    q: "Is LookSphere free to use?",
    a: "Yes, LookSphere is entirely free. It is hosted purely for educational and demonstration purposes. There are no advertisements, paid subscriptions, or commercial transactions on this platform.",
  },
  {
    q: "What is LookSphere?",
    a: "LookSphere is a personal full-stack social media portfolio project created and maintained by Pranav Shilu. It demonstrates modern web engineering with responsive feeds, image and video uploads, profile customization, and post interactions.",
  },
  {
    q: "What customization themes does LookSphere support?",
    a: "LookSphere supports a full Dark/Light theme toggle along with multiple accent palettes including Ocean Blue, Royal Purple, Emerald Green, and Crimson Sunset.",
  },
  {
    q: "What type of media files can I upload in my posts?",
    a: "LookSphere supports standard image formats (JPEG, PNG, WebP) up to 10 MB and short video formats (MP4, WebM) up to 100 MB, processed and optimized via Cloudinary.",
  },
  {
    q: "What is Spark?",
    a: "Spark is LookSphere's interaction feature for showing appreciation on a post. Posts you spark are collected privately in the Sparks tab on your profile.",
  },
  {
    q: "What is Reshare?",
    a: "Reshare broadcasts standout posts across LookSphere so other visitors can discover them from your profile's Reshares tab.",
  },
  {
    q: "Can I see who sparked or reshared a post?",
    a: "Yes. Clicking the count badge or down-arrow beside Sparks or Reshares opens a modal listing everyone who engaged, with direct links to their profiles.",
  },
  {
    q: "What is Archive?",
    a: "Archive lets you privately bookmark posts under your account inside your profile's Archived tab, visible only to you.",
  },
  {
    q: "Does LookSphere track my location?",
    a: "No. LookSphere does not request GPS permissions, collect, store, or track your physical location.",
  },
  {
    q: "What technologies make up the LookSphere ecosystem?",
    a: "LookSphere uses the MERN stack: React, React Router, Tailwind CSS, Lucide React, and Vite on the frontend, Node.js, Express, and Mongoose on the backend, MongoDB Atlas for persistence, Cloudinary for media, and bcrypt with JWT for authentication.",
  },
  {
    q: "How does LookSphere optimize network usage?",
    a: "LookSphere uses Brotli and Gzip compression on Express API responses, browser-side image compression before upload, and lazy-loaded media decoding.",
  },
  {
    q: "Where is LookSphere hosted?",
    a: "The React client is hosted on Vercel, the Node.js and Express API runs on Render, and the database is hosted on MongoDB Atlas.",
  },
]);

export const SEO_STATIC_CONTENT = Object.freeze({
  "/": [
    {
      heading: "LookSphere by Pranav Shilu — Built on the MERN Stack",
      paragraphs: [
        "LookSphere is a modern, privacy-first social media platform designed and engineered by Pranav Shilu using React 19, Vite, Tailwind CSS, Node.js, Express 5, MongoDB, Mongoose 9, and Cloudinary.",
        "It evolved from SecureAuth, a standalone React authentication learning app, into a full-stack social web application with media sharing, atomic post interactions, resilient upload recovery, and request-time SEO.",
      ],
      items: [
        "Share images and videos with alt text, captions, and optimized Cloudinary delivery.",
        "Interact using Sparks, Reshares, and private Archives with live cross-tab profile sync.",
        "Upload multiple posts concurrently with draggable status cards and retry recovery.",
        "Read 15 cross-linked technical articles covering architecture, React SEO, and changelog strategy.",
      ],
    },
    {
      heading: "Explore Public Pages",
      paragraphs: [
        "Browse the global Feed, Explore recent posts, discover Creators, read the What's New timeline, or dive into the technical article collection to learn how LookSphere is engineered.",
      ],
    },
  ],
  "/about-us": [
    {
      heading: "The Journey from SecureAuth to LookSphere",
      paragraphs: [
        "SecureAuth began as a standalone React.js authentication practice app backed by JSON-server on Render. After learning Node.js, Express, MongoDB, and Mongoose, Pranav Shilu upgraded it into LookSphere to apply full-stack skills in a real daily-use product.",
      ],
    },
    {
      heading: "Core Platform Capabilities",
      items: [
        "Global media sharing with browser-side image compression and Cloudinary CDN hosting.",
        "Security essentials including bcrypt password hashing (12 rounds), stateless JWT bearer auth, CORS rules, and dual-layer Yup plus express-validator checks.",
        "Support and inquiries workflow with image/video attachments and ticket status tracking.",
        "Route-specific SSR metadata, JSON-LD structured data, and dynamic XML sitemaps on Vercel.",
      ],
    },
    {
      heading: "Meet Developer Pranav Shilu",
      paragraphs: [
        "Pranav Shilu is a full-stack developer focused on building practical, resilient web applications with clean architecture and transparent engineering documentation.",
      ],
    },
  ],
  "/roadmap": [
    {
      heading: "Shipped Foundations",
      items: [
        "Sparks, Reshares, private Archives, and interaction lists modal with cross-tab synchronization.",
        "Multi-post upload manager with draggable status cards, retry controls, and camera capture for profile photos.",
        "Account self-service for changing email and password, plus categorized Contact Us inquiries.",
        "Offline status alerts, cached profile fallback, request-time SEO, and 15 technical articles.",
      ],
    },
    {
      heading: "Planned Future Work",
      items: [
        "Password recovery, Google sign-in, and two-step verification (2FA).",
        "Real-time chat, live notifications, following graph, comments, Spotlights short-video feed, and analytics.",
      ],
    },
  ],
  "/feed": [
    {
      heading: "Browse Photos and Videos Across LookSphere",
      paragraphs: [
        "The LookSphere Feed displays recent image and video posts from the community with locked media containers that prevent layout shift, single-active coordinated video playback, and instant Spark, Reshare, and Archive actions.",
      ],
    },
  ],
  "/explore": [
    {
      heading: "Discover Recent Community Creations",
      paragraphs: [
        "Explore surfaces photos and videos shared on LookSphere with fast loading skeletons, one-tap retry recovery on connection errors, and direct links to every creator profile and individual post page.",
      ],
    },
  ],
  "/creators": [
    {
      heading: "Find Creators on LookSphere",
      paragraphs: [
        "Browse the Creators directory with debounced search to discover public profiles, taglines, and shared media across LookSphere built by Pranav Shilu.",
      ],
    },
  ],
  "/privacy-policy": [
    {
      heading: "Data Practices at a Glance",
      paragraphs: [
        "LookSphere is a personal educational portfolio project by Pranav Shilu, not a commercial service. We never sell or trade personal information, do not track your location or request GPS access, use zero advertising or tracking cookies, hash passwords with bcrypt (12 salt rounds), and authenticate using JWT bearer tokens stored in browser localStorage.",
      ],
      items: [
        "Account data: username, email, hashed password, optional tagline, bio, and profile image.",
        "Posts: uploaded image or video media, optional caption, and optional alt text.",
        "Third-party infrastructure: Cloudinary (media), Vercel (frontend & lightweight analytics), Render (backend API), MongoDB Atlas (database), and Google Fonts.",
      ],
    },
  ],
  "/terms-and-conditions": [
    {
      heading: "Non-Commercial Portfolio Terms",
      paragraphs: [
        "LookSphere is maintained by Pranav Shilu strictly for educational and demonstration purposes. By registering or using the platform, users agree to share lawful content, keep their credentials secure, and understand that hosted data or environments may be updated or taken offline for maintenance.",
      ],
    },
  ],
});
