import assert from "node:assert/strict";
import test from "node:test";
import { authLoader } from "./authLoader.js";

test("public discovery and developer profile routes are guest-accessible", async () => {
  const originalLocalStorage = Object.getOwnPropertyDescriptor(
    globalThis,
    "localStorage",
  );
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: () => null },
    writable: true,
  });

  try {
    const publicPaths = [
      "/feed",
      "/explore",
      "/creators",
      "/login",
      "/register",
      "/posts/post-123",
      "/pranav-shilu",
    ];

    for (const path of publicPaths) {
      const result = await authLoader({
        request: new Request(`https://looksphere.vercel.app${path}`),
      });
      assert.equal(result, null, `${path} should not redirect guests`);
    }

    const protectedResult = await authLoader({
      request: new Request("https://looksphere.vercel.app/settings"),
    });
    assert.equal(protectedResult.status, 302);
    assert.equal(protectedResult.headers.get("Location"), "/login");
  } finally {
    if (originalLocalStorage === undefined) {
      delete globalThis.localStorage;
    } else {
      Object.defineProperty(globalThis, "localStorage", originalLocalStorage);
    }
  }
});
