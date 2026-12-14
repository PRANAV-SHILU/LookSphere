import { DEVELOPER_IDENTITY } from "./developerIdentity.js";

const DEFAULT_IMAGE_PATH = "/og-image.jpg";
export const DEFAULT_SOCIAL_IMAGE_DIMENSIONS = {
  width: 1376,
  height: 768,
};

export function getCanonicalUrl(location) {
  const pathname = location.pathname.replace(/\/+$/, "") || "/";
  return new URL(pathname, location.origin).href;
}

export function resolveMetadataImage(image, origin) {
  if (!image) {
    return new URL(DEFAULT_IMAGE_PATH, origin).href;
  }

  try {
    const imageUrl = new URL(image, origin);
    if (imageUrl.protocol === "http:" || imageUrl.protocol === "https:") {
      return imageUrl.href;
    }
  } catch {
    return new URL(DEFAULT_IMAGE_PATH, origin).href;
  }

  return new URL(DEFAULT_IMAGE_PATH, origin).href;
}

export function createDeveloperProfileStructuredData(identity, origin) {
  const profileUrl = new URL(identity.profilePath, origin).href;
  const projectUrl = new URL(identity.projectUrl, origin).href;
  const personId = `${profileUrl}#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${profileUrl}#profilepage`,
        name: `${identity.name} - ${identity.role}`,
        url: profileUrl,
        description: identity.biography,
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: identity.name,
        jobTitle: identity.role,
        description: identity.biography,
        url: profileUrl,
        image: new URL(identity.profileImagePath, origin).href,
        sameAs: identity.sameAs,
        creatorOf: {
          "@type": "WebApplication",
          name: identity.projectName,
          url: projectUrl,
          description: identity.projectDescription,
        },
      },
    ],
  };
}

export function createTechArticleStructuredData(
  article,
  canonicalUrl,
  origin,
) {
  const authorUrl = new URL(DEVELOPER_IDENTITY.profilePath, origin).href;

  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title,
    description: article.description,
    image: new URL(DEFAULT_IMAGE_PATH, origin).href,
    datePublished: article.publishedAt,
    author: {
      "@type": "Person",
      name: DEVELOPER_IDENTITY.name,
      url: authorUrl,
    },
    mainEntityOfPage: canonicalUrl,
    url: canonicalUrl,
  };
}

export function createRouteStructuredData(
  route,
  title,
  description,
  canonicalUrl,
  origin,
) {
  if (!route?.indexable) return null;

  if (route.structuredDataStrategy.includes("WebSite")) {
    const identityData = createDeveloperProfileStructuredData(
      DEVELOPER_IDENTITY,
      origin,
    );
    const person = identityData["@graph"].find(
      (entity) => entity["@type"] === "Person",
    );
    const developerId = `${new URL(DEVELOPER_IDENTITY.profilePath, origin).href}#person`;

    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          name: "LookSphere",
          url: canonicalUrl,
          description,
          creator: { "@id": developerId },
        },
        {
          "@type": "WebApplication",
          "@id": `${canonicalUrl}#application`,
          name: "LookSphere",
          url: canonicalUrl,
          applicationCategory: "SocialNetworkingApplication",
          operatingSystem: "Web",
          author: { "@id": developerId },
        },
        person,
      ],
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: canonicalUrl,
  };
}

export function createPostSeoMetadata(post, authorUsername) {
  const postId =
    typeof post?._id === "string" && post._id.trim() ? post._id.trim() : "post";
  const username =
    typeof authorUsername === "string" ? authorUsername.trim() : "";
  const author = username ? `@${username}` : "a LookSphere creator";
  const caption =
    typeof post?.caption === "string" ? post.caption.trim() : "";
  const altText =
    typeof post?.altText === "string" ? post.altText.trim() : "";
  const excerpt = (caption || altText)
    .replace(/\s+/g, " ")
    .slice(0, 100);
  const heading = `Post by ${author}`;
  const title = `${excerpt || heading} — Post ${postId} by ${author}`;
  const description = excerpt
    ? `${excerpt} — Shared by ${author} on LookSphere (post ${postId}).`
    : `View post ${postId} shared by ${author} on LookSphere.`;

  return { title, description, heading };
}

export function getPostImageAlt(post, authorUsername) {
  const altText =
    typeof post?.altText === "string" ? post.altText.trim() : "";
  if (altText) return altText;

  const username =
    typeof authorUsername === "string" ? authorUsername.trim() : "";
  const author = username ? `@${username}` : "a LookSphere creator";
  const caption =
    typeof post?.caption === "string"
      ? post.caption.trim().replace(/\s+/g, " ")
      : "";

  return caption
    ? `Post by ${author}: ${caption.slice(0, 120)}`
    : `Image shared by ${author} on LookSphere`;
}

export function createUserProfileStructuredData(
  profile,
  canonicalUrl,
  description,
  image,
) {
  const username =
    typeof profile.username === "string" ? profile.username : "";
  const displayName = `@${username || "creator"}`;

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${displayName} - LookSphere Profile`,
    description,
    url: canonicalUrl,
    mainEntity: {
      "@type": "Person",
      name: displayName,
      url: canonicalUrl,
      image,
    },
  };
}

export function createPostStructuredData(post, authorUsername, canonicalUrl) {
  const postId = post?._id;
  const authorName =
    typeof authorUsername === "string" ? authorUsername.trim() : "";

  if (!postId || !authorName) {
    return null;
  }

  const caption = typeof post.caption === "string" ? post.caption.trim() : "";
  const altText = typeof post.altText === "string" ? post.altText.trim() : "";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SocialMediaPosting",
    headline: caption || altText || `Post by @${authorName} on LookSphere`,
    author: {
      "@type": "Person",
      name: authorName,
    },
    url: canonicalUrl,
  };

  const description = altText || caption;
  if (description) {
    structuredData.description = description;
  }

  if (caption || altText) {
    structuredData.articleBody = caption
      ? altText
        ? `${caption} (Alt: ${altText})`
        : caption
      : altText;
  }

  if (post.mediaType === "Image" && post.mediaUrl) {
    const imageUrl = resolveMetadataImage(post.mediaUrl, canonicalUrl);
    if (imageUrl !== new URL("/og-image.jpg", canonicalUrl).href) {
      structuredData.image = imageUrl;
    }
  }

  if (post.createdAt) {
    const datePublished = new Date(post.createdAt);
    if (!Number.isNaN(datePublished.getTime())) {
      structuredData.datePublished = datePublished.toISOString();
    }
  }

  return structuredData;
}
