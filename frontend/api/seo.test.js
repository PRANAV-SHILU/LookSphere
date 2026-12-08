import assert from "node:assert/strict";
import test from "node:test";
import { createSeoHandler, injectSeoPage } from "./seo.js";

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

test("injectSeoPage replaces route metadata and provides crawlable content", () => {
  const page = {
    title: "Post by @pranav - LookSphere",
    description: "A caption with $1 and <markup>.",
    image: "https://looksphere.vercel.app/post.jpg",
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
  assert.match(response.body, /"headline":"\$1 just launched \\u003ctoday>/);
});

test("static routes get route-specific metadata and private routes stay noindex", async () => {
  const handler = createSeoHandler({
    loadHtml: async () => indexHtml,
    siteUrl: "https://looksphere.vercel.app",
    logger: { error() {} },
  });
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
  assert.match(feedResponse.body, /<title>Feed · LookSphere<\/title>/);
  assert.match(feedResponse.body, /name="robots" content="index, follow"/);
  assert.match(feedResponse.body, /<h1>LookSphere Feed<\/h1>/);
  assert.match(loginResponse.body, /<title>Login · LookSphere<\/title>/);
  assert.match(
    loginResponse.body,
    /name="robots" content="noindex, nofollow"/,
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
