import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "ui-avatars.com" },
    ],
  },
  async redirects() {
    return [
      // The old data-engine page was removed; send visitors to the robots page instead.
      { source: "/engine", destination: "/physical-ai", permanent: true },
    ];
  },
};

export default nextConfig;
