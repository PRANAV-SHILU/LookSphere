import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  createSeoHandler,
  createStaticSitemapXml,
  injectSeoPage,
  loadIndexHtml,
} from "../api/seo.js";
import {
  SEO_CLASSIFICATION,
  SEO_STATIC_PAGES,
} from "../src/utils/seoRoutes.js";
import {
  getTechnicalArticleTextParts,
  TECHNICAL_ARTICLES,
} from "../src/utils/technicalArticles.js";
import {
  getWhatsNewIsoDate,
  WHATS_NEW_DATA,
  WHATS_NEW_SEO_TAGS,
} from "../src/utils/whatsNewData.js";

const indexHtml = `<!doctype html>
<html><head><title>LookSphere</title>
<meta name="description" content="Default description">
<meta name="robots" content="index, follow">
<meta property="og:type" content="website">
<meta property="og:title" content="LookSphere">
<meta property="og:description" content="Default description">
<meta property="og:url" content="https://looksphere.vercel.app/">
<meta property="og:image" content="https://looksphere.vercel.app/og-image.jpg">
<meta property="og:image:alt" content="LookSphere">
<meta property="og:image:width" content="1376">
<meta property="og:image:height" content="768">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="LookSphere">
<meta name="twitter:description" content="Default description">
<meta name="twitter:url" content="https://looksphere.vercel.app/">
<meta name="twitter:image" content="https://looksphere.vercel.app/og-image.jpg">
<meta name="twitter:image:alt" content="LookSphere">
<link rel="canonical" href="https://looksphere.vercel.app/">
<script type="application/ld+json">{"@type":"WebSite"}</script>
</head><body><div id="root"></div><script type="module" src="/src/main.jsx"></script></body></html>`;

function createResponse() {
  return {
    headers: {},
    statusCode: 0,
    body: "",
    setHeader(name, value) {
      this.headers[name] = value;
      return this;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    send(body) {
      this.body = body;
      return this;
    },
  };
}

function escapeForHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

test("built shell loader falls back to the deployed static index with app assets", async () => {
  const productionShell =
    '<!doctype html><html><head></head><body><div id="root"></div><script type="module" src="/assets/app.js"></script></body></html>';
  let requestedUrl;

  const html = await loadIndexHtml({
    indexFiles: [],
    fetchImpl: async (url, options) => {
      requestedUrl = url.href;
      assert.ok(options.signal instanceof AbortSignal);
      return {
        ok: true,
        text: async () => productionShell,
      };
    },
    siteUrl: "https://looksphere.example/subpath",
  });

  assert.equal(requestedUrl, "https://looksphere.example/index.html");
  assert.equal(html, productionShell);
});

test("built shell loader rejects an unavailable static fallback", async () => {
  await assert.rejects(
    loadIndexHtml({
      indexFiles: [],
      fetchImpl: async () => ({
        ok: false,
        status: 503,
        text: async () => "",
      }),
      siteUrl: "https://looksphere.example",
    }),
    /Static HTML fallback returned HTTP 503/,
  );
});

test("homepage JSON-LD and stable social image metadata are valid", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const jsonLd = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  assert.ok(jsonLd);

  const structuredData = JSON.parse(jsonLd[1]);
  assert.ok(
    structuredData["@graph"].some((entity) => entity["@type"] === "WebSite"),
  );
  assert.ok(
    structuredData["@graph"].some(
      (entity) => entity["@type"] === "WebApplication",
    ),
  );
  const person = structuredData["@graph"].find(
    (entity) => entity["@type"] === "Person",
  );
  assert.equal(person.name, "Pranav Shilu");
  assert.equal(person.url, "https://looksphere.vercel.app/");
  assert.doesNotMatch(html, /pranav-shilu/);
  assert.match(
    html,
    /property="og:image" content="https:\/\/looksphere\.vercel\.app\/og-image\.jpg"/,
  );
  assert.match(
    html,
    /name="twitter:image" content="https:\/\/looksphere\.vercel\.app\/og-image\.jpg"/,
  );
  assert.match(html, /property="og:image:alt" content="[^"]+"/);
  assert.match(html, /property="og:image:width" content="1376"/);
  assert.match(html, /property="og:image:height" content="768"/);
  assert.match(html, /name="twitter:image:alt" content="[^"]+"/);
});

