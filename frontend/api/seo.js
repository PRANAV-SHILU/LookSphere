import { readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import {
  createTechArticleStructuredData,
  createWhatsNewStructuredData,
  createFaqStructuredData,
  createAboutPageStructuredData,
  createPostStructuredData,
  createPostSeoMetadata,
  getPostImageAlt,
  createUserProfileStructuredData,
  DEFAULT_SOCIAL_IMAGE_DIMENSIONS,
} from "../src/utils/seoMetadata.js";
import { DEVELOPER_IDENTITY } from "../src/utils/developerIdentity.js";
import {
  SEO_CLASSIFICATION,
  SEO_STATIC_PAGES,
  SEO_ROUTES,
} from "../src/utils/seoRoutes.js";
import {
  SEO_FAQ_ITEMS,
  SEO_STATIC_CONTENT,
  STATIC_SITEMAP_LASTMOD,
} from "../src/utils/seoPageContent.js";
import {
  getTechnicalArticle,
  getTechnicalArticleTextParts,
  TECHNICAL_ARTICLES,
} from "../src/utils/technicalArticles.js";
import {
  getWhatsNewIsoDate,
  WHATS_NEW_DATA,
  WHATS_NEW_SEO_TAGS,
} from "../src/utils/whatsNewData.js";

const DEFAULT_SITE_URL = "https://looksphere.vercel.app";
const DEFAULT_IMAGE_ALT = "LookSphere social media platform by Pranav Shilu";
const FUNCTION_DIRECTORY = path.dirname(fileURLToPath(import.meta.url));
const INDEX_FILES = [...new Set([
  path.resolve(process.cwd(), "dist", "index.html"),
  path.resolve(process.cwd(), "frontend", "dist", "index.html"),
  path.resolve(FUNCTION_DIRECTORY, "..", "dist", "index.html"),
  path.resolve(FUNCTION_DIRECTORY, "..", "..", "dist", "index.html"),
])];
const API_TIMEOUT_MS = 8000;
const SITEMAP_PAGE_SIZE = 10000;
const MAX_SITEMAP_PAGES = 1000;

const STATIC_PAGES = Object.fromEntries(
  Object.entries(SEO_STATIC_PAGES).map(([pathname, page]) => [
    pathname,
    {
      title: page.title,
      description: page.description,
      heading: page.heading,
      indexable: page.indexable,
      classification: page.classification,
      canonicalStrategy: page.canonicalStrategy,
      structuredDataStrategy: page.structuredDataStrategy,
      nextAction: page.nextAction,
    },
  ]),
);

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

function setMultiMeta(html, selectorAttribute, selectorValue, values) {
  const cleaned = removeMeta(html, selectorAttribute, selectorValue);
  const validValues = Array.isArray(values)
    ? values
        .filter((value) => typeof value === "string" && value.trim())
        .map((value) => value.trim())
    : [];

  if (!validValues.length) return cleaned;

  const selector = `${selectorAttribute}="${escapeHtml(selectorValue)}"`;
  const tags = validValues
    .map((value) => `  <meta ${selector} content="${escapeHtml(value)}" />`)
    .join("\n");
  return cleaned.replace("</head>", `${tags}\n  </head>`);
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
  const title = `${displayName}'s profile · LookSphere`;
  const tagline =
    typeof profile.tagline === "string" ? profile.tagline.trim() : "";
  const profileImage =
    typeof profile.profileImage === "string" ? profile.profileImage : "";
  const description =
    tagline ||
    `Discover ${displayName}'s public profile on LookSphere.`;
  const image = resolveImage(profileImage, siteUrl);
  const usesDefaultImage = !profileImage;
  const structuredData = createUserProfileStructuredData(
    { ...profile, username: profile.username || username },
    canonicalUrl,
    description,
    image,
  );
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
    classification: SEO_ROUTES.publicProfile.classification,
    canonicalStrategy: SEO_ROUTES.publicProfile.canonicalStrategy,
    structuredDataStrategy:
      SEO_ROUTES.publicProfile.structuredDataStrategy,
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
  const postMetadata = createPostSeoMetadata(post, username);
  const description = postMetadata.description;
  const title = `${postMetadata.title} · LookSphere`;
  const postImageAlt = getPostImageAlt(post, username);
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
  const imageMarkup = usesPostImage
    ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(postImageAlt)}" />`
    : `<img src="${escapeHtml(image)}" alt="${escapeHtml(DEFAULT_IMAGE_ALT)}" width="${DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width}" height="${DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height}" />`;
  const content = [
    `<main><h1>${escapeHtml(postMetadata.heading)}</h1>`,
    `<p>${escapeHtml(description)}</p>`,
    imageMarkup,
    `<nav aria-label="Related LookSphere pages">`,
    `<a href="${username ? `/profile/${encodeURIComponent(username)}` : "/creators"}">${username ? `View ${escapeHtml(author)}'s profile` : "Discover creators"}</a>`,
    `<a href="/explore">Explore LookSphere</a></nav>`,
    "</main>",
  ].join("");

  const parsedCreatedAt = post.createdAt ? new Date(post.createdAt) : null;
  const publishedAt =
    parsedCreatedAt && !Number.isNaN(parsedCreatedAt.getTime())
      ? parsedCreatedAt.toISOString()
      : null;

  return {
    title,
    description,
    image,
    type: "article",
    articleAuthor: author,
    publishedAt,
    classification: SEO_ROUTES.post.classification,
    canonicalStrategy: SEO_ROUTES.post.canonicalStrategy,
    structuredDataStrategy: SEO_ROUTES.post.structuredDataStrategy,
    imageAlt: usesPostImage ? postImageAlt : DEFAULT_IMAGE_ALT,
    imageWidth: usesPostImage ? null : DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width,
    imageHeight: usesPostImage ? null : DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height,
    structuredData,
    content,
  };
}

