import { DEVELOPER_IDENTITY } from "./developerIdentity.js";

export const SEO_CLASSIFICATION = Object.freeze({
  PUBLIC_INDEXABLE: "public-indexable",
  PUBLIC_NOINDEX: "public-noindex",
  AUTHENTICATED_NOINDEX: "authenticated-noindex",
});

function defineRoute(
  classification,
  title,
  description,
  heading,
  schema,
  nextAction,
) {
  return Object.freeze({
    classification,
    indexable: classification === SEO_CLASSIFICATION.PUBLIC_INDEXABLE,
    title,
    description,
    heading,
    canonicalStrategy: "pathname",
    structuredDataStrategy: schema,
    nextAction,
  });
}

const publicIndexable = SEO_CLASSIFICATION.PUBLIC_INDEXABLE;
const publicNoindex = SEO_CLASSIFICATION.PUBLIC_NOINDEX;
const authenticatedNoindex = SEO_CLASSIFICATION.AUTHENTICATED_NOINDEX;

export const SEO_ROUTES = Object.freeze({
  home: defineRoute(
    publicIndexable,
    "Home · LookSphere",
    "Welcome to LookSphere, a next-generation social media platform by Pranav Shilu. Spark posts, reshare creations, track support inquiries, and discover and connect with global creators.",
    "LookSphere",
    "WebSite, WebApplication, and Person graph",
    { label: "Discover creators", href: "/creators" },
  ),
  about: defineRoute(
    publicIndexable,
    "About Us · LookSphere",
    "Learn about LookSphere and the story behind its creation. Discover the mission of this modern social media platform built from scratch by Pranav Shilu.",
    "About LookSphere",
    "WebPage",
    { label: "Meet the developer", href: "/pranav-shilu" },
  ),
  developer: defineRoute(
    publicIndexable,
    `${DEVELOPER_IDENTITY.name} - ${DEVELOPER_IDENTITY.role} · LookSphere`,
    DEVELOPER_IDENTITY.biography,
    DEVELOPER_IDENTITY.name,
    "ProfilePage and Person",
    {
      label: "Visit LookSphere",
      href: DEVELOPER_IDENTITY.projectUrl,
    },
  ),
  articles: defineRoute(
    publicIndexable,
    "Technical Articles · LookSphere",
    "Read technical articles about building LookSphere, its React and MERN architecture, and route-specific SEO for web applications.",
    "LookSphere Technical Articles",
    "CollectionPage",
    { label: "Meet the developer", href: DEVELOPER_IDENTITY.profilePath },
  ),
  article: defineRoute(
    publicIndexable,
    "{title} · LookSphere",
    "{description}",
    "{title}",
    "TechArticle",
    { label: "Meet the developer", href: DEVELOPER_IDENTITY.profilePath },
  ),
  creators: defineRoute(
    publicIndexable,
    "Creators · LookSphere",
    "Discover top creators, influencers, and trending profiles on LookSphere. Explore amazing content curated on the platform built by Pranav Shilu.",
    "Discover Creators",
    "WebPage",
    { label: "Explore recent posts", href: "/explore" },
  ),
  explore: defineRoute(
    publicIndexable,
    "Explore · LookSphere",
    "Explore trending content, viral videos, and discover new creators on LookSphere. Dive into the best of social media, brought to you by Pranav Shilu.",
    "Explore LookSphere",
    "WebPage",
    { label: "Visit the feed", href: "/feed" },
  ),
  faq: defineRoute(
    publicIndexable,
    "FAQ · LookSphere",
    "Got questions? Find answers about LookSphere features, account management, and security in our FAQ section, maintained by developer Pranav Shilu.",
    "Frequently Asked Questions",
    "WebPage",
    { label: "Discover creators", href: "/creators" },
  ),
  feed: defineRoute(
    publicIndexable,
    "Feed · LookSphere",
    "Browse your LookSphere feed for the latest updates, photos, and videos from people you follow. Enjoy a seamless social experience crafted by Pranav Shilu.",
    "LookSphere Feed",
    "WebPage",
    { label: "Discover creators", href: "/creators" },
  ),
  privacyPolicy: defineRoute(
    publicIndexable,
    "Privacy Policy · LookSphere",
    "Read the LookSphere Privacy Policy. Learn how we protect your data and ensure a secure, transparent social media experience developed by Pranav Shilu.",
    "Privacy Policy",
    "WebPage",
    { label: "Review the Terms and Conditions", href: "/terms-and-conditions" },
  ),
  roadmap: defineRoute(
    publicIndexable,
    "Roadmap · LookSphere",
    "Explore the development roadmap for LookSphere. See upcoming features and the future vision for the platform being built by developer Pranav Shilu.",
    "LookSphere Roadmap",
    "WebPage",
    { label: "See what's new", href: "/whats-new" },
  ),
  terms: defineRoute(
    publicIndexable,
    "Terms and Conditions · LookSphere",
    "Review the Terms and Conditions for LookSphere. Understand the rules and guidelines for using the social platform created by full-stack developer Pranav Shilu.",
    "Terms and Conditions",
    "WebPage",
    { label: "Read the Privacy Policy", href: "/privacy-policy" },
  ),
  whatsNew: defineRoute(
    publicIndexable,
    "What's New · LookSphere",
    "Check out the latest features, updates, and release notes for LookSphere. See what developer Pranav Shilu has recently added to improve your experience.",
    "What's New on LookSphere",
    "WebPage",
    { label: "Explore the roadmap", href: "/roadmap" },
  ),
  login: defineRoute(
    publicNoindex,
    "Login · LookSphere",
    "Login to LookSphere to access your personalized feed, interact with creators, and stay connected. A secure social experience developed by Pranav Shilu.",
    "Login to LookSphere",
    "WebPage",
  ),
  register: defineRoute(
    publicNoindex,
    "Register · LookSphere",
    "Join LookSphere today! Create your account to start sharing photos, videos, and connecting with a vibrant community. Built by Pranav Shilu.",
    "Create a LookSphere Account",
    "WebPage",
  ),
  notFound: defineRoute(
    publicNoindex,
    "Page Not Found · LookSphere",
    "This LookSphere page could not be found.",
    "Page not found",
    "WebPage",
  ),
  contact: defineRoute(
    authenticatedNoindex,
    "Contact Us · LookSphere",
    "Get in touch with the LookSphere team. Send feedback, report issues, or inquire about business opportunities directly to developer Pranav Shilu.",
    "Contact LookSphere",
    "WebPage",
  ),
  editProfile: defineRoute(
    authenticatedNoindex,
    "Edit Profile · LookSphere",
    "Customize your LookSphere profile. Update your avatar, bio, and personal details to stand out in the community created by developer Pranav Shilu.",
    "Edit Profile",
    "WebPage",
  ),
  myInquiries: defineRoute(
    authenticatedNoindex,
    "My Inquiries · LookSphere",
    "Track the status of your support tickets and inquiries on LookSphere. Get fast, reliable assistance on the social platform developed by Pranav Shilu.",
    "My Inquiries",
    "WebPage",
  ),
  settings: defineRoute(
    authenticatedNoindex,
    "Settings · LookSphere",
    "Manage your LookSphere account settings and preferences.",
    "Settings",
    "WebPage",
  ),
  changeEmail: defineRoute(
    authenticatedNoindex,
    "Change Email · LookSphere",
    "Securely update your LookSphere account email address.",
    "Change Email",
    "WebPage",
  ),
  changePassword: defineRoute(
    authenticatedNoindex,
    "Change Password · LookSphere",
    "Securely update and change your LookSphere account password.",
    "Change Password",
    "WebPage",
  ),
  adminContact: defineRoute(
    authenticatedNoindex,
    "Admin Contact · LookSphere",
    "LookSphere admin contact portal for managing and responding to support tickets.",
    "Admin Contact",
    "WebPage",
  ),
  adminDashboard: defineRoute(
    authenticatedNoindex,
    "Dashboard · LookSphere",
    "Access your LookSphere admin dashboard to manage posts, track analytics, and oversee platform activity.",
    "Dashboard",
    "WebPage",
  ),
  profile: defineRoute(
    authenticatedNoindex,
    "Profile · LookSphere",
    "View your LookSphere profile and manage your personal media.",
    "Profile",
    "ProfilePage",
  ),
  publicProfile: defineRoute(
    publicNoindex,
    "{username}'s profile · LookSphere",
    "{tagline} or Discover @{username}'s public profile on LookSphere.",
    "@{username}'s profile",
    "ProfilePage",
  ),
  post: defineRoute(
    publicIndexable,
    "Post by @{username} - LookSphere",
    "{caption or alt text} — Post by @{username} on LookSphere.",
    "LookSphere Post",
    "SocialMediaPosting with WebPage fallback",
  ),
  logout: defineRoute(
    authenticatedNoindex,
    "Logout · LookSphere",
    "Sign out of your LookSphere account.",
    "Logout",
    "WebPage",
  ),
});