test("static sitemap contains canonical indexable pages and excludes private routes", () => {
  const xml = createStaticSitemapXml("https://looksphere.vercel.app");

  assert.match(xml, /<loc>https:\/\/looksphere\.vercel\.app\/<\/loc>/);
  assert.match(xml, /<loc>https:\/\/looksphere\.vercel\.app\/feed<\/loc>/);
  for (const article of TECHNICAL_ARTICLES) {
    assert.match(
      xml,
      new RegExp(
        `<loc>https://looksphere\\.vercel\\.app/articles/${article.id}</loc>`,
      ),
    );
  }
  assert.doesNotMatch(
    xml,
    /\/profile\/|\/login|\/register|\/posts(?:<|\/)|<loc>https:\/\/looksphere\.vercel\.app\/pranav-shilu<\/loc>/,
  );
});

test("static sitemap route returns XML without needing the API", async () => {
  const handler = createSeoHandler({
    loadHtml: async () => indexHtml,
    siteUrl: "https://looksphere.vercel.app",
    logger: { error() {} },
  });
  const response = createResponse();

  await handler(
    { method: "GET", url: "/api/seo?path=%2Fsitemap-static.xml" },
    response,
  );

  assert.equal(response.statusCode, 200);
  assert.equal(response.headers["Content-Type"], "application/xml; charset=utf-8");
  assert.doesNotMatch(
    response.body,
    /<loc>https:\/\/looksphere\.vercel\.app\/pranav-shilu<\/loc>/,
  );
});

test("sitemap index references static and paginated post sitemaps", async () => {
  let requestedUrl;
  const handler = createSeoHandler({
    loadHtml: async () => indexHtml,
    apiBaseUrl: "https://api.looksphere.example/api",
    siteUrl: "https://looksphere.vercel.app",
    logger: { error() {} },
    fetchImpl: async (url) => {
      requestedUrl = new URL(url);
      return {
        ok: true,
        status: 200,
        json: async () => ({ total: 10001, data: [] }),
      };
    },
  });
  const response = createResponse();

  await handler(
    { method: "GET", url: "/api/seo?path=%2Fsitemap.xml" },
    response,
  );

  assert.equal(requestedUrl.pathname, "/api/posts/sitemap");
  assert.equal(requestedUrl.searchParams.get("limit"), "0");
  assert.equal(response.statusCode, 200);
  assert.equal(response.headers["Content-Type"], "application/xml; charset=utf-8");
  assert.match(response.body, /<sitemapindex/);
  assert.match(response.body, /\/sitemap-static\.xml/);
  assert.match(response.body, /\/sitemap-posts-1\.xml/);
  assert.match(response.body, /\/sitemap-posts-2\.xml/);
});

test("post sitemap uses canonical individual URLs and valid lastmod values", async () => {
  const handler = createSeoHandler({
    loadHtml: async () => indexHtml,
    apiBaseUrl: "https://api.looksphere.example/api",
    siteUrl: "https://looksphere.vercel.app",
    logger: { error() {} },
    fetchImpl: async (url) => {
      const requestUrl = new URL(url);
      assert.equal(requestUrl.pathname, "/api/posts/sitemap");
      assert.equal(requestUrl.searchParams.get("limit"), "10000");
      assert.equal(requestUrl.searchParams.get("page"), "1");
      return {
        ok: true,
        status: 200,
        json: async () => ({
          data: [
            {
              id: "507f1f77bcf86cd799439011",
              lastmod: "2026-12-01T10:00:00.000Z",
            },
            { id: "not-an-object-id", lastmod: "invalid" },
          ],
        }),
      };
    },
  });
  const response = createResponse();

  await handler(
    { method: "GET", url: "/api/seo?path=%2Fsitemap-posts-1.xml" },
    response,
  );

  assert.equal(response.statusCode, 200);
  assert.match(response.body, /<urlset/);
  assert.match(
    response.body,
    /<loc>https:\/\/looksphere\.vercel\.app\/posts\/507f1f77bcf86cd799439011<\/loc>/,
  );
  assert.match(response.body, /<lastmod>2026-12-01T10:00:00\.000Z<\/lastmod>/);
  assert.doesNotMatch(response.body, /not-an-object-id|\/posts<\/loc>/);
});

test("injectSeoPage replaces route metadata and provides crawlable content", () => {
  const page = {
    title: "Post by @pranav - LookSphere",
    description: "A caption with $1 and <markup>.",
    image: "https://looksphere.vercel.app/post.jpg",
    imageAlt: "A post by Pranav",
    imageWidth: 1200,
    imageHeight: 630,
    type: "article",
    structuredData: { "@type": "SocialMediaPosting", headline: "Launch" },
    content: "<main><h1>Post</h1></main>",
  };

  const html = injectSeoPage(
    indexHtml,
    page,
    "https://looksphere.vercel.app/posts/abc123",
  );

  assert.match(html, /<title>Post by @pranav - LookSphere<\/title>/);
  assert.match(
    html,
    /<meta name="description" content="A caption with \$1 and &lt;markup&gt;\.">/,
  );
  assert.match(html, /<meta property="og:type" content="article">/);
  assert.match(html, /property="og:image:alt" content="A post by Pranav"/);
  assert.match(html, /property="og:image:width" content="1200"/);
  assert.match(html, /property="og:image:height" content="630"/);
  assert.match(
    html,
    /<link rel="canonical" href="https:\/\/looksphere\.vercel\.app\/posts\/abc123">/,
  );
  assert.match(html, /<div id="root"><main><h1>Post<\/h1><\/main><\/div>/);
  assert.match(html, /"@type":"SocialMediaPosting"/);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
});

