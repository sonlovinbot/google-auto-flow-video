import test from "node:test";
import assert from "node:assert/strict";

import {
  FLOW_HOME_URL,
  isFlowHomeUrl,
  isFlowProjectUrl,
  isFlowUrl,
} from "../flow-url.js";

test("recognises the current flow.google.com site", () => {
  assert.equal(FLOW_HOME_URL, "https://flow.google.com/");
  assert.equal(isFlowUrl("https://flow.google.com/"), true);
  assert.equal(
    isFlowProjectUrl(
      "https://flow.google.com/project/0b38c6bd-41cb-442c-ae3d-427c3665ce13",
    ),
    true,
  );
  assert.equal(isFlowHomeUrl("https://flow.google.com/"), true);
});

test("keeps legacy labs.google Flow links compatible", () => {
  assert.equal(
    isFlowUrl("https://labs.google/fx/tools/flow/project/legacy-id"),
    true,
  );
  assert.equal(
    isFlowProjectUrl("https://labs.google/fx/tools/flow/project/legacy-id"),
    true,
  );
  assert.equal(
    isFlowHomeUrl("https://labs.google/fx/tools/flow"),
    true,
  );
});

test("rejects non-Flow pages and malformed URLs", () => {
  assert.equal(isFlowUrl("https://example.com/project/not-flow"), false);
  assert.equal(isFlowUrl("not a url"), false);
  assert.equal(isFlowProjectUrl("https://flow.google.com/"), false);
  assert.equal(
    isFlowHomeUrl("https://flow.google.com/project/current-id"),
    false,
  );
});
