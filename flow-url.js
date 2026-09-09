export const FLOW_HOME_URL = "https://flow.google.com/";
export const FLOW_TAB_QUERY_PATTERNS = [
  "https://flow.google.com/*",
  "https://labs.google/*",
];

function parseFlowUrl(value) {
  try {
    const parsed = new URL(String(value || ""));
    if (parsed.protocol !== "https:") return null;
    if (parsed.hostname === "flow.google.com") return parsed;
    if (
      parsed.hostname === "labs.google" &&
      parsed.pathname.startsWith("/fx/tools/flow")
    ) {
      return parsed;
    }
  } catch {
    // Invalid and incomplete URLs are not Flow pages.
  }
  return null;
}

export function isFlowUrl(value) {
  return Boolean(parseFlowUrl(value));
}

export function isFlowProjectUrl(value) {
  return Boolean(parseFlowUrl(value)?.pathname.match(/\/project\/[^/]+/));
}

export function isFlowHomeUrl(value) {
  return isFlowUrl(value) && !isFlowProjectUrl(value);
}