test("profile handler serves matching metadata from the public users API", async () => {
  let requestedUrl;
  const handler = createSeoHandler({
    loadHtml: async () => indexHtml,
    apiBaseUrl: "https://api.looksphere.example/api",
    siteUrl: "https://looksphere.vercel.app",
    logger: { error() {} },
    fetchImpl: async (url) => {
      requestedUrl = new URL(url);
      return {
        ok: true,
        status: 200,
        json: async () => ({
          data: [
            {
              username: "Pranav",
              tagline: "Building LookSphere",
              profileImage: "https://images.example/pranav.jpg",
            },
          ],
        }),
      };
    },
  });
  const response = createResponse();

  await handler(
    {
      method: "GET",
      url: "/api/seo?path=%2Fprofile%2Fpranav",
    },
    response,
  );

  assert.equal(requestedUrl.pathname, "/api/users");
  assert.equal(requestedUrl.searchParams.get("search"), "pranav");
  assert.equal(response.statusCode, 200);
  assert.match(response.body, /<h1>@Pranav<\/h1>/);
  assert.match(response.body, /name="robots" content="noindex, follow"/);
  assert.equal((response.body.match(/rel="canonical"/g) || []).length, 1);
  assert.ok(
    response.body.includes(
      'property="og:title" content="@Pranav&#39;s profile · LookSphere"',
    ),
  );
  assert.ok(
    response.body.includes(
      'property="og:description" content="Building LookSphere"',
    ),
  );
  assert.ok(
    response.body.includes(
      'property="og:url" content="https://looksphere.vercel.app/profile/pranav"',
    ),
  );
  assert.ok(
    response.body.includes(
      'property="og:image" content="https://images.example/pranav.jpg"',
    ),
  );
  assert.ok(
    response.body.includes(
      'name="twitter:image" content="https://images.example/pranav.jpg"',
    ),
  );
  assert.match(
    response.body,
    /<img src="https:\/\/images\.example\/pranav\.jpg" alt="@Pranav profile image" \/>/,
  );
  assert.match(response.body, /"@type":"ProfilePage"/);
  assert.match(response.body, /Building LookSphere/);
  assert.match(
    response.body,
    /https:\/\/looksphere\.vercel\.app\/profile\/pranav/,
  );
  assert.equal(response.headers["Content-Type"], "text/html; charset=utf-8");
});

