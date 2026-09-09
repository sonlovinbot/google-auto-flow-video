import test from "node:test";
import assert from "node:assert/strict";

import { injectScript } from "../injector.js";
import { state } from "../state.js";

test("injects into the active flow.google.com project tab", async () => {
  const previousChrome = globalThis.chrome;
  const previousTabId = state.flowTabId;
  let executed = null;

  globalThis.chrome = {
    runtime: { lastError: undefined },
    tabs: {
      query: async () => [
        {
          id: 42,
          url: "https://flow.google.com/project/current-project",
        },
      ],
      get: async () => ({ id: 42 }),
    },
    scripting: {
      executeScript: async (options) => {
        executed = options;
        return [{ result: "ok" }];
      },
    },
  };
  state.flowTabId = null;
  state.selectors = {};

  try {
    const result = await injectScript(() => "ok");
    assert.equal(result, "ok");
    assert.equal(executed?.target?.tabId, 42);
  } finally {
    state.flowTabId = previousTabId;
    globalThis.chrome = previousChrome;
  }
});
