import type { NextConfig } from "next";

const holdingPage = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.100.126", "100.82.196.19"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async rewrites() {
    if (!holdingPage) return [];
    return {
      beforeFiles: [
        { source: "/", destination: "/neyafluid-v2.html" },
        {
          source:
            "/:path((?!_next/|neyafluid-v2\\.html$|images/|robots\\.txt$|sitemap\\.xml$|favicon\\.ico$|icon\\.png$|apple-icon\\.png$|opengraph-image$).*)",
          destination: "/neyafluid-v2.html",
        },
      ],
    };
  },
};

export default nextConfig;