test("post handler includes post metadata and does not break dollar-prefixed text", async () => {
  const handler = createSeoHandler({
    loadHtml: async () => indexHtml,
    apiBaseUrl: "https://api.looksphere.example/api/",
    siteUrl: "https://looksphere.vercel.app",
    logger: { error() {} },
    fetchImpl: async (url) => {
      assert.equal(new URL(url).pathname, "/api/posts/abc123");
      return {
        ok: true,
        status: 200,
        json: async () => ({
          data: {
            _id: "abc123",
            caption: "$1 just launched <today>",
            mediaType: "Image",
            mediaUrl: "https://images.example/post.jpg",
            userId: { username: "pranav" },
            createdAt: "2026-12-01T10:00:00.000Z",
          },
        }),
      };
    },
  });
  const response = createResponse();

  await handler(
    { method: "GET", url: "/api/seo?path=%2Fposts%2Fabc123" },
    response,
  );

  assert.equal(response.statusCode, 200);
  assert.match(response.body, /<meta property="og:type" content="article">/);
  assert.match(response.body, /&lt;today&gt;/);
  assert.match(
    response.body,
    /<title>\$1 just launched &lt;today&gt; — Post abc123 by @pranav · LookSphere<\/title>/,
  );
  assert.match(
    response.body,
    /<link rel="canonical" href="https:\/\/looksphere\.vercel\.app\/posts\/abc123">/,
  );
  assert.match(response.body, /<h1>Post by @pranav<\/h1>/);
  assert.equal((response.body.match(/<h1\b/g) || []).length, 1);
  assert.match(
    response.body,
    /<img src="https:\/\/images\.example\/post\.jpg" alt="Post by @pranav: \$1 just launched &lt;today&gt;" \/>/,
  );
  assert.match(response.body, /href="\/profile\/pranav"/);
  assert.match(response.body, /"headline":"\$1 just launched \\u003ctoday>/);
  assert.equal((response.body.match(/rel="canonical"/g) || []).length, 1);
  assert.ok(
    response.body.includes(
      'property="og:title" content="$1 just launched &lt;today&gt; — Post abc123 by @pranav · LookSphere"',
    ),
  );
  assert.ok(
    response.body.includes(
      'property="og:description" content="$1 just launched &lt;today&gt; — Shared by @pranav on LookSphere (post abc123)."',
    ),
  );
  assert.ok(
    response.body.includes(
      'property="og:url" content="https://looksphere.vercel.app/posts/abc123"',
    ),
  );
  assert.ok(
    response.body.includes(
      'property="og:image" content="https://images.example/post.jpg"',
    ),
  );
  assert.ok(
    response.body.includes(
      'name="twitter:image" content="https://images.example/post.jpg"',
    ),
  );
});

test("removed developer profile route returns a 404", async () => {
  const handler = createSeoHandler({
    loadHtml: async () => indexHtml,
    siteUrl: "https://looksphere.vercel.app",
    logger: { error() {} },
  });
  const response = createResponse();

  await handler(
    { method: "GET", url: "/api/seo?path=%2Fpranav-shilu" },
    response,
  );

  assert.equal(response.statusCode, 404);
  assert.match(response.body, /<h1>Page not found<\/h1>/);
  assert.match(response.body, /name="robots" content="noindex, follow"/);
  assert.match(
    response.body,
    /property="og:image" content="https:\/\/looksphere\.vercel\.app\/og-image\.jpg"/,
  );
  assert.match(
    response.body,
    /name="twitter:image" content="https:\/\/looksphere\.vercel\.app\/og-image\.jpg"/,
  );
});

test("technical article routes render unique metadata without developer profile links", async () => {
  const handler = createSeoHandler({
    loadHtml: async () => indexHtml,
    siteUrl: "https://looksphere.vercel.app",
    logger: { error() {} },
  });
  const titles = new Set();
  const descriptions = new Set();
  const articleIds = new Set(TECHNICAL_ARTICLES.map((article) => article.id));
  assert.equal(articleIds.size, TECHNICAL_ARTICLES.length);
  assert.equal(
    TECHNICAL_ARTICLES[0].id,
    "looksphere-release-notes-2026",
  );

  for (const article of TECHNICAL_ARTICLES) {
    const response = createResponse();
    const canonicalUrl = `https://looksphere.vercel.app/articles/${article.id}`;
    const articleText = [
      article.intro,
      ...article.sections.flatMap((section) => [
        ...(section.paragraphs || []).map((paragraph) =>
          typeof paragraph === "string" ? paragraph : paragraph.text,
        ),
        ...(section.lists || []).flatMap((list) => list.items || []),
        ...(section.tables || []).flatMap((table) =>
          (table.rows || []).flatMap((row) => row),
        ),
      ]),
    ];
    const contentLinks = articleText.flatMap(getTechnicalArticleTextParts);

    for (const link of [
      ...(article.relatedLinks || []),
      ...contentLinks.filter((part) => part.href),
    ]) {
      const articleTargetMatch = link.href.match(/^\/articles\/([a-z0-9-]+)$/);
      const isKnownRoute = articleTargetMatch
        ? articleIds.has(articleTargetMatch[1])
        : Boolean(SEO_STATIC_PAGES[link.href]);
      assert.ok(
        isKnownRoute,
        `${article.id} links to a known public page or article: ${link.href}`,
      );
    }

    assert.ok(
      (article.relatedLinks || []).some((link) =>
        link.href.startsWith("/articles/"),
      ),
      `${article.id} cross-links to at least one related article`,
    );
    assert.match(article.publishedAt, /^\d{4}-\d{2}-\d{2}$/);

    assert.ok(
      (article.relatedLinks || []).every(
        (relatedLink) => relatedLink.href !== "/pranav-shilu",
      ),
      `${article.id} has no developer profile link`,
    );

    await handler(
      {
        method: "GET",
        url: `/api/seo?path=${encodeURIComponent(`/articles/${article.id}`)}`,
      },
      response,
    );

    assert.equal(response.statusCode, 200);
    assert.doesNotMatch(response.body, /<img\b[^>]*og-image\.jpg/);
    assert.ok(
      response.body.includes(
        `<title>${escapeForHtml(article.title)} · LookSphere</title>`,
      ),
    );
    assert.ok(
      response.body.includes(
        `<meta name="description" content="${escapeForHtml(article.description)}">`,
      ),
    );
    assert.equal(
      (response.body.match(/rel="canonical"/g) || []).length,
      1,
    );
    assert.ok(
      response.body.includes(
        `<link rel="canonical" href="${canonicalUrl}">`,
      ),
    );
    assert.ok(
      response.body.includes(
        `property="og:title" content="${escapeForHtml(`${article.title} · LookSphere`)}"`,
      ),
    );
    assert.ok(
      response.body.includes(
        `property="og:description" content="${escapeForHtml(article.description)}"`,
      ),
    );
    assert.ok(
      response.body.includes(
        'property="og:image" content="https://looksphere.vercel.app/og-image.jpg"',
      ),
    );
    assert.ok(
      response.body.includes(
        `property="og:url" content="${canonicalUrl}"`,
      ),
    );
    assert.ok(
      Array.isArray(article.tags) && article.tags.length > 0,
      `${article.id} defines SEO tags`,
    );
    assert.equal(
      new Set(article.tags.map((tag) => tag.toLowerCase())).size,
      article.tags.length,
      `${article.id} has unique SEO tags`,
    );
    for (const requiredTag of [
      "LookSphere",
      "Pranav Shilu",
      "LookSphere by Pranav Shilu",
    ]) {
      assert.ok(
        article.tags.includes(requiredTag),
        `${article.id} includes required SEO tag: ${requiredTag}`,
      );
    }
    assert.ok(
      response.body.includes(
        `<meta name="keywords" content="${escapeForHtml(article.tags.join(", "))}"`,
      ),
      `${article.id} renders meta keywords from tags`,
    );
    assert.ok(
      response.body.includes(
        `<meta property="article:published_time" content="${escapeForHtml(article.publishedAt)}"`,
      ),
      `${article.id} renders article:published_time`,
    );
    assert.ok(
      response.body.includes(
        '<meta property="article:author" content="Pranav Shilu"',
      ),
      `${article.id} renders article:author`,
    );
    assert.ok(
      response.body.includes(
        '<meta property="og:site_name" content="LookSphere by Pranav Shilu"',
      ),
      `${article.id} renders og:site_name`,
    );
    assert.ok(
      response.body.includes('<meta property="og:locale" content="en_US"'),
      `${article.id} renders og:locale`,
    );
    assert.ok(
      response.body.includes(
        '<meta property="og:image:type" content="image/jpeg"',
      ),
      `${article.id} renders og:image:type`,
    );
    assert.ok(
      response.body.includes(
        '<meta property="og:image:secure_url" content="https://looksphere.vercel.app/og-image.jpg"',
      ),
      `${article.id} renders og:image:secure_url`,
    );
    assert.ok(
      response.body.includes(
        '<meta name="twitter:image" content="https://looksphere.vercel.app/og-image.jpg"',
      ),
      `${article.id} renders the social-sharing image`,
    );
    for (const tag of article.tags) {
      assert.ok(
        response.body.includes(
          `<meta property="article:tag" content="${escapeForHtml(tag)}"`,
        ),
        `${article.id} renders article:tag for ${tag}`,
      );
    }
    assert.ok(
      response.body.includes(
        "<p>By Pranav Shilu</p>",
      ),
    );
    if (article.id === "looksphere-security-and-privacy") {
      assert.match(
        response.body,
        /<a href="\/privacy-policy">Privacy Policy<\/a>/,
      );
      assert.match(
        response.body,
        /<a href="\/terms-and-conditions">Terms and Conditions<\/a>/,
      );
    }
    assert.doesNotMatch(response.body, /about-us#developer/);
    assert.doesNotMatch(response.body, /href="\/pranav-shilu(?:["?#])/);
    assert.doesNotMatch(response.body, /ProfilePage/);
    for (const relatedLink of article.relatedLinks || []) {
      assert.ok(
        response.body.includes(
          `<a href="${escapeForHtml(relatedLink.href)}">${escapeForHtml(relatedLink.label)}</a>`,
        ),
        `${article.id} renders its related link to ${relatedLink.href}`,
      );
    }
    assert.match(response.body, /<main><article>/);
    assert.match(
      response.body,
      /<nav aria-label="Article series navigation">/,
    );
    assert.ok(
      response.body.includes(
        '<a href="https://www.linkedin.com/in/pranavshilu/" target="_blank" rel="noopener noreferrer">LinkedIn</a>',
      ),
      `${article.id} renders LinkedIn link`,
    );
    assert.ok(
      response.body.includes(
        '<a href="https://github.com/PRANAV-SHILU" target="_blank" rel="noopener noreferrer">GitHub</a>',
      ),
      `${article.id} renders GitHub link`,
    );
    if (article.sections.some((section) => section.tables?.length)) {
      assert.match(response.body, /<table>/);
    }
    if (article.sections.some((section) => section.lists?.length)) {
      assert.match(response.body, /<(ul|ol)>/);
    }
    if (article.sections.some((section) => section.codeBlocks?.length)) {
      assert.match(response.body, /<pre><code/);
    }

    const structuredDataMatch = response.body.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    assert.ok(structuredDataMatch);
    const structuredData = JSON.parse(structuredDataMatch[1]);
    assert.equal(structuredData["@type"], "TechArticle");
    assert.equal(structuredData.url, canonicalUrl);
    assert.equal(structuredData.author["@type"], "Person");
    assert.equal(structuredData.author.name, "Pranav Shilu");
    assert.ok(Array.isArray(structuredData.author.sameAs));
    assert.ok(structuredData.author.sameAs.length >= 2);
    assert.equal(structuredData.keywords, article.tags.join(", "));

    const title = response.body.match(/<title>(.*?)<\/title>/)?.[1];
    const description = response.body.match(
      /<meta name="description" content="([^"]+)">/,
    )?.[1];
    assert.ok(!titles.has(title), `${article.id} title is unique`);
    assert.ok(!descriptions.has(description), `${article.id} description is unique`);
    titles.add(title);
    descriptions.add(description);
  }

  const indexResponse = createResponse();
  await handler(
    { method: "GET", url: "/api/seo?path=%2Farticles" },
    indexResponse,
  );
  assert.equal(indexResponse.statusCode, 200);
  assert.match(indexResponse.body, /"@type":"CollectionPage"/);
  for (const article of TECHNICAL_ARTICLES) {
    assert.ok(
      indexResponse.body.includes(
        `href="/articles/${article.id}"`,
      ),
      `/articles links to ${article.id}`,
    );
  }

  const missingResponse = createResponse();
  await handler(
    { method: "GET", url: "/api/seo?path=%2Farticles%2Fmissing-article" },
    missingResponse,
  );
  assert.equal(missingResponse.statusCode, 404);
  assert.match(missingResponse.body, /noindex, follow/);
});

test("static routes get route-specific metadata and private routes stay noindex", async () => {
  const handler = createSeoHandler({
    loadHtml: async () => indexHtml,
    siteUrl: "https://looksphere.vercel.app",
    logger: { error() {} },
  });

  test("every indexable static route has crawlable content, metadata, links, and a next action", async () => {
    const handler = createSeoHandler({
      loadHtml: async () => indexHtml,
      siteUrl: "https://looksphere.vercel.app",
      logger: { error() {} },
    });
    const routes = Object.entries(SEO_STATIC_PAGES).filter(
      ([, route]) =>
        route.classification === SEO_CLASSIFICATION.PUBLIC_INDEXABLE ||
        route.classification === SEO_CLASSIFICATION.PUBLIC_NOINDEX,
    );
    const titles = new Set();
    const descriptions = new Set();

    for (const [pathname, route] of routes) {
      const response = createResponse();
      await handler(
        {
          method: "GET",
          url: `/api/seo?path=${encodeURIComponent(pathname)}`,
        },
        response,
      );

      assert.equal(response.statusCode, 200, pathname);
      assert.equal((response.body.match(/<h1\b/g) || []).length, 1, pathname);
      assert.match(
        response.body,
        new RegExp(
          `<meta name="robots" content="${
            route.indexable
              ? "index, follow"
              : route.classification === SEO_CLASSIFICATION.PUBLIC_NOINDEX
                ? "noindex, follow"
                : "noindex, nofollow"
          }">`,
        ),
      );
      assert.ok(
        response.body.includes(`<title>${escapeHtmlForTest(route.title)}</title>`),
        `${pathname} has its unique title`,
      );
      assert.ok(
        response.body.includes(
          `<meta name="description" content="${escapeHtmlForTest(route.description)}">`,
        ),
        `${pathname} has its unique description`,
      );
      assert.ok(
        response.body.includes(
          `<link rel="canonical" href="https://looksphere.vercel.app${pathname}">`,
        ),
        `${pathname} has a clean canonical URL`,
      );
      assert.equal(
        (response.body.match(/rel="canonical"/g) || []).length,
        1,
        `${pathname} has exactly one canonical`,
      );
      assert.ok(
        response.body.includes(
          `<meta property="og:title" content="${escapeForHtml(route.title)}">`,
        ),
        `${pathname} has a matching Open Graph title`,
      );
      assert.ok(
        response.body.includes(
          `<meta property="og:description" content="${escapeForHtml(route.description)}">`,
        ),
        `${pathname} has a matching Open Graph description`,
      );
      assert.ok(
        response.body.includes(
          `<meta property="og:url" content="https://looksphere.vercel.app${pathname}">`,
        ),
        `${pathname} has a matching Open Graph URL`,
      );
      const expectedImage = "https://looksphere.vercel.app/og-image.jpg";
      assert.ok(
        response.body.includes(
          `<meta property="og:image" content="${expectedImage}">`,
        ),
        `${pathname} has the expected Open Graph image`,
      );
      assert.ok(
        response.body.includes(
          `<meta name="twitter:image" content="${expectedImage}">`,
        ),
        `${pathname} has the matching Twitter share image`,
      );
      assert.doesNotMatch(
        response.body,
        /<img\b[^>]*og-image\.jpg/,
        `${pathname} does not render the generic social image as page content`,
      );
      assert.match(response.body, /<a href="\/[^"]+">[^<]+<\/a>/);
      assert.match(response.body, /application\/ld\+json/);
      if (route.nextAction?.label && route.nextAction?.href) {
        assert.ok(
          response.body.includes(
            `href="${escapeHtmlForTest(route.nextAction.href)}">${escapeHtmlForTest(route.nextAction.label)}</a>`,
          ),
          `${pathname} renders its clear next action`,
        );
      }

      const title = response.body.match(/<title>(.*?)<\/title>/)?.[1];
      const description = response.body.match(
        /<meta name="description" content="([^"]+)">/,
      )?.[1];
      assert.ok(!titles.has(title), `${pathname} title is unique`);
      assert.ok(!descriptions.has(description), `${pathname} description is unique`);
      titles.add(title);
      descriptions.add(description);
    }
  });

  function escapeHtmlForTest(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }
  const feedResponse = createResponse();
  const loginResponse = createResponse();

  await handler(
    { method: "GET", url: "/api/seo?path=%2Ffeed" },
    feedResponse,
  );
  await handler(
    { method: "GET", url: "/api/seo?path=%2Flogin" },
    loginResponse,
  );

  assert.equal(feedResponse.statusCode, 200);
  assert.match(
    feedResponse.body,
    /<title>Community Feed — Photos &amp; Videos · LookSphere<\/title>/,
  );
  assert.match(feedResponse.body, /name="robots" content="index, follow"/);
  assert.match(feedResponse.body, /<h1>LookSphere Feed<\/h1>/);
  assert.match(
    feedResponse.body,
    /property="og:image" content="https:\/\/looksphere\.vercel\.app\/og-image\.jpg"/,
  );
  assert.doesNotMatch(feedResponse.body, /<img[^>]+og-image\.jpg/);
  assert.match(loginResponse.body, /<title>Login · LookSphere<\/title>/);
  assert.match(
    loginResponse.body,
    /name="robots" content="noindex, follow"/,
  );
});

