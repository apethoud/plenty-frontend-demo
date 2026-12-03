import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Unmount anything rendered by the previous test. Testing Library only does
// this automatically when Vitest globals are on, and they're off here so that
// every test imports `describe`/`it`/`expect` explicitly.
afterEach(() => {
  cleanup();
});
