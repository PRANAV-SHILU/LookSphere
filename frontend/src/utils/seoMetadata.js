import { DEVELOPER_IDENTITY } from "./developerIdentity.js";
import { getWhatsNewIsoDate, WHATS_NEW_SEO_TAGS } from "./whatsNewData.js";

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

export function createTechArticleStructuredData(
  article,
  canonicalUrl,
  origin,
) {
  const tags = Array.isArray(article.tags)
    ? article.tags
        .filter((tag) => typeof tag === "string" && tag.trim())
        .map((tag) => tag.trim())
    : [];

  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title,
    description: article.description,
    image: new URL(DEFAULT_IMAGE_PATH, origin).href,
    datePublished: article.publishedAt,
    ...(tags.length ? { keywords: tags.join(", ") } : {}),
    author: {
      "@type": "Person",
      name: DEVELOPER_IDENTITY.name,
      image: new URL(DEVELOPER_IDENTITY.profileImageUrl, origin).href,
      sameAs: DEVELOPER_IDENTITY.sameAs,
    },
    mainEntityOfPage: canonicalUrl,
    url: canonicalUrl,
  };
}

export function createWhatsNewStructuredData(
  releases,
  canonicalUrl,
  title,
  description,
) {
  const isoDates = releases
    .map((release) => getWhatsNewIsoDate(release.date))
    .filter(Boolean)
    .sort();
  const dateModified = isoDates.at(-1) || undefined;

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: canonicalUrl,
    ...(dateModified ? { dateModified } : {}),
    keywords: WHATS_NEW_SEO_TAGS.join(", "),
    author: {
      "@type": "Person",
      name: DEVELOPER_IDENTITY.name,
      image: new URL(DEVELOPER_IDENTITY.profileImageUrl, canonicalUrl).href,
      sameAs: DEVELOPER_IDENTITY.sameAs,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: releases.map((release, index) => {
        const releaseUrl = `${canonicalUrl}#${encodeURIComponent(release.id)}`;
        const datePublished = getWhatsNewIsoDate(release.date);
        return {
          "@type": "ListItem",
          position: index + 1,
          name: release.title,
          url: releaseUrl,
          item: {
            "@type": "Article",
            headline: release.title,
            description: release.description,
            url: releaseUrl,
            ...(datePublished ? { datePublished } : {}),
            author: {
              "@type": "Person",
              name: DEVELOPER_IDENTITY.name,
              image: new URL(DEVELOPER_IDENTITY.profileImageUrl, canonicalUrl).href,
              sameAs: DEVELOPER_IDENTITY.sameAs,
            },
            hasPart: (release.updates || []).map((update, updateIndex) => {
              const cardUrl = `${canonicalUrl}#${encodeURIComponent(`${release.id}-${updateIndex + 1}`)}`;
              return {
                "@type": "CreativeWork",
                name: update.title,
                description: update.description,
                url: cardUrl,
                keywords: [update.tag, update.page]
                  .filter(Boolean)
                  .join(", "),
              };
            }),
          },
        };
      }),
    },
  };
}

export function createFaqStructuredData(
  items,
  canonicalUrl,
  title,
  description,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    name: title,
    description,
    url: canonicalUrl,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function createAboutPageStructuredData(
  canonicalUrl,
  title,
  description,
) {
  const origin = new URL(canonicalUrl).origin;
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: title,
    description,
    url: canonicalUrl,
    about: {
      "@type": "WebApplication",
      name: DEVELOPER_IDENTITY.projectName,
      url: `${origin}/`,
      applicationCategory: "SocialNetworkingApplication",
      operatingSystem: "Web",
    },
    author: {
      "@type": "Person",
      name: DEVELOPER_IDENTITY.name,
      jobTitle: DEVELOPER_IDENTITY.role,
      image: new URL(DEVELOPER_IDENTITY.profileImageUrl, origin).href,
      sameAs: DEVELOPER_IDENTITY.sameAs,
    },
  };
}

export function createRouteStructuredData(
  route,
  title,
  description,
  canonicalUrl,
) {
  if (!route?.indexable) return null;

  if (route.structuredDataStrategy.includes("WebSite")) {
    const developerId = `${new URL(canonicalUrl).origin}/#person`;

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
        {
          "@type": "Person",
          "@id": developerId,
          name: DEVELOPER_IDENTITY.name,
          jobTitle: DEVELOPER_IDENTITY.role,
          description: DEVELOPER_IDENTITY.biography,
          image: new URL(DEVELOPER_IDENTITY.profileImageUrl, canonicalUrl).href,
          url: `${new URL(canonicalUrl).origin}/`,
          sameAs: DEVELOPER_IDENTITY.sameAs,
        },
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
