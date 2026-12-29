/* global URL, Request, process, console */
// Fails when an agent that asks for Markdown would get a 404.
//
// Agents are sent from /docs/<page>/ to /docs/<page>.md by middleware.mjs and
// by the conditional redirects in vercel.json. Pages in the llms-txt plugin's
// excludeRoutes (docusaurus.config.js) have no .md file, so all three files
// must agree on those pages. This script checks that:
//
// - each built page has a .md file, or agents stay on its HTML page and its .md
//   address redirects to that page
// - each moved page in vercel.json also redirects its .md address
//
// Run it after `npm run build` with `node scripts/check-agent-routes.mjs`. To
// check a different directory, give its path as an argument.

import fs from "node:fs";
import path from "node:path";
import middleware from "../middleware.mjs";

const SITE = "https://www.tigrisdata.com";
const AGENTS = [
  { accept: "text/markdown" },
  { accept: "*/*", "user-agent": "ClaudeBot/1.0" },
];
const buildDir = path.resolve(process.argv[2] || "build");
const { redirects } = JSON.parse(
  fs.readFileSync(new URL("../vercel.json", import.meta.url), "utf8"),
);

// vercel.json uses only literal paths and `:path(<regex>)` in its sources.
const rules = redirects.map((rule) => {
  const parts = rule.source.match(/^(.*?):path(\(.*\))(.*)$/);
  const literal = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (!parts && rule.source.includes(":")) {
    throw new Error(`Cannot read the redirect source ${rule.source}`);
  }
  const pattern = parts
    ? literal(parts[1]) + parts[2] + literal(parts[3])
    : literal(rule.source);
  return { ...rule, regex: new RegExp(`^${pattern}$`) };
});

function redirect(pathname, headers) {
  for (const rule of rules) {
    const match = pathname.match(rule.regex);
    const applies = (rule.has || []).every(({ key, value }) =>
      new RegExp(`^${value}$`).test(headers[key] || ""),
    );
    if (match && applies) {
      return rule.destination.replace(":path", () => match[1]);
    }
  }
  return null;
}

function middlewareTarget(pathname, headers) {
  const response = middleware(new Request(SITE + pathname, { headers }));
  const location = response.headers.get("location");
  return location && new URL(location).pathname;
}

const exists = (pathname) =>
  fs.existsSync(
    path.join(
      buildDir,
      pathname.replace(/^\/docs\//, "").replace(/(^|\/)$/, "$1index.html"),
    ),
  );

const pages = fs
  .readdirSync(buildDir, { recursive: true })
  .filter((file) => path.basename(file) === "index.html")
  .map((file) => `/docs/${file.split(path.sep).join("/").slice(0, -10)}`);
if (pages.length < 200) {
  console.error(`Only ${pages.length} pages in ${buildDir}. Build the docs.`);
  process.exit(1);
}

const failures = [];
const mdAddress = (page) =>
  page === "/docs/" ? "/docs/index.md" : `${page.slice(0, -1)}.md`;

for (const page of pages) {
  const md = mdAddress(page);
  const moved = redirect(page, {});
  if (moved) continue;
  for (const headers of AGENTS) {
    for (const [file, find] of [
      ["middleware.mjs", middlewareTarget],
      ["vercel.json", redirect],
    ]) {
      const target = find(page, headers);
      if (target && !exists(target)) {
        failures.push(`${file} sends agents from ${page} to missing ${target}`);
      }
    }
  }
  if (!exists(md) && redirect(md, {}) !== page) {
    failures.push(`vercel.json does not redirect ${md} to ${page}`);
  }
}

for (const { source, has } of redirects) {
  if (has || !source.endsWith("/")) continue;
  const target = redirect(mdAddress(source), {});
  if (!target || (target.startsWith("/docs/") && !exists(target))) {
    failures.push(
      `vercel.json has no working redirect for ${mdAddress(source)}`,
    );
  }
}

if (failures.length > 0) {
  console.error([...new Set(failures)].slice(0, 50).join("\n"));
  console.error(`\n${new Set(failures).size} problems.`);
  process.exit(1);
}
console.log(`Agents can reach all ${pages.length} pages.`);
