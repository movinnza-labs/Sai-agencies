import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Hostinger shared hosting limits child processes; run the Tailwind loader in worker threads instead.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  // Keep the existing WordPress URL format (/about-us/, /services/ …) so current rankings carry over.
  trailingSlash: true,
  // Old WordPress template pages (SEO plan, "Existing Pages") and the approved review URL.
  redirects() {
    return [
      { source: "/home-2/", destination: "/", permanent: true },
      { source: "/home-4/", destination: "/", permanent: true },
      { source: "/sample-page/", destination: "/", permanent: true },
      { source: "/services-3/", destination: "/services/", permanent: true },
      { source: "/version-2/", destination: "/", permanent: false },
    ];
  },
  images: {
    // Required from Next.js 16: the list of allowed image qualities.
    qualities: [75, 85],
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
