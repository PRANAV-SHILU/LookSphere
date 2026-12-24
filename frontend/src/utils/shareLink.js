import { DEVELOPER_IDENTITY } from "./developerIdentity.js";

const OFFICIAL_SITE_ORIGIN = DEVELOPER_IDENTITY.projectUrl.replace(/\/+$/, "");

export function getShareUrl(pathname = "") {
  const origin =
    typeof window !== "undefined" && window.location?.origin
      ? window.location.origin
      : OFFICIAL_SITE_ORIGIN;
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${origin}${cleanPath}`;
}

export async function shareLink({ title, text, url }) {
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({ title, text, url });
      return "shared";
    } catch (error) {
      if (error?.name === "AbortError") {
        return "cancelled";
      }
    }
  }

  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      return "copied";
    } catch {
      return "failed";
    }
  }

  return "failed";
}
