const MONTHS = Object.freeze({
  january: "01",
  february: "02",
  march: "03",
  april: "04",
  may: "05",
  june: "06",
  july: "07",
  august: "08",
  september: "09",
  october: "10",
  november: "11",
  december: "12",
});

export const WHATS_NEW_SEO_TAGS = Object.freeze([
  "LookSphere",
  "Pranav Shilu",
  "LookSphere by Pranav Shilu",
  "What's New",
  "Platform Updates",
  "Changelog",
]);

export function getWhatsNewIsoDate(dateString) {
  if (typeof dateString !== "string") return null;
  const match = dateString.trim().match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!match) return null;
  const [, day, monthName, year] = match;
  const month = MONTHS[monthName.toLowerCase()];
  if (!month) return null;
  return `${year}-${month}-${day.padStart(2, "0")}`;
}

export const WHATS_NEW_DATA = [
  {
    id: "dec-18-2026-technical-articles-seo",
    date: "1 January 2027",
    title:
      "Technical Articles, Better Search Previews & Smarter Profile Photos",
    description:
      "Explore practical articles about LookSphere and its development, with page-specific details that make search results and shared links clearer. Update your profile picture using your camera, or remove and restore it with one tap.",
    updates: [
      {
        tag: "Feature",
        page: "Articles",
        title: "Expanded Technical Article Collection",
        description:
          "Read 15 cross-linked articles with structured tables, code examples, and series navigation—starting with LookSphere's October–December 2026 platform updates, an 8-part product update and changelog strategy series, and 6 deep dives on LookSphere's architecture, route-specific React SEO, security trade-offs, features and roadmap, SecureAuth origin, and Pranav Shilu's full-stack engineering work.",
        link: "/articles",
      },
      {
        tag: "Feature",
        page: "Edit Profile",
        title: "Camera Capture, Remove & Restore Profile Photo",
        description:
          "Update your profile picture using your device camera right inside Edit Profile — it works on desktop webcams and mobile browsers. You can also remove your photo with 'Remove Image' and undo it with 'Restore Image' before saving. Profile pictures on your profile and posts now open in a clean, distraction-free image viewer.",
        link: "/edit-profile",
      },
      {
        tag: "Enhancement",
        page: "Search and sharing",
        title: "More Accurate Search and Sharing Previews",
        description:
          "Public pages now serve page-specific titles, descriptions, canonical URLs, and Open Graph and Twitter metadata in their initial HTML, helping search engines and social apps identify the right page.",
      },
    ],
  },
  {
    id: "dec-1-2026-upload-manager",
    date: "1 December 2026",
    title: "A Clearer, More Flexible Upload Experience",
    description:
      "Keep track of post uploads with individual status cards, useful recovery options, and a warning before you leave during an upload.",
    updates: [
      {
        tag: "Feature",
        page: "Profile",
        title: "Upload Multiple Posts at Once",
        description:
          "Start another post while an earlier one is uploading. Each upload has its own draggable status card, labeled with its caption, alt text, or filename.",
        link: "/profile",
      },
      {
        tag: "Enhancement",
        page: "Upload status",
        title: "Retry Without Selecting the File Again",
        description:
          "If an upload fails because of an offline connection or another error, reconnect if needed and choose Retry on that upload to send the same selected media again. If the server may have completed the upload before the error appeared, check your profile first to avoid creating a duplicate.",
        link: "/profile",
      },
      {
        tag: "Enhancement",
        page: "Upload status",
        title: "Remove a Failed Upload",
        description:
          "Remove dismisses the failed item from the upload manager and discards its in-page retry option. It does not delete a post that the server may already have created.",
      },
      {
        tag: "Enhancement",
        page: "Browser warning",
        title: "A Warning Before Refreshing or Leaving",
        description:
          "While an upload is active or a failed upload can still be retried, your browser asks for confirmation before refreshing or closing the page. If you choose to leave, the in-page upload state is cleared and the upload may be interrupted.",
      },
    ],
  },
  {
    id: "nov-1-2026-error-and-network-resilience",
    date: "1 November 2026",
    title:
      "Smarter Error Handling, Faster Uploads, Offline Support & System Resilience",
    description:
      "We've upgraded how LookSphere handles media and unexpected interruptions. Images are now compressed in your browser before upload across posts, profiles, and contact forms — and whether your device goes offline, our servers are unreachable, or the database experiences temporary downtime, you'll always receive clear, honest status messages instead of endless loading or cryptic error codes.",
    updates: [
      {
        tag: "Performance",
        page: "Profile & Contact Us",
        title: "Faster Media Uploads Across All Media",
        description:
          "Images are compressed directly in your browser when applicable, reducing the amount of data sent and helping uploads finish sooner. Post images, avatars, and Contact Us attachments are optimized before upload, while videos use a separate optimization process for playback.",
        link: "/profile",
      },
      {
        tag: "Enhancement",
        page: "API Client & Network",
        title: "Zero-Latency Offline Fast-Failing & Sanitized Error Messages",
        description:
          "No more cryptic technical error codes or frozen screens. LookSphere now clearly tells you whether an issue is caused by your internet, an unreachable server, or database maintenance, making it obvious what happened and what to do next.",
      },
      {
        tag: "Enhancement",
        page: "Everywhere",
        title: "Instant Offline & Online Status Alerts",
        description:
          "LookSphere now detects connection changes the exact moment they happen. You'll receive instant alerts when your device goes offline or reconnects, so you always know where things stand.",
      },
      {
        tag: "Enhancement",
        page: "Profile",
        title: "Seamless Profile Fallback & Auto-Sync",
        description:
          "Your profile details load right away using cached information, allowing you to view your profile without interruption even during spotty connections or offline moments.",
        link: "/profile",
      },
      {
        tag: "Enhancement",
        page: "Feed, Explore & Creators",
        title: "Polished Loading & One-Tap Retry",
        description:
          "When a page can't load due to network trouble, simply tap 'Try Again' to smoothly reload the content with a clean loading animation.",
        link: "/explore",
      },
    ],
  },
  {
    id: "oct-24-2026",
    date: "24 October 2026",
    isCritical: true,
    title:
      "Critical Security Advisory: Node.js Runtime, Brotli RCE Mitigation & CA Hardening",
    description:
      "You don't need to worry, we are here for you! Rapid-response security patches addressing major global advisories: updated Node.js execution runtime to eliminate Brotli decompression remote code execution (RCE), mitigated TLS certificate hostname verification flaws, revoked compromised eMudhra intermediate CAs, and achieved 0 vulnerabilities across all dependencies.",
    updates: [
      {
        tag: "Critical",
        page: "Backend Infrastructure",
        title: "Node.js Patched Runtime Upgrade (v22.23.4 / v24.22.1)",
        description:
          "Upgraded and pinned the backend service runtime to patched Node.js LTS releases. Directly neutralizes high-severity remote code execution flaws in the Brotli decompression engine (Node2Shell) and resolves TLS hostname validation vulnerabilities.",
      },
      {
        tag: "Critical",
        page: "Security & TLS",
        title: "Compromised eMudhra Intermediate CA Revocation",
        description:
          "Hardened cloud trust roots and triggered container rebuilds on Render to immediately distrust the compromised eMudhra intermediate certificates, ensuring secure TLS/HTTPS communication with Cloudinary media storage and MongoDB Atlas.",
      },
      {
        tag: "Critical",
        page: "Dependencies",
        title: "Full-Stack Zero-Vulnerability Dependency Audit",
        description:
          "Conducted an end-to-end vulnerability audit and patch cycle across both Backend and Frontend codebases. Remediated vulnerabilities in compression streams, Multer upload handling, body parsers, Axios adapters, and Vite dev server tooling to achieve 0 npm audit warnings.",
      },
    ],
  },
  {
    id: "oct-22-2026",
    date: "22 October 2026",
    title: "Post Interactions, User Lists Modal & Direct Link Sharing",
    description:
      "Engage with posts using Sparks, Reshares, and Archives. Tap counts to see who reacted, enjoy instant updates across all your profile tabs, view your sparked posts in a dedicated tab, and easily share direct links to profiles and posts.",
    updates: [
      {
        tag: "Feature",
        page: "Feed & Post Detail",
        title: "Spark Posts",
        description:
          "Show appreciation for posts you love with an instant Spark. All the posts you spark are neatly collected in a private Sparks tab on your profile so you can revisit them anytime.",
        link: "/feed",
      },
      {
        tag: "Feature",
        page: "Feed & Post Detail",
        title: "Reshare Posts",
        description:
          "Share standout posts with your followers by resharing them. Reshared posts appear directly on your profile's Reshares tab for others to discover.",
        link: "/feed",
      },
      {
        tag: "Feature",
        page: "Feed & Post Detail",
        title: "Archive Posts",
        description:
          "Privately bookmark posts to revisit whenever you want. Your saved posts are kept secure and can only be seen by you in your profile's Archived tab.",
        link: "/profile",
      },
      {
        tag: "Feature",
        page: "Feed & Post Detail",
        title: "See Who Sparked & Reshared",
        description:
          "Tap the number badge or down-arrow on any post to see the full list of people who sparked or reshared it, with quick buttons to visit their profiles.",
        link: "/feed",
      },
      {
        tag: "Performance",
        page: "Profile",
        title: "Cross-Tab Interaction Synchronization",
        description:
          "Interacting with posts (sparks, reshares, archives) now reflects across the entire application — including Images, Videos, Reshares, Archived, and Sparks tabs, as well as the Post Detail modal — without requiring page reloads.",
        link: "/profile",
      },
      {
        tag: "Feature",
        page: "Profile & Post Detail",
        title: "One-Click Profile & Post Sharing",
        description:
          "Easily share content with a handy copy-link button beside usernames, quick post share links in feeds, and dedicated post pages with live view counts.",
        link: "/profile",
      },
    ],
  },
  {
    id: "aug-15-2026",
    date: "15 August 2026",
    title: "Support & Inquiries System, Password & Email Management",
    description:
      "A complete support system — submit inquiries with categories and media, track their status, and receive admin responses. Plus secure account management for passwords and email.",
    updates: [
      {
        tag: "Feature",
        page: "Settings",
        title: "Change Email Address",
        description:
          "A brand-new Change Email page lets you securely update your account email. It requires password verification for security, and includes real-time validation — matching confirmation, duplicate detection, and format checks.",
        link: "/settings/change-email",
      },
      {
        tag: "Feature",
        page: "Settings",
        title: "Change Password",
        description:
          "You can now securely change your password directly from the account settings page, with complete session management to keep your account safe.",
        link: "/settings",
      },
      {
        tag: "Feature",
        page: "Contact Us",
        title: "Dynamic Contact Form",
        description:
          "A fully categorized contact form with support for text messages, image uploads, and video attachments. Choose from General, Feedback, Suggestion, Issue, Security, or Business Inquiry categories.",
        link: "/contact-us",
      },
      {
        tag: "Feature",
        page: "My Inquiries",
        title: "My Inquiries Dashboard",
        description:
          "Track all your submitted inquiries with a Pending/Responded toggler. View admin responses directly on your inquiry cards, or get a friendly 'Not responded yet' status for pending tickets.",
        link: "/my-inquiries",
      },
      {
        tag: "Performance",
        page: "Feed",
        title: "Smoother Feed Scrolling & Video Playback",
        description:
          "Fixed layout shift caused by posts jumping during load by using fixed-height media containers in both skeletons and cards. Videos now autoplay with sound as you scroll — only one plays at a time, and the previous pauses automatically. Added theme-aware letterbox backgrounds and native video poster attributes to eliminate visual flashes during transitions.",
        link: "/feed",
      },
    ],
  },
  {
    id: "july-1-2026",
    date: "1 July 2026",
    title: "Added Major Information Related Pages",
    description:
      "Added several new core pages to complete the platform's information architecture and provide better resources for users.",
    updates: [
      {
        tag: "Information",
        page: "Roadmap",
        title: "New Roadmap Page",
        description:
          "A completely revamped roadmap showcasing our upcoming features, performance targets, and community goals in a beautiful bento-box layout.",
        link: "/roadmap",
      },
      {
        tag: "Information",
        page: "About",
        title: "About Us Page",
        description:
          "Added an extensive About Us page detailing our mission, technology stack, and the journey from a simple authentication app to LookSphere.",
        link: "/about-us",
      },
      {
        tag: "Information",
        page: "FAQ",
        title: "Detailed FAQ Page",
        description:
          "Integrated a dedicated FAQ page to provide quick answers to common questions about accounts, security, and privacy.",
        link: "/faq",
      },
      {
        tag: "Legal",
        page: "Privacy Policy",
        title: "Privacy Policy",
        description:
          "Added a comprehensive Privacy Policy outlining data processing, database storage, and third-party integrations (Cloudinary, Vercel, Render).",
        link: "/privacy-policy",
      },
      {
        tag: "Legal",
        page: "Terms & Conditions",
        title: "Terms & Conditions",
        description:
          "Established Terms & Conditions explaining the rules of use for LookSphere, clarifying it is a non-commercial educational project.",
        link: "/terms-and-conditions",
      },
      {
        tag: "Enhancement",
        page: null,
        title: "Footer Navigation",
        description:
          "Expanded the global footer with organized links to all our new pages. Click here to see the new layout.",
        scrollToFooter: true,
      },
    ],
  },
  {
    id: "jun-23-2026",
    date: "23 June 2026",
    title: "Performance & UI Fixes",
    description:
      "We've got you covered! A major focus on mobile optimization, resolving GPU rendering glitches, and enhancing the overall touchscreen experience.",
    updates: [
      {
        tag: "Bugfix",
        page: null,
        title: "GPU Rasterization Mitigation",
        description:
          "Resolved severe screen tearing and horizontal line glitches on mid-tier mobile GPUs by adjusting glassmorphism and transparent backgrounds on touch devices.",
      },
      {
        tag: "Bugfix",
        page: null,
        title: "Mobile Hover Effects",
        description:
          "Stripped out hover-based interactions on mobile to prevent sticky-state bugs and improve scroll performance.",
      },
      {
        tag: "Bugfix",
        page: null,
        title: "Chrome Mobile Blur Fix",
        description:
          "Replaced performance-heavy backdrop filters on modals with high-opacity solid backgrounds for a smoother experience on Chromium browsers.",
      },
    ],
  },
];
