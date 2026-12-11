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
        name: `${identity.name} - ${identity.title}`,
        url: profileUrl,
        description: identity.biography,
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: identity.name,
        jobTitle: identity.title,
        description: identity.biography,
        url: profileUrl,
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
