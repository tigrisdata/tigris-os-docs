/* global URL, Response */
import { next } from "@vercel/edge";

const STATIC_EXTENSIONS =
  /\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|eot|json|xml|txt|md|map)$/i;

// Known AI agent and bot User-Agent patterns
const AGENT_UA_PATTERNS = [
  /\bClaudeBot\b/i,
  /\bChatGPT-User\b/i,
  /\bGPTBot\b/i,
  /\bGoogle-Extended\b/i,
  /\bPerplexityBot\b/i,
  /\bCohere-AI\b/i,
  /\bOAI-SearchBot\b/i,
  /\bYouBot\b/i,
  /\bAI2Bot\b/i,
  /\bApplebot-Extended\b/i,
  /\bMeta-ExternalAgent\b/i,
  /\bMeta-ExternalFetcher\b/i,
  /\bFirecrawl\b/i,
  /\bJinaBot\b/i,
];

// Pages with no .md copy, because docusaurus.config.js lists them in the
// llms-txt plugin's excludeRoutes. Serve the HTML page to agents instead of a
// redirect to a .md file that does not exist. vercel.json repeats this list.
const HTML_ONLY =
  /^\/docs\/(about|changelog|legal|partner-integrations\/api)(\/|$)/;

export const config = {
  matcher: "/docs/:path*",
};

function isAgent(request) {
  const accept = request.headers.get("accept") || "";
  if (accept.includes("text/markdown")) {
    return true;
  }

  const ua = request.headers.get("user-agent") || "";
  return AGENT_UA_PATTERNS.some((pattern) => pattern.test(ua));
}

function rewriteToMarkdown(pathname, requestUrl) {
  // The @signalwire/docusaurus-plugin-llms-txt generates .md files at the
  // route path (e.g., build/overview.md). With baseUrl "/docs/", these are
  // served at /docs/<path>.md on the deployed site.
  //
  // Rewrite HTML URL to its .md equivalent:
  // /docs/overview/ -> /docs/overview.md
  // /docs/cli/cp/   -> /docs/cli/cp.md
  // /docs/          -> /docs/index.md
  const subpath = pathname.replace(/^\/docs\/?/, "").replace(/\/+$/, "");
  let mdPath;
  if (!subpath) {
    mdPath = "/docs/index.md";
  } else {
    mdPath = `/docs/${subpath}.md`;
  }

  return new Response(null, {
    status: 307,
    headers: {
      Location: new URL(mdPath, requestUrl).toString(),
      Vary: "Accept, User-Agent",
    },
  });
}

export default function middleware(request) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Skip static assets
  if (STATIC_EXTENSIONS.test(pathname)) {
    return next();
  }

  if (isAgent(request) && !HTML_ONLY.test(pathname)) {
    return rewriteToMarkdown(pathname, request.url);
  }

  // For normal HTML requests, add Link header pointing to llms.txt for discovery.
  // Intentionally omit Vary: User-Agent here to avoid CDN cache fragmentation —
  // Vercel Edge Middleware runs before the cache, so the redirect already handles
  // agent requests before this branch is reached.
  return next({
    headers: {
      Link: '</docs/llms.txt>; rel="alternate"; type="text/plain"',
      Vary: "Accept",
    },
  });
}
