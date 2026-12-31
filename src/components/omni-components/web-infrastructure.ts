import { simpleLink, getGuideDirectory } from "./helpers";

// getGuideDirectory() walks subfolders and sorts by path, so Advanced Edge's
// pages would land flat after the FAQ. Nest them under their own parent instead.
const nextGenGcdnGuide = () => {
  const guide = getGuideDirectory("guides/nextgen-gcdn", "NextGen GCDN");
  const advancedEdge = getGuideDirectory(
    "guides/nextgen-gcdn/advanced-edge",
    "Advanced Edge"
  );
  const nested = new Set(advancedEdge.children.map((child) => child.link));
  const children: { link: string; title: string; children?: unknown[] }[] =
    guide.children.filter((child) => !nested.has(child.link));
  const faq = children.findIndex((child) => child.link.endsWith("/faq"));
  children.splice(faq === -1 ? children.length : faq, 0, advancedEdge);
  return { ...guide, children };
};

const webInfrastructure = () => {
  return {
    link: "/platform",
    title: "Web Infrastructure",
    children: [
      simpleLink("/platform", "Overview"),

      simpleLink("/application-containers", "Application Containers", [
        simpleLink(
          "/application-containers",
          "All About Application Containers"
        ),
        simpleLink(
          "/php-runtime-generation-2",
          "PHP Runtime Generation 2"
        ),
        simpleLink("/horizontal-scalability", "Horizontal Scalability"),
        // This page is oddly short.
        simpleLink("/single-application-sites", "One app per site"),
        getGuideDirectory("guides/php"),

        // These pages could be folded into the "Environment configuration" section.
        simpleLink("/pantheon-yml", "App Configuration", [
          simpleLink("/pantheon-yml", "pantheon.yml"),
          simpleLink("/nested-docroot", "Nested Docroot"),
          simpleLink("/frontend-builds", "Frontend Asset Builds"),
          simpleLink(
            "/server_name-and-server_port",
            "Server Name and Server Port"
          ),
          simpleLink("/date-and-time", "Date and Time"),
          simpleLink("/outgoing-ips", "Dynamic Outgoing IP Addresses"),
          // Given the warning on this page, we should consider removing it.
          simpleLink("/client-ip", "Getting the Client IP Address"),
        ]),

        getGuideDirectory("guides/logs-pantheon", "Environment Log files"),

        simpleLink("/log-forwarding", "Log Forwarding", [
          simpleLink("/log-forwarding", "Overview"),
          simpleLink("/log-forwarding/sumo-logic", "Sumo Logic"),
          simpleLink("/log-forwarding/splunk", "Splunk"),
        ]),

        // @todo, should this page be an article?
        simpleLink("/multizone-failover", "Multizone Failover"),

        // Should this be nested somewhere else?
        simpleLink("/regions", "Global Regions and Data Residency"),
        // remove PhantomJS stuff?
        simpleLink("/external-libraries", "External Libraries"),
        simpleLink("/email", "Email", [
          simpleLink("/sendgrid", "SendGrid"),
          simpleLink(
            "/rerouting-outbound-email",
            "Rerouting outbound email during development"
          ),
        ]),
      ]),

      {
        // This is an old video that should be replaced.
        link: "/cache",
        title: "Caching and CDN",
        children: [
          simpleLink("/object-cache", "Object Cache", [
            simpleLink("/object-cache/cli", "CLI"),
            simpleLink("/object-cache/drupal", "Drupal"),
            simpleLink("/object-cache/errors", "Errors"),
            simpleLink("/object-cache/faq", "FAQ"),
            simpleLink("/object-cache/remove", "remove"),
            simpleLink("/object-cache/wordpress", "WordPress"),
            simpleLink(
              "/object-cache/wordpress-deprecated",
              "WordPress deprecated"
            ),
            simpleLink("/apcu", "APCu"),
          ]),
          nextGenGcdnGuide(),
          simpleLink("/guides/global-cdn", "Legacy Global CDN", [
             getGuideDirectory("guides/global-cdn", "Legacy GCDN"),
             getGuideDirectory("guides/agcdn", "Legacy AGCDN"),
          ]),
          simpleLink("/clear-caches", "Manage Cache", [
            // Think about the order of this section
            simpleLink("/clear-caches", "Clearing Caches"),
            // find the wp version of this next one, and un-guidify it
            simpleLink("/drupal-cache", "Configure Drupal Cache"),
            simpleLink("/caching-advanced-topics", "Advanced Topics"),
            simpleLink("/cookies", "Cookies"),
            simpleLink("/pantheon_stripped", "utm_source URL Parameter"),
            simpleLink("/cache-control", "Bypass Cache"),
          ]),

          simpleLink("/drupal-cloudfront", "Stacking CDNs", [
            // Move to a "stacked CDN section."
            simpleLink("/drupal-cloudfront"),
            // delete this guide? asking tsc's
            getGuideDirectory("guides/fastly-pantheon"),
          ]),
        ],
      },
      getGuideDirectory("guides/mariadb-mysql", "Database"),

      simpleLink("/guides/filesystem", "Filesystem", [
        getGuideDirectory("guides/filesystem", "Pantheon Filesystem"),
        simpleLink("/drupal-s3", "Offloading files to S3 for Drupal"),
        // Todo, pull out the equivalent WordPress page.
        simpleLink(
          "/guides/wordpress-developer/wordpress-s3?double-menu",
          "Offloading files to S3 for WordPress"
        ),
      ]),

      simpleLink("/pantheon-search", "Pantheon Search", [
        simpleLink("/pantheon-search", "Overview"),
        getGuideDirectory("guides/elasticsearch", "Elasticsearch"),
        simpleLink("/pantheon-search/solr", "Solr", [
          simpleLink("/pantheon-search/solr", "Introduction"),
          getGuideDirectory("guides/solr-drupal", "Drupal Solr"),
          simpleLink("/guides/pantheon-search/solr/wordpress-solr?double-menu", "WordPress Solr"),
          simpleLink("/opensolr", "Open Solr"),
        ]),
      ]),
      getGuideDirectory("guides/redirect", "Redirects"),

      simpleLink("/develop-drupal", "Drupal", [
        simpleLink("/drupal-cms", "Drupal CMS"),
        simpleLink("/develop-drupal", "Overview"),
        simpleLink("/supported-drupal", "Supported Drupal Versions"),
        simpleLink("/drupal-11-to-12-upgrade", "Drupal Upgrade Guides", [
          simpleLink("/drupal-10-to-11-upgrade", "Drupal 10 to Drupal 11"),
          simpleLink("/drupal-11-to-12-upgrade", "Drupal 11 to Drupal 12"),
        ]),
        simpleLink("/modules", "Pantheon Modules"),
        simpleLink("/drupal-launch-check", "Status Report"),
        // This is another page that felt necessary in the early days of D8.
        simpleLink(
          "/drupal-configuration-management",
          "Configuration Management Workflow"
        ),
        simpleLink("/services-yml", "Services Files"),
        simpleLink("/drupal-cron", "Drupal Cron"),
        // Check if this page is referenced from hermes.
        simpleLink("/drupal-caching-views", "Views Caching"),
        // Recommendations are potentially out of date (empty upstream instead of IC)
        simpleLink(
          "/drupal-from-dist",
          "Create a Drupal Site Using a Drupal Distribution"
        ),
        simpleLink("/drupal-broken-links", "Fix Broken Links"),
        // This page should be converted into an article.
        simpleLink("/cloud-optimization", "Optimizing for the Cloud"),
      ]),
      simpleLink("/develop-wordpress", "WordPress", [
        simpleLink("/develop-wordpress", "Overview"),
        // Todo: reconcile these 2:
        getGuideDirectory("guides/wordpress-pantheon", "WordPress on Pantheon"),
        // Todo: relocate the aws s3 page to webinfra filesystem submenu
        getGuideDirectory("guides/wordpress-developer"),
        getGuideDirectory("guides/wordpress-configurations"),
        getGuideDirectory("guides/multisite", "WordPress Multisite"),
        getGuideDirectory("guides/woocommerce", "WooCommerce"),
        // Do we need this page?
        simpleLink("/supported-wp", "Supported WordPress Versions"),
        simpleLink(
          "/optimize-wp-options-table-autoloaded-data",
          "Optimize wp_options Table and Autoloaded Data"
        ),
      ]),
      simpleLink("/nextjs", "Next.js", [
        simpleLink("/nextjs", "Next.js Overview"),
        simpleLink("/nextjs/comparison-to-cms-hosting", "Comparison to CMS Hosting"),
        simpleLink("/nextjs/nextjs-15-EOL", "Next.js 15 EOL"),
        simpleLink("/nextjs/architecture", "Architecture and Git Workflow", [
          simpleLink("/nextjs/architecture", "Architecture"),
          simpleLink("/nextjs/standalone-output", "Standalone Output"),
          simpleLink("/nextjs/nextjs-adapter", "Next.js Adapter"),
          simpleLink("/nextjs/multidev", "Multidev environments"),
          simpleLink("/nextjs/test-and-live-env", "Test and Live Environments"),
          simpleLink("/nextjs/cli-tools", "CLI Tools"),
        ]),

        simpleLink("/nextjs/hello-world-tutorial", "Tutorials and How-Tos", [
          simpleLink("/nextjs/hello-world-tutorial", "Tutorial: Hello World"),
          simpleLink(
            "/nextjs/content-publisher-tutorial",
            "Tutorial: Content Publisher",
          ),
          simpleLink(
            "/nextjs/drupal-quickstart",
            "Tutorial: Drupal + Next.js Quick Start",
          ),
          simpleLink(
            "/nextjs/drupal-revalidation-tutorial",
            "Tutorial: Drupal Cache Revalidation",
          ),
          simpleLink(
            "/nextjs/drupal-preview-tutorial",
            "Tutorial: Drupal Draft Preview",
          ),
          simpleLink(
            "/nextjs/wordpress-revalidation-tutorial",
            "Tutorial: WordPress Cache Revalidation",
          ),
          simpleLink(
            "/nextjs/wordpress-revalidation-tutorial-next-15",
            "Tutorial: WordPress Cache Revalidation for Next.js 15",
          ),
          simpleLink(
            "/nextjs/wordpress-revalidation-tutorial-pages-router",
            "Tutorial: WordPress Cache Revalidation for Next.js Pages Router",
          ),
          simpleLink(
            "/nextjs/migrating-from-front-end-sites",
            "How to migrate from Front-End Sites",
          ),
          simpleLink(
            "/nextjs/environment-variables",
            "How to set environment variables",
          ),
          simpleLink(
            "/nextjs/transfer-repository",
            "How to transfer a repository",
          ),
          simpleLink(
            "/nextjs/transfer-site",
            "How to transfer a site between workspaces",
          ),
          simpleLink(
            "/nextjs/performance-troubleshooting",
            "How to debug performance issues in Next.js on Pantheon",
          )
        ]),
      ]),
      getGuideDirectory("guides/public-api", "Pantheon Public API"),
      simpleLink("/guides/mcp", "MCP Server", [
        simpleLink("/guides/mcp", "MCP Server (Beta)"),
        simpleLink("/guides/mcp/setup", "MCP Server Setup"),
        simpleLink("/guides/mcp/known-limitations", "Known limitations"),
      ]),

      simpleLink("/addons", "Performance Add-ons"),
      simpleLink("/integrations", "Integrations"),
      {
        link: "/guides/decoupled/overview",
        title: "Front-End Sites [Deprecated]",
        children: [
          getGuideDirectory("guides/decoupled/overview"),
          getGuideDirectory("guides/decoupled/wp-nextjs-frontend-starters"),
          getGuideDirectory("guides/decoupled/wp-backend-starters"),
          getGuideDirectory("guides/decoupled/wp-gatsby-frontend-starters"),
          getGuideDirectory("guides/decoupled/drupal-backend-starters"),
          getGuideDirectory("guides/decoupled/drupal-nextjs-frontend-starters"),
          getGuideDirectory("guides/decoupled/no-starter-kit"),
          simpleLink(
            "/static-site-empty-upstream",
            "Static Sites on an Empty Upstream"
          ),
        ],
      },
    ],
  };
};

export default webInfrastructure;
