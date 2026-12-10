import { readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import {
  createDeveloperProfileStructuredData,
  createPostStructuredData,
  DEFAULT_SOCIAL_IMAGE_DIMENSIONS,
} from "../src/utils/seoMetadata.js";
import { DEVELOPER_IDENTITY } from "../src/utils/developerIdentity.js";

const DEFAULT_SITE_URL = "https://looksphere.vercel.app";
const DEFAULT_IMAGE_ALT = "LookSphere social media platform by Pranav Shilu";
const INDEX_FILE = path.resolve(process.cwd(), "dist", "index.html");
const API_TIMEOUT_MS = 8000;
const SITEMAP_PAGE_SIZE = 10000;
const MAX_SITEMAP_PAGES = 1000;

const STATIC_PAGES = {
  "/": {
    title: "Home · LookSphere",
    description:
      "Welcome to LookSphere, a next-generation social media platform by Pranav Shilu. Spark posts, reshare creations, track support inquiries, and discover and connect with global creators.",
    heading: "LookSphere",
    indexable: true,
  },
  "/about-us": {
    title: "About Us · LookSphere",
    description:
      "Learn about LookSphere and the story behind its creation. Discover the mission of this modern social media platform built from scratch by Pranav Shilu.",
    heading: "About LookSphere",
    indexable: true,
  },
  [DEVELOPER_IDENTITY.profilePath]: {
    title: "Pranav Shilu - Full-Stack Developer and Creator · LookSphere",
    description: DEVELOPER_IDENTITY.biography,
    heading: DEVELOPER_IDENTITY.name,
    indexable: true,
  },
  "/creators": {
    title: "Creators · LookSphere",
    description:
      "Discover top creators, influencers, and trending profiles on LookSphere. Explore amazing content curated on the platform built by Pranav Shilu.",
    heading: "Discover Creators",
    indexable: true,
  },
  "/explore": {
    title: "Explore · LookSphere",
    description:
      "Explore trending content, viral videos, and discover new creators on LookSphere. Dive into the best of social media, brought to you by Pranav Shilu.",
    heading: "Explore LookSphere",
    indexable: true,
  },
  "/faq": {
    title: "FAQ · LookSphere",
    description:
      "Got questions? Find answers about LookSphere features, account management, and security in our FAQ section, maintained by developer Pranav Shilu.",
    heading: "Frequently Asked Questions",
    indexable: true,
  },
  "/feed": {
    title: "Feed · LookSphere",
    description:
      "Browse your LookSphere feed for the latest updates, photos, and videos from people you follow. Enjoy a seamless social experience crafted by Pranav Shilu.",
    heading: "LookSphere Feed",
    indexable: true,
  },
  "/privacy-policy": {
    title: "Privacy Policy · LookSphere",
    description:
      "Read the LookSphere Privacy Policy. Learn how we protect your data and ensure a secure, transparent social media experience developed by Pranav Shilu.",
    heading: "Privacy Policy",
    indexable: true,
  },
  "/roadmap": {
    title: "Roadmap · LookSphere",
    description:
      "Explore the development roadmap for LookSphere. See upcoming features and the future vision for the platform being built by developer Pranav Shilu.",
    heading: "LookSphere Roadmap",
    indexable: true,
  },
  "/terms-and-conditions": {
    title: "Terms and Conditions · LookSphere",
    description:
      "Review the Terms and Conditions for LookSphere. Understand the rules and guidelines for using the social platform created by full-stack developer Pranav Shilu.",
    heading: "Terms and Conditions",
    indexable: true,
  },
  "/whats-new": {
    title: "What's New · LookSphere",
    description:
      "Check out the latest features, updates, and release notes for LookSphere. See what developer Pranav Shilu has recently added to improve your experience.",
    heading: "What's New on LookSphere",
    indexable: true,
  },
  "/contact-us": {
    title: "Contact Us · LookSphere",
    description:
      "Get in touch with the LookSphere team. Send feedback, report issues, or inquire about business opportunities directly to developer Pranav Shilu.",
    heading: "Contact LookSphere",
    indexable: false,
  },
  "/edit-profile": {
    title: "Edit Profile · LookSphere",
    description:
      "Customize your LookSphere profile. Update your avatar, bio, and personal details to stand out in the community created by developer Pranav Shilu.",
    heading: "Edit Profile",
    indexable: false,
  },
  "/login": {
    title: "Login · LookSphere",
    description:
      "Login to LookSphere to access your personalized feed, interact with creators, and stay connected. A secure social experience developed by Pranav Shilu.",
    heading: "Login to LookSphere",
    indexable: false,
  },
  "/my-inquiries": {
    title: "My Inquiries · LookSphere",
    description:
      "Track the status of your support tickets and inquiries on LookSphere. Get fast, reliable assistance on the social platform developed by Pranav Shilu.",
    heading: "My Inquiries",
    indexable: false,
  },
  "/register": {
    title: "Register · LookSphere",
    description:
      "Join LookSphere today! Create your account to start sharing photos, videos, and connecting with a vibrant community. Built by Pranav Shilu.",
    heading: "Create a LookSphere Account",
    indexable: false,
  },
  "/settings": {
    title: "Settings · LookSphere",
    description:
      "Manage your LookSphere account settings and preferences.",
    heading: "Settings",
    indexable: false,
  },
  "/settings/change-email": {
    title: "Change Email · LookSphere",
    description:
      "Securely update your LookSphere account email address.",
    heading: "Change Email",
    indexable: false,
  },
  "/settings/change-password": {
    title: "Change Password · LookSphere",
    description:
      "Securely update and change your LookSphere account password.",
    heading: "Change Password",
    indexable: false,
  },
  "/admin/contact": {
    title: "Admin Contact · LookSphere",
    description:
      "LookSphere admin contact portal for managing and responding to support tickets.",
    heading: "Admin Contact",
    indexable: false,
  },
  "/admin/dashboard": {
    title: "Dashboard · LookSphere",
    description:
      "Access your LookSphere admin dashboard to manage posts, track analytics, and oversee platform activity.",
    heading: "Dashboard",
    indexable: false,
  },
  "/profile": {
    title: "Profile · LookSphere",
    description:
      "View user profiles, posts, and media on LookSphere.",
    heading: "Profile",
    indexable: false,
  },
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getAttribute(tag, name) {
  const match = tag.match(
    new RegExp(`\\b${name}\\s*=\\s*(["'])(.*?)\\1`, "i"),
  );
  return match?.[2] ?? null;
}

function setAttribute(tag, name, value) {
  const escapedValue = escapeHtml(value);
  const attributePattern = new RegExp(
    `(\\b${name}\\s*=\\s*)(["'])(.*?)\\2`,
    "i",
  );

  if (attributePattern.test(tag)) {
    return tag.replace(
      attributePattern,
      (_match, prefix, quote) => `${prefix}${quote}${escapedValue}${quote}`,
    );
  }

  return tag.replace(/\/?>$/, (ending) => ` ${name}="${escapedValue}"${ending}`);
}

function setMeta(html, selectorAttribute, selectorValue, content) {
  let updated = false;
  const result = html.replace(/<meta\b[^>]*>/gi, (tag) => {
    if (getAttribute(tag, selectorAttribute) !== selectorValue) return tag;

    updated = true;
    return setAttribute(tag, "content", content);
  });

  if (updated) return result;

  const selector = `${selectorAttribute}="${escapeHtml(selectorValue)}"`;
  const tag = `<meta ${selector} content="${escapeHtml(content)}" />`;
  return result.replace("</head>", `  ${tag}\n  </head>`);
}

function removeMeta(html, selectorAttribute, selectorValue) {
  return html.replace(/<meta\b[^>]*>/gi, (tag) =>
    getAttribute(tag, selectorAttribute) === selectorValue ? "" : tag,
  );
}

function setCanonical(html, canonicalUrl) {
  let updated = false;
  const result = html.replace(/<link\b[^>]*>/gi, (tag) => {
    if (getAttribute(tag, "rel")?.toLowerCase() !== "canonical") return tag;

    updated = true;
    return setAttribute(tag, "href", canonicalUrl);
  });

  if (updated) return result;
  return result.replace(
    "</head>",
    `  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\n  </head>`,
  );
}

function setStructuredData(html, structuredData) {
  const json = JSON.stringify(structuredData).replaceAll("<", "\\u003c");
  let updated = false;
  const result = html.replace(
    /<script\b(?=[^>]*\btype=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/i,
    (tag) => {
      updated = true;
      return tag.replace(
        /(<script\b[^>]*>)[\s\S]*?(<\/script>)/i,
        (_match, openingTag, closingTag) =>
          `${openingTag}${json}${closingTag}`,
      );
    },
  );

  if (updated) return result;
  return result.replace(
    "</head>",
    `  <script type="application/ld+json">${json}</script>\n  </head>`,
  );
}

function setRootContent(html, content) {
  return html.replace(
    /(<div\b(?=[^>]*\bid=["']root["'])[^>]*>)[\s\S]*?(<\/div>)/i,
    (_match, openingTag, closingTag) =>
      `${openingTag}${content}${closingTag}`,
  );
}

function resolveImage(image, origin) {
  try {
    const url = new URL(image || "/og-image.jpg", origin);
    if (url.protocol === "https:" || url.protocol === "http:") {
      return url.href;
    }
  } catch {
    return new URL("/og-image.jpg", origin).href;
  }

  return new URL("/og-image.jpg", origin).href;
}

function makeProfilePage(profile, username, canonicalUrl, siteUrl) {
  const displayName = `@${profile.username || username}`;
  const title = `${displayName} - LookSphere Profile`;
  const tagline =
    typeof profile.tagline === "string" ? profile.tagline.trim() : "";
  const profileImage =
    typeof profile.profileImage === "string" ? profile.profileImage : "";
  const description =
    tagline ||
    `Discover ${displayName}'s public profile on LookSphere.`;
  const image = resolveImage(profileImage, siteUrl);
  const usesDefaultImage = !profileImage;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: title,
    description,
    url: canonicalUrl,
    mainEntity: {
      "@type": "Person",
      name: displayName,
      url: canonicalUrl,
      image,
    },
  };
  const content = [
    `<main><h1>${escapeHtml(displayName)}</h1>`,
    `<p>${escapeHtml(description)}</p>`,
    profileImage
      ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(`${displayName} profile image`)}" />`
      : "",
    "</main>",
  ].join("");

  return {
    title,
    description,
    image,
    type: "profile",
    indexable: false,
    imageAlt: profileImage ? `Profile image for ${displayName}` : DEFAULT_IMAGE_ALT,
    imageWidth: usesDefaultImage
      ? DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width
      : null,
    imageHeight: usesDefaultImage
      ? DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height
      : null,
    structuredData,
    content,
  };
}

function makePostPage(post, canonicalUrl, siteUrl) {
  const username =
    typeof post.userId === "object" ? post.userId?.username : "";
  const author = username ? `@${username}` : "a LookSphere creator";
  const caption =
    typeof post.caption === "string" ? post.caption.trim() : "";
  const altText =
    typeof post.altText === "string" ? post.altText.trim() : "";
  const title = username ? `Post by ${author} - LookSphere` : "LookSphere Post";
  const description = caption
    ? `${caption} — Post by ${author} on LookSphere.`
    : altText
      ? `${altText} — Post by ${author} on LookSphere.`
      : `View a post by ${author} on LookSphere.`;
  const image = resolveImage(
    post.mediaType === "Image" ? post.mediaUrl : null,
    siteUrl,
  );
  const usesPostImage = post.mediaType === "Image" && Boolean(post.mediaUrl);
  const structuredData = createPostStructuredData(
    post,
    username,
    canonicalUrl,
  ) || {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: canonicalUrl,
  };
  const content = [
    `<main><h1>${escapeHtml(title)}</h1>`,
    `<p>${escapeHtml(description)}</p>`,
    post.mediaType === "Image" && post.mediaUrl
      ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(altText || caption || "LookSphere post")}" />`
      : "",
    "</main>",
  ].join("");

  return {
    title,
    description,
    image,
    type: "article",
    imageAlt: altText || caption || "LookSphere post shared by its creator",
    imageWidth: usesPostImage ? null : DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width,
    imageHeight: usesPostImage ? null : DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height,
    structuredData,
    content,
  };
}

export function injectSeoPage(html, page, canonicalUrl) {
  const metadata = [
    ["name", "description", page.description],
    [
      "name",
      "robots",
      page.indexable === false ? "noindex, nofollow" : "index, follow",
    ],
    [
      "property",
      "og:type",
      page.type === "article" || page.type === "profile"
        ? page.type
        : "website",
    ],
    ["property", "og:title", page.title],
    ["property", "og:description", page.description],
    ["property", "og:url", canonicalUrl],
    ["property", "og:image", page.image],
    ["property", "og:image:alt", page.imageAlt || page.title],
    [
      "property",
      "og:image:width",
      page.imageWidth ? String(page.imageWidth) : null,
    ],
    [
      "property",
      "og:image:height",
      page.imageHeight ? String(page.imageHeight) : null,
    ],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", page.title],
    ["name", "twitter:description", page.description],
    ["name", "twitter:url", canonicalUrl],
    ["name", "twitter:image", page.image],
    ["name", "twitter:image:alt", page.imageAlt || page.title],
  ];

  let result = html.replace(
    /<title\b[^>]*>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(page.title)}</title>`,
  );
  for (const [attribute, name, content] of metadata) {
    result =
      content === null
        ? removeMeta(result, attribute, name)
        : setMeta(result, attribute, name, content);
  }

  result = setCanonical(result, canonicalUrl);
  if (page.structuredData) {
    result = setStructuredData(result, page.structuredData);
  }
  return setRootContent(result, page.content);
}

function getSiteUrl() {
  try {
    return new URL(process.env.VITE_FRONTEND_URL || DEFAULT_SITE_URL).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

function getApiUrl(apiBaseUrl, endpoint) {
  const baseUrl = new URL(
    apiBaseUrl.endsWith("/") ? apiBaseUrl : `${apiBaseUrl}/`,
  );
  return new URL(endpoint.replace(/^\/+/, ""), baseUrl);
}

async function fetchJson(fetchImpl, url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), API_TIMEOUT_MS);

  try {
    const response = await fetchImpl(url, { signal: controller.signal });
    if (response.status === 404) return null;
    if (!response.ok) {
      throw new Error(`Metadata API returned HTTP ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function createSitemapUrlEntry(url, lastmod) {
  const validLastmod = lastmod ? new Date(lastmod) : null;
  const lastmodTag =
    validLastmod && !Number.isNaN(validLastmod.getTime())
      ? `<lastmod>${validLastmod.toISOString()}</lastmod>`
      : "";
  return `<url><loc>${escapeXml(url)}</loc>${lastmodTag}</url>`;
}

export function createStaticSitemapXml(siteOrigin) {
  const entries = Object.entries(STATIC_PAGES)
    .filter(([, page]) => page.indexable === true)
    .map(([pathname]) =>
      createSitemapUrlEntry(new URL(pathname, siteOrigin).href),
    );

  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join("")}</urlset>`;
}

export function createPostSitemapXml(posts, siteOrigin) {
  const entries = posts
    .filter((post) => /^[a-f\d]{24}$/i.test(post?.id || ""))
    .map((post) =>
      createSitemapUrlEntry(
        new URL(`/posts/${post.id}`, siteOrigin).href,
        post.lastmod,
      ),
    );

  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join("")}</urlset>`;
}

export function createSitemapIndexXml(siteOrigin, postCount) {
  const pageCount = Math.ceil(postCount / SITEMAP_PAGE_SIZE);
  const sitemapUrls = [
    new URL("/sitemap-static.xml", siteOrigin).href,
    ...Array.from(
      { length: Math.min(pageCount, MAX_SITEMAP_PAGES) },
      (_value, index) =>
        new URL(`/sitemap-posts-${index + 1}.xml`, siteOrigin).href,
    ),
  ];
  const entries = sitemapUrls
    .map((url) => `<sitemap><loc>${escapeXml(url)}</loc></sitemap>`)
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</sitemapindex>`;
}

function getRoute(url) {
  const requestedPath = url.searchParams.get("path") || "/";
  const pathName = `/${requestedPath.split("/").filter(Boolean).join("/")}`;
  if (
    !/^\/[A-Za-z0-9._/-]*$/.test(pathName) ||
    pathName.includes("..") ||
    pathName.includes("//")
  ) {
    return { type: "not-found", path: "/" };
  }

  if (pathName === "/sitemap.xml") {
    return { type: "sitemap-index" };
  }
  if (pathName === "/sitemap-static.xml") {
    return { type: "sitemap-static" };
  }
  const sitemapMatch = pathName.match(/^\/sitemap-posts-(\d+)\.xml$/);
  if (sitemapMatch) {
    const page = Number(sitemapMatch[1]);
    return Number.isSafeInteger(page) && page > 0
      ? { type: "sitemap-posts", page }
      : { type: "not-found", path: pathName };
  }

  const profileMatch = pathName.match(/^\/profile\/([\w.-]{1,39})$/);
  if (profileMatch) {
    const username = profileMatch[1];
    if (!/^[\w.-]{1,39}$/.test(username)) {
      return { error: "Invalid profile username" };
    }
    return { type: "profile", username };
  }
  const postMatch = pathName.match(/^\/posts\/([\w-]{1,128})$/);
  if (postMatch) {
    const id = postMatch[1];
    if (!/^[\w-]{1,128}$/.test(id)) {
      return { error: "Invalid post ID" };
    }
    return { type: "post", id };
  }
  const staticPage = STATIC_PAGES[pathName];
  if (staticPage) {
    return { type: "static", path: pathName, page: staticPage };
  }
  return { type: "not-found", path: pathName };
}

async function serveSitemap(req, res, route, { fetchImpl, apiBaseUrl, siteUrl }) {
  const siteOrigin = new URL(siteUrl).origin;
  let xml;

  try {
    if (route.type === "sitemap-static") {
      xml = createStaticSitemapXml(siteOrigin);
    } else {
      if (!apiBaseUrl) {
        throw new Error("VITE_API_URL is not configured for the sitemap function");
      }

      if (route.type === "sitemap-index") {
        const countUrl = getApiUrl(
          apiBaseUrl,
          "posts/sitemap?limit=0&page=1",
        );
        const payload = await fetchJson(fetchImpl, countUrl);
        const total = Number(payload?.total);
        if (!Number.isSafeInteger(total) || total < 0) {
          throw new Error("Sitemap API returned an invalid post count");
        }
        const pageCount = Math.ceil(total / SITEMAP_PAGE_SIZE);
        if (pageCount > MAX_SITEMAP_PAGES) {
          throw new Error("Sitemap post count exceeds the supported page limit");
        }
        xml = createSitemapIndexXml(siteOrigin, total);
      } else {
        const pageUrl = getApiUrl(
          apiBaseUrl,
          `posts/sitemap?limit=${SITEMAP_PAGE_SIZE}&page=${route.page}`,
        );
        const payload = await fetchJson(fetchImpl, pageUrl);
        if (!Array.isArray(payload?.data)) {
          throw new Error("Sitemap API returned an invalid post list");
        }
        xml = createPostSitemapXml(payload.data, siteOrigin);
      }
    }

    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=86400",
    );
    return res.status(200).send(req.method === "HEAD" ? "" : xml);
  } catch (error) {
    console.error("Sitemap generation failed:", error);
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    return res.status(503).send(
      req.method === "HEAD"
        ? ""
        : '<?xml version="1.0" encoding="UTF-8"?><error>Sitemap is temporarily unavailable</error>',
    );
  }
}

function makeDeveloperProfilePage(canonicalUrl, siteOrigin) {
  const identity = DEVELOPER_IDENTITY;
  const safeName = escapeHtml(identity.name);
  const safeTitle = escapeHtml(identity.title);
  const safeBiography = escapeHtml(identity.biography);
  const safeProjectDescription = escapeHtml(identity.projectDescription);
  const content = [
    `<main><h1>${safeName}</h1>`,
    `<p><strong>${safeTitle}</strong></p>`,
    `<p>${safeBiography}</p>`,
    `<section><h2>Building LookSphere</h2><p>${safeProjectDescription}</p>`,
    `<p>LookSphere is an ongoing project exploring media sharing, creator discovery, and social interactions.</p>`,
    `<p>Its development has grown from an authentication learning project into a full-stack application.</p></section>`,
    `<nav aria-label="Profile links">`,
    `<a href="${escapeHtml(identity.githubUrl)}" rel="noopener noreferrer">GitHub</a>`,
    `<a href="${escapeHtml(identity.linkedInUrl)}" rel="noopener noreferrer">LinkedIn</a>`,
    `<a href="${escapeHtml(identity.email)}">Contact</a>`,
    `<a href="${escapeHtml(identity.projectUrl)}">Visit LookSphere</a>`,
    `<a href="/about-us">About the project</a><a href="/roadmap">Project roadmap</a>`,
    `</nav></main>`,
  ].join("");

  return {
    title: "Pranav Shilu - Full-Stack Developer and Creator · LookSphere",
    description: identity.biography,
    image: new URL("/og-image.jpg", siteOrigin).href,
    imageAlt: DEFAULT_IMAGE_ALT,
    imageWidth: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width,
    imageHeight: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height,
    type: "profile",
    indexable: true,
    structuredData: createDeveloperProfileStructuredData(identity, siteOrigin),
    content,
    canonicalUrl,
  };
}

export function createSeoHandler({
  loadHtml = () => readFile(INDEX_FILE, "utf8"),
  fetchImpl = fetch,
  apiBaseUrl = process.env.VITE_API_URL,
  siteUrl = getSiteUrl(),
  logger = console,
} = {}) {
  return async function seoHandler(req, res) {
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.setHeader("Allow", "GET, HEAD");
      return res.status(405).send("Method not allowed");
    }

    const route = getRoute(new URL(req.url, "http://localhost"));
    if (
      route.type === "sitemap-index" ||
      route.type === "sitemap-static" ||
      route.type === "sitemap-posts"
    ) {
      return serveSitemap(req, res, route, {
        fetchImpl,
        apiBaseUrl,
        siteUrl,
      });
    }

    let html;
    let canonicalUrl;

    try {
      html = await loadHtml();
      const siteOrigin = new URL(siteUrl).origin;
      const pathname =
        route.type === "profile"
          ? `/profile/${encodeURIComponent(route.username)}`
          : route.type === "post"
            ? `/posts/${encodeURIComponent(route.id)}`
            : route.path;
      canonicalUrl = new URL(pathname, siteOrigin).href;
      let page;

      if (route.type === "static") {
        page =
          route.path === DEVELOPER_IDENTITY.profilePath
            ? makeDeveloperProfilePage(canonicalUrl, siteOrigin)
            : {
                ...route.page,
                image: new URL("/og-image.jpg", siteOrigin).href,
                imageAlt: DEFAULT_IMAGE_ALT,
                imageWidth: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width,
                imageHeight: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height,
                type: "website",
                structuredData:
                  route.path === "/"
                    ? undefined
                    : {
                        "@context": "https://schema.org",
                        "@type": "WebPage",
                        name: route.page.title,
                        description: route.page.description,
                        url: canonicalUrl,
                      },
                content: `<main><h1>${escapeHtml(route.page.heading)}</h1><p>${escapeHtml(route.page.description)}</p></main>`,
              };
        if (route.page.indexable === false) {
          page.structuredData = {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: route.page.title,
            url: canonicalUrl,
          };
        }
      } else if (route.type === "not-found") {
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        return res.status(404).send(
          req.method === "HEAD"
            ? ""
            : injectSeoPage(
                html,
                {
                  title: "Page not found - LookSphere",
                  description: "This LookSphere page could not be found.",
                  image: new URL("/og-image.jpg", siteOrigin).href,
                  imageAlt: DEFAULT_IMAGE_ALT,
                  imageWidth: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width,
                  imageHeight: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height,
                  type: "website",
                  indexable: false,
                  structuredData: {
                    "@context": "https://schema.org",
                    "@type": "WebPage",
                    name: "Page not found",
                    url: canonicalUrl,
                  },
                  content:
                    "<main><h1>Page not found</h1><p>This page could not be found.</p></main>",
                },
                canonicalUrl,
              ),
        );
      } else if (route.type === "profile") {
        if (!apiBaseUrl) {
          throw new Error("VITE_API_URL is not configured for the SEO function");
        }
        const apiUrl = getApiUrl(
          apiBaseUrl,
          `users?search=${encodeURIComponent(route.username)}`,
        );
        const payload = await fetchJson(fetchImpl, apiUrl);
        const users = Array.isArray(payload?.data) ? payload.data : [];
        const profile = users.find(
          (user) =>
            user.username?.toLowerCase() === route.username.toLowerCase(),
        );
        if (!profile) {
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          return res.status(404).send(
            req.method === "HEAD"
              ? ""
              : injectSeoPage(
                  html,
                  {
                    title: "Profile not found - LookSphere",
                    description: "This LookSphere profile could not be found.",
                    image: new URL("/og-image.jpg", siteOrigin).href,
                    imageAlt: DEFAULT_IMAGE_ALT,
                    imageWidth: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width,
                    imageHeight: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height,
                    type: "profile",
                    indexable: false,
                    structuredData: {
                      "@context": "https://schema.org",
                      "@type": "WebPage",
                      name: "Profile not found",
                      url: canonicalUrl,
                    },
                    content:
                      "<main><h1>Profile not found</h1><p>This profile could not be found.</p></main>",
                  },
                  canonicalUrl,
                ),
          );
        }
        page = makeProfilePage(profile, route.username, canonicalUrl, siteOrigin);
      } else {
        if (!apiBaseUrl) {
          throw new Error("VITE_API_URL is not configured for the SEO function");
        }
        const apiUrl = getApiUrl(
          apiBaseUrl,
          `posts/${encodeURIComponent(route.id)}`,
        );
        const payload = await fetchJson(fetchImpl, apiUrl);
        const post = payload?.data;
        if (!post) {
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          return res.status(404).send(
            req.method === "HEAD"
              ? ""
              : injectSeoPage(
                  html,
                  {
                    title: "Post not found - LookSphere",
                    description: "This LookSphere post could not be found.",
                    image: new URL("/og-image.jpg", siteOrigin).href,
                    imageAlt: DEFAULT_IMAGE_ALT,
                    imageWidth: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width,
                    imageHeight: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height,
                    type: "article",
                    indexable: false,
                    structuredData: {
                      "@context": "https://schema.org",
                      "@type": "WebPage",
                      name: "Post not found",
                      url: canonicalUrl,
                    },
                    content:
                      "<main><h1>Post not found</h1><p>This post could not be found.</p></main>",
                  },
                  canonicalUrl,
                ),
          );
        }
        page = makePostPage(post, canonicalUrl, siteOrigin);
      }

      const responseHtml = injectSeoPage(html, page, canonicalUrl);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader(
        "Cache-Control",
        page.indexable === false
          ? "private, no-store"
          : "public, s-maxage=60, stale-while-revalidate=300",
      );
      return res.status(200).send(req.method === "HEAD" ? "" : responseHtml);
    } catch (error) {
      logger.error("SEO metadata handler failed:", error);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      if (html && canonicalUrl) {
        const siteOrigin = new URL(siteUrl).origin;
        const fallbackHtml = injectSeoPage(
          html,
          {
            title: "Temporarily unavailable - LookSphere",
            description:
              "This LookSphere page is temporarily unavailable. Please try again shortly.",
            image: new URL("/og-image.jpg", siteOrigin).href,
            imageAlt: DEFAULT_IMAGE_ALT,
            imageWidth: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width,
            imageHeight: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height,
            type: "website",
            indexable: false,
            structuredData: {
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: "Temporarily unavailable",
              url: canonicalUrl,
            },
            content:
              "<main><h1>Temporarily unavailable</h1><p>Please try again shortly.</p></main>",
          },
          canonicalUrl,
        );
        res.setHeader("Cache-Control", "no-store");
        return res
          .status(503)
          .send(req.method === "HEAD" ? "" : fallbackHtml);
      }

      return res.status(503).send(
        req.method === "HEAD"
          ? ""
          : "<!doctype html><html lang=\"en\"><head><meta name=\"robots\" content=\"noindex, nofollow\"></head><body><h1>Temporarily unavailable</h1></body></html>",
      );
    }
  };
}

export default createSeoHandler();
