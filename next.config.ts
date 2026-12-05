import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Static files in public/ are served with max-age=0 by default, so
        // every visit revalidated the hero videos. Files here are
        // immutable: give a changed file a new name rather than overwriting.
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Logos and icons. Their names aren't versioned, so they are not
        // marked immutable: a day's caching, then a background revalidation,
        // instead of a revalidation on every visit (PERF-09).
        source: "/:dir(images|silderlogo)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
