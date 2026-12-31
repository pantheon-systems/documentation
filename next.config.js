const path = require("path");

// Load the .env file for local development
// .env.development.local by default
require("dotenv").config({
  path: path.resolve(process.cwd(), ".env.development.local"),
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {}, // Allow Turbopack builds (Next.js 16 default)
  output: "standalone",
  // Pages read Markdown, YAML, JSON and images from src/source at request time
  // via process.cwd(). Pantheon runs .next/standalone/server.js, which chdirs to
  // .next/standalone, so these files must be copied there with the same layout.
  outputFileTracingIncludes: {
    "/*": ["./src/source/**/*"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.bfldr.com",
        pathname: "/MEM5087K/**",
      },
    ],
  },
  async headers() {
    // Long-lived caching is only safe for production builds, where chunk file
    // names change with every build. In dev the chunk URLs are reused as the
    // code changes, so this header made browsers serve stale JS and CSS for up
    // to a year (Next.js warns about this on every `next dev` start).
    if (process.env.NODE_ENV !== "production") {
      return [];
    }

    return [
      {
        // Match _next/static files (JS chunks, CSS, etc)
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, must-revalidate",
          },
           {
            key: "Content-Encoding",
            value: "gzip",
          }
        ],
      },
    ];
  },
  generateBuildId: async () => {
    // Generate a unique build ID each time to ensure fresh chunk names
    return `build-${Date.now()}`;
  },
  webpack: (config, { buildId }) => {
    // Use buildId as hash salt so chunk filenames change with each build
    config.output.hashSalt = buildId;
    return config;
  },
};

const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

module.exports = withBundleAnalyzer(nextConfig);
