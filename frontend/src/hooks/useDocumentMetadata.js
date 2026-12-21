import { useEffect, useMemo } from "react";
import { useMatches } from "react-router-dom";
import {
  DEFAULT_SOCIAL_IMAGE_DIMENSIONS,
  getCanonicalUrl,
  createRouteStructuredData,
  resolveMetadataImage,
} from "../utils/seoMetadata.js";
import {
  SEO_CLASSIFICATION,
  shouldNoindexRoute,
} from "../utils/seoRoutes.js";
import { HOME_DESCRIPTION } from "../utils/seoPageContent.js";

const DEFAULT_DESCRIPTION = HOME_DESCRIPTION;
const DEFAULT_IMAGE_ALT = "LookSphere social media platform by Pranav Shilu";

export default function useDocumentMetadata(
  title,
  description = DEFAULT_DESCRIPTION,
  noindex = false,
  options = {},
) {
  const matches = useMatches();
  const routeSeo = matches.reduce(
    (seo, match) => match.handle?.seo || seo,
    null,
  );
  const shouldNoindex = shouldNoindexRoute(noindex, routeSeo);
  const {
    image,
    imageAlt = DEFAULT_IMAGE_ALT,
    openGraphType = "website",
    twitterCard = "summary_large_image",
    fullTitle = false,
    keywords,
    articleTags,
    articleAuthor,
    publishedTime,
    structuredData,
  } = options;
  const keywordsContent = Array.isArray(keywords)
    ? keywords
        .filter((item) => typeof item === "string" && item.trim())
        .map((item) => item.trim())
        .join(", ") || null
    : typeof keywords === "string" && keywords.trim()
      ? keywords.trim()
      : null;
  const articleTagsKey = Array.isArray(articleTags)
    ? articleTags
        .filter((item) => typeof item === "string" && item.trim())
        .map((item) => item.trim())
        .join("\0")
    : "";
  const normalizedPublishedTime =
    typeof publishedTime === "string" && publishedTime.trim()
      ? publishedTime.trim()
      : null;
  const normalizedArticleAuthor =
    typeof articleAuthor === "string" && articleAuthor.trim()
      ? articleAuthor.trim()
      : null;
  const imageWidth =
    options.imageWidth ??
    (image ? null : DEFAULT_SOCIAL_IMAGE_DIMENSIONS.width);
  const imageHeight =
    options.imageHeight ??
    (image ? null : DEFAULT_SOCIAL_IMAGE_DIMENSIONS.height);
  const routeStructuredData = useMemo(
    () =>
      structuredData ??
      createRouteStructuredData(
        routeSeo,
        title ? (fullTitle ? title : `${title} · LookSphere`) : "LookSphere",
        description || `Explore ${title || "pages"} on LookSphere.`,
        getCanonicalUrl(window.location),
      ),
    [description, fullTitle, routeSeo, structuredData, title],
  );

  useEffect(() => {
    const originalTitle = document.title;
    const finalTitle = title
      ? fullTitle
        ? title
        : `${title} · LookSphere`
      : "LookSphere";
    const finalDescription =
      description || `Explore ${title || "pages"} on LookSphere.`;
    const canonicalUrl = getCanonicalUrl(window.location);
    const imageUrl = resolveMetadataImage(
      image,
      window.location.origin,
    );

    document.title = finalTitle;

    const updateTag = (selector, attribute, value, content) => {
      let element = document.querySelector(selector);
      const created = !element;
      const originalValue = element?.getAttribute("content") ?? null;

      if (content === null) {
        if (!element) return null;
        const parent = element.parentNode;
        const nextSibling = element.nextSibling;
        element.remove();
        return {
          element,
          created: false,
          originalValue,
          removed: true,
          parent,
          nextSibling,
        };
      }

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, value);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
      return { element, created, originalValue };
    };

    const isHttpsImage = imageUrl.startsWith("https://");
    const cleanImageUrl = imageUrl.split("?")[0].toLowerCase();
    const imageMimeType = cleanImageUrl.endsWith(".jpg") || cleanImageUrl.endsWith(".jpeg")
      ? "image/jpeg"
      : cleanImageUrl.endsWith(".png")
        ? "image/png"
        : cleanImageUrl.endsWith(".webp")
          ? "image/webp"
          : cleanImageUrl.endsWith(".gif")
            ? "image/gif"
            : null;
    const metadataTags = [
      updateTag(
        'meta[name="description"]',
        "name",
        "description",
        finalDescription,
      ),
      updateTag('meta[name="keywords"]', "name", "keywords", keywordsContent),
      updateTag('meta[name="author"]', "name", "author", "Pranav Shilu"),
      updateTag(
        'meta[name="robots"]',
        "name",
        "robots",
        shouldNoindex
          ? routeSeo?.classification === SEO_CLASSIFICATION.PUBLIC_NOINDEX
            ? "noindex, follow"
            : "noindex, nofollow"
          : "index, follow",
      ),
      updateTag(
        'meta[property="og:type"]',
        "property",
        "og:type",
        openGraphType,
      ),
      updateTag(
        'meta[property="article:published_time"]',
        "property",
        "article:published_time",
        normalizedPublishedTime,
      ),
      updateTag(
        'meta[property="article:author"]',
        "property",
        "article:author",
        openGraphType === "article" ? normalizedArticleAuthor : null,
      ),
      updateTag(
        'meta[property="og:title"]',
        "property",
        "og:title",
        finalTitle,
      ),
      updateTag(
        'meta[property="og:description"]',
        "property",
        "og:description",
        finalDescription,
      ),
      updateTag(
        'meta[property="og:site_name"]',
        "property",
        "og:site_name",
        "LookSphere by Pranav Shilu",
      ),
      updateTag('meta[property="og:locale"]', "property", "og:locale", "en_US"),
      updateTag(
        'meta[property="og:url"]',
        "property",
        "og:url",
        canonicalUrl,
      ),
      updateTag(
        'meta[property="og:image"]',
        "property",
        "og:image",
        imageUrl,
      ),
      updateTag(
        'meta[property="og:image:secure_url"]',
        "property",
        "og:image:secure_url",
        isHttpsImage ? imageUrl : null,
      ),
      updateTag(
        'meta[property="og:image:type"]',
        "property",
        "og:image:type",
        imageMimeType,
      ),
      updateTag(
        'meta[property="og:image:alt"]',
        "property",
        "og:image:alt",
        imageAlt,
      ),
      updateTag(
        'meta[property="og:image:width"]',
        "property",
        "og:image:width",
        imageWidth === null ? null : String(imageWidth),
      ),
      updateTag(
        'meta[property="og:image:height"]',
        "property",
        "og:image:height",
        imageHeight === null ? null : String(imageHeight),
      ),
      updateTag(
        'meta[name="twitter:card"]',
        "name",
        "twitter:card",
        twitterCard,
      ),
      updateTag(
        'meta[name="twitter:title"]',
        "name",
        "twitter:title",
        finalTitle,
      ),
      updateTag(
        'meta[name="twitter:description"]',
        "name",
        "twitter:description",
        finalDescription,
      ),
      updateTag(
        'meta[name="twitter:url"]',
        "name",
        "twitter:url",
        canonicalUrl,
      ),
      updateTag(
        'meta[name="twitter:image"]',
        "name",
        "twitter:image",
        imageUrl,
      ),
      updateTag(
        'meta[name="twitter:image:alt"]',
        "name",
        "twitter:image:alt",
        imageAlt,
      ),
    ];

    const existingArticleTagElements = Array.from(
      document.querySelectorAll('meta[property="article:tag"]'),
    ).map((element) => ({
      element,
      parent: element.parentNode,
      nextSibling: element.nextSibling,
    }));
    existingArticleTagElements.forEach(({ element }) => element.remove());
    const createdArticleTagElements = (
      articleTagsKey ? articleTagsKey.split("\0") : []
    ).map((tag) => {
      const element = document.createElement("meta");
      element.setAttribute("property", "article:tag");
      element.setAttribute("content", tag);
      document.head.appendChild(element);
      return element;
    });

    const canonicalLinks = document.querySelectorAll('link[rel="canonical"]');
    let canonicalLink = canonicalLinks[0];
    const canonicalCreated = !canonicalLink;
    const originalCanonical = canonicalLink?.getAttribute("href") ?? null;

    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalUrl);

    const duplicateCanonicals = Array.from(canonicalLinks).slice(1);
    duplicateCanonicals.forEach((element) => element.remove());

    const schemaScripts = Array.from(
      document.querySelectorAll('script[type="application/ld+json"]'),
    );
    let schemaScript = schemaScripts[0];
    const schemaCreated = routeStructuredData && !schemaScript;
    const originalSchema = schemaScript?.textContent ?? null;
    const removedSchemas = (routeStructuredData
      ? schemaScripts.slice(1)
      : schemaScripts
    ).map((element) => ({
      element,
      parent: element.parentNode,
      nextSibling: element.nextSibling,
    }));

    if (routeStructuredData) {
      if (!schemaScript) {
        schemaScript = document.createElement("script");
        schemaScript.type = "application/ld+json";
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = JSON.stringify(routeStructuredData).replaceAll(
        "<",
        "\\u003c",
      );
      removedSchemas.forEach(({ element }) => element.remove());
    } else {
      removedSchemas.forEach(({ element }) => element.remove());
    }

    return () => {
      document.title = originalTitle;
      metadataTags.filter(Boolean).forEach(
        ({
          element,
          created,
          originalValue,
          removed,
          parent,
          nextSibling,
        }) => {
          if (created) {
            element.remove();
          } else if (removed) {
            parent.insertBefore(
              element,
              nextSibling?.parentNode === parent ? nextSibling : null,
            );
          } else if (originalValue === null) {
            element.removeAttribute("content");
          } else {
            element.setAttribute("content", originalValue);
          }
        },
      );

      createdArticleTagElements.forEach((element) => element.remove());
      existingArticleTagElements.forEach(({ element, parent, nextSibling }) => {
        parent.insertBefore(
          element,
          nextSibling?.parentNode === parent ? nextSibling : null,
        );
      });

      if (canonicalCreated) {
        canonicalLink.remove();
      } else if (originalCanonical === null) {
        canonicalLink.removeAttribute("href");
      } else {
        canonicalLink.setAttribute("href", originalCanonical);
      }

      duplicateCanonicals.forEach((element) =>
        document.head.appendChild(element),
      );
      if (routeStructuredData) {
        if (schemaCreated) {
          schemaScript.remove();
        } else {
          schemaScript.textContent = originalSchema;
        }
      }
      removedSchemas.forEach(({ element, parent, nextSibling }) => {
        parent.insertBefore(
          element,
          nextSibling?.parentNode === parent ? nextSibling : null,
        );
      });
    };
  }, [
    title,
    description,
    noindex,
    shouldNoindex,
    routeSeo,
    image,
    imageAlt,
    openGraphType,
    twitterCard,
    fullTitle,
    keywordsContent,
    articleTagsKey,
    normalizedArticleAuthor,
    normalizedPublishedTime,
    imageWidth,
    imageHeight,
    routeStructuredData,
  ]);
}
