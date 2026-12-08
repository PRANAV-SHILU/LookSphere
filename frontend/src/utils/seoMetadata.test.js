import assert from "node:assert/strict";
import test from "node:test";
import {
  createPostStructuredData,
  getCanonicalUrl,
  resolveMetadataImage,
} from "./seoMetadata.js";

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