test("dynamic API failures return a retryable shell with noindex metadata", async () => {
  const handler = createSeoHandler({
    loadHtml: async () => indexHtml,
    apiBaseUrl: undefined,
    siteUrl: "https://looksphere.vercel.app",
    logger: { error() {} },
  });
  const response = createResponse();

  await handler(
    { method: "GET", url: "/api/seo?path=%2Fposts%2Fabc123" },
    response,
  );

  assert.equal(response.statusCode, 503);
  assert.match(response.body, /noindex, nofollow/);
  assert.match(response.body, /src="\/src\/main.jsx"/);
  assert.match(response.body, /Temporarily unavailable/);
});

test("whats-new route renders full release and card SEO metadata and structured data", async () => {
  const handler = createSeoHandler({
    loadHtml: async () => indexHtml,
    siteUrl: "https://looksphere.vercel.app",
    logger: { error() {} },
  });
  const response = createResponse();

  await handler(
    { method: "GET", url: "/api/seo?path=%2Fwhats-new" },
    response,
  );

  assert.equal(response.statusCode, 200);
  assert.equal((response.body.match(/<h1\b/g) || []).length, 1);
  assert.ok(
    response.body.includes(
      `<meta name="keywords" content="${escapeForHtml(WHATS_NEW_SEO_TAGS.join(", "))}"`,
    ),
  );
  assert.ok(response.body.includes('<a href="/roadmap">Explore the roadmap</a>'));

  const structuredDataMatch = response.body.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  assert.ok(structuredDataMatch);
  const structuredData = JSON.parse(structuredDataMatch[1]);
  assert.equal(structuredData["@type"], "CollectionPage");
  assert.equal(structuredData.url, "https://looksphere.vercel.app/whats-new");
  assert.equal(structuredData.author["@type"], "Person");
  assert.equal(structuredData.author.name, "Pranav Shilu");
  assert.ok(Array.isArray(structuredData.author.sameAs));
  assert.equal(structuredData.keywords, WHATS_NEW_SEO_TAGS.join(", "));
  assert.equal(structuredData.mainEntity["@type"], "ItemList");
  assert.equal(
    structuredData.mainEntity.itemListElement.length,
    WHATS_NEW_DATA.length,
  );

  for (const [index, release] of WHATS_NEW_DATA.entries()) {
    const isoDate = getWhatsNewIsoDate(release.date);
    assert.ok(
      response.body.includes(`<article id="${escapeForHtml(release.id)}">`),
      `${release.id} renders as an article with anchor id`,
    );
    if (isoDate) {
      assert.ok(
        response.body.includes(`<time datetime="${isoDate}">`),
        `${release.id} renders ISO time element`,
      );
    }
    const listItem = structuredData.mainEntity.itemListElement[index];
    assert.equal(
      listItem.url,
      `https://looksphere.vercel.app/whats-new#${encodeURIComponent(release.id)}`,
    );
    assert.equal(listItem.item["@type"], "Article");
    assert.equal(listItem.item.hasPart.length, release.updates.length);

    for (const [uIdx, update] of release.updates.entries()) {
      const cardId = `${release.id}-${uIdx + 1}`;
      assert.ok(
        response.body.includes(`<section id="${escapeForHtml(cardId)}">`),
        `${cardId} renders as a semantic section`,
      );
      assert.ok(
        response.body.includes(`<h3>${escapeForHtml(update.title)}</h3>`),
        `${cardId} renders update title as h3`,
      );
      assert.equal(
        listItem.item.hasPart[uIdx].url,
        `https://looksphere.vercel.app/whats-new#${encodeURIComponent(cardId)}`,
      );
    }
  }

  const xml = createStaticSitemapXml("https://looksphere.vercel.app");
  assert.match(
    xml,
    /<loc>https:\/\/looksphere\.vercel\.app\/whats-new<\/loc><lastmod>[^<]+<\/lastmod>/,
  );
  for (const [pathname, route] of Object.entries(SEO_STATIC_PAGES)) {
    if (route.indexable) {
      const escapedUrl = `https://looksphere.vercel.app${pathname}`.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&",
      );
      assert.match(
        xml,
        new RegExp(`<loc>${escapedUrl}</loc><lastmod>[^<]+</lastmod>`),
        `${pathname} includes lastmod in sitemap-static.xml`,
      );
    }
  }
});

