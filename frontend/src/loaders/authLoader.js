import { redirect } from "react-router-dom";
import {
  getSeoRouteDefinition,
  SEO_CLASSIFICATION,
} from "../utils/seoRoutes.js";

export async function authLoader({ request }) {
  try {
    const stored = localStorage.getItem("user");
    const user = stored ? JSON.parse(stored) : null;
    const url = new URL(request.url);

    const path = url.pathname || "/";
    const route = getSeoRouteDefinition(path);
    const isPublicRoute =
      route.classification !== SEO_CLASSIFICATION.AUTHENTICATED_NOINDEX;

    if (!user && !isPublicRoute) {
      return redirect("/login");
    }

    return user;
  } catch (err) {
    console.log("auth loader error:", err);
    throw new Error("Can't authenticate user, try again later");
  }
}
