import assert from "node:assert/strict";
import test from "node:test";
import {
  getSeoRouteDefinition,
  SEO_CLASSIFICATION,
  SEO_ROUTE_PATHS,
  SEO_ROUTES,
  SEO_STATIC_PAGES,
  shouldNoindexRoute,
} from "../src/utils/seoRoutes.js";

test("every declared route has classification and metadata strategies", () => {
  for (const [pathname, route] of Object.entries(SEO_ROUTE_PATHS)) {
    assert.ok(
      Object.values(SEO_CLASSIFICATION).includes(route.classification),
      `${pathname} has a supported route classification`,
    );
    assert.ok(route.title, `${pathname} has a title strategy`);
    assert.ok(route.description, `${pathname} has a description strategy`);
    assert.equal(route.canonicalStrategy, "pathname");
    assert.ok(route.structuredDataStrategy, `${pathname} has a schema strategy`);
  }
});

test("static public-indexable routes have unique titles and descriptions", () => {
  const indexablePages = Object.entries(SEO_STATIC_PAGES).filter(
    ([, route]) =>
      route.classification === SEO_CLASSIFICATION.PUBLIC_INDEXABLE,
  );
  const titles = indexablePages.map(([, route]) => route.title);
  const descriptions = indexablePages.map(([, route]) => route.description);

  assert.equal(new Set(titles).size, titles.length);
  assert.equal(new Set(descriptions).size, descriptions.length);
  assert.ok(indexablePages.every(([, route]) => route.indexable));
});

test("dynamic profile is public-noindex while the account profile is protected", () => {
  assert.equal("/pranav-shilu" in SEO_ROUTE_PATHS, false);
  assert.equal(getSeoRouteDefinition("/pranav-shilu").indexable, false);
  assert.equal(
    getSeoRouteDefinition("/pranav-shilu").heading,
    SEO_ROUTES.notFound.heading,
  );
  assert.equal(
    getSeoRouteDefinition("/profile").classification,
    SEO_CLASSIFICATION.AUTHENTICATED_NOINDEX,
  );
  assert.equal(
    getSeoRouteDefinition("/profile/creator").classification,
    SEO_CLASSIFICATION.PUBLIC_NOINDEX,
  );
  assert.equal(
    getSeoRouteDefinition("/posts/post-123").classification,
    SEO_CLASSIFICATION.PUBLIC_INDEXABLE,
  );
  assert.equal(
    getSeoRouteDefinition("/articles/from-secureauth-to-looksphere").classification,
    SEO_CLASSIFICATION.PUBLIC_INDEXABLE,
  );
});

test("route handle policy forces noindex without overriding explicit noindex", () => {
  assert.equal(shouldNoindexRoute(false, SEO_ROUTES.publicProfile), true);
  assert.equal(shouldNoindexRoute(false, SEO_ROUTES.settings), true);
  assert.equal(shouldNoindexRoute(true, SEO_ROUTES.home), true);
  assert.equal(shouldNoindexRoute(false, SEO_ROUTES.home), false);
  assert.equal(shouldNoindexRoute(false, null), false);
});
