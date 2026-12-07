import { useEffect } from "react";
import {
  getCanonicalUrl,
  resolveMetadataImage,
} from "../utils/seoMetadata.js";

const DEFAULT_DESCRIPTION =
  "LookSphere is a next-gen social media platform by Pranav Shilu. Share photos, videos, connect with creators, and explore trending content. LookSphere by Pranav Shilu.";
const DEFAULT_IMAGE_ALT = "LookSphere social media platform by Pranav Shilu";

export default function useDocumentMetadata(
  title,
  description = DEFAULT_DESCRIPTION,
  noindex = false,
  options = {},
) {
  const {
    image,
    imageAlt = DEFAULT_IMAGE_ALT,
    openGraphType = "website",
    twitterCard = "summary_large_image",
  } = options;

  useEffect(() => {
    const originalTitle = document.title;
    const finalTitle = title ? `${title} · LookSphere` : "LookSphere";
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

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, value);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
      return { element, created, originalValue };
    };

    const metadataTags = [
      updateTag(
        'meta[name="description"]',
        "name",
        "description",
        finalDescription,
      ),
      updateTag('meta[name="author"]', "name", "author", "Pranav Shilu"),
      updateTag(
        'meta[name="robots"]',
        "name",
        "robots",
        noindex ? "noindex, nofollow" : "index, follow",
      ),
      updateTag(
        'meta[property="og:type"]',
        "property",
        "og:type",
        openGraphType,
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
        'meta[property="og:image:alt"]',
        "property",
        "og:image:alt",
        imageAlt,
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

    return () => {
      document.title = originalTitle;
      metadataTags.forEach(({ element, created, originalValue }) => {
        if (created) {
          element.remove();
        } else if (originalValue === null) {
          element.removeAttribute("content");
        } else {
          element.setAttribute("content", originalValue);
        }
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
    };
  }, [
    title,
    description,
    noindex,
    image,
    imageAlt,
    openGraphType,
    twitterCard,
  ]);
}
