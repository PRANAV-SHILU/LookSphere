import assert from "node:assert/strict";
import test from "node:test";
import {
  createPostSeoMetadata,
  createRouteStructuredData,
  createDeveloperProfileStructuredData,
  createPostStructuredData,
  createTechArticleStructuredData,
  getPostImageAlt,
  getCanonicalUrl,
  resolveMetadataImage,
} from "../src/utils/seoMetadata.js";
import { DEVELOPER_IDENTITY } from "../src/utils/developerIdentity.js";
import { SEO_ROUTES } from "../src/utils/seoRoutes.js";

test("canonical URLs omit query strings, hashes, and trailing slashes", () => {
  assert.equal(
    getCanonicalUrl({
      origin: "https://looksphere.vercel.app",
      pathname: "/posts/123/",
      search: "?modal=1",
      hash: "#comments",
    }),
    "https://looksphere.vercel.app/posts/123",
  );
});

test("metadata images resolve to absolute HTTP URLs", () => {
  assert.equal(
    resolveMetadataImage("/post-image.jpg", "https://looksphere.vercel.app"),
    "https://looksphere.vercel.app/post-image.jpg",
  );
  assert.equal(
    resolveMetadataImage("javascript:alert(1)", "https://looksphere.vercel.app"),
    "https://looksphere.vercel.app/og-image.jpg",
  );
});

test("developer profile data describes the person and LookSphere relationship", () => {
  const structuredData = createDeveloperProfileStructuredData(
    DEVELOPER_IDENTITY,
    "https://looksphere.vercel.app",
  );
  const [profilePage, person] = structuredData["@graph"];

  assert.equal(
    profilePage["@type"],
    "ProfilePage",
  );
  assert.equal(
    profilePage.url,
    "https://looksphere.vercel.app/pranav-shilu",
  );
  assert.equal(person["@type"], "Person");
  assert.equal(person.name, "Pranav Shilu");
  assert.equal(person.jobTitle, DEVELOPER_IDENTITY.role);
  assert.equal(DEVELOPER_IDENTITY.name, "Pranav Shilu");
  assert.equal(DEVELOPER_IDENTITY.role, "Full-Stack Developer and Creator of LookSphere");
  assert.equal(DEVELOPER_IDENTITY.projectName, "LookSphere");
  assert.equal(DEVELOPER_IDENTITY.projectUrl, "https://looksphere.vercel.app/");
  assert.equal(
    DEVELOPER_IDENTITY.profilePath,
    new URL(DEVELOPER_IDENTITY.profilePath, DEVELOPER_IDENTITY.projectUrl).pathname,
  );
  assert.deepEqual(DEVELOPER_IDENTITY.sameAs, [
    DEVELOPER_IDENTITY.githubUrl,
    DEVELOPER_IDENTITY.linkedInUrl,
  ]);
  assert.equal(
    DEVELOPER_IDENTITY.lookSphereReadmeUrl,
    "https://github.com/PRANAV-SHILU/LookSphere#readme",
  );
  assert.equal(
    person.image,
    `https://looksphere.vercel.app${DEVELOPER_IDENTITY.profileImagePath}`,
  );
  assert.deepEqual(person.sameAs, DEVELOPER_IDENTITY.sameAs);
  assert.equal(person.creatorOf.name, "LookSphere");
  assert.equal(
    person.creatorOf.url,
    "https://looksphere.vercel.app/",
  );
});

test("technical article structured data identifies the canonical developer author", () => {
  const structuredData = createTechArticleStructuredData(
    {
      title: "LookSphere Architecture",
      description: "A technical overview of the LookSphere application.",
      publishedAt: "2026-12-12",
    },
    "https://looksphere.vercel.app/articles/looksphere-architecture",
    "https://looksphere.vercel.app",
  );

  assert.equal(structuredData["@type"], "TechArticle");
  assert.equal(
    structuredData.url,
    "https://looksphere.vercel.app/articles/looksphere-architecture",
  );
  assert.equal(
    structuredData.author.url,
    "https://looksphere.vercel.app/pranav-shilu",
  );
  assert.equal(structuredData.datePublished, "2026-12-12");
});

test("route structured data is route-specific for homepage and content pages", () => {
  const homepageData = createRouteStructuredData(
    SEO_ROUTES.home,
    SEO_ROUTES.home.title,
    SEO_ROUTES.home.description,
    "https://looksphere.vercel.app/",
    "https://looksphere.vercel.app",
  );
  const pageData = createRouteStructuredData(
    SEO_ROUTES.about,
    SEO_ROUTES.about.title,
    SEO_ROUTES.about.description,
    "https://looksphere.vercel.app/about-us",
    "https://looksphere.vercel.app",
  );

  assert.ok(homepageData["@graph"].some((entity) => entity["@type"] === "WebSite"));
  assert.ok(homepageData["@graph"].some((entity) => entity["@type"] === "WebApplication"));
  assert.equal(pageData["@type"], "WebPage");
  assert.equal(pageData.url, "https://looksphere.vercel.app/about-us");
  assert.equal(createRouteStructuredData(
    SEO_ROUTES.login,
    SEO_ROUTES.login.title,
    SEO_ROUTES.login.description,
    "https://looksphere.vercel.app/login",
    "https://looksphere.vercel.app",
  ), null);
});

test("post SEO titles and descriptions distinguish posts and supply useful image alt text", () => {
  const postA = {
    _id: "post-a",
    caption: "LookSphere release",
    userId: { username: "pranav" },
  };
  const postB = {
    _id: "post-b",
    caption: "LookSphere release",
    userId: { username: "pranav" },
  };
  const metadataA = createPostSeoMetadata(postA, "pranav");
  const metadataB = createPostSeoMetadata(postB, "pranav");

  assert.notEqual(metadataA.title, metadataB.title);
  assert.notEqual(metadataA.description, metadataB.description);
  assert.equal(metadataA.heading, "Post by @pranav");
  assert.equal(
    getPostImageAlt(postA, "pranav"),
    "Post by @pranav: LookSphere release",
  );
});

test("post structured data uses its canonical URL and omits invalid entities", () => {
  const structuredData = createPostStructuredData(
    {
      _id: "post-123",
      caption: "LookSphere launch",
      altText: "A creator sharing a launch post",
      mediaType: "Image",
      mediaUrl: "https://res.cloudinary.com/example/image.jpg",
      createdAt: "2026-11-30T12:00:00.000Z",
    },
    "pranav",
    "https://looksphere.vercel.app/posts/post-123",
  );

  assert.equal(structuredData.url, "https://looksphere.vercel.app/posts/post-123");
  assert.equal(structuredData.author.name, "pranav");
  assert.equal(structuredData.image, "https://res.cloudinary.com/example/image.jpg");
  assert.equal(structuredData.datePublished, "2026-11-30T12:00:00.000Z");
  assert.equal(
    createPostStructuredData(
      { _id: "post-123", caption: "Missing author" },
      "",
      "https://looksphere.vercel.app/posts/post-123",
    ),
    null,
  );

  const incompletePost = createPostStructuredData(
    {
      _id: "post-456",
      mediaType: "Image",
      mediaUrl: "javascript:alert(1)",
      createdAt: "not-a-date",
    },
    "creator",
    "https://looksphere.vercel.app/posts/post-456",
  );
  assert.equal("image" in incompletePost, false);
  assert.equal("datePublished" in incompletePost, false);
});