test("home, faq, and about-us serve rich SSR HTML and structured data", async () => {
  const handler = createSeoHandler({
    loadHtml: async () => indexHtml,
    siteUrl: "https://looksphere.vercel.app",
    logger: { error() {} },
  });

  const homeResponse = createResponse();
  await handler({ method: "GET", url: "/api/seo?path=%2F" }, homeResponse);
  assert.equal(homeResponse.statusCode, 200);
  assert.match(homeResponse.body, /<section><h2>LookSphere by Pranav Shilu/);
  const homeDescription = homeResponse.body.match(
    /<meta name="description" content="([^"]+)">/,
  )?.[1];
  assert.ok(homeDescription && homeDescription.length <= 155);
  assert.match(homeDescription, /LookSphere by Pranav Shilu/);

  const faqResponse = createResponse();
  await handler({ method: "GET", url: "/api/seo?path=%2Ffaq" }, faqResponse);
  assert.equal(faqResponse.statusCode, 200);
  assert.match(faqResponse.body, /<h2>Is LookSphere free to use\?<\/h2>/);
  const faqSchema = JSON.parse(
    faqResponse.body.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    )[1],
  );
  assert.equal(faqSchema["@type"], "FAQPage");
  assert.ok(faqSchema.mainEntity.length >= 10);

  const aboutResponse = createResponse();
  await handler(
    { method: "GET", url: "/api/seo?path=%2Fabout-us" },
    aboutResponse,
  );
  assert.equal(aboutResponse.statusCode, 200);
  assert.match(aboutResponse.body, /<h2>The Journey from SecureAuth to LookSphere<\/h2>/);
  const aboutSchema = JSON.parse(
    aboutResponse.body.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    )[1],
  );
  assert.equal(aboutSchema["@type"], "AboutPage");
  assert.equal(aboutSchema.author.name, "Pranav Shilu");
  assert.ok(Array.isArray(aboutSchema.author.sameAs));
});