function inferImageMimeType(imageUrl) {
  if (typeof imageUrl !== "string") return null;
  const cleanUrl = imageUrl.split("?")[0].toLowerCase();
  if (cleanUrl.endsWith(".jpg") || cleanUrl.endsWith(".jpeg")) {
    return "image/jpeg";
  }
  if (cleanUrl.endsWith(".png")) return "image/png";
  if (cleanUrl.endsWith(".webp")) return "image/webp";
  if (cleanUrl.endsWith(".gif")) return "image/gif";
  return null;
}

export function injectSeoPage(html, page, canonicalUrl) {
  const robotsContent =
    page.robots ||
    (page.indexable === false
      ? page.classification === SEO_CLASSIFICATION.PUBLIC_NOINDEX
        ? "noindex, follow"
        : "noindex, nofollow"
      : "index, follow");
  const isHttpsImage =
    typeof page.image === "string" && page.image.startsWith("https://");
  const metadata = [
    ["name", "description", page.description],
    ["name", "keywords", page.keywords ?? null],
    ["name", "robots", robotsContent],
    [
      "property",
      "og:type",
      page.type === "article" || page.type === "profile"
        ? page.type
        : "website",
    ],
    ["property", "og:site_name", "LookSphere by Pranav Shilu"],
    ["property", "og:locale", "en_US"],
    [
      "property",
      "article:published_time",
      page.type === "article" && page.publishedAt ? page.publishedAt : null,
    ],
    [
      "property",
      "article:author",
      page.type === "article" && page.articleAuthor
        ? page.articleAuthor
        : null,
    ],
    ["property", "og:title", page.title],
    ["property", "og:description", page.description],
    ["property", "og:url", canonicalUrl],
    ["property", "og:image", page.image],
    ["property", "og:image:secure_url", isHttpsImage ? page.image : null],
    ["property", "og:image:type", inferImageMimeType(page.image)],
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

  result = setMultiMeta(result, "property", "article:tag", page.articleTags);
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
  const whatsNewDates = WHATS_NEW_DATA.map((release) =>
    getWhatsNewIsoDate(release.date),
  )
    .filter(Boolean)
    .sort();
  const whatsNewLastmod = whatsNewDates.at(-1) || null;
  const entries = Object.entries(STATIC_PAGES)
    .filter(([, page]) => page.indexable === true)
    .map(([pathname]) =>
      createSitemapUrlEntry(
        new URL(pathname, siteOrigin).href,
        pathname === "/whats-new" ? whatsNewLastmod : STATIC_SITEMAP_LASTMOD,
      ),
    );
  const articleEntries = TECHNICAL_ARTICLES.map((article) =>
    createSitemapUrlEntry(
      new URL(`/articles/${article.id}`, siteOrigin).href,
      article.publishedAt,
    ),
  );

  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.concat(articleEntries).join("")}</urlset>`;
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
  const articleMatch = pathName.match(/^\/articles\/([a-z0-9-]{1,120})$/);
  if (articleMatch) {
    const article = getTechnicalArticle(articleMatch[1]);
    return article
      ? { type: "article", article }
      : { type: "not-found", path: pathName };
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

function renderTechnicalArticleText(text) {
  return getTechnicalArticleTextParts(text)
    .map((part) => {
      const content = escapeHtml(part.text);
      return part.href
        ? `<a href="${escapeHtml(part.href)}">${content}</a>`
        : content;
    })
    .join("");
}

function makeWhatsNewPage(canonicalUrl, siteOrigin) {
  const releaseMarkup = WHATS_NEW_DATA.map((release) => {
    const isoDate = getWhatsNewIsoDate(release.date);
    const timeMarkup = isoDate
      ? `<time datetime="${escapeHtml(isoDate)}">${escapeHtml(release.date)}</time>`
      : `<time>${escapeHtml(release.date)}</time>`;
    const cardsMarkup = (release.updates || [])
      .map((update, index) => {
        const cardId = `${release.id}-${index + 1}`;
        const label = [update.tag, update.page].filter(Boolean).join(" · ");
        const linkMarkup = update.link
          ? `<a href="${escapeHtml(update.link)}" aria-label="${escapeHtml(`Explore ${update.title}`)}">Explore Feature</a>`
          : "";
        return [
          `<section id="${escapeHtml(cardId)}">`,
          label ? `<p>${escapeHtml(label)}</p>` : "",
          `<h3>${escapeHtml(update.title)}</h3>`,
          `<p>${escapeHtml(update.description)}</p>`,
          linkMarkup,
          "</section>",
        ].join("");
      })
      .join("");

    return [
      `<article id="${escapeHtml(release.id)}">`,
      `<header><h2>${escapeHtml(release.title)}</h2>`,
      timeMarkup,
      release.isCritical ? "<p>Critical Security Advisory</p>" : "",
      `<p>${escapeHtml(release.description)}</p></header>`,
      cardsMarkup,
      "</article>",
    ].join("");
  }).join("");

  const content = [
    `<main><header><h1>${escapeHtml(SEO_ROUTES.whatsNew.heading)}</h1>`,
    `<p>${escapeHtml(SEO_ROUTES.whatsNew.description)}</p>`,
    `<img src="${new URL("/og-image.jpg", siteOrigin).href}" alt="${escapeHtml(DEFAULT_IMAGE_ALT)}" width="${DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width}" height="${DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height}" /></header>`,
    releaseMarkup,
    `<nav aria-label="Related LookSphere pages">`,
    `<a href="${escapeHtml(SEO_ROUTES.whatsNew.nextAction.href)}">${escapeHtml(SEO_ROUTES.whatsNew.nextAction.label)}</a>`,
    `<a href="/articles">Technical Articles</a>`,
    `</nav></main>`,
  ].join("");

  return {
    ...SEO_ROUTES.whatsNew,
    keywords: WHATS_NEW_SEO_TAGS.join(", "),
    image: new URL("/og-image.jpg", siteOrigin).href,
    imageAlt: DEFAULT_IMAGE_ALT,
    imageWidth: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width,
    imageHeight: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height,
    type: "website",
    structuredData: createWhatsNewStructuredData(
      WHATS_NEW_DATA,
      canonicalUrl,
      SEO_ROUTES.whatsNew.title,
      SEO_ROUTES.whatsNew.description,
    ),
    content,
  };
}

function makeTechnicalArticlesIndexPage(canonicalUrl, siteOrigin) {
  const content = [
    `<main><h1>${escapeHtml(SEO_ROUTES.articles.heading)}</h1>`,
    `<p>${escapeHtml(SEO_ROUTES.articles.description)}</p>`,
    `<img src="${new URL("/og-image.jpg", siteOrigin).href}" alt="${escapeHtml(DEFAULT_IMAGE_ALT)}" width="${DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width}" height="${DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height}" />`,
    `<ul>${TECHNICAL_ARTICLES.map((article) => [
      "<li>",
      `<h2><a href="/articles/${encodeURIComponent(article.id)}">${escapeHtml(article.title)}</a></h2>`,
      `<p>${escapeHtml(article.description)}</p>`,
      "</li>",
    ].join("")).join("")}</ul>`,
    `<img src="${escapeHtml(new URL(DEVELOPER_IDENTITY.profileImageUrl, siteOrigin).href)}" alt="${escapeHtml(DEVELOPER_IDENTITY.profileImageAlt)}" width="40" height="40" />`,
    `<p>By ${escapeHtml(DEVELOPER_IDENTITY.name)}</p>`,
    `<a href="${escapeHtml(SEO_ROUTES.articles.nextAction.href)}">${escapeHtml(SEO_ROUTES.articles.nextAction.label)}</a>`,
    "</main>",
  ].join("");

  return {
    ...SEO_ROUTES.articles,
    image: new URL("/og-image.jpg", siteOrigin).href,
    imageAlt: DEFAULT_IMAGE_ALT,
    imageWidth: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width,
    imageHeight: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height,
    type: "website",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: SEO_ROUTES.articles.title,
      description: SEO_ROUTES.articles.description,
      url: canonicalUrl,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: TECHNICAL_ARTICLES.map((article, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: article.title,
          url: new URL(`/articles/${article.id}`, siteOrigin).href,
        })),
      },
    },
    content,
  };
}

function makeTechnicalArticlePage(article, canonicalUrl, siteOrigin) {
  const title = `${article.title} · LookSphere`;
  const image = new URL("/og-image.jpg", siteOrigin).href;
  const articleIndex = TECHNICAL_ARTICLES.findIndex(
    (entry) => entry.id === article.id,
  );
  const previousArticle =
    articleIndex > 0 ? TECHNICAL_ARTICLES[articleIndex - 1] : null;
  const nextArticle =
    articleIndex >= 0 && articleIndex < TECHNICAL_ARTICLES.length - 1
      ? TECHNICAL_ARTICLES[articleIndex + 1]
      : null;
  const sections = article.sections
    .map((section) => {
      const paragraphs = (section.paragraphs || [])
        .map((paragraph) => {
          if (typeof paragraph === "string") {
            return `<p>${renderTechnicalArticleText(paragraph)}</p>`;
          }
          if (paragraph.highlight) {
            const type = paragraph.highlightType || "note";
            const label = paragraph.label
              ? `<strong>${escapeHtml(paragraph.label)}:</strong> `
              : "";
            return `<p data-highlight="${escapeHtml(type)}">${label}${renderTechnicalArticleText(paragraph.text)}</p>`;
          }
          return `<p>${renderTechnicalArticleText(paragraph.text)}</p>`;
        })
        .join("");
      const lists = (section.lists || [])
        .map((list) => {
          const tag = list.ordered ? "ol" : "ul";
          const listTitle = list.title
            ? `<h3>${escapeHtml(list.title)}</h3>`
            : "";
          const items = list.items
            .map((item) => `<li>${renderTechnicalArticleText(item)}</li>`)
            .join("");
          return `${listTitle}<${tag}>${items}</${tag}>`;
        })
        .join("");
      const tables = (section.tables || [])
        .map((table) => {
          const caption = table.caption
            ? `<caption>${escapeHtml(table.caption)}</caption>`
            : "";
          const headers = table.headers
            .map((header) => `<th scope="col">${escapeHtml(header)}</th>`)
            .join("");
          const rows = table.rows
            .map(
              (row) =>
                `<tr>${row
                  .map((cell) => `<td>${renderTechnicalArticleText(cell)}</td>`)
                  .join("")}</tr>`,
            )
            .join("");
          return `<table>${caption}<thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>`;
        })
        .join("");
      const codeBlocks = (section.codeBlocks || [])
        .map((block) => {
          const caption = block.label
            ? `<figcaption>${escapeHtml(block.label)}</figcaption>`
            : "";
          const languageClass = block.language
            ? ` class="language-${escapeHtml(block.language)}"`
            : "";
          return `<figure>${caption}<pre><code${languageClass}>${escapeHtml(block.code)}</code></pre></figure>`;
        })
        .join("");
      const sectionOpen = section.highlight
        ? `<section data-highlight="${escapeHtml(section.highlightType || "note")}">${
            section.highlightLabel
              ? `<p><strong>${escapeHtml(section.highlightLabel)}</strong></p>`
              : ""
          }`
        : "<section>";
      return [
        `${sectionOpen}<h2>${escapeHtml(section.heading)}</h2>`,
        paragraphs,
        lists,
        tables,
        codeBlocks,
        "</section>",
      ].join("");
    })
    .join("");
  const seriesNavigation =
    previousArticle || nextArticle
      ? [
          `<nav aria-label="Article series navigation">`,
          previousArticle
            ? `<a href="/articles/${encodeURIComponent(previousArticle.id)}">Previous: ${escapeHtml(previousArticle.title)}</a>`
            : "",
          nextArticle
            ? `<a href="/articles/${encodeURIComponent(nextArticle.id)}">Next: ${escapeHtml(nextArticle.title)}</a>`
            : "",
          `</nav>`,
        ].join("")
      : "";
  const content = [
    "<main><article>",
    `<header><h1>${escapeHtml(article.title)}</h1>`,
    `<p>${renderTechnicalArticleText(article.intro)}</p>`,
    `<img src="${escapeHtml(new URL(DEVELOPER_IDENTITY.profileImageUrl, canonicalUrl).href)}" alt="${escapeHtml(DEVELOPER_IDENTITY.profileImageAlt)}" width="40" height="40" />`,
    `<p>By ${escapeHtml(DEVELOPER_IDENTITY.name)}</p>`,
    `<time datetime="${escapeHtml(article.publishedAt)}">${escapeHtml(article.publishedAt)}</time></header>`,
    sections,
    seriesNavigation,
    `<footer><p>This article is part of the LookSphere project by ${escapeHtml(DEVELOPER_IDENTITY.name)}.</p>`,
    article.relatedLinks?.length
      ? `<nav aria-label="Related LookSphere pages">${article.relatedLinks.map((link) => `<a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`).join('<span aria-hidden="true"> &middot; </span>')}</nav>`
      : "",
    article.sourceDocs?.length
      ? `<nav aria-label="Source documentation on GitHub"><span>Source docs (<a href="${escapeHtml(DEVELOPER_IDENTITY.lookSphereReadmeUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>): </span>${article.sourceDocs.map((doc) => `<a href="${escapeHtml(doc.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(doc.label)}</a>`).join('<span aria-hidden="true"> &middot; </span>')}</nav>`
      : "",
    `<a href="/articles">All technical articles</a>`,
    `<nav aria-label="Connect with ${escapeHtml(DEVELOPER_IDENTITY.name)}">`,
    `<a href="${escapeHtml(DEVELOPER_IDENTITY.linkedInUrl)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`,
    `<span aria-hidden="true"> &middot; </span>`,
    `<a href="${escapeHtml(DEVELOPER_IDENTITY.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>`,
    `</nav></footer>`,
    "</article></main>",
  ].join("");

  const tags = Array.isArray(article.tags)
    ? article.tags
        .filter((tag) => typeof tag === "string" && tag.trim())
        .map((tag) => tag.trim())
    : [];

  return {
    title,
    description: article.description,
    keywords: tags.length ? tags.join(", ") : null,
    articleTags: tags,
    articleAuthor: DEVELOPER_IDENTITY.name,
    publishedAt: article.publishedAt || null,
    image,
    imageAlt: title,
    imageWidth: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width,
    imageHeight: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height,
    type: "article",
    indexable: true,
    classification: SEO_ROUTES.article.classification,
    canonicalStrategy: SEO_ROUTES.article.canonicalStrategy,
    structuredDataStrategy: SEO_ROUTES.article.structuredDataStrategy,
    structuredData: createTechArticleStructuredData(
      article,
      canonicalUrl,
      siteOrigin,
    ),
    content,
  };
}

export async function loadIndexHtml({
  indexFiles = INDEX_FILES,
  fetchImpl = fetch,
  siteUrl = DEFAULT_SITE_URL,
} = {}) {
  const missingFiles = [];
  for (const indexFile of indexFiles) {
    try {
      return await readFile(indexFile, "utf8");
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      missingFiles.push(indexFile);
    }
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), API_TIMEOUT_MS);
  const fallbackUrl = new URL("/index.html", new URL(siteUrl).origin);

  try {
    const response = await fetchImpl(fallbackUrl, {
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Static HTML fallback returned HTTP ${response.status}`);
    }

    const html = await response.text();
    if (
      !/<html\b/i.test(html) ||
      !/<div\b(?=[^>]*\bid=["']root["'])[^>]*>/i.test(html) ||
      !/<script\b[^>]*\bsrc=["'][^"']+["'][^>]*>/i.test(html)
    ) {
      throw new Error("Static HTML fallback is missing the production app shell");
    }
    return html;
  } catch (error) {
    throw new Error(
      `Built frontend index.html was not found. Checked: ${missingFiles.join(", ")}. Static fallback ${fallbackUrl.href} failed: ${error.message}`,
      { cause: error },
    );
  } finally {
    clearTimeout(timeout);
  }
}

export function createSeoHandler({
  fetchImpl = fetch,
  apiBaseUrl = process.env.VITE_API_URL,
  siteUrl = getSiteUrl(),
  logger = console,
  loadHtml = () => loadIndexHtml({ fetchImpl, siteUrl }),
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
      let pathname = route.path;
      if (route.type === "profile") {
        pathname = `/profile/${encodeURIComponent(route.username)}`;
      } else if (route.type === "post") {
        pathname = `/posts/${encodeURIComponent(route.id)}`;
      } else if (route.type === "article") {
        pathname = `/articles/${encodeURIComponent(route.article.id)}`;
      }
      canonicalUrl = new URL(pathname, siteOrigin).href;
      let page;

      if (route.type === "static") {
        if (route.path === "/articles") {
          page = makeTechnicalArticlesIndexPage(canonicalUrl, siteOrigin);
        } else if (route.path === "/whats-new") {
          page = makeWhatsNewPage(canonicalUrl, siteOrigin);
        } else {
          const sectionList =
            route.path === "/faq"
              ? SEO_FAQ_ITEMS.map(
                  (item) =>
                    `<section><h2>${escapeHtml(item.q)}</h2><p>${escapeHtml(item.a)}</p></section>`,
                ).join("")
              : (SEO_STATIC_CONTENT[route.path] || [])
                  .map((section) => {
                    const paragraphs = (section.paragraphs || [])
                      .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
                      .join("");
                    const list = section.items?.length
                      ? `<ul>${section.items
                          .map((item) => `<li>${escapeHtml(item)}</li>`)
                          .join("")}</ul>`
                      : "";
                    return `<section><h2>${escapeHtml(section.heading)}</h2>${paragraphs}${list}</section>`;
                  })
                  .join("");
          const structuredData =
            route.path === "/"
              ? undefined
              : route.path === "/faq"
                ? createFaqStructuredData(
                    SEO_FAQ_ITEMS,
                    canonicalUrl,
                    route.page.title,
                    route.page.description,
                  )
                : route.path === "/about-us"
                  ? createAboutPageStructuredData(
                      canonicalUrl,
                      route.page.title,
                      route.page.description,
                    )
                  : {
                      "@context": "https://schema.org",
                      "@type": "WebPage",
                      name: route.page.title,
                      description: route.page.description,
                      url: canonicalUrl,
                    };
          page = {
            ...route.page,
            image: new URL("/og-image.jpg", siteOrigin).href,
            imageAlt: DEFAULT_IMAGE_ALT,
            imageWidth: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width,
            imageHeight: DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height,
            type: "website",
            structuredData,
            content: [
              `<main><h1>${escapeHtml(route.page.heading)}</h1>`,
              `<p>${escapeHtml(route.page.description)}</p>`,
              `<img src="${new URL("/og-image.jpg", siteOrigin).href}" alt="${escapeHtml(DEFAULT_IMAGE_ALT)}" width="${DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width}" height="${DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height}" />`,
              sectionList,
              `<nav aria-label="Related LookSphere pages">`,
              `<a href="${escapeHtml(route.page.nextAction?.href || "/")}">${escapeHtml(route.page.nextAction?.label || "Explore LookSphere")}</a>`,
              `<a href="${route.path === "/about-us" ? "/articles" : "/about-us"}">${route.path === "/about-us" ? "Technical Articles" : "About LookSphere"}</a>`,
              `</nav></main>`,
            ].join(""),
          };
        }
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
                  robots: "noindex, follow",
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
                    robots: "noindex, follow",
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
      } else if (route.type === "post") {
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
                    robots: "noindex, follow",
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
      } else {
        page = makeTechnicalArticlePage(
          route.article,
          canonicalUrl,
          siteOrigin,
        );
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