export const SEO_ROUTE_PATHS = Object.freeze({
  "/": SEO_ROUTES.home,
  "/about-us": SEO_ROUTES.about,
  [DEVELOPER_IDENTITY.profilePath]: SEO_ROUTES.developer,
  "/articles": SEO_ROUTES.articles,
  "/articles/:id": SEO_ROUTES.article,
  "/creators": SEO_ROUTES.creators,
  "/explore": SEO_ROUTES.explore,
  "/faq": SEO_ROUTES.faq,
  "/feed": SEO_ROUTES.feed,
  "/privacy-policy": SEO_ROUTES.privacyPolicy,
  "/roadmap": SEO_ROUTES.roadmap,
  "/terms-and-conditions": SEO_ROUTES.terms,
  "/whats-new": SEO_ROUTES.whatsNew,
  "/login": SEO_ROUTES.login,
  "/register": SEO_ROUTES.register,
  "/contact-us": SEO_ROUTES.contact,
  "/edit-profile": SEO_ROUTES.editProfile,
  "/my-inquiries": SEO_ROUTES.myInquiries,
  "/settings": SEO_ROUTES.settings,
  "/settings/change-email": SEO_ROUTES.changeEmail,
  "/settings/change-password": SEO_ROUTES.changePassword,
  "/admin/contact": SEO_ROUTES.adminContact,
  "/admin/dashboard": SEO_ROUTES.adminDashboard,
  "/profile": SEO_ROUTES.profile,
  "/profile/:username": SEO_ROUTES.publicProfile,
  "/posts/:id": SEO_ROUTES.post,
  "/logout": SEO_ROUTES.logout,
});

export const SEO_STATIC_PAGES = Object.freeze(
  Object.fromEntries(
    Object.entries(SEO_ROUTE_PATHS).filter(
      ([pathname]) => !pathname.includes(":") && pathname !== "/logout",
    ),
  ),
);

export function getSeoRouteDefinition(pathname) {
  const normalizedPath =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const exactMatch = SEO_ROUTE_PATHS[normalizedPath];
  if (exactMatch) return exactMatch;

  if (/^\/profile\/[^/]+$/.test(normalizedPath)) {
    return SEO_ROUTES.publicProfile;
  }
  if (/^\/articles\/[a-z0-9-]+$/i.test(normalizedPath)) {
    return SEO_ROUTES.article;
  }
  if (/^\/posts\/[^/]+$/.test(normalizedPath)) {
    return SEO_ROUTES.post;
  }

  return SEO_ROUTES.notFound;
}

export function shouldNoindexRoute(noindex, routeSeo) {
  return Boolean(noindex || routeSeo?.indexable === false);
}
