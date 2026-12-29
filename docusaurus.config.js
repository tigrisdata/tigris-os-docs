// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

/* eslint @typescript-eslint/no-var-requires: "off" */

// Needed for testing with environment variables locally
// On Vercel the environment variables are automatically injected
require("dotenv").config({ path: ".env.local" });

const { execFileSync } = require("node:child_process");

const tigrisConfig = require("./tigris.config");

// In a shallow clone, git gives the wrong last change date for most files.
// See scripts/fetch-git-history.js.
function hasFullGitHistory() {
  try {
    return (
      execFileSync("git", ["rev-parse", "--is-shallow-repository"], {
        encoding: "utf8",
      }).trim() === "false"
    );
  } catch {
    return false;
  }
}

const lightCodeTheme = require("prism-react-renderer").themes.github;
const darkCodeTheme = require("prism-react-renderer").themes.dracula;

const rb2bHeadTag =
  process.env.VERCEL_ENV === "production"
    ? [
        {
          tagName: "script",
          attributes: {},
          innerHTML:
            '(function(){var m=document.cookie.match(/(?:^|; )tigris_geo=([^;]*)/);var c=m?decodeURIComponent(m[1]):"";if(c!=="US"&&c!=="CA")return;if(window.reb2b)return;window.reb2b={loaded:true};var s=document.createElement("script");s.async=true;s.src="https://ddwl4m2hdecbv.cloudfront.net/b/Z6PVLHQKD16R/Z6PVLHQKD16R.js.gz";var f=document.getElementsByTagName("script")[0];f.parentNode.insertBefore(s,f);})();',
        },
      ]
    : [];

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Tigris Object Storage Documentation",
  tagline: "Globally Distributed S3-Compatible Object Storage",
  url: "https://www.tigrisdata.com",
  baseUrl: "/docs/",
  favicon: "img/favicon.ico",
  organizationName: "tigrisdata",
  projectName: "tigris-os-docs",
  onBrokenLinks: "throw",
  trailingSlash: true,

  headTags: [
    ...rb2bHeadTag,
    {
      tagName: "link",
      attributes: { rel: "preconnect", href: "https://fonts.googleapis.com" },
    },
    {
      tagName: "link",
      attributes: {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossorigin: "anonymous",
      },
    },
    {
      tagName: "link",
      attributes: {
        rel: "alternate",
        type: "text/plain",
        href: "https://www.tigrisdata.com/docs/llms.txt",
        title: "llms.txt",
      },
    },
    {
      tagName: "link",
      attributes: {
        rel: "alternate",
        type: "text/plain",
        href: "https://www.tigrisdata.com/docs/llms-full.txt",
        title: "llms-full.txt",
      },
    },
    {
      tagName: "script",
      attributes: { type: "application/ld+json" },
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Tigris Data",
        url: "https://www.tigrisdata.com",
        logo: "https://www.tigrisdata.com/docs/logo/wordmark-on-light.svg",
        description:
          "Tigris is a globally distributed, S3-compatible object storage service with zero egress fees. Store, access, and distribute data worldwide with automatic global replication and caching.",
        sameAs: [
          "https://github.com/tigrisdata",
          "https://twitter.com/TigrisData",
        ],
        foundingDate: "2022",
        knowsAbout: [
          "S3-compatible object storage",
          "globally distributed storage",
          "cloud object storage",
          "zero egress fee storage",
        ],
      }),
    },
    {
      tagName: "script",
      attributes: { type: "application/ld+json" },
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Tigris Object Storage Documentation",
        url: "https://www.tigrisdata.com/docs/",
        description:
          "Documentation for Tigris, a globally distributed S3-compatible object storage service with zero egress fees, automatic global replication, and bucket forks.",
        publisher: {
          "@type": "Organization",
          name: "Tigris Data",
          url: "https://www.tigrisdata.com",
        },
      }),
    },
  ],

  // Geist / Geist Mono for the top nav, which is shared with the marketing
  // site and the blog (src/theme/Navbar).
  stylesheets: [
    {
      href: "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;800&family=Geist+Mono:wght@400;500&display=swap",
      rel: "stylesheet",
    },
  ],

  clientModules: [
    require.resolve("./src/util/posthog.js"),
    require.resolve("./src/util/augmentConsoleLinks.js"),
  ],

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: "/",
          sidebarPath: require.resolve("./sidebars.js"),
          breadcrumbs: false,
          showLastUpdateAuthor: true,
          showLastUpdateTime: true,
          docRootComponent: "@theme/DocRoot", // added for OpenAPI plugin
          docItemComponent: "@theme/ApiItem", // added for OpenAPI plugin
        },
        blog: false,
        theme: {
          // tokens.css first: the shared type and colour tokens, which
          // custom.css builds on.
          customCss: [
            require.resolve("./src/css/tokens.css"),
            require.resolve("./src/css/custom.css"),
          ],
        },
        gtag: {
          trackingID: "G-GW2DNH9EW4",
          anonymizeIP: true,
        },
        sitemap: {
          // Google uses <lastmod> to schedule crawls, but only if the dates
          // are correct. It ignores <changefreq> and <priority>.
          lastmod: hasFullGitHistory() ? "date" : null,
          changefreq: null,
          priority: null,
          // Keep the sitemap in sync with the llms-txt plugin's excludeRoutes
          // below so agent-score crawlers don't flag missing .md/llms-txt
          // coverage for pages we intentionally omit.
          ignorePatterns: [
            "/docs/legal/**",
            "/docs/changelog/**",
            "/docs/partner-integrations/api/**",
            "/docs/markdown-page/",
            "/docs/search/", // has a noindex tag
            "/docs/get-started/", // redirects to /docs/
            "/docs/about/**",
          ],
        },
      }),
    ],
  ],

  plugins: [
    require.resolve("./plugins/cli-shell"),
    [
      "posthog-docusaurus",
      {
        apiKey: process.env.NEXT_PUBLIC_POSTHOG_APIKEY,
        appUrl: process.env.NEXT_PUBLIC_POSTHOG_HOST,
        opt_in_site_apps: true,
        enableInDevelopment: process.env.USE_POSTHOG_IN_DEVELOPMENT === "true",
      },
    ],
    [
      "docusaurus-plugin-openapi-docs",
      {
        id: "openapi", // plugin id
        docsPluginId: "classic", // configured for preset-classic
        config: {
          extensions: {
            specPath: "static/api/extensions/v1/api.yaml",
            outputDir: "docs/partner-integrations/api",
            sidebarOptions: {
              groupPathsBy: "tag",
              categoryLinkSource: "tag",
            },
            downloadUrl: "/docs/api/extensions/v1/api.yaml",
            showSchemas: true,
          },
        },
      },
    ],
    [
      "@signalwire/docusaurus-plugin-llms-txt",
      {
        siteTitle: "Tigris Object Storage Documentation",
        siteDescription:
          "Tigris is a globally distributed, S3-compatible object storage service with zero egress fees. Single endpoint: https://t3.storage.dev",
        content: {
          enableMarkdownFiles: true,
          relativePaths: false,
          remarkPlugins: [require("./plugins/llms-txt-links")],
          enableLlmsFullTxt: true,
          includeDocs: true,
          includeBlog: false,
          includePages: false,
          // These pages get no .md copy. Keep the list in step with HTML_ONLY
          // in middleware.mjs and the redirects in vercel.json, or agents that
          // ask for Markdown get a 404. scripts/check-agent-routes.mjs checks this.
          excludeRoutes: [
            "/docs/legal/**",
            "/docs/changelog/**",
            "/docs/partner-integrations/api/**",
            "/docs/about/**",
          ],
        },
        includeOrder: [
          "/docs/overview/**",
          "/docs/get-started/**",
          "/docs/ai-agents/**",
          "/docs/agents-use-cases/**",
          "/docs/mcp/**",
          "/docs/cli/**",
          "/docs/sdks/**",
          "/docs/buckets/**",
          "/docs/objects/**",
          "/docs/iam/**",
          "/docs/snapshots-and-forks/**",
          "/docs/snapshots/**",
          "/docs/forks/**",
          "/docs/migration/**",
          "/docs/training/**",
          "/docs/model-storage/**",
          "/docs/concepts/**",
          "/docs/agents/**",
          "/docs/quickstarts/**",
          "/docs/libraries/**",
          "/docs/guides/**",
          "/docs/apps/**",
          "/docs/terraform/**",
          "/docs/api/**",
          "/docs/account-management/**",
          "/docs/support/**",
          "/docs/partner-integrations/**",
        ],
        depth: 2,
        logLevel: 1,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Generated dynamically with https://vercel-og-tigris.vercel.app/api/param?title=
      image:
        "https://vercel-og-tigris.vercel.app/api/param?title=Globally%20Distributed%20S3%20Compatible%20Object%20Storage%20Service",
      colorMode: {
        defaultMode: "dark",
      },
      docs: {
        sidebar: {
          hideable: true,
        },
      },
      // announcementBar: {
      //   id: "announcementBar-2", // increment on change
      //   // content: `🦄 We've just launched Tigris MongoDB compatibility in beta. <a href="https://www.tigrisdata.com/blog/mongodb-compatibility-beta/">Read the announcement</a> 📣 or  <a href="https://www.tigrisdata.com/docs/concepts/mongodb-compatibility/">Check out the docs</a> 📖`,
      //   content: `🚀 <a target="_blank" href="${tigrisConfig.signupUrl}">Signup</a> for our new public beta &nbsp; &nbsp; ⭐️ Star Tigris on <a target="_blank" rel="noopener noreferrer" href="https://github.com/tigrisdata/tigris">GitHub</a>`,
      //   backgroundColor: "#5ecbad",
      //   textColor: "#262b31",
      //   isCloseable: false,
      // },
      navbar: {
        hideOnScroll: false,
        logo: {
          href: tigrisConfig.websiteUrl,
          src: "/logo/wordmark-on-light.svg",
          srcDark: "/logo/wordmark-on-dark.svg",
          alt: "Tigris Docs",
          height: "26px",
          target: "_self",
        },
        items: [
          {
            label: "About",
            href: "https://www.tigrisdata.com/about/",
            position: "left",
            target: "_self",
            rel: "",
            className: "disable-external-icon",
          },
          {
            label: "Docs",
            to: "/",
            position: "left",
            activeBaseRegex: "^\\/docs\\/$",
          },
          {
            label: "Blog",
            href: tigrisConfig.blogUrl,
            position: "left",
            target: "_self",
            rel: "",
            className: "disable-external-icon",
          },
          {
            label: "Pricing",
            href: "https://www.tigrisdata.com/pricing/",
            position: "left",
            target: "_self",
            rel: "",
            className: "disable-external-icon",
          },
          {
            label: "Community",
            href: tigrisConfig.discordUrl,
            position: "left",
            target: "_self",
            rel: "",
            className: "disable-external-icon",
          },
          {
            position: "right",
            className: "pseudo-icon discord-icon",
            href: tigrisConfig.discordUrl,
          },
          // {
          //   href: tigrisConfig.discordUrl,
          //   className: "pseudo-icon discord-icon",
          //   position: "right",
          // },
          {
            href: "https://twitter.com/TigrisData",
            className: "pseudo-icon twitter-icon",
            position: "right",
          },
          {
            type: "search",
            position: "right",
          },
          {
            label: "Login",
            href: tigrisConfig.loginUrl,
            position: "right",
            className: "wc-portal-login wc-portal-link",
          },
          {
            label: "Get Started",
            href: tigrisConfig.signUpUrl,
            position: "right",
            className: "wc-portal-signup wc-portal-link",
          },
          // {
          //   label: "Login",
          //   href: tigrisConfig.loginUrl,
          //   position: "right",
          //   className: "wc-portal-login wc-portal-link",
          // },
        ],
      },
      footer: {
        // no href: Docusaurus mutes a linked footer logo to 50% opacity
        logo: {
          src: "/logo/wordmark-on-light.svg",
          srcDark: "/logo/wordmark-on-dark.svg",
          alt: "Tigris Docs",
          height: "44px",
        },
        links: [
          {
            title: "Company",
            items: [
              {
                label: "About",
                href: "https://www.tigrisdata.com/about/",
              },
              {
                label: "Blog",
                href: tigrisConfig.blogUrl,
                target: "_self",
                rel: "",
                className: "footer__link-item disable-external-icon",
              },
            ],
          },
          {
            title: "Resources",
            items: [
              {
                label: "Pricing",
                href: "https://www.tigrisdata.com/pricing/",
              },
              {
                label: "Terms of Service",
                to: "/legal/service-terms/",
              },
              {
                label: "Privacy Policy",
                to: "/legal/privacy-policy/",
              },
              {
                label: "Report Abuse",
                href: tigrisConfig.reportAbuseUrl,
              },
              // {
              //   label: "Videos",
              //   href: "https://www.youtube.com/channel/UCsCQ5Nl3JOh71UNCCNZ3q2g",
              // },
              // {
              //   label: "Community",
              //   href: tigrisConfig.discordUrl,
              // },
            ],
          },
          {
            title: "Developers",
            items: [
              {
                label: "Docs",
                to: "/",
              },
              {
                label: "Support",
                to: "/support/",
              },
              {
                label: "Status",
                href: tigrisConfig.statusPageUrl,
              },
              // {
              //   label: "Videos",
              //   href: "https://www.youtube.com/channel/UCsCQ5Nl3JOh71UNCCNZ3q2g",
              // },
              // {
              //   label: "Community",
              //   href: tigrisConfig.discordUrl,
              // },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Tigris Data, LLC. All rights reserved.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: [
          "java",
          "scala",
          "php",
          "csharp",
          "ruby",
          "elixir",
        ],
      },
      liveCodeBlock: {
        playgroundPosition: "bottom",
      },
      ...(process.env.NEXT_ALGOLIA_APPID && process.env.NEXT_ALGOLIA_APIKEY
        ? {
            algolia: {
              appId: process.env.NEXT_ALGOLIA_APPID,
              apiKey: process.env.NEXT_ALGOLIA_APIKEY,
              indexName: "tigrisdata",
              contextualSearch: true,
            },
          }
        : {}),
      mermaid: {
        theme: { light: "neutral", dark: "dark" },
      },
    }),
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: "throw",
    },
  },
  themes: ["@docusaurus/theme-mermaid", "docusaurus-theme-openapi-docs"],
};

module.exports = config;
